(()=>{var Mu=0,Oc=1,Su=2;var bo=1,bu=2,Er=3,ys=0,Ln=1,Un=2,Gs=0,Rr=1,pi=2,Bc=3,zc=4,Tu=5;var Vs=100,wu=101,Au=102,Eu=103,Ru=104,Cu=200,Iu=201,Pu=202,Lu=203,kc=204,Gc=205,Du=206,Nu=207,Uu=208,Fu=209,Ou=210,Bu=211,zu=212,ku=213,Gu=214,va=0,ya=1,Ma=2,dr=3,Sa=4,ba=5,Ta=6,wa=7,Vc=0,Vu=1,Hu=2,wi=0,Hc=1,Wc=2,Xc=3,qc=4,Yc=5,Zc=6,Jc=7;var Kc=300,Hs=301,Cr=302,Ms=303,tl=304,Aa=1e3,Si=1001,Ea=1002,pn=1003,Wu=1004;var To=1005;var In=1006,nl=1007;var qn=1008;var Fn=1009,$c=1010,Qc=1011,Ir=1012,il=1013,mi=1014,gi=1015,Yn=1016,sl=1017,rl=1018,Ws=1020,jc=35902,eh=35899,th=1021,nh=1022,Zn=1023,Hi=1026,Ji=1027,ih=1028,ol=1029,Ss=1030,al=1031;var ll=1033,wo=33776,Ao=33777,Eo=33778,Ro=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37488,xl=37489,Co=37490,_l=37491,vl=37808,yl=37809,Ml=37810,Sl=37811,bl=37812,Tl=37813,wl=37814,Al=37815,El=37816,Rl=37817,Cl=37818,Il=37819,Pl=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,Io=36285,Bl=36286;var $r=2300,Ra=2301,ga=2302,Ec=2303,Rc=2400,Cc=2401,Ic=2402;var Xu=3200;var zl=0,qu=1,Ki="",Ht="srgb",Qr="srgb-linear",jr="linear",Et="srgb";var xa=7680;var Yu=519,Zu=512,Ju=513,Ku=514,sh=515,$u=516,Qu=517,rh=518,oh=519,ju=35044,Po=35048;var ah="300 es",jn=2e3,pr=2001;function Dd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=mr("canvas");return i.style.display="block",i}var kh={},gr=null;function lh(...i){let e="THREE."+i.shift();gr?gr("log",e,...i):console.log(e,...i)}function tf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=tf(i);let e="THREE."+i.shift();if(gr)gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=tf(i);let e="THREE."+i.shift();if(gr)gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ds(...i){let e=i.join(" ");e in kh||(kh[e]=!0,et(...i))}function nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sf={[va]:va,[Ma]:Ta,[Sa]:Sa,[dr]:ba,[ya]:ya,[Ta]:Ma,[wa]:wa,[ba]:dr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gh=1234567,Yr=Math.PI/180,xr=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function ch(i,e){return(i%e+e)%e}function Ud(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fd(i,e,t){return i!==e?(t-i)/(e-i):0}function Zr(i,e,t){return(1-t)*i+t*e}function Od(i,e,t,n){return Zr(i,e,1-Math.exp(-t*n))}function Bd(i,e=1){return e-Math.abs(ch(i,e*2)-e)}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vd(i,e){return i+Math.random()*(e-i)}function Hd(i){return i*(.5-Math.random())}function Wd(i){i!==void 0&&(Gh=i);let e=Gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xd(i){return i*Yr}function qd(i){return i*xr}function Yd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),p=o((e-n)/2),u=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*u,a*h,a*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(i,e){if(e.constructor===Float32Array)return i;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function of(i,e){if(e.constructor===Float32Array)return i;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var en={DEG2RAD:Yr,RAD2DEG:xr,generateUUID:Xs,clamp:ft,euclideanModulo:ch,mapLinear:Ud,inverseLerp:Fd,lerp:Zr,damp:Od,pingpong:Bd,smoothstep:zd,smootherstep:kd,randInt:Gd,randFloat:Vd,randFloatSpread:Hd,seededRandom:Wd,degToRad:Xd,radToDeg:qd,isPowerOfTwo:Yd,ceilPowerOfTwo:Zd,floorPowerOfTwo:hh,setQuaternionFromProperEuler:Jd,normalize:of,denormalize:rf},Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],p=r[o+0],u=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||l!==p||c!==u||h!==g){let m=l*p+c*u+h*g+f*v;m<0&&(p=-p,u=-u,g=-g,v=-v,m=-m);let d=1-a;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);d=Math.sin(d*_)/S,a=Math.sin(a*_)/S,l=l*d+p*a,c=c*d+u*a,h=h*d+g*a,f=f*d+v*a}else{l=l*d+p*a,c=c*d+u*a,h=h*d+g*a,f=f*d+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],p=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*u-c*p,e[t+1]=l*g+h*p+c*f-a*u,e[t+2]=c*g+h*u+a*p-l*f,e[t+3]=h*g-a*f-l*p-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),p=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"YZX":this._x=p*h*f+c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f-p*u*g;break;case"XZY":this._x=p*h*f-c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f+p*u*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=n+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new V,Vh=new ei,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],g=n[8],v=s[0],m=s[3],d=s[6],_=s[1],S=s[4],y=s[7],E=s[2],w=s[5],x=s[8];return r[0]=o*v+a*_+l*E,r[3]=o*m+a*S+l*w,r[6]=o*d+a*y+l*x,r[1]=c*v+h*_+f*E,r[4]=c*m+h*S+f*w,r[7]=c*d+h*y+f*x,r[2]=p*v+u*_+g*E,r[5]=p*m+u*S+g*w,r[8]=p*d+u*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,p=a*l-h*r,u=c*r-o*l,g=t*f+n*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=p*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sc.makeScale(e,t)),this}rotate(e){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sc=new lt,Hh=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var yt=Kd();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qs===void 0&&(Qs=mr("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$d=0,_r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rc(s[o].image)):r.push(rc(s[o]))}else r=rc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Qd=0,oc=new V,Tn=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,s=Si,r=In,o=qn,a=Zn,l=Fn,c=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Xs(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Aa:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Aa:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Kc;Tn.DEFAULT_ANISOTROPY=1;var Lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(u+1)/2,E=(d+1)/2,w=(h+p)/4,x=(f+v)/4,A=(g+m)/4;return S>y&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=A/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-v)/_,this.z=(p-h)/_,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,f,p,u,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,p,u,g,v,m)}set(e,t,n,s,r,o,a,l,c,h,f,p,u,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*h,u=o*f,g=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=p-v*c,t[9]=-a*l,t[2]=v-p*c,t[6]=g+u*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,u=l*f,g=c*h,v=c*f;t[0]=p+v*a,t[4]=g*a-u,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=v+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,u=l*f,g=c*h,v=c*f;t[0]=p-v*a,t[4]=-o*f,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,u=o*f,g=a*h,v=a*f;t[0]=l*h,t[4]=g*c-u,t[8]=p*c+v,t[1]=l*f,t[5]=v*c+p,t[9]=u*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,u=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-p*f,t[8]=g*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*f+g,t[10]=p-v*f}else if(e.order==="XZY"){let p=o*l,u=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+v,t[5]=o*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=a*h,t[10]=v*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jd,e,ep)}lookAt(e,t,n){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),ss.crossVectors(n,kn),ss.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),ss.crossVectors(n,kn)),ss.normalize(),qo.crossVectors(kn,ss),s[0]=ss.x,s[4]=qo.x,s[8]=kn.x,s[1]=ss.y,s[5]=qo.y,s[9]=kn.y,s[2]=ss.z,s[6]=qo.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],S=n[7],y=n[11],E=n[15],w=s[0],x=s[4],A=s[8],N=s[12],L=s[1],I=s[5],U=s[9],O=s[13],P=s[2],K=s[6],k=s[10],Z=s[14],ce=s[3],G=s[7],ne=s[11],ae=s[15];return r[0]=o*w+a*L+l*P+c*ce,r[4]=o*x+a*I+l*K+c*G,r[8]=o*A+a*U+l*k+c*ne,r[12]=o*N+a*O+l*Z+c*ae,r[1]=h*w+f*L+p*P+u*ce,r[5]=h*x+f*I+p*K+u*G,r[9]=h*A+f*U+p*k+u*ne,r[13]=h*N+f*O+p*Z+u*ae,r[2]=g*w+v*L+m*P+d*ce,r[6]=g*x+v*I+m*K+d*G,r[10]=g*A+v*U+m*k+d*ne,r[14]=g*N+v*O+m*Z+d*ae,r[3]=_*w+S*L+y*P+E*ce,r[7]=_*x+S*I+y*K+E*G,r[11]=_*A+S*U+y*k+E*ne,r[15]=_*N+S*O+y*Z+E*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],u=e[14],g=e[3],v=e[7],m=e[11],d=e[15],_=l*u-c*p,S=a*u-c*f,y=a*p-l*f,E=o*u-c*h,w=o*p-l*h,x=o*f-a*h;return t*(v*_-m*S+d*y)-n*(g*_-m*E+d*w)+s*(g*S-v*E+d*x)-r*(g*y-v*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],u=e[11],g=e[12],v=e[13],m=e[14],d=e[15],_=t*a-n*o,S=t*l-s*o,y=t*c-r*o,E=n*l-s*a,w=n*c-r*a,x=s*c-r*l,A=h*v-f*g,N=h*m-p*g,L=h*d-u*g,I=f*m-p*v,U=f*d-u*v,O=p*d-u*m,P=_*O-S*U+y*I+E*L-w*N+x*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/P;return e[0]=(a*O-l*U+c*I)*K,e[1]=(s*U-n*O-r*I)*K,e[2]=(v*x-m*w+d*E)*K,e[3]=(p*w-f*x-u*E)*K,e[4]=(l*L-o*O-c*N)*K,e[5]=(t*O-s*L+r*N)*K,e[6]=(m*y-g*x-d*S)*K,e[7]=(h*x-p*y+u*S)*K,e[8]=(o*U-a*L+c*A)*K,e[9]=(n*L-t*U-r*A)*K,e[10]=(g*w-v*y+d*_)*K,e[11]=(f*y-h*w-u*_)*K,e[12]=(a*N-o*I-l*A)*K,e[13]=(t*I-n*N+s*A)*K,e[14]=(v*S-g*E-m*_)*K,e[15]=(h*E-f*S+p*_)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,p=r*c,u=r*h,g=r*f,v=o*h,m=o*f,d=a*f,_=l*c,S=l*h,y=l*f,E=n.x,w=n.y,x=n.z;return s[0]=(1-(v+d))*E,s[1]=(u+y)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(p+d))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+S)*x,s[9]=(m-_)*x,s[10]=(1-(p+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=js.set(s[0],s[1],s[2]).length(),a=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ci.copy(this);let c=1/o,h=1/a,f=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,t.setFromRotationMatrix(ci),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=jn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),p=(t+e)/(t-e),u=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===jn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===pr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=jn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),u=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===jn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===pr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},js=new V,ci=new Ut,jd=new V(0,0,0),ep=new V(1,1,1),ss=new V,qo=new V,kn=new V,Xh=new Ut,qh=new ei,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qh.setFromEuler(this),this.setFromQuaternion(qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tp=0,Yh=new V,er=new ei,Fi=new Ut,Yo=new V,Gr=new V,np=new V,ip=new ei,Zh=new V(1,0,0),Jh=new V(0,1,0),Kh=new V(0,0,1),$h={type:"added"},sp={type:"removed"},tr={type:"childadded",child:null},ac={type:"childremoved",child:null},_n=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new fi,n=new ei,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new lt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(Zh,e)}rotateY(e){return this.rotateOnAxis(Jh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zh,e)}translateY(e){return this.translateOnAxis(Jh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yo.copy(e):Yo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Gr,Yo,this.up):Fi.lookAt(Yo,Gr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Fi),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($h),tr.child=e,this.dispatchEvent(tr),tr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sp),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($h),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),p=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_n.DEFAULT_UP=new V(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},rp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function lc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=ch(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lc(o,r,e+1/3),this.g=lc(o,r,e),this.b=lc(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return yt.workingToColorSpace(bn.copy(this),e),Math.round(ft(bn.r*255,0,255))*65536+Math.round(ft(bn.g*255,0,255))*256+Math.round(ft(bn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Ht){yt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Zo);let n=Zr(rs.h,Zo.h,t),s=Zr(rs.s,Zo.s,t),r=Zr(rs.l,Zo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new je;je.NAMES=af;var Vn=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new V,Oi=new V,cc=new V,Bi=new V,nr=new V,ir=new V,Qh=new V,hc=new V,uc=new V,fc=new V,dc=new Lt,pc=new Lt,mc=new Lt,cs=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),Oi.subVectors(n,t),cc.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(Oi),l=hi.dot(cc),c=Oi.dot(Oi),h=Oi.dot(cc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return dc.setScalar(0),pc.setScalar(0),mc.setScalar(0),dc.fromBufferAttribute(e,t),pc.fromBufferAttribute(e,n),mc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(dc,r.x),o.addScaledVector(pc,r.y),o.addScaledVector(mc,r.z),o}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),Oi.subVectors(e,t),hi.cross(Oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),hi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;nr.subVectors(s,n),ir.subVectors(r,n),hc.subVectors(e,n);let l=nr.dot(hc),c=ir.dot(hc);if(l<=0&&c<=0)return t.copy(n);uc.subVectors(e,s);let h=nr.dot(uc),f=ir.dot(uc);if(h>=0&&f<=h)return t.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(nr,o);fc.subVectors(e,r);let u=nr.dot(fc),g=ir.dot(fc);if(g>=0&&u<=g)return t.copy(r);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ir,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return Qh.subVectors(r,s),a=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(Qh,a);let d=1/(m+v+p);return o=v*d,a=p*d,t.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hs=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),Ko.subVectors(this.max,Vr),sr.subVectors(e.a,Vr),rr.subVectors(e.b,Vr),or.subVectors(e.c,Vr),os.subVectors(rr,sr),as.subVectors(or,rr),Cs.subVectors(sr,or);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Cs.z,Cs.y,os.z,0,-os.x,as.z,0,-as.x,Cs.z,0,-Cs.x,-os.y,os.x,0,-as.y,as.x,0,-Cs.y,Cs.x,0];return!gc(t,sr,rr,or,Ko)||(t=[1,0,0,0,1,0,0,0,1],!gc(t,sr,rr,or,Ko))?!1:($o.crossVectors(os,as),t=[$o.x,$o.y,$o.z],gc(t,sr,rr,or,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new V,new V,new V,new V,new V,new V,new V,new V],ui=new V,Jo=new hs,sr=new V,rr=new V,or=new V,os=new V,as=new V,Cs=new V,Vr=new V,Ko=new V,$o=new V,Is=new V;function gc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gi=op();function op(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ap(i){Math.abs(i)>65504&&et("DataUtils.toHalfFloat(): Value out of range."),i=ft(i,-65504,65504),Gi.floatView[0]=i;let e=Gi.uint32View[0],t=e>>23&511;return Gi.baseTable[t]+((e&8388607)>>Gi.shiftTable[t])}function lp(i){let e=i>>10;return Gi.uint32View[0]=Gi.mantissaTable[Gi.offsetTable[e]+(i&1023)]+Gi.exponentTable[e],Gi.floatView[0]}var no=class{static toHalfFloat(e){return ap(e)}static fromHalfFloat(e){return lp(e)}},on=new V,Qo=new Pe,cp=0,Wt=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ju,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=e!==void 0?uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}};var io=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var so=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},hp=new hs,Hr=new V,xc=new V,Ns=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(xc)),this.expandByPoint(Hr.copy(e.center).sub(xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},up=0,Qn=new Ut,_c=new _n,ar=new V,Gn=new hs,Wr=new hs,dn=new V,Pt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dd(e)?so:io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return _c.lookAt(e),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Gn.min,Wr.min),Gn.expandByPoint(dn),dn.addVectors(Gn.max,Wr.max),Gn.expandByPoint(dn)):(Gn.expandByPoint(Wr.min),Gn.expandByPoint(Wr.max))}Gn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(ar.fromBufferAttribute(e,c),dn.add(ar)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new V,l[N]=new V;let h=new V,f=new V,p=new V,u=new Pe,g=new Pe,v=new Pe,m=new V,d=new V;function _(N,L,I){c[N]=c[L]=c[I]=1,h.fromBufferAttribute(n,N),f.fromBufferAttribute(n,L),p.fromBufferAttribute(n,I),u.fromBufferAttribute(r,N),g.fromBufferAttribute(r,L),v.fromBufferAttribute(r,I),f.sub(h),p.sub(h),g.sub(u),v.sub(u);let U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(U),d.copy(p).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(U),a[N].add(m),a[L].add(m),a[I].add(m),l[N].add(d),l[L].add(d),l[I].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,L=S.length;N<L;++N){let I=S[N],U=I.start,O=I.count;for(let P=U,K=U+O;P<K;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new V,E=new V,w=new V,x=new V;function A(N){w.fromBufferAttribute(s,N),x.copy(w);let L=a[N];y.copy(L),y.sub(w.multiplyScalar(w.dot(L))).normalize(),E.crossVectors(x,L);let U=E.dot(l[N])<0?-1:1;o.setXYZW(N,y.x,y.y,y.z,U)}for(let N=0,L=n.count;N<L;++N)c[N]&&A(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(e)for(let p=0,u=e.count;p<u;p+=3){let g=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=t.count;p<u;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let d=0;d<h;d++)p[g++]=c[u++]}return new Wt(p,h,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=e(p,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vc=new V,fp=new V,dp=new lt,Rn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vc.subVectors(n,t).cross(fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dp.getNormalMatrix(e),s=this.coplanarPoint(vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pp=0,Wi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Rr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=Gc,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ki=new V,yc=new V,jo=new V,ea=new V,ro=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yc.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),ea.copy(this.origin).sub(yc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=ea.dot(this.direction),l=-ea.dot(jo),c=ea.lengthSq(),h=Math.abs(1-o*o),f,p,u,g;if(h>0)if(f=o*l-a,p=o*a-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let v=1/h;f*=v,p*=v,u=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yc).addScaledVector(jo,p),u}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,p=e.y-o.y,u=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,d=n.x-o.x,_=n.y-o.y,S=n.z-o.z,y=Math.abs(l),E=Math.abs(c),w=Math.abs(h),x,A,N,L,I,U,O,P,K,k,Z,ce;if(y>=E&&y>=w?(N=l,U=f,K=g,ce=d,l>=0?(x=c,A=h,L=p,I=u,O=v,P=m,k=_,Z=S):(x=h,A=c,L=u,I=p,O=m,P=v,k=S,Z=_)):E>=w?(N=c,U=p,K=v,ce=_,c>=0?(x=h,A=l,L=u,I=f,O=m,P=g,k=S,Z=d):(x=l,A=h,L=f,I=u,O=g,P=m,k=d,Z=S)):(N=h,U=u,K=m,ce=S,h>=0?(x=l,A=c,L=f,I=p,O=g,P=v,k=d,Z=_):(x=c,A=l,L=p,I=f,O=v,P=g,k=_,Z=d)),N===0)return null;let G=x/N,ne=A/N,ae=1/N,ge=L-G*U,Se=I-ne*U,re=O-G*K,Me=P-ne*K,Ee=k-G*ce,Ae=Z-ne*ce,oe=Ee*Me-Ae*re,Le=ge*Ae-Se*Ee,He=re*Se-Me*ge;if(s){if(oe<0||Le<0||He<0)return null}else if((oe<0||Le<0||He<0)&&(oe>0||Le>0||He>0))return null;let Te=oe+Le+He;if(Te===0)return null;let be=ae*(oe*U+Le*K+He*ce);return(Te>0?be<0:be>0)?null:this.at(be/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jh=new Ut,Ps=new ro,ta=new Ns,eu=new V,na=new V,ia=new V,sa=new V,Mc=new V,ra=new V,tu=new V,oa=new V,ht=class extends _n{constructor(e=new Pt,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Mc.fromBufferAttribute(f,e),o?ra.addScaledVector(Mc,h):ra.addScaledVector(Mc.sub(t),h))}t.add(ra)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(ta.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(ta,eu)===null||Ps.origin.distanceToSquared(eu)>(e.far-e.near)**2))&&(jh.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,u.start),S=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,E=S;y<E;y+=3){let w=a.getX(y),x=a.getX(y+1),A=a.getX(y+2);s=aa(this,d,e,n,c,h,f,w,x,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=g,d=v;m<d;m+=3){let _=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=aa(this,o,e,n,c,h,f,_,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,E=S;y<E;y+=3){let w=y,x=y+1,A=y+2;s=aa(this,d,e,n,c,h,f,w,x,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=g,d=v;m<d;m+=3){let _=m,S=m+1,y=m+2;s=aa(this,o,e,n,c,h,f,_,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function mp(i,e,t,n,s,r,o,a){let l;if(e.side===Ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ys,a),l===null)return null;oa.copy(a),oa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:i}}function aa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,na),i.getVertexPosition(l,ia),i.getVertexPosition(c,sa);let h=mp(i,e,t,n,na,ia,sa,tu);if(h){let f=new V;cs.getBarycoord(tu,na,ia,sa,f),s&&(h.uv=cs.getInterpolatedAttribute(s,a,l,c,f,new Pe)),r&&(h.uv1=cs.getInterpolatedAttribute(r,a,l,c,f,new Pe)),o&&(h.normal=cs.getInterpolatedAttribute(o,a,l,c,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new V,materialIndex:0};cs.getNormal(na,ia,sa,p.normal),h.face=p,h.barycoord=f}return h}var yr=class extends Tn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=pn,h=pn,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=new Ns,gp=new Pe(.5,.5),la=new V,us=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],g=r[8],v=r[9],m=r[10],d=r[11],_=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,d-g,E-_).normalize(),s[1].setComponents(c+o,u+h,d+g,E+_).normalize(),s[2].setComponents(c+a,u+f,d+v,E+S).normalize(),s[3].setComponents(c-a,u-f,d-v,E-S).normalize(),n)s[4].setComponents(l,p,m,y).normalize(),s[5].setComponents(c-l,u-p,d-m,E-y).normalize();else if(s[4].setComponents(c-l,u-p,d-m,E-y).normalize(),t===jn)s[5].setComponents(c+l,u+p,d+m,E+y).normalize();else if(t===pr)s[5].setComponents(l,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=gp.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nu=new Ut,La=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(nu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var fs=class extends Wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Da=new V,Na=new V,iu=new Ut,Xr=new ro,ca=new Ns,Sc=new V,su=new V,Ua=class extends _n{constructor(e=new Pt,t=new fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Da.fromBufferAttribute(t,s-1),Na.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Da.distanceTo(Na);e.setAttribute("lineDistance",new xt(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;iu.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(iu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=u,m=g-1;v<m;v+=c){let d=h.getX(v),_=h.getX(v+1),S=ha(this,e,Xr,l,d,_,v);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(u),d=ha(this,e,Xr,l,v,m,g-1);d&&t.push(d)}}else{let u=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=u,m=g-1;v<m;v+=c){let d=ha(this,e,Xr,l,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=ha(this,e,Xr,l,g-1,u,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ha(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Da.fromBufferAttribute(a,s),Na.fromBufferAttribute(a,r),t.distanceSqToSegment(Da,Na,Sc,su)>n)return;Sc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sc);if(!(c<e.near||c>e.far))return{distance:c,point:su.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ru=new V,ou=new V,Us=class extends Ua{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ru.fromBufferAttribute(t,s),ou.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ru.distanceTo(ou);e.setAttribute("lineDistance",new xt(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oo=class extends Tn{constructor(e=[],t=Hs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xi=class extends Tn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends Tn{constructor(e,t,n=mi,s,r,o,a=pn,l=pn,c,h=Hi,f=1){if(h!==Hi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ao=class extends qi{constructor(e,t=mi,n=Hs,s,r,o=pn,a=pn,l,c=Hi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lo=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},di=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(f,2));function g(v,m,d,_,S,y,E,w,x,A,N){let L=y/x,I=E/A,U=y/2,O=E/2,P=w/2,K=x+1,k=A+1,Z=0,ce=0,G=new V;for(let ne=0;ne<k;ne++){let ae=ne*I-O;for(let ge=0;ge<K;ge++){let Se=ge*L-U;G[v]=Se*_,G[m]=ae*S,G[d]=P,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[d]=w>0?1:-1,h.push(G.x,G.y,G.z),f.push(ge/x),f.push(1-ne/A),Z+=1}}for(let ne=0;ne<A;ne++)for(let ae=0;ae<x;ae++){let ge=p+ae+K*ne,Se=p+ae+K*(ne+1),re=p+(ae+1)+K*(ne+1),Me=p+(ae+1)+K*ne;l.push(ge,Se,Me),l.push(Se,re,Me),ce+=6}a.addGroup(u,ce,N),u+=ce,p+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pn=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],g=0,v=[],m=n/2,d=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(p,3)),this.setAttribute("uv",new xt(u,2));function _(){let y=new V,E=new V,w=0,x=(t-e)/n;for(let A=0;A<=r;A++){let N=[],L=A/r,I=L*(t-e)+e;for(let U=0;U<=s;U++){let O=U/s,P=O*l+a,K=Math.sin(P),k=Math.cos(P);E.x=I*K,E.y=-L*n+m,E.z=I*k,f.push(E.x,E.y,E.z),y.set(K,x,k).normalize(),p.push(y.x,y.y,y.z),u.push(O,1-L),N.push(g++)}v.push(N)}for(let A=0;A<s;A++)for(let N=0;N<r;N++){let L=v[N][A],I=v[N+1][A],U=v[N+1][A+1],O=v[N][A+1];(e>0||N!==0)&&(h.push(L,I,O),w+=3),(t>0||N!==r-1)&&(h.push(I,U,O),w+=3)}c.addGroup(d,w,0),d+=w}function S(y){let E=g,w=new Pe,x=new V,A=0,N=y===!0?e:t,L=y===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*L,0),p.push(0,L,0),u.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let P=U/s*l+a,K=Math.cos(P),k=Math.sin(P);x.x=N*k,x.y=m*L,x.z=N*K,f.push(x.x,x.y,x.z),p.push(0,L,0),w.x=K*.5+.5,w.y=k*.5*L+.5,u.push(w.x,w.y),g++}for(let U=0;U<s;U++){let O=E+U,P=I+U;y===!0?h.push(P,P+1,O):h.push(P+1,P,O),A+=3}c.addGroup(d,A,y===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Pe:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new Ut;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ft(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ft(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fa=class extends Mr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var au=new V,lu=new V,bc=new fh,Tc=new fh,wc=new fh,ds=class extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(lu.subVectors(s[0],s[1]).add(s[0]),c=lu);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(au.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=au),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),bc.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,g,v,m),Tc.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,g,v,m),wc.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Tc.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),wc.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(bc.calc(l),Tc.calc(l),wc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function xp(i,e){let t=1-i;return t*t*e}function _p(i,e){return 2*(1-i)*i*e}function vp(i,e){return i*i*e}function Jr(i,e,t,n){return xp(i,e)+_p(i,t)+vp(i,n)}function yp(i,e){let t=1-i;return t*t*t*e}function Mp(i,e){let t=1-i;return 3*t*t*i*e}function Sp(i,e){return 3*(1-i)*i*i*e}function bp(i,e){return i*i*i*e}function Kr(i,e,t,n,s){return yp(i,e)+Mp(i,t)+Sp(i,n)+bp(i,s)}var co=class extends Hn{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,s.x,r.x,o.x,a.x),Kr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends Hn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,s.x,r.x,o.x,a.x),Kr(e,s.y,r.y,o.y,a.y),Kr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends Hn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends Hn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Hn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,s.x,r.x,o.x),Jr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends Hn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,s.x,r.x,o.x),Jr(e,s.y,r.y,o.y),Jr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(cu(a,l.x,c.x,h.x,f.x),cu(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},Ba=Object.freeze({__proto__:null,ArcCurve:Fa,CatmullRomCurve3:ds,CubicBezierCurve:co,CubicBezierCurve3:Oa,EllipseCurve:Mr,LineCurve:ho,LineCurve3:Sr,QuadraticBezierCurve:uo,QuadraticBezierCurve3:fo,SplineCurve:po}),za=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ba[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mo=class extends za{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ho(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new uo(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new co(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new po(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Mr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yi=class extends mo{constructor(e){super(e),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new mo().fromJSON(s))}return this}};function Tp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Cp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let p=t;p<s;p+=t){let u=i[p],g=i[p+1];u<a&&(a=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return go(r,o,t,a,l,c,0),o}function lf(i,e,t,n,s){let r;if(s===kp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=hu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=hu(o/n|0,i[o],i[o+1],r);return r&&br(r,r.next)&&(_o(r),r=r.next),r}function Fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(br(t,t.next)||Xt(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function go(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Np(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ap(i,n,s,r):wp(i)){e.push(l.i,i.i,c.i),_o(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ep(Fs(i),e),go(i,e,t,n,s,r,2)):o===2&&Rp(i,e,t,n,s,r):go(Fs(i),e,t,n,s,r,1);break}}}function wp(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=u&&qr(s,a,r,l,o,c,g.x,g.y)&&Xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ap(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Xt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,p=o.y,u=Math.min(a,l,c),g=Math.min(h,f,p),v=Math.max(a,l,c),m=Math.max(h,f,p),d=Pc(u,g,e,t,n),_=Pc(v,m,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=d&&y&&y.z<=_;){if(S.x>=u&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&qr(a,h,l,f,c,p,S.x,S.y)&&Xt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&qr(a,h,l,f,c,p,y.x,y.y)&&Xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=d;){if(S.x>=u&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&qr(a,h,l,f,c,p,S.x,S.y)&&Xt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=_;){if(y.x>=u&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&qr(a,h,l,f,c,p,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ep(i,e){let t=i;do{let n=t.prev,s=t.next.next;!br(n,s)&&hf(n,t,t.next,s)&&xo(n,s)&&xo(s,n)&&(e.push(n.i,t.i,s.i),_o(t),_o(t.next),t=i=s),t=t.next}while(t!==i);return Fs(t)}function Rp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Op(o,a)){let l=uf(o,a);o=Fs(o,o.next),l=Fs(l,l.next),go(o,e,t,n,s,r,0),go(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Cp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=lf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Fp(c))}s.sort(Ip);for(let r=0;r<s.length;r++)t=Pp(s[r],t);return t}function Ip(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Pp(i,e){let t=Lp(i,e);if(!t)return e;let n=uf(t,i);return Fs(n,n.next),Fs(t,t.next)}function Lp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(br(i,t))return t;do{if(br(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);xo(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Dp(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function Dp(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function Np(i,e,t,n){let s=i;do s.z===0&&(s.z=Pc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Up(s)}function Up(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Pc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Fp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function qr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&cf(i,e,t,n,s,r,o,a)}function Op(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Bp(i,e)&&(xo(i,e)&&xo(e,i)&&zp(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||br(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function br(i,e){return i.x===e.x&&i.y===e.y}function hf(i,e,t,n){let s=fa(Xt(i,e,t)),r=fa(Xt(i,e,n)),o=fa(Xt(t,n,i)),a=fa(Xt(t,n,e));return!!(s!==r&&o!==a||s===0&&ua(i,t,e)||r===0&&ua(i,n,e)||o===0&&ua(t,i,n)||a===0&&ua(t,e,n))}function ua(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fa(i){return i>0?1:i<0?-1:0}function Bp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xo(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function zp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function uf(i,e){let t=Lc(i.i,i.x,i.y),n=Lc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hu(i,e,t,n){let s=Lc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Dc=class{static triangulate(e,t,n=2){return Tp(e,t,n)}},bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];uu(e),fu(n,e);let o=e.length;t.forEach(uu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,fu(n,t[l]);let a=Dc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function fu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vo=class i extends Pt{constructor(e=new Yi([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Gp,S,y=!1,E,w,x,A;if(d){S=d.getSpacedPoints(h),y=!0,p=!1;let $=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(h,$),w=new V,x=new V,A=new V}p||(m=0,u=0,g=0,v=0);let N=a.extractPoints(c),L=N.shape,I=N.holes;if(!bi.isClockWise(L)){L=L.reverse();for(let $=0,ue=I.length;$<ue;$++){let me=I[$];bi.isClockWise(me)&&(I[$]=me.reverse())}}function O($){let me=10000000000000001e-36,_e=$[0];for(let xe=1;xe<=$.length;xe++){let Xe=xe%$.length,ve=$[Xe],we=ve.x-_e.x,Ge=ve.y-_e.y,ke=we*we+Ge*Ge,D=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(_e.x),Math.abs(_e.y)),Ve=me*D*D;if(ke<=Ve){$.splice(Xe,1),xe--;continue}_e=ve}}O(L),I.forEach(O);let P=I.length,K=L;for(let $=0;$<P;$++){let ue=I[$];L=L.concat(ue)}function k($,ue,me){return ue||ot("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ue,me)}let Z=L.length;function ce($,ue,me){let _e,xe,Xe,ve=$.x-ue.x,we=$.y-ue.y,Ge=me.x-$.x,ke=me.y-$.y,D=ve*ve+we*we,Ve=ve*ke-we*Ge;if(Math.abs(Ve)>Number.EPSILON){let Ne=Math.sqrt(D),Je=Math.sqrt(Ge*Ge+ke*ke),le=ue.x-we/Ne,it=ue.y+ve/Ne,ye=me.x-ke/Je,Ue=me.y+Ge/Je,C=((ye-le)*ke-(Ue-it)*Ge)/(ve*ke-we*Ge);_e=le+ve*C-$.x,xe=it+we*C-$.y;let M=_e*_e+xe*xe;if(M<=2)return new Pe(_e,xe);Xe=Math.sqrt(M/2)}else{let Ne=!1;ve>Number.EPSILON?Ge>Number.EPSILON&&(Ne=!0):ve<-Number.EPSILON?Ge<-Number.EPSILON&&(Ne=!0):Math.sign(we)===Math.sign(ke)&&(Ne=!0),Ne?(_e=-we,xe=ve,Xe=Math.sqrt(D)):(_e=ve,xe=we,Xe=Math.sqrt(D/2))}return new Pe(_e/Xe,xe/Xe)}let G=[];for(let $=0,ue=K.length,me=ue-1,_e=$+1;$<ue;$++,me++,_e++)me===ue&&(me=0),_e===ue&&(_e=0),G[$]=ce(K[$],K[me],K[_e]);let ne=[],ae,ge=G.concat();for(let $=0,ue=P;$<ue;$++){let me=I[$];ae=[];for(let _e=0,xe=me.length,Xe=xe-1,ve=_e+1;_e<xe;_e++,Xe++,ve++)Xe===xe&&(Xe=0),ve===xe&&(ve=0),ae[_e]=ce(me[_e],me[Xe],me[ve]);ne.push(ae),ge=ge.concat(ae)}let Se;if(m===0)Se=bi.triangulateShape(K,I);else{let $=[],ue=[];for(let me=0;me<m;me++){let _e=me/m,xe=u*Math.cos(_e*Math.PI/2),Xe=g*Math.sin(_e*Math.PI/2)+v;for(let ve=0,we=K.length;ve<we;ve++){let Ge=k(K[ve],G[ve],Xe);Le(Ge.x,Ge.y,-xe),_e===0&&$.push(Ge)}for(let ve=0,we=P;ve<we;ve++){let Ge=I[ve];ae=ne[ve];let ke=[];for(let D=0,Ve=Ge.length;D<Ve;D++){let Ne=k(Ge[D],ae[D],Xe);Le(Ne.x,Ne.y,-xe),_e===0&&ke.push(Ne)}_e===0&&ue.push(ke)}}Se=bi.triangulateShape($,ue)}let re=Se.length,Me=g+v;for(let $=0;$<Z;$++){let ue=p?k(L[$],ge[$],Me):L[$];y?(x.copy(E.normals[0]).multiplyScalar(ue.x),w.copy(E.binormals[0]).multiplyScalar(ue.y),A.copy(S[0]).add(x).add(w),Le(A.x,A.y,A.z)):Le(ue.x,ue.y,0)}for(let $=1;$<=h;$++)for(let ue=0;ue<Z;ue++){let me=p?k(L[ue],ge[ue],Me):L[ue];y?(x.copy(E.normals[$]).multiplyScalar(me.x),w.copy(E.binormals[$]).multiplyScalar(me.y),A.copy(S[$]).add(x).add(w),Le(A.x,A.y,A.z)):Le(me.x,me.y,f/h*$)}for(let $=m-1;$>=0;$--){let ue=$/m,me=u*Math.cos(ue*Math.PI/2),_e=g*Math.sin(ue*Math.PI/2)+v;for(let xe=0,Xe=K.length;xe<Xe;xe++){let ve=k(K[xe],G[xe],_e);Le(ve.x,ve.y,f+me)}for(let xe=0,Xe=I.length;xe<Xe;xe++){let ve=I[xe];ae=ne[xe];for(let we=0,Ge=ve.length;we<Ge;we++){let ke=k(ve[we],ae[we],_e);y?Le(ke.x,ke.y+S[h-1].y,S[h-1].x+me):Le(ke.x,ke.y,f+me)}}}Ee(),Ae();function Ee(){let $=s.length/3;if(p){let ue=0,me=Z*ue;for(let _e=0;_e<re;_e++){let xe=Se[_e];He(xe[2]+me,xe[1]+me,xe[0]+me)}ue=h+m*2,me=Z*ue;for(let _e=0;_e<re;_e++){let xe=Se[_e];He(xe[0]+me,xe[1]+me,xe[2]+me)}}else{for(let ue=0;ue<re;ue++){let me=Se[ue];He(me[2],me[1],me[0])}for(let ue=0;ue<re;ue++){let me=Se[ue];He(me[0]+Z*h,me[1]+Z*h,me[2]+Z*h)}}n.addGroup($,s.length/3-$,0)}function Ae(){let $=s.length/3,ue=0;oe(K,ue),ue+=K.length;for(let me=0,_e=I.length;me<_e;me++){let xe=I[me];oe(xe,ue),ue+=xe.length}n.addGroup($,s.length/3-$,1)}function oe($,ue){let me=$.length;for(;--me>=0;){let _e=me,xe=me-1;xe<0&&(xe=$.length-1);for(let Xe=0,ve=h+m*2;Xe<ve;Xe++){let we=Z*Xe,Ge=Z*(Xe+1),ke=ue+_e+we,D=ue+xe+we,Ve=ue+xe+Ge,Ne=ue+_e+Ge;Te(ke,D,Ve,Ne)}}}function Le($,ue,me){l.push($),l.push(ue),l.push(me)}function He($,ue,me){be($),be(ue),be(me);let _e=s.length/3,xe=_.generateTopUV(n,s,_e-3,_e-2,_e-1);ze(xe[0]),ze(xe[1]),ze(xe[2])}function Te($,ue,me,_e){be($),be(ue),be(_e),be(ue),be(me),be(_e);let xe=s.length/3,Xe=_.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);ze(Xe[0]),ze(Xe[1]),ze(Xe[3]),ze(Xe[1]),ze(Xe[2]),ze(Xe[3])}function be($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function ze($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ba[s.type]().fromJSON(s)),new i(n,e.options)}},Gp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Pe(r,o),new Pe(a,l),new Pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],p=e[s*3],u=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Pe(o,1-l),new Pe(c,1-f),new Pe(p,1-g),new Pe(v,1-d)]:[new Pe(a,1-l),new Pe(h,1-f),new Pe(u,1-g),new Pe(m,1-d)]}};function Vp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ps=class i extends Pt{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new V,p=new Pe,u=new V,g=new V,v=new V,m=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,u.x=d*1,u.y=-m,u.z=d*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let _=0;_<=t;_++){let S=n+_*h*s,y=Math.sin(S),E=Math.cos(S);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*y,f.y=e[w].y,f.z=e[w].x*E,o.push(f.x,f.y,f.z),p.x=_/t,p.y=w/(e.length-1),a.push(p.x,p.y);let x=l[3*w+0]*y,A=l[3*w+1],N=l[3*w+0]*E;c.push(x,A,N)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let y=S+_*e.length,E=y,w=y+e.length,x=y+e.length+1,A=y+1;r.push(E,w,A),r.push(x,A,w)}this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("uv",new xt(a,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var an=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,p=t/l,u=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let _=d*p-o;for(let S=0;S<c;S++){let y=S*f-r;g.push(y,-_,0),v.push(0,0,1),m.push(S/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let S=_+c*d,y=_+c*(d+1),E=_+1+c*(d+1),w=_+1+c*d;u.push(S,y,w),u.push(y,E,w)}this.setIndex(u),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var yo=class i extends Pt{constructor(e=new Yi([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(r,3)),this.setAttribute("uv",new xt(o,2));function c(h){let f=s.length/3,p=h.extractPoints(t),u=p.shape,g=p.holes;bi.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,d=g.length;m<d;m++){let _=g[m];bi.isClockWise(_)===!0&&(g[m]=_.reverse())}let v=bi.triangulateShape(u,g);for(let m=0,d=g.length;m<d;m++){let _=g[m];u=u.concat(_)}for(let m=0,d=u.length;m<d;m++){let _=u[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,d=v.length;m<d;m++){let _=v[m],S=_[0]+f,y=_[1]+f,E=_[2]+f;n.push(S,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Hp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Hp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Os=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,p=new V,u=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let _=[],S=d/n,y=o+S*a,E=e*Math.cos(y),w=Math.sqrt(e*e-E*E),x=0;d===0&&o===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let N=A/t,L=s+N*r;f.x=-w*Math.cos(L),f.y=E,f.z=w*Math.sin(L),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(N+x,1-S),_.push(c++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let S=h[d][_+1],y=h[d][_],E=h[d+1][_],w=h[d+1][_+1];(d!==0||o>0)&&u.push(S,y,w),(d!==n-1||l<Math.PI)&&u.push(y,E,w)}this.setIndex(u),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wn=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],p=new V,u=new V,g=new V;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let d=0;d<=s;d++){let _=d/s*r;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),p.x=e*Math.cos(_),p.y=e*Math.sin(_),g.subVectors(u,p).normalize(),h.push(g.x,g.y,g.z),f.push(d/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let d=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(d,_,y),l.push(_,S,y)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Bs=class i extends Pt{constructor(e=new fo(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Pe,h=new V,f=[],p=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(p,3)),this.setAttribute("uv",new xt(u,2));function v(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),_(),d()}function m(S){h=e.getPointAt(S/t,h);let y=o.normals[S],E=o.binormals[S];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,A=Math.sin(x),N=-Math.cos(x);l.x=N*y.x+A*E.x,l.y=N*y.y+A*E.y,l.z=N*y.z+A*E.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let E=(s+1)*(S-1)+(y-1),w=(s+1)*S+(y-1),x=(s+1)*S+y,A=(s+1)*(S-1)+y;g.push(E,w,A),g.push(w,x,A)}}function _(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)c.x=S/t,c.y=y/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(du(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(du(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=qs(i[t]);for(let s in n)e[s]=n[s]}return e}function du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var ff={clone:qs,merge:wn},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=Wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ka=class extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ms=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ga=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ha=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cc:r=e,a=2*t-n;break;case Ic:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:o=e,l=2*n-t;break;case Ic:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,d=-p*m+2*p*v-p*g,_=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,S=(-1-u)*m+(1.5+u)*v+.5*g,y=u*m-u*v;for(let E=0;E!==a;++E)r[E]=d*o[h+E]+_*o[c+E]+S*o[l+E]+y*o[f+E];return r}},Wa=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},Xa=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qa=class extends gs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let p=a*2,u=e-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],d=u*p+g*2,_=f[d],S=f[d+1],y=e*p+g*2,E=h[y],w=h[y+1],x=Zp(n,t,_,E,s);r[g]=df(x,v,S,w,m)}return r}};function df(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Zp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=df(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Yp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),da(e.settings)&&(n.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case Ra:t=this.InterpolantFactoryMethodLinear;break;case ga:t=this.InterpolantFactoryMethodSmooth;break;case Ec:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return ga;case this.InterpolantFactoryMethodBezier:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;da(this.settings)&&(pu(this.settings.inTangents,e),pu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;da(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Nd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ga,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,p=f-n,u=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[p+g]||v!==t[u+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let u=0;u!==n;++u)t[p+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Ra;var xs=class extends Xn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=$r;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="color";var Za=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="number";var Ja=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ei.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Xn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=$r;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="vector";var _a={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $a=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new $a,Tr=class{constructor(e){this.manager=e!==void 0?e:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=new WeakMap,Qa=class extends Tr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_a.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=cr.get(o);f===void 0&&(f=[],cr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=mr("img");function l(){h(),t&&t(this);let f=cr.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}cr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),_a.remove(`image:${e}`);let p=cr.get(this)||[];for(let u=0;u<p.length;u++){let g=p[u];g.onError&&g.onError(f)}cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_a.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var wr=class extends Tr{constructor(e){super(e)}load(e,t,n,s){let r=new Tn,o=new Qa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},So=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zs=class extends So{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ac=new Ut,xu=new V,_u=new V,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(xu),_u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_u),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ac,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pa=new V,ma=new ei,Mi=new V,ks=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pa,ma,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(pa,ma,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new V,vu=new Pe,yu=new Pe,Cn=class extends ks{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,vu,yu),t.subVectors(yu,vu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zi=class extends ks{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nc=class extends ja{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends So{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Nc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hr=-90,ur=1,Ar=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(hr,ur,e,t);s.layers=this.layers,this.add(s);let r=new Cn(hr,ur,e,t);r.layers=this.layers,this.add(r);let o=new Cn(hr,ur,e,t);o.layers=this.layers,this.add(o);let a=new Cn(hr,ur,e,t);a.layers=this.layers,this.add(a);let l=new Cn(hr,ur,e,t);l.layers=this.layers,this.add(l);let c=new Cn(hr,ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,p,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},el=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",Jp=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Kp="[^"+ph.replace("\\.","")+"]",$p=/((?:WC+[\/:])*)/.source.replace("WC",mh),Qp=/(WCOD+)?/.source.replace("WCOD",Kp),jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),tm=new RegExp("^"+$p+Qp+jp+em+"$"),nm=["material","materials","bones","map"],Uc=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jp,"")}static parseTrackName(e){let t=tm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Uc;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var Fc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function gh(i,e,t,n){let s=im(n);switch(t){case th:return i*e;case ih:return i*e/s.components*s.byteLength;case ol:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case al:return i*e*2/s.components*s.byteLength;case nh:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case ll:return i*e*4/s.components*s.byteLength;case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:case fl:return Math.max(i,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(e,8)/2;case dl:case pl:case gl:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ml:case Co:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Io:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function im(i){switch(i){case Fn:case $c:return{byteLength:1,components:1};case Ir:case Qc:case Yn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case mi:case il:case gi:return{byteLength:4,components:1};case jc:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ff(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function um(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let v=f[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,c0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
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
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform float backgroundBlurriness;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define TOON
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
}`,Bg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:fm,alphahash_pars_fragment:dm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:_m,aomap_pars_fragment:vm,batching_pars_vertex:ym,batching_vertex:Mm,begin_vertex:Sm,beginnormal_vertex:bm,bsdfs:Tm,iridescence_fragment:wm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Im,color_fragment:Pm,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Nm,common:Um,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Om,displacementmap_vertex:Bm,emissivemap_fragment:zm,emissivemap_pars_fragment:km,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Hm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:i0,envmap_vertex:Ym,fog_vertex:Zm,fog_pars_vertex:Jm,fog_fragment:Km,fog_pars_fragment:$m,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:jm,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:o0,lights_phong_pars_fragment:a0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:f0,lightprobes_pars_fragment:d0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:x0,map_fragment:_0,map_pars_fragment:v0,map_particle_fragment:y0,map_particle_pars_fragment:M0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:b0,morphinstance_vertex:T0,morphcolor_vertex:w0,morphnormal_vertex:A0,morphtarget_pars_vertex:E0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:I0,normal_pars_fragment:P0,normal_pars_vertex:L0,normal_vertex:D0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:B0,opaque_fragment:z0,packing:k0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:H0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:Z0,shadowmap_vertex:J0,shadowmask_pars_fragment:K0,skinbase_vertex:$0,skinning_pars_vertex:Q0,skinning_vertex:j0,skinnormal_vertex:eg,specularmap_fragment:tg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:og,uv_pars_fragment:ag,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:ug,background_frag:fg,backgroundCube_vert:dg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:xg,depth_frag:_g,distance_vert:vg,distance_frag:yg,equirect_vert:Mg,equirect_frag:Sg,linedashed_vert:bg,linedashed_frag:Tg,meshbasic_vert:wg,meshbasic_frag:Ag,meshlambert_vert:Eg,meshlambert_frag:Rg,meshmatcap_vert:Cg,meshmatcap_frag:Ig,meshnormal_vert:Pg,meshnormal_frag:Lg,meshphong_vert:Dg,meshphong_frag:Ng,meshphysical_vert:Ug,meshphysical_frag:Fg,meshtoon_vert:Og,meshtoon_frag:Bg,points_vert:zg,points_frag:kg,shadow_vert:Gg,shadow_frag:Vg,sprite_vert:Hg,sprite_frag:Wg},qe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ei={basic:{uniforms:wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:wn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:wn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new je(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:wn([qe.points,qe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:wn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:wn([qe.common,qe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:wn([qe.sprite,qe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:wn([qe.common,qe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:wn([qe.lights,qe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ei.physical={uniforms:wn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var kl={r:0,b:0,g:0},Xg=new Ut,Of=new lt;Of.set(-1,0,0,0,1,0,0,0,1);function qg(i,e,t,n,s,r){let o=new je(0),a=s===!0?0:1,l,c,h=null,f=0,p=null;function u(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let y=_.backgroundBlurriness>0;S=e.get(S,y)}return S}function g(_){let S=!1,y=u(_);y===null?m(o,a):y&&y.isColor&&(m(y,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,S){let y=u(S);y&&y.isCubeTexture?(c===void 0&&(c=new ht(new di(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:qs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Of),c.material.toneMapped=yt.getTransfer(y.colorSpace)!==Et,(h!==y||f!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ht(new an(2,2),new mn({name:"BackgroundMaterial",uniforms:qs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=yt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,S){_.getRGB(kl,dh(i)),t.buffers.color.setClear(kl.r,kl.g,kl.b,S,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:g,addToRenderList:v,dispose:d}}function Yg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(I,U,O,P,K){let k=!1,Z=f(I,P,O,U);r!==Z&&(r=Z,c(r.object)),k=u(I,P,O,K),k&&g(I,P,O,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(I,U,O,P),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,U,O,P){let K=P.wireframe===!0,k=n[U.id];k===void 0&&(k={},n[U.id]=k);let Z=I.isInstancedMesh===!0?I.id:0,ce=k[Z];ce===void 0&&(ce={},k[Z]=ce);let G=ce[O.id];G===void 0&&(G={},ce[O.id]=G);let ne=G[K];return ne===void 0&&(ne=p(l()),G[K]=ne),ne}function p(I){let U=[],O=[],P=[];for(let K=0;K<t;K++)U[K]=0,O[K]=0,P[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:P,object:I,attributes:{},index:null}}function u(I,U,O,P){let K=r.attributes,k=U.attributes,Z=0,ce=O.getAttributes();for(let G in ce)if(ce[G].location>=0){let ae=K[G],ge=k[G];if(ge===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),ae===void 0||ae.attribute!==ge||ge&&ae.data!==ge.data)return!0;Z++}return r.attributesNum!==Z||r.index!==P}function g(I,U,O,P){let K={},k=U.attributes,Z=0,ce=O.getAttributes();for(let G in ce)if(ce[G].location>=0){let ae=k[G];ae===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor));let ge={};ge.attribute=ae,ae&&ae.data&&(ge.data=ae.data),K[G]=ge,Z++}r.attributes=K,r.attributesNum=Z,r.index=P}function v(){let I=r.newAttributes;for(let U=0,O=I.length;U<O;U++)I[U]=0}function m(I){d(I,0)}function d(I,U){let O=r.newAttributes,P=r.enabledAttributes,K=r.attributeDivisors;O[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),K[I]!==U&&(i.vertexAttribDivisor(I,U),K[I]=U)}function _(){let I=r.newAttributes,U=r.enabledAttributes;for(let O=0,P=U.length;O<P;O++)U[O]!==I[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function S(I,U,O,P,K,k,Z){Z===!0?i.vertexAttribIPointer(I,U,O,K,k):i.vertexAttribPointer(I,U,O,P,K,k)}function y(I,U,O,P){v();let K=P.attributes,k=O.getAttributes(),Z=U.defaultAttributeValues;for(let ce in k){let G=k[ce];if(G.location>=0){let ne=K[ce];if(ne===void 0&&(ce==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),ce==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor)),ne!==void 0){let ae=ne.normalized,ge=ne.itemSize,Se=e.get(ne);if(Se===void 0)continue;let re=Se.buffer,Me=Se.type,Ee=Se.bytesPerElement,Ae=Me===i.INT||Me===i.UNSIGNED_INT||ne.gpuType===il;if(ne.isInterleavedBufferAttribute){let oe=ne.data,Le=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,He=ne.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Te=0;Te<G.locationSize;Te++)d(G.location+Te,oe.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Te=0;Te<G.locationSize;Te++)m(G.location+Te);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Te=0;Te<G.locationSize;Te++)S(G.location+Te,ge/G.locationSize,Me,ae,Le*Ee,(He+ge/G.locationSize*Te)*Ee,Ae)}else{if(ne.isInstancedBufferAttribute){for(let oe=0;oe<G.locationSize;oe++)d(G.location+oe,ne.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let oe=0;oe<G.locationSize;oe++)m(G.location+oe);i.bindBuffer(i.ARRAY_BUFFER,re);for(let oe=0;oe<G.locationSize;oe++)S(G.location+oe,ge/G.locationSize,Me,ae,ge*Ee,ge/G.locationSize*oe*Ee,Ae)}}else if(Z!==void 0){let ae=Z[ce];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(G.location,ae);break;case 3:i.vertexAttrib3fv(G.location,ae);break;case 4:i.vertexAttrib4fv(G.location,ae);break;default:i.vertexAttrib1fv(G.location,ae)}}}}_()}function E(){N();for(let I in n){let U=n[I];for(let O in U){let P=U[O];for(let K in P){let k=P[K];for(let Z in k)h(k[Z].object),delete k[Z];delete P[K]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let O in U){let P=U[O];for(let K in P){let k=P[K];for(let Z in k)h(k[Z].object),delete k[Z];delete P[K]}}delete n[I.id]}function x(I){for(let U in n){let O=n[U];for(let P in O){let K=O[P];if(K[I.id]===void 0)continue;let k=K[I.id];for(let Z in k)h(k[Z].object),delete k[Z];delete K[I.id]}}}function A(I){for(let U in n){let O=n[U],P=I.isInstancedMesh===!0?I.id:0,K=O[P];if(K!==void 0){for(let k in K){let Z=K[k];for(let ce in Z)h(Z[ce].object),delete Z[ce];delete K[k]}delete O[P],Object.keys(O).length===0&&delete n[U]}}}function N(){L(),o=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Zg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Jg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Fn&&x!==gi&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:w}}function Kg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Rn,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||s;return s=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,S=_*4,y=d.clippingState||null;l.value=y,y=h(g,p,S,u);for(let E=0;E!==S;++E)y[E]=t[E];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,p,u,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=u+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,y=u;S!==v;++S,y+=4)o.copy(f[S]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var No=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Gs});r.uniforms.tEquirect.value=t;let o=new ht(s,r),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=In),new Ar(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mf=256,$g=3,Qg=20,Bf=256,zf=16,jg=3,ex=new V,tx=new je,Vl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new ht(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ex}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(tx));let m=new Ar(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mf,hh(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===Cr?this._setSize(e.image.length===0?mf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gf(e,!1,!1),n=Math.log2(e)-$g;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hs||e.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nx(),this._integrationMaterial=ix());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-jg)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Bf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function gf(i,e,t){return new No(i,{minFilter:qn,generateMipmaps:e,type:Yn,colorSpace:Qr,depthBuffer:t})}function Uo(i,e,t){return new mn({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Ln,blending:Gs,depthTest:!1,depthWrite:!1})}function nx(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function ix(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zf}},`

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
	`)}function sx(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qg}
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
	`)}function xf(){return Uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(){return Uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Ms||u===tl)if(e.has(p)){let g=e.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let v=new No(g.height);return v.fromEquirectangularTexture(i,p),e.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,g=u===Ms||u===tl,v=u===Hs||u===Cr;if(g||v){let m=t.get(p),d=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return n===null&&(n=new Vl(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{let _=p.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Vl(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,u){return u===Ms?p.mapping=Hs:u===tl&&(p.mapping=Cr),p}function l(p){let u=0,g=6;for(let v=0;v<g;v++)p[v]!==void 0&&u++;return u===g}function c(p){let u=p.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ox(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ds("WebGLRenderer: "+n+" extension not supported."),s}}}function ax(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?so:io,y=new S(Math.ceil(_/3)*6,1),E=y.array;if(v!==null){let x=v.array;d=v.version;for(let A=0,N=0;A<_;A+=3){let L=x[A+0],I=x[A+1],U=x[A+2];E[N++]=L,E[N++]=I,E[N++]=I,E[N++]=U,E[N++]=U,E[N++]=L}}else{d=m.version;for(let x=0,A=0;x<_;x+=3){let N=x+0,L=x+1,I=x+2;E[A++]=N,E[A++]=L,E[A++]=L,E[A++]=I,E[A++]=I,E[A++]=N}}y.version=d;let w=r.get(g);w&&e.remove(w),r.set(g,y)}function p(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function lx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,u){u!==0&&(i.drawElementsInstanced(n,p,r,f*o,u),t.update(p,n,u))}function h(f,p,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let v=0;for(let m=0;m<u;m++)v+=p[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hx(i,e,t){let n=new WeakMap,s=new Lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==f){let N=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",N)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;u===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=a.attributes.position.count*S,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*E*4*f),x=new eo(w,y,E,f);x.type=gi,x.needsUpdate=!0;let A=S*4;for(let L=0;L<f;L++){let I=m[L],U=d[L],O=_[L],P=y*E*4*L;for(let K=0;K<I.count;K++){let k=K*A;u===!0&&(s.fromBufferAttribute(I,K),w[P+k+0]=s.x,w[P+k+1]=s.y,w[P+k+2]=s.z,w[P+k+3]=0),g===!0&&(s.fromBufferAttribute(U,K),w[P+k+4]=s.x,w[P+k+5]=s.y,w[P+k+6]=s.z,w[P+k+7]=0),v===!0&&(s.fromBufferAttribute(O,K),w[P+k+8]=s.x,w[P+k+9]=s.y,w[P+k+10]=s.z,w[P+k+11]=O.itemSize===4?s.w:1)}}p={count:f,texture:x,size:new Pe(y,E)},n.set(a,p),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function ux(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,p=e.get(c,f);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var fx={[Hc]:"LINEAR_TONE_MAPPING",[Wc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[qc]:"ACES_FILMIC_TONE_MAPPING",[Zc]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function dx(i,e,t,n,s,r){let o=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Pt;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let f=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ht(h,f),u=new Zi(-1,1,1,-1,0,1),g=null,v=null,m=!1,d,_=null,S=[],y=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let x=0;x<S.length;x++){let A=S[x];A.setSize&&A.setSize(E,w)}},this.setEffects=function(E){S=E,y=S.length>0&&S[0].isRenderPass===!0;let w=o.width,x=o.height;S.length>0&&a===null&&(a=new xn(w,x,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(w,x,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(N=>N.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new qi(w,x),r===!0&&(c.format=Ji,c.type=Ws)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let N=0;N<S.length;N++){let L=S[N];L.setSize&&L.setSize(w,x),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,w){if(m||E.toneMapping===wi&&S.length===0)return!1;if(_=w,w!==null){let x=w.width,A=w.height;(o.width!==x||o.height!==A)&&this.setSize(x,A)}return y===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=wi,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=d,m=!0;let x=o,A=a;for(let N=0;N<S.length;N++){let L=S[N];L.enabled!==!1&&(L.render(E,A,x,w),L.needsSwap!==!1&&(x=A,A=A===a?l:a))}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,f.defines={},yt.getTransfer(g)===Et&&(f.defines.SRGB_TRANSFER="");let N=fx[v];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(_),E.render(p,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var kf=new Tn,Gf=new qi(1,1),Vf=new ao(1),Hf=new eo,Wf=new Pa,Xf=new oo,vf=[],yf=[],Mf=new Float32Array(16),Sf=new Float32Array(9),bf=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wl(i,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function _x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),hn(t,n)}}function vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Sf.set(n),i.uniformMatrix3fv(this.addr,!1,Sf),hn(t,n)}}function yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),hn(t,n)}}function Mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function Xl(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(Gf):r=kf,t.setTexture2D(e||r,s)}function Ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wf,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(Vf):r=Xf,t.setTextureCube(e||r,s)}function Lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hf,s)}function Dx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return _x;case 35675:return vx;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return bx;case 35669:case 35673:return Tx;case 5125:return wx;case 36294:return Ax;case 36295:return Ex;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Lx}}function Nx(i,e){i.uniform1fv(this.addr,e)}function Ux(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function Fx(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ox(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function Bx(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zx(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kx(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gx(i,e){i.uniform1iv(this.addr,e)}function Vx(i,e){i.uniform2iv(this.addr,e)}function Hx(i,e){i.uniform3iv(this.addr,e)}function Wx(i,e){i.uniform4iv(this.addr,e)}function Xx(i,e){i.uniform1uiv(this.addr,e)}function qx(i,e){i.uniform2uiv(this.addr,e)}function Yx(i,e){i.uniform3uiv(this.addr,e)}function Zx(i,e){i.uniform4uiv(this.addr,e)}function Jx(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xl(Gf):o=kf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Kx(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wf,r[o])}function $x(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xl(Vf):o=Xf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Qx(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hf,r[o])}function jx(i){switch(i){case 5126:return Nx;case 35664:return Ux;case 35665:return Fx;case 35666:return Ox;case 35674:return Bx;case 35675:return zx;case 35676:return kx;case 5124:case 35670:return Gx;case 35667:case 35671:return Vx;case 35668:case 35672:return Hx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Qx}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dx(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jx(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Tf(i,e){i.seq.push(e),i.map[e.id]=e}function e_(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tf(t,c===void 0?new vh(a,i,e):new yh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Mh(a),Tf(t,f)),t=f}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);e_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var t_=37297,n_=0;function i_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Af=new lt;function s_(i){yt._getMatrix(Af,yt.workingColorSpace,i);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ef(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+i_(i.getShaderSource(e),a)}else return r}function r_(i,e){let t=s_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o_={[Hc]:"Linear",[Wc]:"Reinhard",[Xc]:"Cineon",[qc]:"ACESFilmic",[Zc]:"AgX",[Jc]:"Neutral",[Yc]:"Custom"};function a_(i,e){let t=o_[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gl=new V;function l_(){yt.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),e=Gl.y.toFixed(4),t=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function h_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Do(i){return i!==""}function Rf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(f_,d_)}function d_(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sh(t)}var p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(p_,m_)}function m_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var g_={[bo]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function x_(i){return g_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var __={[Cr]:"ENVMAP_MODE_REFRACTION"};function v_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":__[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y_={[Vc]:"ENVMAP_BLENDING_MULTIPLY",[Vu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function M_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":y_[i.combine]||"ENVMAP_BLENDING_NONE"}function S_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=x_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v_(t),f=M_(t),p=c_(t),u=h_(r),g=s.createProgram(),v,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Do).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Do).join(`
`),m.length>0&&(m+=`
`)):(v=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),m=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?pt.tonemapping_pars_fragment:"",t.toneMapping!==wi?a_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,r_("linearToOutputTexel",t.outputColorSpace),l_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),o=Sh(o),o=Rf(o,t),o=Cf(o,t),a=Sh(a),a=Rf(a,t),a=Cf(a,t),o=If(o),a=If(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=d+v+o,S=d+m+a,y=wf(s,s.VERTEX_SHADER,_),E=wf(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(L){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(E)||"",P=I.trim(),K=U.trim(),k=O.trim(),Z=!0,ce=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,E);else{let G=Ef(s,y,"vertex"),ne=Ef(s,E,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+G+`
`+ne)}else P!==""?et("WebGLProgram: Program Info Log:",P):(K===""||k==="")&&(ce=!1);ce&&(L.diagnostics={runnable:Z,programLog:P,vertexShader:{log:K,prefix:v},fragmentShader:{log:k,prefix:m}})}s.deleteShader(y),s.deleteShader(E),x=new Pr(s,g),A=u_(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,t_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var b_=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Th(e),t.set(e,n)),n}},Th=class{constructor(e){this.id=b_++,this.code=e,this.usedTimes=0}};function T_(i){return i===Ss||i===Co||i===Io}function w_(i,e,t,n,s,r){let o=new to,a=new bh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,A,N,L,I,U){let O=L.fog,P=I.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=e.get(x.envMap||K,k),ce=p[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&et("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ae=ne!==void 0?ne.length:0,ge=0;P.morphAttributes.position!==void 0&&(ge=1),P.morphAttributes.normal!==void 0&&(ge=2),P.morphAttributes.color!==void 0&&(ge=3);let Se,re,Me,Ee;if(ce){let q=Ei[ce];Se=q.vertexShader,re=q.fragmentShader}else{Se=x.vertexShader,re=x.fragmentShader;let q=a.getVertexShaderStage(x),De=a.getFragmentShaderStage(x);a.update(x,q,De),Me=q.id,Ee=De.id}let Ae=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Le=I.isInstancedMesh===!0,He=I.isBatchedMesh===!0,Te=!!x.map,be=!!x.matcap,ze=!!Z,$=ze&&Z.isPMREMTexture===!0,ue=!!x.aoMap,me=!!x.lightMap,_e=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,Xe=!!x.displacementMap,ve=!!x.emissiveMap,we=!!x.metalnessMap,Ge=!!x.roughnessMap,ke=x.anisotropy>0,D=x.clearcoat>0,Ve=x.diffuseRoughness>0,Ne=x.dispersion>0,Je=x.retroreflectivity>0,le=x.iridescence>0,it=x.sheen>0,ye=x.transmission>0,Ue=ke&&!!x.anisotropyMap,C=D&&!!x.clearcoatMap,M=D&&!!x.clearcoatNormalMap,ee=D&&!!x.clearcoatRoughnessMap,B=Ve&&!!x.diffuseRoughnessMap,z=le&&!!x.iridescenceMap,he=le&&!!x.iridescenceThicknessMap,se=it&&!!x.sheenColorMap,j=it&&!!x.sheenRoughnessMap,ie=!!x.specularMap,F=!!x.specularColorMap,T=!!x.specularIntensityMap,W=ye&&!!x.transmissionMap,R=ye&&!!x.thicknessMap,J=!!x.gradientMap,Q=!!x.alphaMap,te=x.alphaTest>0,de=!!x.alphaHash,Ie=!!x.extensions,pe=wi;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(pe=i.toneMapping);let Ze=$?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,$e={shaderID:ce,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:re,defines:x.defines,customVertexShaderID:Me,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:He,batchingColor:He&&I._colorsTexture!==null,instancing:Le,instancingColor:Le&&I.instanceColor!==null,instancingMorph:Le&&I.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Te,matcap:be,envMap:ze,envMapMode:ze&&Z.mapping,envMapPMREM:$,envMapMaxLod:$?Ze.length-1:null,envMapSize:$?Ze[0].width:null,aoMap:ue,lightMap:me,bumpMap:_e,normalMap:xe,displacementMap:Xe,emissiveMap:ve,normalMapObjectSpace:xe&&x.normalMapType===qu,normalMapTangentSpace:xe&&x.normalMapType===zl,packedNormalMap:xe&&x.normalMapType===zl&&T_(x.normalMap.format),metalnessMap:we,roughnessMap:Ge,anisotropy:ke,anisotropyMap:Ue,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:ee,diffuseRoughness:Ve,diffuseRoughnessMap:B,dispersion:Ne,retroreflection:Je,iridescence:le,iridescenceMap:z,iridescenceThicknessMap:he,sheen:it,sheenColorMap:se,sheenRoughnessMap:j,specularMap:ie,specularColorMap:F,specularIntensityMap:T,transmission:ye,transmissionMap:W,thicknessMap:R,gradientMap:J,opaque:x.transparent===!1&&x.blending===Rr&&x.alphaToCoverage===!1,alphaMap:Q,alphaTest:te,alphaHash:de,combine:x.combine,mapUv:Te&&u(x.map.channel),aoMapUv:ue&&u(x.aoMap.channel),lightMapUv:me&&u(x.lightMap.channel),bumpMapUv:_e&&u(x.bumpMap.channel),normalMapUv:xe&&u(x.normalMap.channel),displacementMapUv:Xe&&u(x.displacementMap.channel),emissiveMapUv:ve&&u(x.emissiveMap.channel),metalnessMapUv:we&&u(x.metalnessMap.channel),roughnessMapUv:Ge&&u(x.roughnessMap.channel),anisotropyMapUv:Ue&&u(x.anisotropyMap.channel),clearcoatMapUv:C&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:z&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:se&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&u(x.sheenRoughnessMap.channel),specularMapUv:ie&&u(x.specularMap.channel),specularColorMapUv:F&&u(x.specularColorMap.channel),specularIntensityMapUv:T&&u(x.specularIntensityMap.channel),transmissionMapUv:W&&u(x.transmissionMap.channel),thicknessMapUv:R&&u(x.thicknessMap.channel),alphaMapUv:Q&&u(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(xe||ke),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Te||Q),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ge,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:U.filter(q=>q.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Te&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Un,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ie&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&x.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function v(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)A.push(N),A.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(A,x),d(A,x),A.push(i.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function d(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let A=p[x.type],N;if(A){let L=Ei[A];N=ff.clone(L.uniforms)}else N=x.uniforms;return N}function S(x,A){let N=h.get(A);return N!==void 0?++N.usedTimes:(N=new S_(i,A,x,s),c.push(N),h.set(A,N)),N}function y(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:w}}function A_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Lf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Df(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,g,v,m,d){let _=i[e];return _===void 0?(_={id:p.id,object:p,geometry:u,material:g,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:d},i[e]=_):(_.id=p.id,_.object=p,_.geometry=u,_.material=g,_.materialVariant=o(p),_.groupOrder=v,_.renderOrder=p.renderOrder,_.z=m,_.group=d),e++,_}function l(p,u,g,v,m,d,_){_.reversedDepth===!0&&(m=-m);let S=a(p,u,g,v,m,d);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(p,u,g,v,m,d){let _=a(p,u,g,v,m,d);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(p,u){t.length>1&&t.sort(p||E_),n.length>1&&n.sort(u||Lf),s.length>1&&s.sort(u||Lf)}function f(){for(let p=e,u=i.length;p<u;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function R_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Df,i.set(n,[o])):s>=r.length?(o=new Df,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new je};break;case"SpotLight":t={position:new V,direction:new V,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function I_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P_=0;function L_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D_(i){let e=new C_,t=I_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Ut,o=new Ut;function a(c){let h=0,f=0,p=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let u=0,g=0,v=0,m=0,d=0,_=0,S=0,y=0,E=0,w=0,x=0,A=0,N=0,L=0;c.sort(L_);for(let U=0,O=c.length;U<O;U++){let P=c[U],K=P.color,k=P.intensity,Z=P.distance,ce=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?ce=P.shadow.map.texture:ce=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=K.r*k,f+=K.g*k,p+=K.b*k;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],k);L++}else if(P.isSunLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,ae=t.get(P);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[g]=ae,n.sunShadowMap[g]=ce;let ge=ne.getViewportCount();for(let Se=0;Se<ge;Se++)n.sunShadowMatrix[v+Se]=ne.getMatrix(Se),n.sunShadowCascade[v+Se]=ne._cascadeData[Se];v+=ge,g++}n.sun[u]=G,u++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,ae=t.get(P);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,n.directionalShadow[m]=ae,n.directionalShadowMap[m]=ce,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=G,m++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(K).multiplyScalar(k),G.distance=Z,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[_]=G;let ne=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,ne.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[_]=ne.matrix,P.castShadow){let ae=t.get(P);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,n.spotShadow[_]=ae,n.spotShadowMap[_]=ce,x++}_++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(K).multiplyScalar(k),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=G,S++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let ne=P.shadow,ae=t.get(P);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,ae.shadowCameraNear=ne.camera.near,ae.shadowCameraFar=ne.camera.far,n.pointShadow[d]=ae,n.pointShadowMap[d]=ce,n.pointShadowMatrix[d]=P.shadow.matrix,w++}n.point[d]=G,d++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(k),G.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[y]=G,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let I=n.hash;(I.sunLength!==u||I.directionalLength!==m||I.pointLength!==d||I.spotLength!==_||I.rectAreaLength!==S||I.hemiLength!==y||I.numSunShadows!==g||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==x||I.numSpotMaps!==A||I.numLightProbes!==L)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=d,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-N,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,I.sunLength=u,I.directionalLength=m,I.pointLength=d,I.spotLength=_,I.rectAreaLength=S,I.hemiLength=y,I.numSunShadows=g,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=x,I.numSpotMaps=A,I.numLightProbes=L,n.version=P_++)}function l(c,h){let f=0,p=0,u=0,g=0,v=0,m=0,d=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let y=c[_];if(y.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),f++}else if(y.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),p++}else if(y.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),g++}else if(y.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),o.identity(),r.copy(y.matrixWorld),r.premultiply(d),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),u++}else if(y.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:n}}function Nf(i){let e=new D_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function N_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Nf(i),e.set(s,[a])):r>=o.length?(a=new Nf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`,O_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],B_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Uf=new Ut,Lo=new V,_h=new V;function z_(i,e,t){let n=new us,s=new Pe,r=new Pe,o=new Lt,a=new Ga,l=new Va,c={},h=t.maxTextureSize,f={[ys]:Ln,[Ln]:ys,[Un]:Un},p=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:U_,fragmentShader:F_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ht(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let d=this.type;this.render=function(w,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===bu&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let N=i.getRenderTarget(),L=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Gs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=d!==this.type;O&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(K=>K.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,K=w.length;P<K;P++){let k=w[P],Z=k.shadow;if(Z===void 0){et("WebGLShadowMap:",k,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ce=Z.getFrameExtents();s.multiply(ce),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,Z.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=G,Z.map===null||O===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Er){if(k.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new xn(s.x,s.y,{format:Ss,type:Yn,minFilter:In,magFilter:In,generateMipmaps:!1}),Z.map.texture.name=k.name+".shadowMap",Z.map.depthTexture=new qi(s.x,s.y,gi),Z.map.depthTexture.name=k.name+".shadowMapDepth",Z.map.depthTexture.format=Hi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=pn,Z.map.depthTexture.magFilter=pn}else k.isPointLight?(Z.map=new No(s.x),Z.map.depthTexture=new ao(s.x,mi)):(Z.map=new xn(s.x,s.y),Z.map.depthTexture=new qi(s.x,s.y,mi)),Z.map.depthTexture.name=k.name+".shadowMap",Z.map.depthTexture.format=Hi,this.type===bo?(Z.map.depthTexture.compareFunction=G?rh:sh,Z.map.depthTexture.minFilter=In,Z.map.depthTexture.magFilter=In):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=pn,Z.map.depthTexture.magFilter=pn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let ne=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();k.isPointLight!==!0&&Z.updateMatrices(k,A);let ae=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:A.layers;for(let ge=0;ge<ne;ge++){let Se=Z.getCamera(ge);if(k.isPointLight){let re=Z.camera,Me=Z.matrix,Ee=k.distance||re.far;Ee!==re.far&&(re.far=Ee,re.updateProjectionMatrix()),Lo.setFromMatrixPosition(k.matrixWorld),re.position.copy(Lo),_h.copy(re.position),_h.add(O_[ge]),re.up.copy(B_[ge]),re.lookAt(_h),re.updateMatrixWorld(),Me.makeTranslation(-Lo.x,-Lo.y,-Lo.z),Uf.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Uf,re.coordinateSystem,re.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(Z.map),i.clear());let re=Z.getViewport(ge);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),U.viewport(o)}n=Z.getFrustum(ge),y(x,A,Se,k,ae,this.type)}Z.isPointLightShadow!==!0&&this.type===Er&&_(Z,A),Z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(N,L,I)};function _(w,x){let A=e.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new xn(s.x,s.y,{format:Ss,type:Yn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,A,p,v,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,A,u,v,null)}function S(w,x,A,N){let L=null,I=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)L=I;else if(L=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=L.uuid,O=x.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let K=P[O];K===void 0&&(K=L.clone(),P[O]=K,x.addEventListener("dispose",E)),L=K}if(L.visible=x.visible,L.wireframe=x.wireframe,N===Er?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:f[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,A.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let U=i.properties.get(L);U.light=A}return L}function y(w,x,A,N,L,I){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Er)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let P=e.update(w),K=w.material;if(Array.isArray(K)){let k=P.groups;for(let Z=0,ce=k.length;Z<ce;Z++){let G=k[Z],ne=K[G.materialIndex];if(ne&&ne.visible){let ae=S(w,ne,N,I);w.onBeforeShadow(i,w,x,A,P,ae,G),i.renderBufferDirect(A,null,P,ae,w,G),w.onAfterShadow(i,w,x,A,P,ae,G)}}}else if(K.visible){let k=S(w,K,N,I);w.onBeforeShadow(i,w,x,A,P,k,null),i.renderBufferDirect(A,null,P,k,w,null),w.onAfterShadow(i,w,x,A,P,k,null)}}let O=w.children;for(let P=0,K=O.length;P<K;P++)y(O[P],x,A,N,L,I)}function E(w){w.target.removeEventListener("dispose",E);for(let A in c){let N=c[A],L=w.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function k_(i,e){function t(){let T=!1,W=new Lt,R=null,J=new Lt(0,0,0,0);return{setMask:function(Q){R!==Q&&!T&&(i.colorMask(Q,Q,Q,Q),R=Q)},setLocked:function(Q){T=Q},setClear:function(Q,te,de,Ie,pe){pe===!0&&(Q*=Ie,te*=Ie,de*=Ie),W.set(Q,te,de,Ie),J.equals(W)===!1&&(i.clearColor(Q,te,de,Ie),J.copy(W))},reset:function(){T=!1,R=null,J.set(-1,0,0,0)}}}function n(){let T=!1,W=!1,R=null,J=null,Q=null;return{setReversed:function(te){if(W!==te){let de=e.get("EXT_clip_control");te?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),W=te;let Ie=Q;Q=null,this.setClear(Ie)}},getReversed:function(){return W},setTest:function(te){te?oe(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(te){R!==te&&!T&&(i.depthMask(te),R=te)},setFunc:function(te){if(W&&(te=sf[te]),J!==te){switch(te){case va:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=te}},setLocked:function(te){T=te},setClear:function(te){Q!==te&&(Q=te,W&&(te=1-te),i.clearDepth(te))},reset:function(){T=!1,R=null,J=null,Q=null,W=!1}}}function s(){let T=!1,W=null,R=null,J=null,Q=null,te=null,de=null,Ie=null,pe=null;return{setTest:function(Ze){T||(Ze?oe(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Ze){W!==Ze&&!T&&(i.stencilMask(Ze),W=Ze)},setFunc:function(Ze,$e,q){(R!==Ze||J!==$e||Q!==q)&&(i.stencilFunc(Ze,$e,q),R=Ze,J=$e,Q=q)},setOp:function(Ze,$e,q){(te!==Ze||de!==$e||Ie!==q)&&(i.stencilOp(Ze,$e,q),te=Ze,de=$e,Ie=q)},setLocked:function(Ze){T=Ze},setClear:function(Ze){pe!==Ze&&(i.clearStencil(Ze),pe=Ze)},reset:function(){T=!1,W=null,R=null,J=null,Q=null,te=null,de=null,Ie=null,pe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,g=[],v=null,m=!1,d=null,_=null,S=null,y=null,E=null,w=null,x=null,A=new je(0,0,0),N=0,L=!1,I=null,U=null,O=null,P=null,K=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ce=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(G)[1]),Z=ce>=1):G.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Z=ce>=2);let ne=null,ae={},ge=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),re=new Lt().fromArray(ge),Me=new Lt().fromArray(Se);function Ee(T,W,R,J){let Q=new Uint8Array(4),te=i.createTexture();i.bindTexture(T,te),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let de=0;de<R;de++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(W+de,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return te}let Ae={};Ae[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(dr),_e(!1),xe(Oc),oe(i.CULL_FACE),ue(Gs);function oe(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function Le(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function He(T,W){return p[T]!==W?(i.bindFramebuffer(T,W),p[T]=W,T===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=W),T===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=W),!0):!1}function Te(T,W){let R=g,J=!1;if(T){R=u.get(W),R===void 0&&(R=[],u.set(W,R));let Q=T.textures;if(R.length!==Q.length||R[0]!==i.COLOR_ATTACHMENT0){for(let te=0,de=Q.length;te<de;te++)R[te]=i.COLOR_ATTACHMENT0+te;R.length=Q.length,J=!0}}else R[0]!==i.BACK&&(R[0]=i.BACK,J=!0);J&&i.drawBuffers(R)}function be(T){return v!==T?(i.useProgram(T),v=T,!0):!1}let ze={[Vs]:i.FUNC_ADD,[wu]:i.FUNC_SUBTRACT,[Au]:i.FUNC_REVERSE_SUBTRACT};ze[Eu]=i.MIN,ze[Ru]=i.MAX;let $={[Cu]:i.ZERO,[Iu]:i.ONE,[Pu]:i.SRC_COLOR,[kc]:i.SRC_ALPHA,[Ou]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Du]:i.DST_ALPHA,[Lu]:i.ONE_MINUS_SRC_COLOR,[Gc]:i.ONE_MINUS_SRC_ALPHA,[Fu]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[Bu]:i.CONSTANT_COLOR,[zu]:i.ONE_MINUS_CONSTANT_COLOR,[ku]:i.CONSTANT_ALPHA,[Gu]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(T,W,R,J,Q,te,de,Ie,pe,Ze){if(T===Gs){m===!0&&(Le(i.BLEND),m=!1);return}if(m===!1&&(oe(i.BLEND),m=!0),T!==Tu){if(T!==d||Ze!==L){if((_!==Vs||E!==Vs)&&(i.blendEquation(i.FUNC_ADD),_=Vs,E=Vs),Ze)switch(T){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.ONE,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",T);break}else switch(T){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bc:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zc:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",T);break}S=null,y=null,w=null,x=null,A.set(0,0,0),N=0,d=T,L=Ze}return}Q=Q||W,te=te||R,de=de||J,(W!==_||Q!==E)&&(i.blendEquationSeparate(ze[W],ze[Q]),_=W,E=Q),(R!==S||J!==y||te!==w||de!==x)&&(i.blendFuncSeparate($[R],$[J],$[te],$[de]),S=R,y=J,w=te,x=de),(Ie.equals(A)===!1||pe!==N)&&(i.blendColor(Ie.r,Ie.g,Ie.b,pe),A.copy(Ie),N=pe),d=T,L=!1}function me(T,W){T.side===Un?Le(i.CULL_FACE):oe(i.CULL_FACE);let R=T.side===Ln;W&&(R=!R),_e(R),T.blending===Rr&&T.transparent===!1?ue(Gs):ue(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let J=T.stencilWrite;a.setTest(J),J&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),ve(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(T){I!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),I=T)}function xe(T){T!==Mu?(oe(i.CULL_FACE),T!==U&&(T===Oc?i.cullFace(i.BACK):T===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),U=T}function Xe(T){T!==O&&(Z&&i.lineWidth(T),O=T)}function ve(T,W,R){T?(oe(i.POLYGON_OFFSET_FILL),(P!==W||K!==R)&&(P=W,K=R,o.getReversed()&&(W=-W,R=-R),i.polygonOffset(W,R))):Le(i.POLYGON_OFFSET_FILL)}function we(T){T?oe(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Ge(T){T===void 0&&(T=i.TEXTURE0+k-1),ne!==T&&(i.activeTexture(T),ne=T)}function ke(T,W,R){R===void 0&&(ne===null?R=i.TEXTURE0+k-1:R=ne);let J=ae[R];J===void 0&&(J={type:void 0,texture:void 0},ae[R]=J),(J.type!==T||J.texture!==W)&&(ne!==R&&(i.activeTexture(R),ne=R),i.bindTexture(T,W||Ae[T]),J.type=T,J.texture=W)}function D(){let T=ae[ne];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(T){ot("WebGLState:",T)}}function Ne(){try{i.compressedTexImage3D(...arguments)}catch(T){ot("WebGLState:",T)}}function Je(){try{i.texSubImage2D(...arguments)}catch(T){ot("WebGLState:",T)}}function le(){try{i.texSubImage3D(...arguments)}catch(T){ot("WebGLState:",T)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(T){ot("WebGLState:",T)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(T){ot("WebGLState:",T)}}function Ue(){try{i.texStorage2D(...arguments)}catch(T){ot("WebGLState:",T)}}function C(){try{i.texStorage3D(...arguments)}catch(T){ot("WebGLState:",T)}}function M(){try{i.texImage2D(...arguments)}catch(T){ot("WebGLState:",T)}}function ee(){try{i.texImage3D(...arguments)}catch(T){ot("WebGLState:",T)}}function B(T){return f[T]!==void 0?f[T]:i.getParameter(T)}function z(T,W){f[T]!==W&&(i.pixelStorei(T,W),f[T]=W)}function he(T){re.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),re.copy(T))}function se(T){Me.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),Me.copy(T))}function j(T,W){let R=c.get(W);R===void 0&&(R=new WeakMap,c.set(W,R));let J=R.get(T);J===void 0&&(J=i.getUniformBlockIndex(W,T.name),i.uniformBlockBinding(W,J,J),R.set(T,J))}function ie(T,W,R){let Q=c.get(W).get(T);l[Q]!==R&&(i.bindBufferBase(i.UNIFORM_BUFFER,Q,R),l[Q]=R)}function F(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ne=null,ae={},p={},l={},u=new WeakMap,g=[],v=null,m=!1,d=null,_=null,S=null,y=null,E=null,w=null,x=null,A=new je(0,0,0),N=0,L=!1,I=null,U=null,O=null,P=null,K=null,re.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Le,bindFramebuffer:He,drawBuffers:Te,useProgram:be,setBlending:ue,setMaterial:me,setFlipSided:_e,setCullFace:xe,setLineWidth:Xe,setPolygonOffset:ve,setScissorTest:we,activeTexture:Ge,bindTexture:ke,unbindTexture:D,compressedTexImage2D:Ve,compressedTexImage3D:Ne,texImage2D:M,texImage3D:ee,pixelStorei:z,getParameter:B,updateUBOMapping:j,uniformBlockBinding:ie,texStorage2D:Ue,texStorage3D:C,texSubImage2D:Je,texSubImage3D:le,compressedTexSubImage2D:it,compressedTexSubImage3D:ye,scissor:he,viewport:se,reset:F}}function G_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,f=new Set,p,u=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,M){return m?new OffscreenCanvas(C,M):mr("canvas")}function _(C,M,ee){let B=1,z=Ue(C);if((z.width>ee||z.height>ee)&&(B=ee/Math.max(z.width,z.height)),B<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let he=Math.floor(B*z.width),se=Math.floor(B*z.height);p===void 0&&(p=d(he,se));let j=M?d(he,se):p;return j.width=he,j.height=se,j.getContext("2d").drawImage(C,0,0,he,se),et("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+he+"x"+se+")."),j}else return"data"in C&&et("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),C;return C}function S(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,M,ee,B,z,he=!1){if(C!==null){if(i[C]!==void 0)return i[C];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let se;B&&(se=e.get("EXT_texture_norm16"),se||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===i.RED&&(ee===i.FLOAT&&(j=i.R32F),ee===i.HALF_FLOAT&&(j=i.R16F),ee===i.UNSIGNED_BYTE&&(j=i.R8),ee===i.UNSIGNED_SHORT&&se&&(j=se.R16_EXT),ee===i.SHORT&&se&&(j=se.R16_SNORM_EXT)),M===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(j=i.R8UI),ee===i.UNSIGNED_SHORT&&(j=i.R16UI),ee===i.UNSIGNED_INT&&(j=i.R32UI),ee===i.BYTE&&(j=i.R8I),ee===i.SHORT&&(j=i.R16I),ee===i.INT&&(j=i.R32I)),M===i.RG&&(ee===i.FLOAT&&(j=i.RG32F),ee===i.HALF_FLOAT&&(j=i.RG16F),ee===i.UNSIGNED_BYTE&&(j=i.RG8),ee===i.UNSIGNED_SHORT&&se&&(j=se.RG16_EXT),ee===i.SHORT&&se&&(j=se.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(j=i.RG8UI),ee===i.UNSIGNED_SHORT&&(j=i.RG16UI),ee===i.UNSIGNED_INT&&(j=i.RG32UI),ee===i.BYTE&&(j=i.RG8I),ee===i.SHORT&&(j=i.RG16I),ee===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(j=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(j=i.RGB16UI),ee===i.UNSIGNED_INT&&(j=i.RGB32UI),ee===i.BYTE&&(j=i.RGB8I),ee===i.SHORT&&(j=i.RGB16I),ee===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),ee===i.UNSIGNED_INT&&(j=i.RGBA32UI),ee===i.BYTE&&(j=i.RGBA8I),ee===i.SHORT&&(j=i.RGBA16I),ee===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(ee===i.UNSIGNED_SHORT&&se&&(j=se.RGB16_EXT),ee===i.SHORT&&se&&(j=se.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){let ie=he?jr:yt.getTransfer(z);ee===i.FLOAT&&(j=i.RGBA32F),ee===i.HALF_FLOAT&&(j=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(j=ie===Et?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&se&&(j=se.RGBA16_EXT),ee===i.SHORT&&se&&(j=se.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,M){let ee;return C?M===null||M===mi||M===Ws?ee=i.DEPTH24_STENCIL8:M===gi?ee=i.DEPTH32F_STENCIL8:M===Ir&&(ee=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===mi||M===Ws?ee=i.DEPTH_COMPONENT24:M===gi?ee=i.DEPTH_COMPONENT32F:M===Ir&&(ee=i.DEPTH_COMPONENT16),ee}function A(C,M){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==In?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function N(C){let M=new WeakRef(C);n.get(C).__ref=M,g.add(M),v.register(C,M,M)}function L(C){let M=n.get(C).__ref;M!==void 0&&(g.delete(M),v.unregister(M))}function I(C){O(C.target)}function U(C){P(C.target)}function O(C){C.removeEventListener("dispose",I),L(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function P(C){C.removeEventListener("dispose",U),L(C),ce(C)}function K(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):O(M))}g.clear(),f.clear()}function k(C){let M=n.get(C);if(M.__webglInit===void 0)return;let ee=C.source,B=u.get(ee);if(B){let z=B[M.__cacheKey];z.usedTimes--,z.usedTimes===0&&Z(C),Object.keys(B).length===0&&u.delete(ee)}n.remove(C)}function Z(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let ee=C.source,B=u.get(ee);delete B[M.__cacheKey],o.memory.textures--}function ce(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let ee=C.depthTexture;if(ee&&ee.renderTarget===C&&O(ee),C.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(M.__webglFramebuffer[z]))for(let he=0;he<M.__webglFramebuffer[z].length;he++)i.deleteFramebuffer(M.__webglFramebuffer[z][he]);else i.deleteFramebuffer(M.__webglFramebuffer[z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[z])}else{if(Array.isArray(M.__webglFramebuffer))for(let z=0;z<M.__webglFramebuffer.length;z++)i.deleteFramebuffer(M.__webglFramebuffer[z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let z=0;z<M.__webglColorRenderbuffer.length;z++)M.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=C.textures;for(let z=0,he=B.length;z<he;z++){let se=n.get(B[z]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(B[z])}n.remove(C)}let G=0;function ne(){G=0}function ae(){return G}function ge(C){G=C}function Se(){let C=G;return C>=s.maxTextures&&et("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function re(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Me(C,M){let ee=n.get(C);if(C.isVideoTexture&&it(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&ee.__version!==C.version){let B=C.image;if(B===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{me(ee,C,M);return}}else C.isExternalTexture&&(ee.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+M)}function Ee(C,M){let ee=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&ee.__version!==C.version){me(ee,C,M);return}else C.isExternalTexture&&(ee.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+M)}function Ae(C,M){let ee=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&ee.__version!==C.version){me(ee,C,M);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+M)}function oe(C,M){let ee=n.get(C);if(C.version>0&&ee.__version!==C.version){_e(ee,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+M)}let Le={[Aa]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},He={[pn]:i.NEAREST,[Wu]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[nl]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},Te={[Zu]:i.NEVER,[oh]:i.ALWAYS,[Ju]:i.LESS,[sh]:i.LEQUAL,[Ku]:i.EQUAL,[rh]:i.GEQUAL,[$u]:i.GREATER,[Qu]:i.NOTEQUAL};function be(C,M){if(M.type===gi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===In||M.magFilter===nl||M.magFilter===To||M.magFilter===qn||M.minFilter===In||M.minFilter===nl||M.minFilter===To||M.minFilter===qn)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Le[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Le[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Le[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,He[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,He[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pn||M.minFilter!==To&&M.minFilter!==qn||M.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ze(C,M){let ee=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",I),N(M));let B=M.source,z=u.get(B);z===void 0&&(z={},u.set(B,z));let he=re(M);if(he!==C.__cacheKey){z[he]===void 0&&(z[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),z[he].usedTimes++;let se=z[C.__cacheKey];se!==void 0&&(z[C.__cacheKey].usedTimes--,se.usedTimes===0&&Z(M)),C.__cacheKey=he,C.__webglTexture=z[he].texture}return ee}function $(C,M,ee){return Math.floor(Math.floor(C/ee)/M)}function ue(C,M,ee,B){let he=C.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,ee,B,M.data);else{he.sort((T,W)=>T.start-W.start);let se=0;for(let T=1;T<he.length;T++){let W=he[se],R=he[T],J=W.start+W.count,Q=$(R.start,M.width,4),te=$(W.start,M.width,4);R.start<=J+1&&Q===te&&$(R.start+R.count-1,M.width,4)===Q?W.count=Math.max(W.count,R.start+R.count-W.start):(++se,he[se]=R)}he.length=se+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),F=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let T=0,W=he.length;T<W;T++){let R=he[T],J=Math.floor(R.start/4),Q=Math.ceil(R.count/4),te=J%M.width,de=Math.floor(J/M.width),Ie=Q,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,de),t.texSubImage2D(i.TEXTURE_2D,0,te,de,Ie,pe,ee,B,M.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,F)}}function me(C,M,ee){let B=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(B=i.TEXTURE_3D);let z=ze(C,M),he=M.source;t.bindTexture(B,C.__webglTexture,i.TEXTURE0+ee);let se=n.get(he);if(he.version!==se.__version||z===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let pe=yt.getPrimaries(yt.workingColorSpace),Ze=M.colorSpace===Ki?null:yt.getPrimaries(M.colorSpace),$e=M.colorSpace===Ki||pe===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ie=_(M.image,!1,s.maxTextureSize);ie=ye(M,ie);let F=r.convert(M.format,M.colorSpace),T=r.convert(M.type),W=w(M.internalFormat,F,T,M.normalized,M.colorSpace,M.isVideoTexture);be(B,M);let R,J=M.mipmaps,Q=M.isVideoTexture!==!0,te=se.__version===void 0||z===!0,de=he.dataReady,Ie=A(M,ie);if(M.isDepthTexture)W=x(M.format===Ji,M.type),te&&(Q?t.texStorage2D(i.TEXTURE_2D,1,W,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,W,ie.width,ie.height,0,F,T,null));else if(M.isDataTexture)if(J.length>0){Q&&te&&t.texStorage2D(i.TEXTURE_2D,Ie,W,J[0].width,J[0].height);for(let pe=0,Ze=J.length;pe<Ze;pe++)R=J[pe],Q?de&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,R.width,R.height,F,T,R.data):t.texImage2D(i.TEXTURE_2D,pe,W,R.width,R.height,0,F,T,R.data);M.generateMipmaps=!1}else Q?(te&&t.texStorage2D(i.TEXTURE_2D,Ie,W,ie.width,ie.height),de&&ue(M,ie,F,T)):t.texImage2D(i.TEXTURE_2D,0,W,ie.width,ie.height,0,F,T,ie.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Q&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,W,J[0].width,J[0].height,ie.depth);for(let pe=0,Ze=J.length;pe<Ze;pe++)if(R=J[pe],M.format!==Zn)if(F!==null)if(Q){if(de)if(M.layerUpdates.size>0){let $e=gh(R.width,R.height,M.format,M.type);for(let q of M.layerUpdates){let De=R.data.subarray(q*$e/R.data.BYTES_PER_ELEMENT,(q+1)*$e/R.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,q,R.width,R.height,1,F,De)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,R.width,R.height,ie.depth,F,R.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,W,R.width,R.height,ie.depth,0,R.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,R.width,R.height,ie.depth,F,T,R.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,W,R.width,R.height,ie.depth,0,F,T,R.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Q&&te&&t.texStorage2D(i.TEXTURE_2D,Ie,W,J[0].width,J[0].height);for(let pe=0,Ze=J.length;pe<Ze;pe++)R=J[pe],M.format!==Zn?F!==null?Q?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,R.width,R.height,F,R.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,W,R.width,R.height,0,R.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?de&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,R.width,R.height,F,T,R.data):t.texImage2D(i.TEXTURE_2D,pe,W,R.width,R.height,0,F,T,R.data)}else if(M.isDataArrayTexture)if(Q){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,W,ie.width,ie.height,ie.depth),de)if(M.layerUpdates.size>0){let pe=gh(ie.width,ie.height,M.format,M.type);for(let Ze of M.layerUpdates){let $e=ie.data.subarray(Ze*pe/ie.data.BYTES_PER_ELEMENT,(Ze+1)*pe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,ie.width,ie.height,1,F,T,$e)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,F,T,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,W,ie.width,ie.height,ie.depth,0,F,T,ie.data);else if(M.isData3DTexture)Q?(te&&t.texStorage3D(i.TEXTURE_3D,Ie,W,ie.width,ie.height,ie.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,F,T,ie.data)):t.texImage3D(i.TEXTURE_3D,0,W,ie.width,ie.height,ie.depth,0,F,T,ie.data);else if(M.isFramebufferTexture){if(te)if(Q)t.texStorage2D(i.TEXTURE_2D,Ie,W,ie.width,ie.height);else{let pe=ie.width,Ze=ie.height;for(let $e=0;$e<Ie;$e++)t.texImage2D(i.TEXTURE_2D,$e,W,pe,Ze,0,F,T,null),pe>>=1,Ze>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ie.parentNode!==pe){pe.appendChild(ie),f.add(M),pe.onpaint=Ze=>{let $e=Ze.changedElements;for(let q of f)$e.includes(q.image)&&(q.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let $e=i.RGBA,q=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$e,q,De,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(J.length>0){if(Q&&te){let pe=Ue(J[0]);t.texStorage2D(i.TEXTURE_2D,Ie,W,pe.width,pe.height)}for(let pe=0,Ze=J.length;pe<Ze;pe++)R=J[pe],Q?de&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,F,T,R):t.texImage2D(i.TEXTURE_2D,pe,W,F,T,R);M.generateMipmaps=!1}else if(Q){if(te){let pe=Ue(ie);t.texStorage2D(i.TEXTURE_2D,Ie,W,pe.width,pe.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,F,T,ie)}else t.texImage2D(i.TEXTURE_2D,0,W,F,T,ie);S(M)&&M.mipmapsAutoUpdate===!0&&y(B),se.__version=he.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function _e(C,M,ee){if(M.image.length!==6)return;let B=ze(C,M),z=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+ee);let he=n.get(z);if(z.version!==he.__version||B===!0){t.activeTexture(i.TEXTURE0+ee);let se=yt.getPrimaries(yt.workingColorSpace),j=M.colorSpace===Ki?null:yt.getPrimaries(M.colorSpace),ie=M.colorSpace===Ki||se===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let F=M.isCompressedTexture||M.image[0].isCompressedTexture,T=M.image[0]&&M.image[0].isDataTexture,W=[];for(let q=0;q<6;q++)!F&&!T?W[q]=_(M.image[q],!0,s.maxCubemapSize):W[q]=T?M.image[q].image:M.image[q],W[q]=ye(M,W[q]);let R=W[0],J=r.convert(M.format,M.colorSpace),Q=r.convert(M.type),te=w(M.internalFormat,J,Q,M.normalized,M.colorSpace),de=M.isVideoTexture!==!0,Ie=he.__version===void 0||B===!0,pe=z.dataReady,Ze=A(M,R);be(i.TEXTURE_CUBE_MAP,M);let $e;if(M.isDepthTexture){if(te=x(M.format===Ji,M.type),Ie)if(de)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,te,R.width,R.height);else for(let q=0;q<6;q++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,te,R.width,R.height,0,J,Q,null)}else if(F){de&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,te,R.width,R.height);for(let q=0;q<6;q++){$e=W[q].mipmaps;for(let De=0;De<$e.length;De++){let Qe=$e[De];M.format!==Zn?J!==null?de?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,De,0,0,Qe.width,Qe.height,J,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,De,te,Qe.width,Qe.height,0,Qe.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,De,0,0,Qe.width,Qe.height,J,Q,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,De,te,Qe.width,Qe.height,0,J,Q,Qe.data)}}}else{if($e=M.mipmaps,de&&Ie){$e.length>0&&Ze++;let q=Ue(W[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,te,q.width,q.height)}for(let q=0;q<6;q++)if(T){de?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,W[q].width,W[q].height,J,Q,W[q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,te,W[q].width,W[q].height,0,J,Q,W[q].data);for(let De=0;De<$e.length;De++){let It=$e[De].image[q].image;de?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,De+1,0,0,It.width,It.height,J,Q,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,De+1,te,It.width,It.height,0,J,Q,It.data)}}else{de?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,J,Q,W[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,te,J,Q,W[q]);for(let De=0;De<$e.length;De++){let Qe=$e[De];de?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,De+1,0,0,J,Q,Qe.image[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,De+1,te,J,Q,Qe.image[q])}}}S(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),he.__version=z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function xe(C,M,ee,B,z,he){let se=r.convert(ee.format,ee.colorSpace),j=r.convert(ee.type),ie=w(ee.internalFormat,se,j,ee.normalized,ee.colorSpace),F=n.get(M),T=n.get(ee);if(T.__renderTarget=M,!F.__hasExternalTextures){let W=Math.max(1,M.width>>he),R=Math.max(1,M.height>>he);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,he,ie,W,R,M.depth,0,se,j,null):t.texImage2D(z,he,ie,W,R,0,se,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),le(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,z,T.__webglTexture,0,Je(M)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,z,T.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(C,M,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let B=M.depthTexture,z=B&&B.isDepthTexture?B.type:null,he=x(M.stencilBuffer,z),se=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je(M),he,M.width,M.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je(M),he,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,he,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,C)}else{let B=M.textures;for(let z=0;z<B.length;z++){let he=B[z],se=r.convert(he.format,he.colorSpace),j=r.convert(he.type),ie=w(he.internalFormat,se,j,he.normalized,he.colorSpace);le(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je(M),ie,M.width,M.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je(M),ie,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ie,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(C,M,ee){let B=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(M.depthTexture);z.__renderTarget=M;let he=B?M.depthTexture.image[0]:M.depthTexture.image;(!z.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),B?oe(M.depthTexture,0):Me(M.depthTexture,0);let se=z.__webglTexture,j=Je(M),ie=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,F=M.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Hi)le(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,ie,se,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,F,ie,se,0);else if(M.depthTexture.format===Ji)le(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,ie,se,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,F,ie,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(C){let M=n.get(C),ee=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let B=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),B){let z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,B.removeEventListener("dispose",z)};B.addEventListener("dispose",z),M.__depthDisposeCallback=z}M.__boundDepthTexture=B}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(ee)for(let B=0;B<6;B++)ve(M.__webglFramebuffer[B],C,B);else C.texture.mipmaps.length>0?ve(M.__webglFramebuffer[0],C,0):ve(M.__webglFramebuffer,C,0);else if(ee){M.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[B]),M.__webglDepthbuffer[B]===void 0)M.__webglDepthbuffer[B]=i.createRenderbuffer(),Xe(M.__webglDepthbuffer[B],C,!1);else{let z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,he)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Xe(M.__webglDepthbuffer,C,!1);else{let z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(C,M,ee){let B=n.get(C);M!==void 0&&xe(B.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&we(C)}function ke(C){let M=C.texture,ee=n.get(C),B=n.get(M);C.addEventListener("dispose",U),N(C);let z=C.textures,he=C.isWebGLCubeRenderTarget===!0,se=z.length>1;if(se||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=M.version,o.memory.textures++),he){ee.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){ee.__webglFramebuffer[j]=[];for(let ie=0;ie<M.mipmaps.length;ie++)ee.__webglFramebuffer[j][ie]=i.createFramebuffer()}else ee.__webglFramebuffer[j]=i.createFramebuffer()}else{if(M.mipmaps.length>0){ee.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)ee.__webglFramebuffer[j]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(se)for(let j=0,ie=z.length;j<ie;j++){let F=n.get(z[j]);F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&le(C)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let j=0;j<z.length;j++){let ie=z[j];ee.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[j]);let F=r.convert(ie.format,ie.colorSpace),T=r.convert(ie.type),W=w(ie.internalFormat,F,T,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),R=Je(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,R,W,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,ee.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(ee.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),be(i.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let ie=0;ie<M.mipmaps.length;ie++)xe(ee.__webglFramebuffer[j][ie],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie);else xe(ee.__webglFramebuffer[j],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(se){for(let j=0,ie=z.length;j<ie;j++){let F=z[j],T=n.get(F),W=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(W=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,T.__webglTexture),be(W,F),xe(ee.__webglFramebuffer,C,F,i.COLOR_ATTACHMENT0+j,W,0),S(F)&&y(W)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,B.__webglTexture),be(j,M),M.mipmaps.length>0)for(let ie=0;ie<M.mipmaps.length;ie++)xe(ee.__webglFramebuffer[ie],C,M,i.COLOR_ATTACHMENT0,j,ie);else xe(ee.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,j,0);S(M)?y(j):M.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&we(C)}function D(C){let M=C.textures;for(let ee=0,B=M.length;ee<B;ee++){let z=M[ee];if(S(z)&&z.mipmapsAutoUpdate===!0){let he=E(C),se=n.get(z).__webglTexture;t.bindTexture(he,se),y(he),t.unbindTexture()}}}let Ve=[];function Ne(C){if(C.samples>0){if(le(C)===!1){let M=C.textures,ee=C.width,B=C.height,z=i.COLOR_BUFFER_BIT,he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(C),j=M.length>1;if(j)for(let F=0;F<M.length;F++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let F=0;F<M.length;F++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[F]);let T=n.get(M[F]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,ee,B,0,0,ee,B,z,i.NEAREST),l===!0&&(Ve.length=0,Ve.push(i.COLOR_ATTACHMENT0+F),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ve.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let F=0;F<M.length;F++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,se.__webglColorRenderbuffer[F]);let T=n.get(M[F]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,T,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Je(C){return Math.min(s.maxSamples,C.samples)}function le(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function it(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function ye(C,M){let ee=C.colorSpace,B=C.format,z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||ee!==Qr&&ee!==Ki&&(yt.getTransfer(ee)===Et?(B!==Zn||z!==Fn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",ee)),M}function Ue(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=ne,this.getTextureUnits=ae,this.setTextureUnits=ge,this.setTexture2D=Me,this.setTexture2DArray=Ee,this.setTexture3D=Ae,this.setTextureCube=oe,this.rebindTextures=Ge,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=le,this.dispose=K}function V_(i,e){function t(n,s=Ki){let r,o=yt.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===Qc)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===nh)return i.RGB;if(n===Zn)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===ih)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===wo||n===Ao||n===Eo||n===Ro)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml||n===gl||n===xl||n===Co||n===_l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Co)return r.COMPRESSED_RG11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vl||n===yl||n===Ml||n===Sl||n===bl||n===Tl||n===wl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===Io||n===Bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:H_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,g=null,v=typeof XRWebGLBinding<"u",m=new wh,d={},_=t.getContextAttributes(),S=null,y=null,E=[],w=[],x=new Pe,A=null,N=null,L=new Cn;L.viewport=new Lt;let I=new Cn;I.viewport=new Lt;let U=[L,I],O=new el,P=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Me=E[re];return Me===void 0&&(Me=new vr,E[re]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(re){let Me=E[re];return Me===void 0&&(Me=new vr,E[re]=Me),Me.getGripSpace()},this.getHand=function(re){let Me=E[re];return Me===void 0&&(Me=new vr,E[re]=Me),Me.getHandSpace()};function k(re){let Me=w.indexOf(re.inputSource);if(Me===-1)return;let Ee=E[Me];Ee!==void 0&&(Ee.update(re.inputSource,re.frame,c||o),Ee.dispatchEvent({type:re.type,data:re.inputSource}))}function Z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ce);for(let re=0;re<E.length;re++){let Me=w[re];Me!==null&&(w[re]=null,E[re].disconnect(Me))}P=null,K=null,m.reset();for(let re in d)delete d[re];if(e.setRenderTarget(S),u=null,p=null,f=null,s=null,y=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),N!==null){let re=N.camera;re.fov=N.fov,re.zoom=N.zoom,re.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ce),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ae=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=_.stencil?Ji:Hi,Ae=_.stencil?Ws:mi);let Le={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Le),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new xn(p.textureWidth,p.textureHeight,{format:Zn,type:Fn,depthTexture:new qi(p.textureWidth,p.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ee={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new xn(u.framebufferWidth,u.framebufferHeight,{format:Zn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce(re){for(let Me=0;Me<re.removed.length;Me++){let Ee=re.removed[Me],Ae=w.indexOf(Ee);Ae>=0&&(w[Ae]=null,E[Ae].disconnect(Ee))}for(let Me=0;Me<re.added.length;Me++){let Ee=re.added[Me],Ae=w.indexOf(Ee);if(Ae===-1){for(let Le=0;Le<E.length;Le++)if(Le>=w.length){w.push(Ee),Ae=Le;break}else if(w[Le]===null){w[Le]=Ee,Ae=Le;break}if(Ae===-1)break}let oe=E[Ae];oe&&oe.connect(Ee)}}function G(re,Me){Me===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Me.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Me=re.near,Ee=re.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),O.near=I.near=L.near=Me,O.far=I.far=L.far=Ee,(P!==O.near||K!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,K=O.far),O.layers.mask=re.layers.mask|6,L.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let Ae=re.parent,oe=O.cameras;G(O,Ae);for(let Le=0;Le<oe.length;Le++)G(oe[Le],Ae);O.projectionMatrix.copy(L.projectionMatrix),O.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&re.isPerspectiveCamera&&(N={camera:re,fov:re.fov,zoom:re.zoom}),ne(re,O,Ae)};function ne(re,Me,Ee){Ee===null?re.matrix.copy(Me.matrixWorld):(re.matrix.copy(Ee.matrixWorld),re.matrix.invert(),re.matrix.multiply(Me.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Me.projectionMatrix),re.projectionMatrixInverse.copy(Me.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=xr*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(re){l=re,p!==null&&(p.fixedFoveation=re),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(re){return d[re]};let ae=null;function ge(re,Me){if(h=Me.getViewerPose(c||o),g=Me,h!==null){let Ee=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let Ae=!1;Ee.length!==O.cameras.length&&(O.cameras.length=0,Ae=!0);for(let Te=0;Te<Ee.length;Te++){let be=Ee[Te],ze=null;if(u!==null)ze=u.getViewport(be);else{let ue=f.getViewSubImage(p,be);ze=ue.viewport,Te===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let $=U[Te];$===void 0&&($=new Cn,$.layers.enable(Te),$.viewport=new Lt,U[Te]=$),$.matrix.fromArray(be.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(be.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(ze.x,ze.y,ze.width,ze.height),Te===0&&(O.matrix.copy($.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ae===!0&&O.cameras.push($)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Te=f.getDepthInformation(Ee[0]);Te&&Te.isValid&&Te.texture&&m.init(Te,s.renderState)}if(oe&&oe.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Te=0;Te<Ee.length;Te++){let be=Ee[Te].camera;if(be){let ze=d[be];ze||(ze=new lo,d[be]=ze);let $=f.getCameraImage(be);ze.sourceTexture=$}}}}for(let Ee=0;Ee<E.length;Ee++){let Ae=w[Ee],oe=E[Ee];Ae!==null&&oe!==void 0&&oe.update(Ae,Me,c||o)}ae&&ae(re,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),g=null}let Se=new Ff;Se.setAnimationLoop(ge),this.setAnimationLoop=function(re){ae=re},this.dispose=function(){}}},X_=new Ut,qf=new lt;qf.set(-1,0,0,0,1,0,0,0,1);function q_(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,dh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,S,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ln&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ln&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),S=_.envMap,y=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qf),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,_){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ln&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y_(i,e,t,n){let s={},r={};function o(_,S){let y=S.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,S){let y=s[_.id];y===void 0&&(g(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(_,E);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let S=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=y.length;w<x;w++){let A=y[w];if(Array.isArray(A))for(let N=0,L=A.length;N<L;N++)h(A[N],w,N,E);else h(A,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,y,E){if(p(_,S,y,E)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let A=0;for(let N=0;N<x.length;N++){let L=x[N],I=v(L,!0);f(L,_.__data,A),A+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function f(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function p(_,S,y,E){let w=_.value,x=S+"_"+y;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let A=E[x],N=!1;for(let L=0;L<w.length;L++)u(w[L],A,L)===!0&&(N=!0);return N}return u(w,E,x)}function u(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let E=S[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let S=_.uniforms,y=0,E=16;for(let x=0,A=S.length;x<A;x++){let N=Array.isArray(S[x])?S[x]:[S[x]];for(let L=0,I=N.length;L<I;L++){let U=N[L],O=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(S[x])||Array.isArray(U.value),K=y;for(let Z=0,ce=O.length;Z<ce;Z++){let G=O[Z],ne=v(G,P),ae=y%E,ge=ae%ne.boundary,Se=ae+ge;y+=ge,Se!==0&&E-Se<ne.storage&&(y+=E-Se),Z===0&&(K=y),y+=ne.storage}let k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((y-K)/Float32Array.BYTES_PER_ELEMENT),U.__offset=K}}let w=y%E;return w>0&&(y+=E-w),_.__size=y,_.__cache={},this}function v(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):et("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:d}}var Z_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function J_(){return Ai===null&&(Ai=new yr(Z_,16,16,Ss,Yn),Ai.name="DFG_LUT",Ai.minFilter=In,Ai.magFilter=In,Ai.wrapS=Si,Ai.wrapT=Si,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Hl=class{constructor(e={}){let{canvas:t=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Fn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=u,m=new Set([ll,al,ol]),d=new Set([Fn,mi,Ir,Ws,sl,rl]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,w=null,x=[],A=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,I=!1,U=null,O=null,P=null,K=null;this._outputColorSpace=Ht;let k=0,Z=0,ce=null,G=-1,ne=null,ae=new Lt,ge=new Lt,Se=null,re=new je(0),Me=0,Ee=t.width,Ae=t.height,oe=1,Le=null,He=null,Te=new Lt(0,0,Ee,Ae),be=new Lt(0,0,Ee,Ae),ze=!1,$=new us,ue=new La,me=!1,_e=!1,xe=new Ut,Xe=new V,ve=new Lt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function ke(){return ce===null?oe:1}let D=n;function Ve(b,X){return t.getContext(b,X)}let Ne,Je,le,it,ye,Ue,C,M,ee,B,z,he,se,j,ie,F,T,W,R,J,Q,te,de;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",q,!1),D===null){let X="webgl2";if(D=Ve(X,b),D===null)throw Ve(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(b){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",q,!1),ot("WebGLRenderer: "+b.message),b}function Ie(){Ne=new ox(D),Ne.init(),Q=new V_(D,Ne),Je=new Jg(D,Ne,e,Q),le=new k_(D,Ne),Je.reversedDepthBuffer&&p&&le.buffers.depth.setReversed(!0),O=D.createFramebuffer(),P=D.createFramebuffer(),K=D.createFramebuffer(),it=new cx(D),ye=new A_,Ue=new G_(D,Ne,le,ye,Je,Q,it),C=new rx(L),M=new um(D),te=new Yg(D,M),ee=new ax(D,M,it,te),B=new ux(D,ee,M,te,it),W=new hx(D,Je,Ue),ie=new Kg(ye),z=new w_(L,C,Ne,Je,te,ie),he=new q_(L,ye),se=new R_,j=new N_(Ne),T=new qg(L,C,le,B,g,l),F=new z_(L,B,Je),de=new Y_(D,it,Je,le),R=new Zg(D,Ne,it),J=new lx(D,Ne,it),it.programs=z.programs,L.capabilities=Je,L.extensions=Ne,L.properties=ye,L.renderLists=se,L.shadowMap=F,L.state=le,L.info=it}v!==Fn&&(N=new dx(v,t.width,t.height,a,s,r));let pe=new Ah(L,D);this.xr=pe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=Ne.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ne.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(b){b!==void 0&&(oe=b,this.setSize(Ee,Ae,!1))},this.getSize=function(b){return b.set(Ee,Ae)},this.setSize=function(b,X,fe=!0){if(pe.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=b,Ae=X,t.width=Math.floor(b*oe),t.height=Math.floor(X*oe),fe===!0&&(t.style.width=b+"px",t.style.height=X+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,b,X)},this.getDrawingBufferSize=function(b){return b.set(Ee*oe,Ae*oe).floor()},this.setDrawingBufferSize=function(b,X,fe){Ee=b,Ae=X,oe=fe,t.width=Math.floor(b*fe),t.height=Math.floor(X*fe),this.setViewport(0,0,b,X)},this.setEffects=function(b){if(v===Fn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let X=0;X<b.length;X++)if(b[X].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ae)},this.getViewport=function(b){return b.copy(Te)},this.setViewport=function(b,X,fe,Y){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,X,fe,Y),le.viewport(ae.copy(Te).multiplyScalar(ke()).round())},this.getScissor=function(b){return b.copy(be)},this.setScissor=function(b,X,fe,Y){b.isVector4?be.set(b.x,b.y,b.z,b.w):be.set(b,X,fe,Y),le.scissor(ge.copy(be).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(b){le.setScissorTest(ze=b)},this.setOpaqueSort=function(b){Le=b},this.setTransparentSort=function(b){He=b},this.getClearColor=function(b){return b.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(b=!0,X=!0,fe=!0){let Y=0;if(b){let H=!1;if(ce!==null){let Ce=ce.texture.format;H=m.has(Ce)}if(H){let Ce=ce.texture.type,Oe=d.has(Ce),Fe=T.getClearColor(),Be=T.getClearAlpha(),Ke=Fe.r,st=Fe.g,ut=Fe.b;Oe?(_[0]=Ke,_[1]=st,_[2]=ut,_[3]=Be,D.clearBufferuiv(D.COLOR,0,_)):(S[0]=Ke,S[1]=st,S[2]=ut,S[3]=Be,D.clearBufferiv(D.COLOR,0,S))}else Y|=D.COLOR_BUFFER_BIT}X&&(Y|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",q,!1),T.dispose(),se.dispose(),j.dispose(),Ue.dispose(),ye.dispose(),C.dispose(),B.dispose(),ee.dispose(),te.dispose(),de.dispose(),z.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Ot),pe.removeEventListener("sessionend",Bt),Jt.stop()};function Ze(b){b.preventDefault(),lh("WebGLRenderer: Context Lost."),I=!0}function $e(){lh("WebGLRenderer: Context Restored."),I=!1;let b=it.autoReset,X=F.enabled,fe=F.autoUpdate,Y=F.needsUpdate,H=F.type;Ie(),it.autoReset=b,F.enabled=X,F.autoUpdate=fe,F.needsUpdate=Y,F.type=H}function q(b){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function De(b){let X=b.target;X.removeEventListener("dispose",De),Qe(X)}function Qe(b){It(b),ye.remove(b)}function It(b){let X=ye.get(b).programs;X!==void 0&&(X.forEach(function(fe){z.releaseProgram(fe)}),b.isShaderMaterial&&z.releaseShaderCache(b))}this.renderBufferDirect=function(b,X,fe,Y,H,Ce){X===null&&(X=we);let Oe=H.isMesh&&H.matrixWorld.determinantAffine()<0,Fe=yn(b,X,fe,Y,H);le.setMaterial(Y,Oe);let Be=fe.index,Ke=1;if(Y.wireframe===!0){if(Be=ee.getWireframeAttribute(fe),Be===void 0)return;Ke=2}let st=fe.drawRange,ut=fe.attributes.position,We=st.start*Ke,rt=(st.start+st.count)*Ke;Ce!==null&&(We=Math.max(We,Ce.start*Ke),rt=Math.min(rt,(Ce.start+Ce.count)*Ke)),Be!==null?(We=Math.max(We,0),rt=Math.min(rt,Be.count)):ut!=null&&(We=Math.max(We,0),rt=Math.min(rt,ut.count));let Nt=rt-We;if(Nt<0||Nt===1/0)return;te.setup(H,Y,Fe,fe,Be);let At,nt=R;if(Be!==null&&(At=M.get(Be),nt=J,nt.setIndex(At)),H.isMesh)Y.wireframe===!0?(le.setLineWidth(Y.wireframeLinewidth*ke()),nt.setMode(D.LINES)):nt.setMode(D.TRIANGLES);else if(H.isLine){let Ye=Y.linewidth;Ye===void 0&&(Ye=1),le.setLineWidth(Ye*ke()),H.isLineSegments?nt.setMode(D.LINES):H.isLineLoop?nt.setMode(D.LINE_LOOP):nt.setMode(D.LINE_STRIP)}else H.isPoints?nt.setMode(D.POINTS):H.isSprite&&nt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))nt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ye=H._multiDrawStarts,Re=H._multiDrawCounts,Tt=H._multiDrawCount,ct=Be?M.get(Be).bytesPerElement:1,nn=ye.get(Y).currentProgram.getUniforms();for(let tn=0;tn<Tt;tn++)nn.setValue(D,"_gl_DrawID",tn),nt.render(Ye[tn]/ct,Re[tn])}else if(H.isInstancedMesh)nt.renderInstances(We,Nt,H.count);else if(fe.isInstancedBufferGeometry){let Ye=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Re=Math.min(fe.instanceCount,Ye);nt.renderInstances(We,Nt,Re)}else nt.render(We,Nt)};function tt(b,X,fe,Y){U!==null&&b.isNodeMaterial&&U.setObject(Y,b),me===!0&&ie.setState(b,fe,!1),b.transparent===!0&&b.side===Un&&b.forceSinglePass===!1?(b.side=Ln,b.needsUpdate=!0,dt(b,X,Y),b.side=ys,b.needsUpdate=!0,dt(b,X,Y),b.side=Un):dt(b,X,Y)}this.compile=function(b,X,fe=null){fe===null&&(fe=b),U!==null&&U.renderStart(b,X,fe),w=j.get(fe),w.init(X),A.push(w),fe.traverseVisible(function(H){H.isLight&&H.layers.test(X.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),b!==fe&&b.traverseVisible(function(H){H.isLight&&H.layers.test(X.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),_e=this.localClippingEnabled,me=ie.init(this.clippingPlanes,_e),me===!0&&ie.setGlobalState(this.clippingPlanes,X),U!==null&&F.render(w.state.shadowsArray,fe,X);let Y=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Ce=H.material;if(Ce)if(Array.isArray(Ce))for(let Oe=0;Oe<Ce.length;Oe++){let Fe=Ce[Oe];tt(Fe,fe,X,H),Y.add(Fe)}else tt(Ce,fe,X,H),Y.add(Ce)}),w=A.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(b,X,fe=null){let Y=this.compile(b,X,fe);return new Promise(H=>{function Ce(){if(Y.forEach(function(Oe){let Be=ye.get(Oe).currentProgram;(Be===void 0||Be.isReady())&&Y.delete(Oe)}),Y.size===0){H(b);return}setTimeout(Ce,10)}Ne.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let St=null;function Mt(b){St&&St(b)}function Ot(){Jt.stop()}function Bt(){Jt.start()}let Jt=new Ff;Jt.setAnimationLoop(Mt),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(b){St=b,pe.setAnimationLoop(b),b===null?Jt.stop():Jt.start()},pe.addEventListener("sessionstart",Ot),pe.addEventListener("sessionend",Bt),this.render=function(b,X){if(X!==void 0&&X.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(b,X);let fe=pe.enabled===!0&&pe.isPresenting===!0,Y=N!==null&&(ce===null||fe)&&N.begin(L,ce);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(X),X=pe.getCamera()),b.isScene===!0&&b.onBeforeRender(L,b,X,ce),w=j.get(b,A.length),w.init(X),w.state.textureUnits=Ue.getTextureUnits(),A.push(w),xe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ue.setFromArrayCamera(X):$.setFromProjectionMatrix(xe,jn,X.reversedDepth),_e=this.localClippingEnabled,me=ie.init(this.clippingPlanes,_e),E=se.get(b,x.length),E.init(),x.push(E),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Oe=L.xr.getDepthSensingMesh();Oe!==null&&wt(Oe,X,-1/0,L.sortObjects)}wt(b,X,0,L.sortObjects),E.finish(),U!==null&&U.updateLights(w.state.lightsArray),L.sortObjects===!0&&E.sort(Le,He),Ge=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Ge&&T.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),me===!0&&ie.beginShadows();let H=w.state.shadowsArray;if(F.render(H,b,X),me===!0&&ie.endShadows(),(Y&&N.hasRenderPass())===!1){let Oe=E.opaque,Fe=E.transmissive;if(w.setupLights(),X.isArrayCamera){let Be=X.cameras;if(Fe.length>0)for(let Ke=0,st=Be.length;Ke<st;Ke++){let ut=Be[Ke];mt(Oe,Fe,b,ut)}Ge&&T.render(b);for(let Ke=0,st=Be.length;Ke<st;Ke++){let ut=Be[Ke];bt(E,b,ut,ut.viewport)}}else Fe.length>0&&mt(Oe,Fe,b,X),Ge&&T.render(b),bt(E,b,X)}ce!==null&&Z===0&&(Ue.updateMultisampleRenderTarget(ce),Ue.updateRenderTargetMipmap(ce)),Y&&N.end(L),b.isScene===!0&&b.onAfterRender(L,b,X),te.resetDefaultState(),G=-1,ne=null,A.pop(),A.length>0?(w=A[A.length-1],Ue.setTextureUnits(w.state.textureUnits),me===!0&&ie.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function wt(b,X,fe,Y){if(b.visible===!1)return;if(b.layers.test(X.layers)){if(b.isGroup)fe=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(X);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Oe=X.isArrayCamera?ue:$;if(!b.frustumCulled||b.intersectsFrustum(Oe)){Y&&ve.setFromMatrixPosition(b.matrixWorld).applyMatrix4(xe);let Fe=B.update(b),Be=b.material;Be.visible&&E.push(b,Fe,Be,fe,ve.z,null,X)}}else if(b.isMesh||b.isLine||b.isPoints){let Oe=X.isArrayCamera?ue:$;if(!b.frustumCulled||b.intersectsFrustum(Oe)){let Fe=B.update(b),Be=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ve.copy(b.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),ve.copy(Fe.boundingSphere.center)),ve.applyMatrix4(b.matrixWorld).applyMatrix4(xe)),Array.isArray(Be)){let Ke=Fe.groups;for(let st=0,ut=Ke.length;st<ut;st++){let We=Ke[st],rt=Be[We.materialIndex];rt&&rt.visible&&E.push(b,Fe,rt,fe,ve.z,We,X)}}else Be.visible&&E.push(b,Fe,Be,fe,ve.z,null,X)}}}let Ce=b.children;for(let Oe=0,Fe=Ce.length;Oe<Fe;Oe++)wt(Ce[Oe],X,fe,Y)}function bt(b,X,fe,Y){let{opaque:H,transmissive:Ce,transparent:Oe}=b;w.setupLightsView(fe),me===!0&&ie.setGlobalState(L.clippingPlanes,fe),Y&&le.viewport(ae.copy(Y)),H.length>0&&Kt(H,X,fe),Ce.length>0&&Kt(Ce,X,fe),Oe.length>0&&Kt(Oe,X,fe),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function mt(b,X,fe,Y){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let We=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new xn(1,1,{generateMipmaps:!0,type:We?Yn:Fn,minFilter:qn,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Ce=w.state.transmissionRenderTarget[Y.id],Oe=Y.viewport||ae;Ce.setSize(Oe.z*L.transmissionResolutionScale,Oe.w*L.transmissionResolutionScale);let Fe=L.getRenderTarget(),Be=L.getActiveCubeFace(),Ke=L.getActiveMipmapLevel();L.setRenderTarget(Ce),L.getClearColor(re),Me=L.getClearAlpha(),Me<1&&L.setClearColor(16777215,.5),L.clear(),Ge&&T.render(fe);let st=L.toneMapping;L.toneMapping=wi;let ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),me===!0&&ie.setGlobalState(L.clippingPlanes,Y),Kt(b,fe,Y),Ue.updateMultisampleRenderTarget(Ce),Ue.updateRenderTargetMipmap(Ce),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let rt=0,Nt=X.length;rt<Nt;rt++){let At=X[rt],{object:nt,geometry:Ye,material:Re,group:Tt}=At;if(Re.side===Un&&nt.layers.test(Y.layers)){let ct=Re.side;Re.side=Ln,Re.needsUpdate=!0,An(nt,fe,Y,Ye,Re,Tt),Re.side=ct,Re.needsUpdate=!0,We=!0}}We===!0&&(Ue.updateMultisampleRenderTarget(Ce),Ue.updateRenderTargetMipmap(Ce))}L.setRenderTarget(Fe,Be,Ke),L.setClearColor(re,Me),ut!==void 0&&(Y.viewport=ut),L.toneMapping=st}function Kt(b,X,fe){let Y=X.isScene===!0?X.overrideMaterial:null;for(let H=0,Ce=b.length;H<Ce;H++){let Oe=b[H],{object:Fe,geometry:Be,group:Ke}=Oe,st=Oe.material;st.allowOverride===!0&&Y!==null&&(st=Y),Fe.layers.test(fe.layers)&&An(Fe,X,fe,Be,st,Ke)}}function An(b,X,fe,Y,H,Ce){U!==null&&H.isNodeMaterial&&U.setObject(b,H),b.onBeforeRender(L,X,fe,Y,H,Ce),b.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(L,X,fe,Y,b,Ce),H.transparent===!0&&H.side===Un&&H.forceSinglePass===!1?(H.side=Ln,H.needsUpdate=!0,L.renderBufferDirect(fe,X,Y,H,b,Ce),H.side=ys,H.needsUpdate=!0,L.renderBufferDirect(fe,X,Y,H,b,Ce),H.side=Un):L.renderBufferDirect(fe,X,Y,H,b,Ce),b.onAfterRender(L,X,fe,Y,H,Ce)}function $t(b){let X=0;for(let fe of b)fe.texture!==null&&X++;return X}function dt(b,X,fe){X.isScene!==!0&&(X=we);let Y=ye.get(b),H=w.state.lights,Ce=w.state.shadowsArray,Oe=H.state.version,Fe=z.getParameters(b,H.state,Ce,X,fe,w.state.lightProbeGridArray),Be=z.getProgramCacheKey(Fe),Ke=Y.programs;Y.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,Y.fog=X.fog;let st=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Y.envMap=C.get(b.envMap||Y.environment,st),Y.envMapRotation=Y.environment!==null&&b.envMap===null?X.environmentRotation:b.envMapRotation,Ke===void 0&&(b.addEventListener("dispose",De),Ke=new Map,Y.programs=Ke,Y.programVariants=new Map);let ut=Ke.get(Be);if(ut!==void 0){if(Y.currentProgram===ut&&Y.lightsStateVersion===Oe)return fn(b,Fe),ut}else Fe.uniforms=z.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,fe,Fe),b.onBeforeCompile(Fe,L),ut=z.acquireProgram(Fe,Be),Ke.set(Be,ut),Y.uniforms=Fe.uniforms;let We=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(We.clippingPlanes=ie.uniform),fn(b,Fe),Y.needsLights=Di(b),Y.lightsStateVersion=Oe,Y.needsLights&&(We.ambientLightColor.value=H.state.ambient,We.lightProbe.value=H.state.probe,We.sunLights.value=H.state.sun,We.sunLightShadows.value=H.state.sunShadow,We.directionalLights.value=H.state.directional,We.directionalLightShadows.value=H.state.directionalShadow,We.spotLights.value=H.state.spot,We.spotLightShadows.value=H.state.spotShadow,We.rectAreaLights.value=H.state.rectArea,We.ltc_1.value=H.state.rectAreaLTC1,We.ltc_2.value=H.state.rectAreaLTC2,We.pointLights.value=H.state.point,We.pointLightShadows.value=H.state.pointShadow,We.hemisphereLights.value=H.state.hemi,We.sunShadowMatrix.value=H.state.sunShadowMatrix,We.sunShadowCascade.value=H.state.sunShadowCascade,We.directionalShadowMatrix.value=H.state.directionalShadowMatrix,We.spotLightMatrix.value=H.state.spotLightMatrix,We.spotLightMap.value=H.state.spotLightMap,We.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.numLightProbeGrids=$t(w.state.lightProbeGridArray),Y.currentProgram=ut,Y.uniformsList=null,ut}function ai(b,X,fe,Y,H){let Ce=ye.get(b),Oe=Ce.currentProgram.id+","+Y+","+H,Fe=Ce.programVariants.get(Oe);return Fe===void 0?(Fe=dt(b,X,fe),Ce.programVariants.set(Oe,Fe)):(Ce.currentProgram=Fe,Ce.uniformsList=null,Ce.outputColorSpace=Y,Ce.toneMapping=H),Fe}function zt(b){if(b.uniformsList===null){let X=b.currentProgram.getUniforms();b.uniformsList=Pr.seqWithValue(X.seq,b.uniforms)}return b.uniformsList}function fn(b,X){let fe=ye.get(b);fe.outputColorSpace=X.outputColorSpace,fe.batching=X.batching,fe.batchingColor=X.batchingColor,fe.instancing=X.instancing,fe.instancingColor=X.instancingColor,fe.instancingMorph=X.instancingMorph,fe.skinning=X.skinning,fe.morphTargets=X.morphTargets,fe.morphNormals=X.morphNormals,fe.morphColors=X.morphColors,fe.morphTargetsCount=X.morphTargetsCount,fe.numClippingPlanes=X.numClippingPlanes,fe.numIntersection=X.numClipIntersection,fe.vertexAlphas=X.vertexAlphas,fe.vertexTangents=X.vertexTangents,fe.toneMapping=X.toneMapping}function yn(b,X,fe,Y,H){X.isScene!==!0&&(X=we),Ue.resetTextureUnits();let Ce=X.fog,Oe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?X.environment:null,Fe=ce===null?L.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:yt.workingColorSpace,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ke=C.get(Y.envMap||Oe,Be),st=Y.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ut=!!fe.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),We=!!fe.morphAttributes.position,rt=!!fe.morphAttributes.normal,Nt=!!fe.morphAttributes.color,At=wi;Y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(At=L.toneMapping);let nt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Ye=nt!==void 0?nt.length:0,Re=ye.get(Y),Tt=w.state.lights;if(me===!0&&(_e===!0||b!==ne)){let gt=b===ne&&Y.id===G;ie.setState(Y,b,gt)}let ct=!1,nn=!1;Y.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Tt.state.version||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==Ke||Y.fog===!0&&Re.fog!==Ce||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ie.numPlanes||Re.numIntersection!==ie.numIntersection)||Re.vertexAlphas!==st||Re.vertexTangents!==ut||Re.morphTargets!==We||Re.morphNormals!==rt||Re.morphColors!==Nt||Re.morphTargetsCount!==Ye||Re.numLightProbeGrids!==$t(w.state.lightProbeGridArray)?ct=!0:(Re.outputColorSpace!==Fe||Re.toneMapping!==At)&&(nn=!0):(ct=!0,Re.__version=Y.version);let tn=Re.currentProgram;(ct===!0||nn===!0)&&(tn=nn===!0?ai(Y,X,H,Fe,At):dt(Y,X,H),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,tn,Re));let sn=!1,kt=!1,Kn=!1,vt=tn.getUniforms(),rn=Re.uniforms;if(le.useProgram(tn.program)&&(sn=!0,kt=!0,Kn=!0),Y.id!==G&&(G=Y.id,kt=!0),sn||ne!==b){le.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),vt.setValue(D,"projectionMatrix",b.projectionMatrix),vt.setValue(D,"viewMatrix",b.matrixWorldInverse);let Qt=vt.map.cameraPosition;Qt!==void 0&&Qt.setValue(D,Xe.setFromMatrixPosition(b.matrixWorld)),Je.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&vt.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),ne!==b&&(ne=b,kt=!0,Kn=!0)}if(Re.needsLights&&(Tt.state.sunShadowMap.length>0&&vt.setValue(D,"sunShadowMap",Tt.state.sunShadowMap,Ue),Tt.state.directionalShadowMap.length>0&&vt.setValue(D,"directionalShadowMap",Tt.state.directionalShadowMap,Ue),Tt.state.spotShadowMap.length>0&&vt.setValue(D,"spotShadowMap",Tt.state.spotShadowMap,Ue),Tt.state.pointShadowMap.length>0&&vt.setValue(D,"pointShadowMap",Tt.state.pointShadowMap,Ue)),H.isSkinnedMesh){vt.setOptional(D,H,"bindMatrix"),vt.setOptional(D,H,"bindMatrixInverse");let gt=H.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),vt.setValue(D,"boneTexture",gt.boneTexture,Ue))}H.isBatchedMesh&&(vt.setOptional(D,H,"batchingTexture"),vt.setValue(D,"batchingTexture",H._matricesTexture,Ue),vt.setOptional(D,H,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",H._indirectTexture,Ue),vt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",H._colorsTexture,Ue));let Nn=fe.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&W.update(H,fe,tn),(kt||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,vt.setValue(D,"receiveShadow",H.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&X.environment!==null&&(rn.envMapIntensity.value=X.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=J_()),kt){if(vt.setValue(D,"toneMappingExposure",L.toneMappingExposure),Re.needsLights&&Li(rn,Kn),Ce&&Y.fog===!0&&he.refreshFogUniforms(rn,Ce),he.refreshMaterialUniforms(rn,Y,oe,Ae,w.state.transmissionRenderTarget[b.id]),Re.needsLights&&Re.numLightProbeGrids>0){let gt=y,Qt=0;for(let En of w.state.lightProbeGridArray)En.texture!==null&&(gt.textures[Qt]=En.texture,gt.min[Qt]=En.boundingBox.min,gt.max[Qt]=En.boundingBox.max,gt.resolution[Qt]=En.resolution,Qt++);for(let En in gt)gt[En].length=Qt;rn.probesSH.value=gt.textures,rn.probesMin.value=gt.min,rn.probesMax.value=gt.max,rn.probesResolution.value=gt.resolution}Pr.upload(D,zt(Re),rn,Ue)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Pr.upload(D,zt(Re),rn,Ue),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&vt.setValue(D,"center",H.center),vt.setValue(D,"modelViewMatrix",H.modelViewMatrix),vt.setValue(D,"normalMatrix",H.normalMatrix),vt.setValue(D,"modelMatrix",H.matrixWorld),Y.uniformsGroups!==void 0){let gt=Y.uniformsGroups;for(let Qt=0,En=gt.length;Qt<En;Qt++){let zr=gt[Qt];de.update(zr,tn),de.bind(zr,tn)}}return tn}function Li(b,X){b.ambientLightColor.needsUpdate=X,b.lightProbe.needsUpdate=X,b.sunLights.needsUpdate=X,b.sunLightShadows.needsUpdate=X,b.directionalLights.needsUpdate=X,b.directionalLightShadows.needsUpdate=X,b.pointLights.needsUpdate=X,b.pointLightShadows.needsUpdate=X,b.spotLights.needsUpdate=X,b.spotLightShadows.needsUpdate=X,b.rectAreaLights.needsUpdate=X,b.hemisphereLights.needsUpdate=X}function Di(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(b,X,fe){let Y=ye.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ye.get(b.texture).__webglTexture=X,ye.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:fe,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,X){let fe=ye.get(b);fe.__webglFramebuffer=X,fe.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(b,X=0,fe=0){ce=b,k=X,Z=fe;let Y=null,H=!1,Ce=!1;if(b){let Fe=ye.get(b);if(Fe.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(D.FRAMEBUFFER,Fe.__webglFramebuffer),ae.copy(b.viewport),ge.copy(b.scissor),Se=b.scissorTest,le.viewport(ae),le.scissor(ge),le.setScissorTest(Se),G=-1;return}else if(Fe.__webglFramebuffer===void 0)Ue.setupRenderTarget(b);else if(Fe.__hasExternalTextures)Ue.rebindTextures(b,ye.get(b.texture).__webglTexture,ye.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let st=b.depthTexture;if(Fe.__boundDepthTexture!==st){if(st!==null&&ye.has(st)&&(b.width!==st.image.width||b.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(b)}}let Be=b.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ce=!0);let Ke=ye.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ke[X])?Y=Ke[X][fe]:Y=Ke[X],H=!0):b.samples>0&&Ue.useMultisampledRTT(b)===!1?Y=ye.get(b).__webglMultisampledFramebuffer:Array.isArray(Ke)?Y=Ke[fe]:Y=Ke,ae.copy(b.viewport),ge.copy(b.scissor),Se=b.scissorTest}else ae.copy(Te).multiplyScalar(oe).floor(),ge.copy(be).multiplyScalar(oe).floor(),Se=ze;if(fe!==0&&(Y=O),le.bindFramebuffer(D.FRAMEBUFFER,Y)&&le.drawBuffers(b,Y),le.viewport(ae),le.scissor(ge),le.setScissorTest(Se),H){let Fe=ye.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+X,Fe.__webglTexture,fe)}else if(Ce){let Fe=X;for(let Be=0;Be<b.textures.length;Be++){let Ke=ye.get(b.textures[Be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Be,Ke.__webglTexture,fe,Fe)}}else if(b!==null&&fe!==0){let Fe=ye.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fe.__webglTexture,fe)}G=-1};function yi(b){let X=ye.get(b);return(X.__readFormat!==b.format||X.__readType!==b.type)&&(X.__readFormat=b.format,X.__readType=b.type,X.__formatReadable=Je.textureFormatReadable(b.format),X.__typeReadable=Je.textureTypeReadable(b.type)),X}this.readRenderTargetPixels=function(b,X,fe,Y,H,Ce,Oe,Fe=0){if(!(b&&b.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe],Array.isArray(Be)&&(Be=Be[0])),Be){le.bindFramebuffer(D.FRAMEBUFFER,Be);try{let Ke=b.textures[Fe],st=Ke.format,ut=Ke.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Fe);let We=yi(Ke);if(We.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=b.width-Y&&fe>=0&&fe<=b.height-H&&D.readPixels(X,fe,Y,H,Q.convert(st),Q.convert(ut),Ce)}finally{let Ke=ce!==null?ye.get(ce).__webglFramebuffer:null;le.bindFramebuffer(D.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(b,X,fe,Y,H,Ce,Oe,Fe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe],Array.isArray(Be)&&(Be=Be[0])),Be)if(X>=0&&X<=b.width-Y&&fe>=0&&fe<=b.height-H){le.bindFramebuffer(D.FRAMEBUFFER,Be);let Ke=b.textures[Fe],st=Ke.format,ut=Ke.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Fe);let We=yi(Ke);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,rt),D.bufferData(D.PIXEL_PACK_BUFFER,Ce.byteLength,D.STREAM_READ),D.readPixels(X,fe,Y,H,Q.convert(st),Q.convert(ut),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Nt=ce!==null?ye.get(ce).__webglFramebuffer:null;le.bindFramebuffer(D.FRAMEBUFFER,Nt);let At=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await nf(D,At,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ce),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(rt),D.deleteSync(At),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,X=null,fe=0){let Y=Math.pow(2,-fe),H=Math.floor(b.image.width*Y),Ce=Math.floor(b.image.height*Y),Oe=X!==null?X.x:0,Fe=X!==null?X.y:0;Ue.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,fe,0,0,Oe,Fe,H,Ce),le.unbindTexture()},this.copyTextureToTexture=function(b,X,fe=null,Y=null,H=0,Ce=0){let Oe,Fe,Be,Ke,st,ut,We,rt,Nt,At=b.isCompressedTexture?b.mipmaps[Ce]:b.image;if(fe!==null)Oe=fe.max.x-fe.min.x,Fe=fe.max.y-fe.min.y,Be=fe.isBox3?fe.max.z-fe.min.z:1,Ke=fe.min.x,st=fe.min.y,ut=fe.isBox3?fe.min.z:0;else{let vt=Math.pow(2,-H);Oe=Math.floor(At.width*vt),Fe=Math.floor(At.height*vt),b.isDataArrayTexture?Be=At.depth:b.isData3DTexture?Be=Math.floor(At.depth*vt):Be=1,Ke=0,st=0,ut=0}Y!==null?(We=Y.x,rt=Y.y,Nt=Y.z):(We=0,rt=0,Nt=0);let nt=Q.convert(X.format),Ye=Q.convert(X.type),Re;X.isData3DTexture?(Ue.setTexture3D(X,0),Re=D.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ue.setTexture2DArray(X,0),Re=D.TEXTURE_2D_ARRAY):(Ue.setTexture2D(X,0),Re=D.TEXTURE_2D),le.activeTexture(D.TEXTURE0),le.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),le.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),le.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);let Tt=le.getParameter(D.UNPACK_ROW_LENGTH),ct=le.getParameter(D.UNPACK_IMAGE_HEIGHT),nn=le.getParameter(D.UNPACK_SKIP_PIXELS),tn=le.getParameter(D.UNPACK_SKIP_ROWS),sn=le.getParameter(D.UNPACK_SKIP_IMAGES);le.pixelStorei(D.UNPACK_ROW_LENGTH,At.width),le.pixelStorei(D.UNPACK_IMAGE_HEIGHT,At.height),le.pixelStorei(D.UNPACK_SKIP_PIXELS,Ke),le.pixelStorei(D.UNPACK_SKIP_ROWS,st),le.pixelStorei(D.UNPACK_SKIP_IMAGES,ut);let kt=b.isDataArrayTexture||b.isData3DTexture,Kn=X.isDataArrayTexture||X.isData3DTexture;if(b.isDepthTexture){let vt=ye.get(b),rn=ye.get(X),Nn=ye.get(vt.__renderTarget),gt=ye.get(rn.__renderTarget);le.bindFramebuffer(D.READ_FRAMEBUFFER,Nn.__webglFramebuffer),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Qt=0;Qt<Be;Qt++)kt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(b).__webglTexture,H,ut+Qt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(X).__webglTexture,Ce,Nt+Qt)),D.blitFramebuffer(Ke,st,Ke+Oe,st+Fe,We,rt,We+Oe,rt+Fe,D.DEPTH_BUFFER_BIT,D.NEAREST);le.bindFramebuffer(D.READ_FRAMEBUFFER,null),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||ye.has(b)){let vt=ye.get(b),rn=ye.get(X);le.bindFramebuffer(D.READ_FRAMEBUFFER,P),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,K);for(let Nn=0;Nn<Be;Nn++)kt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.__webglTexture,H,ut+Nn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,H),Kn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,Ce,Nt+Nn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,Ce),H!==0?D.blitFramebuffer(Ke,st,Ke+Oe,st+Fe,We,rt,We+Oe,rt+Fe,D.COLOR_BUFFER_BIT,D.NEAREST):Kn?D.copyTexSubImage3D(Re,Ce,We,rt,Nt+Nn,Ke,st,Oe,Fe):D.copyTexSubImage2D(Re,Ce,We,rt,Ke,st,Oe,Fe);le.bindFramebuffer(D.READ_FRAMEBUFFER,null),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Kn?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Re,Ce,We,rt,Nt,Oe,Fe,Be,nt,Ye,At.data):X.isCompressedArrayTexture?D.compressedTexSubImage3D(Re,Ce,We,rt,Nt,Oe,Fe,Be,nt,At.data):D.texSubImage3D(Re,Ce,We,rt,Nt,Oe,Fe,Be,nt,Ye,At):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ce,We,rt,Oe,Fe,nt,Ye,At.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ce,We,rt,At.width,At.height,nt,At.data):D.texSubImage2D(D.TEXTURE_2D,Ce,We,rt,Oe,Fe,nt,Ye,At);le.pixelStorei(D.UNPACK_ROW_LENGTH,Tt),le.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ct),le.pixelStorei(D.UNPACK_SKIP_PIXELS,nn),le.pixelStorei(D.UNPACK_SKIP_ROWS,tn),le.pixelStorei(D.UNPACK_SKIP_IMAGES,sn),Ce===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&D.generateMipmap(Re),le.unbindTexture()},this.initRenderTarget=function(b){ye.get(b).__webglFramebuffer===void 0&&Ue.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ue.setTextureCube(b,0):b.isData3DTexture?Ue.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ue.setTexture2DArray(b,0):Ue.setTexture2D(b,0),le.unbindTexture()},this.resetState=function(){k=0,Z=0,ce=null,le.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Fo=new V;function ni(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Fo.copy(e),Fo[n]=0,Fo.normalize();let c=.5*o/(o+a),h=1-Fo.angleTo(i)/l;return Math.sign(Fo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ri=class i extends di{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,h=new V(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,v=new V,m=.5/o;for(let d=0,_=0;d<f.length;d+=3,_+=2)switch(l.fromArray(f,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[d+0]=h.x*Math.sign(l.x)+c.x*r,f[d+1]=h.y*Math.sign(l.y)+c.y*r,f[d+2]=h.z*Math.sign(l.z)+c.z*r,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/g)){case 0:v.set(1,0,0),u[_+0]=ni(v,c,"z","y",r,n),u[_+1]=1-ni(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),u[_+0]=1-ni(v,c,"z","y",r,n),u[_+1]=1-ni(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),u[_+0]=1-ni(v,c,"x","z",r,e),u[_+1]=ni(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),u[_+0]=1-ni(v,c,"x","z",r,e),u[_+1]=1-ni(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),u[_+0]=1-ni(v,c,"x","y",r,e),u[_+1]=1-ni(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),u[_+0]=ni(v,c,"x","y",r,e),u[_+1]=1-ni(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Dr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],p=0,u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let p=0;p<i.length;++p){let u=i[p].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Yf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][p]);let g=Yf(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Yf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Wt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<t;g++){let v=h.getComponent(p,g);a.setComponent(p+f,g,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Zf({housing:i,base:e,body:t,well:n,box:s,circle:r,group:o,ring:a,glow:l,batch:c}){i.clear(),e.clear();let h=(N,L,I)=>new Rt({color:N,metalness:L,roughness:I}),f=h(16774892,.98,.132),p=h(15047239,.94,.18),u=h(8794117,.82,.236),g=h(1574658,.34,.25),v=h(1050116,.35,.36),m=new ms({color:13642758,metalness:.26,roughness:.21,clearcoat:1,clearcoatRoughness:.1}),d=new ln({color:16772263}),_=new ms({color:556417,clearcoat:1,clearcoatRoughness:.12,metalness:.24,roughness:.22}),S=h(16768930,.22,.25);function y(N,L,I){let U=N/2,O=L/2,P=new Yi;return P.moveTo(-U+I,-O),P.lineTo(U-I,-O),P.absarc(U-I,-O+I,I,-Math.PI/2,0),P.lineTo(U,O-I),P.absarc(U-I,O-I,I,0,Math.PI/2),P.lineTo(-U+I,O),P.absarc(-U+I,O-I,I,Math.PI/2,Math.PI),P.lineTo(-U,-O+I),P.absarc(-U+I,-O+I,I,Math.PI,Math.PI*1.5),P}function E(N,L,I,U,O,P,K){let k=new vo(y(L-2*K,I-2*K,U-K),{depth:P-O-2*K,bevelSegments:5,bevelSize:K,bevelThickness:K,curveSegments:14}),Z=new ht(k,N);Z.position.set(0,.038,O+K),i.add(Z)}function w(N,L,I,U,O,P){let K=y(L,I,U).getPoints(18).slice(0,-1).map(Z=>new V(Z.x,Z.y+.038,O)),k=new ht(new Bs(new ds(K,!0),232,P,12,!0),N);i.add(k)}E(g,2.71,3.18,.51,-1.045,-.43,.139),E(_,2.79,3.26,.52,-.94,.325,.154);for(let N of[-.83,-.77,-.705,-.638,-.573,-.508,-.443,-.378,-.313])w(_,2.78,3.24,.52,N,.025);w(f,2.776,3.242,.51,-.176,.027),w(S,2.78,3.244,.51,-.105,.044),w(f,2.785,3.249,.51,-.038,.024),E(f,2.803,3.282,.525,.043,.387,.145),E(m,2.67,3.19,.465,.184,.463,.116),w(p,2.595,3.11,.417,.417,.037),w(d,2.497,3.032,.376,.47,.031),E(v,2.372,2.941,.29,.33,.517,.069),w(p,2.327,2.865,.266,.497,.019),s(i,g,2.18,2.062,.081,.037,0,.113,.483);for(let N of[-1,1]){let L=l(i,.356,3.64,N*1.248,0,.535,"#ff5703");L.material.blending=pi,L.material.opacity=.83;for(let I of[-.823,1.055])r(i,p,.042,.032,N*1.014,I,.521),r(i,f,.029,.025,N*1.014,I,.54),s(i,v,.042,.008,.006,.002,N*1.014,I,.554).rotation.z=N*.7;for(let I=0;I<3;I++)s(i,p,.16,.012,.013,.005,N*.939,1.33+.036*(I-1),.52)}for(let[N,L,I,U,O]of[[g,-1.69,.093,2.66,1.16],[p,-1.646,.067,2.75,1.19],[f,-1.59,.092,2.84,1.27],[u,-1.535,.033,2.77,1.25]])s(e,N,U,I,O,I*.47,0,L,0);s(i,p,2.26,.53,.228,.093,0,-1.19,.422),s(i,g,2.22,.485,.211,.088,0,-1.19,.442);let x=o(n,0,0,-.024);r(x,u,.944,.015,0,0,0),r(x,v,.919,.016,0,0,.01);for(let N=0;N<20;N++)a(x,N%5?g:u,.165+N*.032,.006,0,0,.023);r(x,p,.187,.023,0,0,.028),r(x,g,.164,.022,0,0,.044),r(x,f,.044,.073,0,0,.078);for(let[N,L,I,U]of[[.935,.031,.022,p],[.92,.011,.05,f],[.9,.013,.036,u],[.81,.02,.049,u],[.79,.009,.066,p]])a(x,U,N,L,0,0,I);let A=new ln({color:16768388});for(let N=0;N<15;N++){let L=N*Math.PI*2/15,I=.85*Math.sin(L),U=.85*Math.cos(L);r(x,A,.017,.014,I,U,.07);let O=l(x,.112,.112,I,U,.084,"#ff8015");O.material.blending=pi}return c(e),{tube:d,pin:A}}function Jf({well:i,group:e,box:t,circle:n,ring:s,batch:r,glow:o,brass:a,ebony:l,chrome:c,lamp:h,paint:f,flat:p,colors:u}){let g=e(i),v=Math.PI,m=en.smoothstep,d=[],_=[],S=[],y=[],E=[],w=new Rt({color:14800841,metalness:.94,roughness:.185}),x=new Rt({color:12151860,metalness:.89,roughness:.23}),A=new Rt({color:1248781,roughness:.45});for(let ge of[w,x])ge.onBeforeCompile=Se=>{Se.fragmentShader=Se.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 ray=reflect(-normalize(vViewPosition),normal);
     float band=ray.y+.32*ray.x;
     float light=pow(max(0.,1.-abs(band-.38)*4.9),3.)+0.52*pow(max(0.,1.-abs(ray.x+.48)*7.),2.);
     float edge=pow(max(0.,1.-abs(band+.45)*5.),3.);
     outgoingLight=outgoingLight*(.26+.52*smoothstep(-.18,.33,band))
        +diffuse*vec3(1.08,.94,.83)*light+vec3(.39,.54,.67)*edge;
     #include <opaque_fragment>`)};function N(ge,Se,re){let Me=new ps(re.map(([Ee,Ae])=>new Pe(Ee,Ae)),48);Me.rotateX(v/2),ge.add(new ht(Me,Se))}let L=[],I=new Rt({color:7545875,roughness:.27,metalness:.45}),U=new Rt({roughness:.38,metalness:.05}),O=p(16759396),P=e(g,0,0,.39);t(P,l,1.65,.112,.032,.015,0,0,0);for(let ge of[-1,1])t(P,c,1.64,.014,.024,.006,0,ge*.045,.021);for(let ge=-3;ge<=3;ge++)t(P,a,.073,.013,.012,.005,ge*.103,0,.025);let K=e(g,0,0,.43),k=e(K);t(k,c,1.7,.022,.024,.009,0,.004,0),t(k,O,1.59,.009,.012,.003,0,-.014,.005);let Z=e(K);t(Z,l,.225,.085,.055,.019,0,.032,.008),t(Z,a,.181,.068,.052,.016,0,.031,.025),t(Z,U,.106,.023,.018,.008,0,.032,.05),n(Z,h,.016,.016,0,-.012,.046);let ce=o(Z,.28,.19,0,-.014,.06,"#fff4bf");ce.material.blending=pi;for(let ge of[-1,1]){let Se=e(g,ge*.876,0,.136);t(Se,l,.107,1.29,.058,.03,0,0,0);for(let Te of[-1,1])t(Se,c,.016,1.26,.03,.007,Te*.046,0,.025);let re=e(Se,0,0,.038);for(let Te=-11;Te<=11;Te++)t(re,a,.054,.017,.016,.005,0,Te*.05,0);_.push(re);let Me=e(Se,0,-.579,.045),Ee=e(Se,-ge*.049,.611,.062);L.push({wheel:Me,spindle:Ee});for(let[Te,be]of[[Me,.121],[Ee,.151]]){n(Te,A,be+.006,.067,0,0,.004),N(Te,w,[[be-.005,.006],[be+.003,.032],[be+.001,.05],[be-.004,.057],[be-.011,.061],[be-.019,.057],[be-.024,.047],[be-.024,.022]]),s(Te,x,be-.015,.0035,0,0,.06),n(Te,A,be-.022,.015,0,0,.031);let ze=o(Te,be*3,be*3,0,-.023,-.034,"#090302");ze.material.opacity=.88}let Ae=e(Me,0,0,.056);for(let Te=0;Te<12;Te++){let be=2*v*Te/12;t(Ae,x,.022,.027,.029,.005,Math.sin(be)*.082,Math.cos(be)*.082,0).rotation.z=-be}N(Ae,x,[[.083,-.011],[.082,.01],[.075,.018],[.063,.016],[.056,.009],[.057,-.009]]);for(let Te=0;Te<3;Te++)t(Ae,x,.129,.016,.019,.005,0,0,0).rotation.z=Te*v/3;E.push(Ae),n(Ee,U,.121,.026,0,0,.051);for(let Te=0;Te<6;Te++)s(Ee,U,.053+Te*.0118,.006,0,0,.064);let oe=e(Ee,0,0,.085);N(oe,w,[[.127,-.024],[.127,.001],[.124,.009],[.119,.013],[.112,.012],[.107,.006],[.107,-.012]]);for(let Te=0;Te<3;Te++){let be=2*v*Te/3+.24;t(oe,w,.031,.1,.029,.009,.075*Math.sin(be),.075*Math.cos(be),0).rotation.z=-be,n(oe,A,.007,.006,.091*Math.sin(be),.091*Math.cos(be),.015)}for(let Te of[Ae,oe])N(Te,w,[[.044,-.008],[.043,.017],[.037,.026],[.026,.027],[.021,.019],[.021,.006]]),n(Te,l,.022,.031,0,0,.005),n(Te,x,.015,.016,0,0,.024),t(Te,A,.024,.004,.003,.001,0,0,.033).rotation.z=.66;d.push(oe);let Le=e(g);t(Le,U,.017,1,.016,.007,0,0,0),y.push(Le);let He=e(g,ge*.857,0,.425);t(He,c,.143,.136,.053,.024,0,0,0),t(He,I,.121,.096,.026,.012,0,0,.029),n(He,a,.034,.017,0,0,.051),n(He,O,.016,.01,0,0,.063),S.push(He)}r(g);let G=[];for(let ge of[-1,1]){let Se=e(g,0,.736*ge,.391);t(Se,l,1.675,.082,.055,.02,0,0,0),t(Se,a,1.65,.04,.03,.012,0,-ge*.008,.028),t(Se,c,1.576,.014,.02,.005,0,-ge*.021,.047);for(let re of[-1,1])n(Se,l,.03,.023,re*.794,0,.044),n(Se,a,.016,.022,re*.794,0,.056);r(Se),G.push(Se)}let ne=1.54;function ae(ge,Se,re,Me,Ee){if(g.visible=ge,!g.visible)return;let{id:Ae,u:oe,dir:Le,from:He,to:Te}=re||{u:0,dir:1},be=Ae===2,ze=m(Se,.27,.89);g.position.z=-.098*(1-ze);let $=m(Se,.41,.9)+.019*Math.sin(v*m(Se,.89,.99)),ue=m(oe,.09,.84),me=Math.sin(v*m(oe,.82,.98)),_e=Math.sin(v*m(oe,0,.17)),xe=m(oe,.125,.832)+.013*me-.012*_e,Xe=Le*ne*xe,ve=-.75+1.5*ue,we=be?ve:Xe-Le*ne/2,Ge=be?1.5*ue:Xe,ke=!!re&&!Ee,Ve=m(oe,.01,.13)*(1-m(oe,.84,.98))*m(Se,.87,1);for(let Je of G)Je.visible=ke&&!be,Je.scale.y=m(oe,0,.095)*(1-m(oe,.89,1));let Ne=U.color.set(u[Me][1]);be&&Ne.set(u[He][1]).lerp(new je(u[Te][1]),m(oe,.015,.149)),U.emissive.copy(Ne).multiplyScalar(.026+.17*Ve),O.color.set(16760168).lerp(Ne,be?.7:0),P.visible=ke&&!be,P.position.y=we,P.scale.x=Ve,K.visible=be,K.position.y=we,K.scale.x=Ve,Z.position.x=.655*Math.sin(ue*5*v),ce.material.opacity=.67+.29*Math.cos(ue*10*v);for(let Je=0;Je<2;Je++){let le=2*Je-1,{spindle:it,wheel:ye}=L[Je];it.position.z=.035+.027*$,it.rotation.y=-le*(.085+.07*(1-$)),ye.rotation.y=-le*.075,_[Je].position.y=(Ge+.1*$)%.05,E[Je].rotation.z=le*((be?1:Le)*xe*6*v+$*v/2),d[Je].rotation.z=le*((be?4*v*ue:Le*2*v*xe)-$*2*v/3);let Ue=S[Je];Ue.position.y=we,Ue.visible=ke,Ue.position.x=le*(.954-.105*Ve),Ue.scale.setScalar(Ve);let C=y[Je],M=.611-we,ee=.082*le;C.visible=be,C.position.set(le*.89,(.611+we)/2,.392),C.rotation.z=-Math.atan2(ee,M),C.scale.y=Math.hypot(ee,M),C.scale.x=Ve}return{shift:Xe,scan:ve,progress:xe,engage:Ve}}return ae}var Yt=Math.PI,Ur=(i,e=.12,t=.27)=>new Rt({color:i,metalness:e,roughness:t}),Nr=i=>new ln({color:i}),K_=Ur(16771518),$i=Ur(16771783,.92,.17),Jn=Ur(15047504,.78,.22),Ci=Ur(2299410,.3),Eh=Ur(13318413,.3),bs=Nr(16768928),Kf=Nr(1445133);function xi(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var qt=(i,...e)=>xi(i,new jt,...e);function Ft(i,e,t,n,s,r,...o){return xi(i,new ht(new Ri(t,n,s,r<.04?1:2,r),e),...o)}function On(i,e,t,n,...s){let r=xi(i,new ht(new Pn(t,t,n,72),e),...s);return r.rotation.x=Yt/2,r}function Ts(i,e,t,n,...s){return xi(i,new ht(new Wn(t,n,5,t>.5?72:24),e),...s)}function Qi(i,e,t,n,s,r,o,a=Math.min(1024,Math.ceil(440*e))){let l=document.createElement("canvas");l.width=a,l.height=Math.max(2,Math.round(a*t/e));let c=l.getContext("2d"),h=new Xi(l);h.colorSpace=Ht,h.anisotropy=4;let f=xi(i,new ht(new an(e,t),new ln({map:h,transparent:!0,depthWrite:!1})),n,s,r);return f.paint=p=>{c.clearRect(0,0,l.width,l.height),c.save();try{p(c,l.width,l.height)}finally{c.restore()}h.needsUpdate=!0},f.paint(o),f}function Ys(i,e,t,n,s,r,o,a="#30160d",l=!1){return Qi(i,e,t,n,s,r,(c,h,f)=>{c.textAlign="center",c.textBaseline="middle",c.fillStyle=a,c.font=(l?"italic 1000 ":"bold ")+f*.83+"px Arial",c.fillText(o,h/2,f*.55,h*.98)})}function ws(i,e,t,n,s,r,o){return Qi(i,e,t,n,s,r,(a,l,c)=>{a.scale(l,c);let h=a.createRadialGradient(.5,.5,0,.5,.5,.5);h.addColorStop(0,o),h.addColorStop(.55,o+"99"),h.addColorStop(1,o+"00"),a.fillStyle=h,a.fillRect(0,0,1,1)},96)}function $f(i,e,t,n="en"){let s=n==="ca"?"GALERIA":n==="es"?"GALER\xCDA":"GALLERY",r=n==="en"?"DINER":"CAF\xC9",o=qt(i),a=qt(o),l=[],c=new Map,h=qt(o),f=qt(a);ws(h,4.4,.65,0,-1.72,-.52,"#180900"),ws(h,3.2,.34,0,-1.71,.08,"#110500"),ws(h,2.7,1.18,0,-2.08,-.21,"#ff841d").material.opacity=.32,Ft(f,Ci,2.47,.24,.94,.115,0,-1.61,0),Ft(f,Jn,2.51,.13,.97,.06,0,-1.53,0),Ft(f,Eh,2.62,3.24,.9,.4,0,0,-.09),Ft(f,$i,2.66,3.28,.68,.32,0,.03,.04),Ft(f,K_,2.62,3.24,.68,.32,0,.03,.105),Ft(f,Eh,2.39,3.01,.43,.21,0,.045,.25),Ft(f,Jn,2.34,2.96,.39,.19,0,.045,.29),Ft(f,Ci,2.26,2.87,.32,.16,0,.045,.345),Ft(f,$i,2.18,2.17,.2,.095,0,.11,.43),Ft(f,Kf,2.11,2.1,.21,.104,0,.11,.436);for(let B of[-1,1]){Ft(f,$i,.092,2.68,.125,.043,B*1.245,0,.334),Ft(f,Eh,.065,2.65,.096,.032,B*1.199,0,.408),Ft(f,bs,.022,2.54,.021,.01,B*1.197,0,.456);for(let z=0;z<9;z++)Ft(f,Ci,.046,.04,.39,.018,B*1.31,-.98+.078*z,-.08)}Ft(f,$i,2.61,.083,1.11,.041,0,-1.582,0);let p=qt(f,0,1.335,.51);Ys(p,1.34,.205,0,0,.006,"SPACE AGE","#ffdfa1",!0);for(let B of[-1,1]){for(let z=-1;z<=1;z++)Ft(p,Jn,.19-Math.abs(z)*.05,.014,.014,.006,B*.84,z*.045,0);Ft(f,bs,.026,2.43,.038,.012,B*1.146,.04,.458);for(let z=0;z<8;z++)Ft(f,Jn,.049,.017,.02,.008,B*.96,1.25+z*.021,.498)}let u=qt(a,0,.24,.55);ws(u,2.04,1.76,0,0,.003,"#ad3b0b");for(let B=0;B<7;B++)Ts(u,Nr(B===5?15703113:6829078),.67+.027*B,.004,0,0,.011);let g=Zf({housing:f,base:h,body:a,well:u,box:Ft,circle:On,group:qt,ring:Ts,glow:ws,batch:Z}),v=qt(u,0,0,.02);for(let B=0;B<60;B++){let z=B*Yt/30,he=.887;xi(v,new ht(new di(.009,B%5?.025:.06,.012),B%5?Jn:bs),he*Math.sin(z),he*Math.cos(z),0).rotation.z=-z}let m=qt(u,0,0,.105),d=Ys(a,1.89,.137,0,-.71,.579,"");function _(B){d.userData.value=null,d.paint((z,he,se)=>{z.textAlign="center",z.textBaseline="middle",z.font="bold "+se*.84+"px monospace",z.fillStyle="#ffe3ae",z.fillText(String(B+1).padStart(2,"0")+"  /  "+e[B].title.toUpperCase(),he/2,se*.5,he*.96)})}let S=qt(a,0,-1.195,.413),y=qt(S,0,0,.106),E=qt(S,0,0,-.106);E.rotation.x=Math.PI,On(S,Ci,.221,2.07,0,0,0).rotation.set(0,0,Math.PI/2);for(let B of[-1,1])On(S,Jn,.231,.038,B*1.023,0,0).rotation.set(0,0,Math.PI/2);for(let B=0;B<2;B++){let z=qt(S,0,0,0);z.rotation.x=(B?1:-1)*Math.PI/2,Ft(z,Jn,1.99,.265,.064,.03,0,0,.208),Ft(z,Ci,1.926,.213,.045,.019,0,0,.234),Ys(z,1.41,.108,0,0,.261,"S E L E C T O R    \u2022    1 5","#ffe0a8")}function x(B,z,he,se,j,ie=!1){let F=qt(B,z,0,0);Ft(F,$i,he,.421,.16,.075,0,0,.013),Ft(F,Ci,he-.032,.39,.18,.068,0,0,.028);let T=qt(F,0,0,.106),W=Ur(ie?16734222:16766867,.09,.31);W.emissive.set(ie?9642752:4860175),W.roughness=.19,W.metalness=.14,ie||(W.color.setHex(16756307),W.emissive.setHex(10047761));let R=Ft(T,W,he-.07,.344,.157,.056,0,0,0),J,Q;if(j===1||j===3){let de=new Pt;de.setAttribute("position",new xt([-.047,-.053,0,.05,0,0,-.047,.053,0],3));let Ie=xi(T,new ht(de,Kf),0,0,.081);Ie.rotation.z=j===1?Yt:0}else J=Ys(T,he-.124,.142,0,0,.081,se,ie&&j!==2?"#fff6d4":"#2e1208");j===2&&(Q=Ys(T,he-.124,.142,0,0,.081,"COLOR","#fff5da")),j===4&&(Q=Ys(T,he-.1,.137,0,0,.081,s,"#2e1208"));let te=Ft(T,Nr(16773042),he-.14,.012,.008,.004,0,.128,.079);return te.material.transparent=!0,te.material.opacity=.32,l.push({id:j,legend:J,back:Q,cap:T,hit:R,p:B,rim:te,pressed:-1e5,held:!1}),W}let A=x(E,0,1.05,s,0,!0);for(let B of[-1,1])On(E,$i,.177,.13,B*.831,0,.055),On(E,Jn,.133,.14,B*.831,0,.065),Ts(E,bs,.107,.008,B*.831,0,.143),On(E,Ci,.077,.15,B*.831,0,.074);x(y,-.79,.45,"",1);let N=x(y,-.225,.664,"COLOR",2,!0);x(y,.34,.45,"",3),x(y,.818,.48,r,4);let L=qt(a,0,-.855,.56),I=[["PLA",15560732],["Tangerine",15556634],["Glacier",5885652],["Porcelain",16773072],["Cherry",14426420],["Avocado",11124553],["Orchid",12947417]],U=new ms({roughness:.237,metalness:.04,clearcoat:.52,clearcoatRoughness:.135}),O=Ys(L,1.1,.088,0,.036,.02,"");function P(B){Ae=B,N.color.set(I[B][1]),N.emissive.copy(N.color).multiplyScalar(.17),K(B)}function K(B){O.userData.value=null,O.paint((z,he,se)=>{z.textAlign="center",z.fillStyle="#ffd894",z.font="bold "+se*.92+"px monospace",z.fillText(B===0?"INSTAX MINI":I[B][0].toUpperCase()+" PLA",he/2,se*.84)})}let k=qt(a,0,.24,.67);for(let B of[-1,1]){let z=qt(k,B*.945,0,0);for(let se of[-1,1]){let j=On(z,$i,.095,.029,0,se*.23,0);j.rotation.x=0}let he=On(z,U,.074,.44,0,0,0);he.rotation.x=0;for(let se=-8;se<=8;se++)Ts(z,U,.073,.009,0,se*.024,0).rotation.x=Yt/2}function Z(B){let z=new Map;for(let he of B.children.slice())he.isGroup&&Z(he),!(!he.isMesh||he.material.transparent||l.some(se=>se.hit===he))&&(z.has(he.material)||z.set(he.material,[]),z.get(he.material).push(he));for(let[he,se]of z)if(se.length>1){let j=se.map(ie=>{ie.updateMatrix(),B.remove(ie);let F=ie.geometry;return(F.index?F.toNonIndexed():F).applyMatrix4(ie.matrix)});B.add(new ht(Dr(j),he))}}Z(a),a.traverse(B=>{B.isMesh&&!B.material.transparent&&(B.renderOrder=-Math.round(B.getWorldPosition(new V).z*10))});function ce(B,z){let he=new Uint32Array(B,0,1)[0],se=Float32Array.from(new Int16Array(B,4,he*3),pe=>pe/100),j=new Pt;j.setAttribute("position",new Wt(se,3)),j.setIndex(new Wt(new Uint16Array(B,4+6*he),1)),j.computeVertexNormals(),j.computeBoundingBox();let ie=j.boundingBox.getCenter(new V),F=j.boundingBox.getSize(new V),T=U.clone(),W=e[z],R=[0,1,2,3].map(pe=>new je(W.palette[pe]||W.palette.at(-1))),J=R.map(pe=>pe.clone());Me.set(z,{recipe:R,next:J}),T.onBeforeCompile=pe=>{Xe(pe,R,J,[...W.levels,1e3,1e3,1e3].slice(0,3))},T.customProgramCacheKey=()=>"printed";let Q=new jt;xi(Q,new ht(j,T)).position.copy(ie).multiplyScalar(-1);let de=e[z].photo[3]>e[z].photo[2],Ie=xi(Q,new ht(new an(de?46:62,de?62:46),new ln({map:t[+de]})),-ie.x,-ie.y,W.photoZ-ie.z-.02);Q.traverse(pe=>pe.renderOrder=-9),Q.scale.setScalar(Math.min(1.55/F.x,1.39/F.y)),c.set(z,Q)}function G(B){Ve=B,m.clear(),m.add(c.get(B)),_(B)}let ne=qt(E);for(let B of[-1,1]){for(let z=0;z<36;z++){let he=z*Yt/18;xi(ne,new ht(new di(.004,.021,.009),$i),B*.831+.145*Math.sin(he),.145*Math.cos(he),.125).rotation.z=-he}On(ne,Ci,.048,.018,B*.831,0,.164),Ts(ne,Jn,.051,.005,B*.831,0,.174)}Z(ne);let ae=qt(v);On(ae,bs,.025,.018,0,.892,.018),Ts(ae,Jn,.027,.006,0,.892,.022);let ge=new mn({uniforms:{sweep:{value:0},strength:{value:1}},depthWrite:!1,transparent:!0,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float sweep,strength;
  void main(){
   vec2 q=abs(v-.5)-vec2(.43);if(length(max(q,0.))>.064)discard;
   float d=v.x+.26*v.y+.042*pow(abs(2.*v.y-1.),2.)-sweep;
   float broad=exp(-d*d*21.)*.12;
   float line=exp(-d*d*560.)*.14;
   float soft=.042*smoothstep(.1,1.,v.y);
   float shine=exp(-pow(abs(v.y-.975+.045*pow(abs(2.*v.x-1.),2.)),2.)*7700.);
   gl_FragColor=vec4(mix(vec3(.57,.76,1.),vec3(1.,.83,.59),v.y),strength*(broad+line+soft+.16*shine));
   #include <colorspace_fragment>
  }`}),Se=xi(a,new ht(new an(2.073,2.026),ge),0,.112,1.052);Se.renderOrder=6;let re=Qi(a,2.06,1.98,0,.115,.95,(B,z,he)=>{let se=B.createLinearGradient(0,0,z,he*.44);for(let[j,ie]of[[0,.09],[.26,.025],[.27,.08],[.34,.02],[.75,0],[.86,.041],[1,.003]])se.addColorStop(j,"rgba(255,227,193,"+ie+")");B.fillStyle=se,B.fillRect(0,0,z,he)},256),Me=new Map,Ee=Jf({well:u,group:qt,box:Ft,circle:On,ring:Ts,batch:Z,glow:ws,brass:Jn,ebony:Ci,chrome:$i,lamp:bs,paint:U,flat:Nr,colors:I}),Ae=0,oe=!0;function Le(B,z){let he=Ne&&Ne.id!==2,se=0;I[0][1]=Me.get(Ve)?.recipe.at(-1).getHex()??16763771,!Ae&&Ne?.id!==2&&(N.color.set(I[0][1]),N.emissive.copy(N.color).multiplyScalar(.17)),me.value=Ae?1:0,_e.value=Ne?.id===2&&Ne.to?1:0,xe.value.set(I[Ae][1]);let j=Ee(oe,z,Ne,Ae,!1);if(!oe||!j||(k.visible=!1,!Ne))return;let{u:ie,id:F,from:T,to:W,dir:R}=Ne,{scan:J,progress:Q,engage:te}=j,de=F===2;ve.material.opacity=.115*te,ve.material.color.copy(de?$.value:bs.color),D.material.opacity=.45+.55*te;let Ie=Q*R;if(ke.rotation.z=-(Ve+(de?0:Ie))*2*Yt/15,v.rotation.z+=de?0:Ie*Yt*2/15,de){m.rotation.y=B*(1-te),ze.value=J,ue.value=.48*te,N.color.set(I[T][1]).lerp($.value,ye(ie,.035,.25)),N.emissive.copy(N.color).multiplyScalar(.17+.48*te),O.scale.y=1-.99*Math.sin(Yt*ye(ie,.42,.58));return}let pe=m.children[0].children[0],Ze=pe.geometry.boundingBox,$e=ie<.5?ye(ie,.04,.5):ye(1-ie,.02,.5);Te.value=1,pe.position.y=-.5*(Ze.min.y+Ze.max.y)+R*(ie<.5?1:-1)*$e*1.54/m.children[0].scale.x,ke.rotation.z=-(T+Ne.jump*Q)*2*Yt/15,v.rotation.z=1.57+R*(2*Yt/15)*Q,m.rotation.y=B*(1-ye(ie,0,.33)),ve.material.color.set(6741503),ve.material.opacity=.31*se,d.rotation.x=R*Yt*(ye(ie,.33,.67)-(ie>=.5?1:0))}let He={value:999},Te={value:0},be={value:0},ze={value:-2},$={value:new je},ue={value:0},me={value:0},_e={value:0},xe={value:new je};function Xe(B,z,he,se){Object.assign(B.uniforms,{heightLimit:He,gate:Te,sweep:ze,ink:$,strength:ue,tilt:be,recipe:{value:z},nextBand:{value:he},levels:{value:se},blend:me,future:_e,coat:xe}),B.vertexShader=`uniform float heightLimit; varying float layerZ; varying vec3 local;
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
   totalEmissiveRadiance+=strength*(ink+.22)*(exp(-abs(f)*14.)*.48+exp(-abs(f)*120.)*1.5);`)}let ve=ws(u,1.95,1.78,0,0,.014,"#ffffff");ve.material.blending=pi,ve.material.opacity=0;let we=qt(u,0,0,.034),Ge=Nr(16767383);Ts(we,Jn,.852,.009);for(let B=0;B<15;B++){let z=2*Yt*B/15,he=.85*Math.sin(z),se=.85*Math.cos(z);On(we,Jn,.034,.012,he,se,0),On(we,Ci,.026,.012,he,se,.004)}Z(we);let ke=qt(u,0,0,.056);On(ke,Ge,.024,.01,0,.85,0);let D=ws(ke,.24,.24,0,.85,.007,"#ffac46");D.material.blending=pi;let Ve=0,Ne=null;function Je(B,z,he,se){Ne={id:B,from:z,to:he,dir:se,u:0,jump:se*((se*(he-z)+15)%15)},B===2&&$.value.set(I[he][1])}function le(B){let{id:z,from:he,to:se}=Ne;if(Ne.u<.5&&B>=.5)if(z===2)K(se);else{let j=m.children[0].children[0];j.scale.y=1,j.position.y=-j.geometry.boundingBox.getCenter(new V).y,m.clear(),m.add(c.get(se)),_(se)}Ne.u=B,B===1&&(z===2?P(se):(M(),G(se)),Ne=null)}function it(B,z){be.value=oe?0:.22,d.rotation.x=0,O.scale.y=1;let{id:he,from:se,to:j,u:ie,dir:F}=Ne||{u:0,dir:1},T=he===2,W=ye(ie,.04,.44)*(1-ye(ie,.56,1)),R=ye(ie,.09,.88),J=Math.sin(Yt*ye(ie,.81,1)),Q=Ne&&!T?F*R:0;ke.rotation.z=-(Ve+Q)*2*Yt/15,D.material.opacity=.48+.52*W,ve.material.opacity=W*.26,ve.material.color.copy(T?$.value:bs.color),ze.value=T?2.24*ye(ie,.13,.84)-1.12:-2,ue.value=W,k.rotation.y=.045*W*Math.sin(ie*Yt*2);for(let te of k.children)te.rotation.y=R*4*Yt,te.scale.set(1+.14*W,1+.38*W,1+.14*W);Le(B,z)}let ye=en.smoothstep;function Ue(B){let z=c.get(B),he=new jt;he.scale.copy(z.scale);for(let se of z.children)se.isMesh&&he.add(se.clone());return he}function C(B,z,he=!1){let se=Me.get(B);if(se)for(let j=0;j<4;j++)se.next[j].set(z[j]||z.at(-1)),he||se.recipe[j].copy(se.next[j])}function M(){Te.value=0,Ne=null,Ae=0;for(let B of c.values()){let z=B.children[0];z.scale.setScalar(1),z.position.y=-z.geometry.boundingBox.getCenter(new V).y}}function ee(B){for(let[z,he]of[[l[4].back,B==="es"?"GALER\xCDA":B==="ca"?"GALERIA":"GALLERY"],[l[4].legend,B==="en"?"DINER":"CAF\xC9"],[l[0].legend,B==="es"?"GALER\xCDA":B==="ca"?"GALERIA":"GALLERY"]])z.paint((se,j,ie)=>{se.textAlign="center",se.textBaseline="middle",se.fillStyle=z===l[0].legend?"#fff6d4":"#2e1208",se.font="bold "+ie*.83+"px Arial",se.fillText(he,j/2,ie*.55,j*.98)})}return{frameColor:B=>Me.get(B)?.next[0]||0,jewels:g,heightLimit:He,body:a,well:u,name:d,note:O,glass:re,stage:L,disc:m,recolor:C,translate:ee,stop:M,exhibit:Ue,cue:Je,advance:le,keys:l,rig:o,parse:ce,show:G,tint:P,colors:I,update(B,z,he,se,j=!1,ie,F=!1){l[4].legend.visible=F,l[4].back.visible=!F,F||(o.rotation.y=0),f.visible=h.visible=!0;let T=ye(B,.19,.85);a.rotation.y=j?0:.37*(1-B)-.17*Math.sin(B*Yt),a.rotation.x=j?0:.095*(1-B),ne.visible=!0,ae.visible=Se.visible=!1,ge.uniforms.sweep.value=-.34+1.92*ye(B,.07,.71)-.26*ye(B,.71,1),ge.uniforms.strength.value=.66+.23*Math.sin(B*Yt),Se.position.z=.77+.275*B,re.visible=j,re.position.z=.61+B*.33,re.material.opacity=.56+.35*Math.sin(Math.PI*B),v.rotation.z=B*1.57+he*.3;let W=ye(B,.21,.8);if(S.rotation.x=Yt*(1-W),S.position.z=.413+.035*W+.075*Math.sin(Yt*W),E.visible=W<.72,y.visible=W>.28,k.position.z=.35+.33*T,k.visible=B>.55,k.scale.y=.24+.76*ye(B,.55,.94),L.visible=B>.52,L.scale.y=ye(B,.52,.82),m.position.z=.108+.18*T,m.rotation.y=se+(j?-.26:.24)*(1-B)+he,m.rotation.x=0,m.rotation.z=.064*Math.sin(Yt*B),m.scale.setScalar(1),m.position.x=m.position.y=0,d.scale.y=1,it(se,B),F?(N.color.setHex(16763771),N.emissive.setHex(6501894),d.position.y=-.798):d.position.y=-.71,ie){let[R,J,Q,te,de,Ie]=ie;m.position.x+=.065*R,m.position.y-=.068*J,m.position.z+=.098*Q,m.rotation.x+=.135*te,m.rotation.y+=.185*de,m.rotation.z-=.095*Ie}l[2].back.visible=N.color.r*.21+N.color.g*.72+N.color.b*.07<.125,l[2].legend.visible=!l[2].back.visible;for(let R of l){let J=z-R.pressed,Q=oe&&Ne&&Ne.id===R.id?1-ye(Ne.u,.68,.79):0,te=oe&&Ne&&Ne.id===R.id?.12*Math.sin(Yt*ye(Ne.u,.78,.9)):0,de=R.held?1:Math.max(Q,ye(J,0,68)*(1-ye(J,104,238))-.09*Math.sin(Yt*ye(J,225,318)))-te;R.cap.position.z=.106-.044*de,R.cap.rotation.x=-de*.054,R.rim.material.opacity=.31+.67*de,R.rim.material.color.set(Q>.1?16759369:16773042),(R.id!==2||F)&&(R.hit.material.emissiveIntensity=1+de*3.6)}}}}var Qf=i=>"paths/"+(i==="back"?"back":String(i+1).padStart(2,"0"))+".bin";function jf(i){let e=new DataView(i),t=[];for(let n=0;n<e.byteLength;){let s=e.getUint8(n++),r=[],o=0,a;for(let l=0;l<s;l++)for(let c=0;c<=(l?32:64);c++){let h=e.getInt16(n,!0)*.01,f=e.getInt16(n+2,!0)*.01;n+=4,a&&(o+=Math.hypot(h-a.x,f-a.y)*(c?1:.6)),a={x:h,y:f,d:o,travel:!c},r.push(a)}t.push({total:o,lines:r})}return t}function ql(i,e){let{lines:t,total:n}=i,s=n*e,r=Math.max(1,t.findIndex(c=>c.d>=s)),o=t[r-1],a=t[r],l=(s-o.d)/(a.d-o.d||1);return{x:o.x+(a.x-o.x)*l,y:o.y+(a.y-o.y)*l,n:r,travel:a.travel}}var Rh=new Map;function Ch(i){return Rh.has(i)||Rh.set(i,fetch(Qf(i)).then(e=>e.arrayBuffer()).then(jf)),Rh.get(i)}function Yl(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle=i?"#393330":"#3c302a",t.fillRect(0,0,512,512);let n=19;function s(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<28e3;o++)t.fillStyle=s()>.5?"#ffdbaf30":"#140a0260",t.fillRect(s()*512,s()*512,i?1.8:12,1);if(i){for(let o=16;o<512;o+=24)t.fillStyle=o%120===16?"#fdd49c87":"#ebdfac38",t.fillRect(o,16,1,480),t.fillRect(16,o,480,1);t.strokeStyle="#e7be89",t.lineWidth=4,t.strokeRect(8,8,496,496),t.fillStyle="#f2c478",t.font="900 17px monospace",t.fillText("SA \xB7 01   ///   PEI",26,486)}else{t.fillStyle="#ef6623",t.fillRect(0,0,512,102),t.fillStyle="#ffeca9",t.font="900 67px monospace",t.fillText("SA   0.4",70,77);for(let o=0;o<5;o++)t.fillStyle="#100a07",t.fillRect(65,173+59*o,384,31)}let r=new Xi(e);return r.colorSpace=Ht,r.anisotropy=4,new Rt({map:r,metalness:.36,roughness:.52})}function ed({bed:i,head:e,gantry:t,carriage:n,box:s,mesh:r,disk:o,brass:a,silver:l,dark:c,candy:h,group:f,wake:p}){let u=Yl(!0),g=Yl(!1);r(i,new an(1.5,1.13),u,0,.001,0).rotation.x=-Math.PI/2;for(let I of[-1,1]){s(n,c,.114,1.19,.09,.012,.807*I,.017,-.136),s(n,h,.14,.115,.13,.018,.807*I,.623,-.106),s(t,a,.111,.133,.152,.01,.805*I,.111,-.082),s(t,c,.109,.065,.158,.01,.805*I,.113,-.075),o(t,l,.019,.012,.805*I,.114,.011);for(let U of[-1,1])s(i,a,.092,.03,.08,.006,.645*I,.008,.536*U),r(i,new Pn(.024,.024,.028,12),l,.645*I,.03,.536*U)}s(t,c,1.6,.087,.04,.005,0,.115,-.117),s(t,a,1.63,.012,.014,.003,0,.067,-.084),r(e,new an(.186,.146),g,0,.157,.231),o(e,c,.068,.021,0,.147,.244),o(e,a,.056,.024,0,.147,.248);let v=f(e,0,.147,.263);for(let I=0;I<6;I++){let U=Math.PI*I/3;s(v,c,.031,.044,.004,.002,.033*Math.sin(U),.033*Math.cos(U),0).rotation.z=.4-U}o(e,l,.016,.014,0,.147,.267);let m=new Pt,d=new Float32Array(1248),_=new Wt(d,3).setUsage(Po);m.setAttribute("position",_);let S=new Us(m,new fs({color:16762214}));S.frustumCulled=!1,i.add(S);let y,E,w=-1,x=0;function A(I){I!==E&&(E=I,y=null,w=-1,S.visible=!1,Ch(I).then(U=>{E===I&&(y=U,p())}).catch(console.error))}let N=new V;function L(I,U,O,P,K,k,Z,ce){let G=y?.[P-1];K!==w&&(w=K,x=Z);let ne=Z-x,ae=ce?en.smoothstep(ne,100,2650):0,ge=(K*5+ae)%1,Se=G?ql(G,ge):{x:0,y:0,n:0,travel:!0},re=I.scale.x,Me=(Se.x+U.position.x)*re,Ee=-(Se.y+U.position.y)*re,Ae=(O-U.geometry.boundingBox.min.z)*re;if(N.set(Me,Ae+.03+(Se.travel?.026:0),Ee).applyQuaternion(i.quaternion).add(i.position),e.position.set(N.x,0,N.z-.15),t.position.y=N.y,v.rotation.z=K*180+ae*48,S.visible=!!G,!G)return;S.material.color.set(k).multiplyScalar(1.7);let oe=0,Le=He=>_.setXYZ(oe++,(He.x+U.position.x)*re,Ae+.004,-(He.y+U.position.y)*re);for(let He=1;He<=Se.n;He++)G.lines[He].travel||(Le(G.lines[He-1]),Le(He===Se.n?Se:G.lines[He]));return _.needsUpdate=!0,m.setDrawRange(0,oe),ce&&ne<2650}return{load:A,move:L}}function Zl(i,e,t,n){let s=[e,...i.levels,t],r=Math.ceil((Math.round(t*100)-Math.round(e*100)-18)/8)+1,o=s.length-1,a=Math.max(0,Math.min(1,n))*o,l=Math.min(o-1,Math.floor(a)),c=a-l,h=l?i.after[l-1]+1:1,f=i.after[l]??r;return{band:l,elevation:s[l]+(s[l+1]-s[l])*c,layer:Math.min(f,h+Math.floor(c*(f-h+1)))}}function td(i){let e=[],t=new Map,n=i.map(s=>{let r=s.toUpperCase();return t.has(r)||(e.push(r),t.set(r,e.length)),t.get(r)});return{colors:e,steps:n}}function Zs(i){let e=td(i);return{...e,changes:e.steps.flatMap((t,n)=>t===e.steps[n-1]?[]:[{slot:t,i:n,reused:e.steps.indexOf(t)<n}])}}var{smoothstep:Dn,lerp:As,clamp:Fr}=en,vn=Math.PI,Ii=(i,e=.22,t=.26)=>new Rt({color:i,metalness:e,roughness:t}),sd=i=>new ln({color:i}),si=Ii(14786119,.86),ji=Ii(16773074,.93,.18),ri=Ii(2233881,.38),nd=Ii(16772547),Ih=Ii(13381899,.32),Ph=sd(16764535);function rd(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var Zt=(i,...e)=>rd(i,new jt,...e),_i=(i,e,t,...n)=>rd(i,new ht(e,t),...n),Dt=(i,e,t,n,s,r,...o)=>_i(i,new Ri(t,n,s,1,r),e,...o);function Es(i,e,t,n,...s){let r=_i(i,new Pn(t,t,n,36),e,...s);return r.rotation.x=vn/2,r}function ii(i,e,t="#381c12",n=.78){i.userData.value!==e+t&&(i.userData.value=e+t,i.paint((s,r,o)=>{s.fillStyle=t,s.textAlign="center",s.textBaseline="middle",s.font="900 "+o*n+"px Arial",s.fillText(e,r/2,o*.54,r*.96)}))}function Or(i,e,t,n,s,r){return Qi(i,e,t,n,s,r,()=>{},512)}function Oo(i){let e=Zt(i),t=Ii(16738626,.08,.38),n=[];for(let s=0;s<=17;s++)n.push(new Pe(.38,s*.033-.29),new Pe(.394,s*.033-.274));_i(e,new ps(n,32),t);for(let s of[-1,1]){let r=[[.09,.23],[.43,.26],[.47,.29],[.47,.34],[.445,.36],[.34,.36],[.31,.325],[.18,.325],[.17,.38],[.09,.38],[.09,.23]],o=new ps(r.map(([a,l])=>new Pe(a,l*s)),32);_i(e,o,ri),_i(e,new Wn(.441,.015,5,32),si,0,.355*s).rotation.x=vn/2,_i(e,new Wn(.247,.063,6,32),t,0,.323*s).rotation.x=vn/2,_i(e,new Wn(.135,.032,6,24),ji,0,.375*s).rotation.x=vn/2}return e.rotation.x=.56,e.rotation.z=-.19,e.thread=t,e}ri.side=Un;async function id(i="back.bin"){let e=await fetch(i).then(s=>s.arrayBuffer()),t=new Uint32Array(e,0,1)[0],n=new Pt;return n.setAttribute("position",new Wt(Float32Array.from(new Int16Array(e,4,t*3),s=>s/100),3)),n.setIndex(new Wt(new Uint16Array(e,4+6*t),1)),n.computeVertexNormals(),n}function od(i,e,t){let{t:n,colors:s,frames:r,initial:o,inks:a,band:l,fmt:c,name:h,caption:f}=e,p=Zt(i.body,0,.24,.86),u=Zt(i.body,-.74,-1.59,.68),g=Zt(i.body,.36,-1.59,.68),v=Zt(i.body,0,1.33,.57);Dt(v,si,1.72,.266,.05,.025);let m=Dt(v,ri,1.68,.24,.055,.027,0,0,.01),d=Or(v,1.56,.196,0,0,.042);v.children.slice(0,2).forEach(q=>q.visible=!1),d.paint((q,De,Qe)=>{q.fillStyle="#fff1c8",q.textBaseline="middle",q.textAlign="center",q.shadowColor="#ff7014",q.shadowBlur=Qe*.18,q.font="italic 900 "+Qe*.9+"px Arial",q.fillText("SPACE AGE",De*.5,Qe*.54,De*.94)});for(let q of[-.794,.794])Es(v,ji,.021,.018,q,0,.04);Dt(g,si,1.28,.24,.105,.05),Dt(g,ri,1.23,.205,.107,.046,0,0,.008);let _=Or(g,1.11,.145,0,0,.07),S=Zt(g,-.25,0,.066),y=Or(S,.69,.138,0,0,.01);Dt(S,si,.015,.17,.013,.006,.356,0,.007);let E=Zt(g,.36,0,.072),w=Dt(E,Ii(16416815,.29),.475,.193,.081,.03),x=Or(E,.414,.132,0,0,.046),A=-1e3,N=Oo(p),L=-1,I=0;Dt(u,si,.8,.24,.105,.05),Dt(u,ri,.75,.2,.109,.045,0,0,.008);let U=Zt(u,-.24,0,.056);Es(U,ji,.102,.07),Es(U,Ih,.082,.12,0,0,.049);let O=Or(u,.49,.137,.095,0,.07),P=Zt(g,0,-.07,.03),K=Dt(P,nd,1.13,.38,.012,.006,0,-.19),k=Or(P,.98,.17,0,-.165,.009);for(let q=0;q<19;q++)Dt(P,ri,.027,.009,.005,.001,(q-9)*.056,-.32,.01);let Z=Zt(p),ce=Zt(Z,0,-.635,.15),G=Zt(p);for(let[q,De]of[[-.635,1.94],[-.22,1.61]])Dt(Z,si,De,.37,.105,.05,0,q,-.044),Dt(Z,ri,De-.025,.34,.12,.055,0,q,-.036),Dt(Z,ji,De-.1,.022,.022,.009,0,q,.046);let ne=Array.from({length:4},()=>Oo(G)),ae=Array.from({length:8},()=>Oo(ce)),ge=Zt(ce,-.782,0,.135);Es(ge,si,.17,.052),Es(ge,ri,.148,.067);for(let q of[0,vn/2])Dt(ge,Ph,.159,.036,.022,.011,0,0,.044).rotation.z=q;ge.visible=!0;let Se=Dt(G,Ph,.24,.017,.012,.005,0,-.38,.23),re=Zt(p),Me=Ii(16777215),Ee=Dt(re,Me,.018,1,.019,.008),Ae=Zt(p);for(let q of[-.81,.81])Dt(Ae,si,.05,1.32,.04,.02,q,.04,-.086),Dt(Ae,ji,.025,1.32,.036,.01,q,.04,-.062);let oe=Zt(Ae);oe.position.y=-.222,oe.rotation.x=vn/2-1.12,Dt(oe,si,1.54,.072,1.16,.03,0,-.062,0),Dt(oe,ri,1.51,.026,1.13,.012,0,-.013,0);let Le=Zt(Ae);Dt(Le,ji,1.71,.048,.047,.02,0,.12,-.082);let He=Zt(Le);Dt(He,ri,.27,.21,.34,.044,0,.14),Dt(He,Ih,.235,.17,.125,.036,0,.14,.162);for(let q=-1;q<=1;q++)Dt(He,si,.13,.012,.009,.004,0,.14+.033*q,.229);_i(He,new Pn(.065,.014,.073,18),si,0,.02,.15);let Te=Es(He,Ph,.018,.022,0,-.018,.15),be=ed({bed:oe,head:He,gantry:Le,carriage:Ae,box:Dt,mesh:_i,disk:Es,brass:si,silver:ji,dark:ri,candy:Ih,group:Zt,wake:t}),ze=Dt(Le,ji,.052,.038,1,.006),$=sd(16495719),ue=Zt(p);for(let q=0;q<28;q++){let De=(q-13.5)*.16,Qe=Dt(ue,$,.077,.024,.022,.009,.853*Math.sin(De),.853*Math.cos(De),-.12);Qe.rotation.z=-De}let me=Zt(p),_e=Zt(p),xe=[[36,0],[-36,18],[-36,-18]].map(([q,De])=>Es(me,ji,3,3,q,De,-7)),Xe=Dt(_e,nd,86,54,.29,.1),ve=id().then(q=>(_i(me,q,Ii(12110019,.31,.34),0,0,-8.5),t(),q)),we,Ge,ke=0,D=0,Ve=0,Ne=0,Je=-1e6,le=0,it,ye,Ue,C,M,ee,B="",z=0,he=[],se=-1e3,j=!0,ie=()=>!u.visible&&!g.visible?[[7,v,.84,.16]]:[[5,u,.41,.14],...S.visible?[[8,S,.355,.145],[6,x,.25,.145]]:[[6,g,.64,.14]],[7,v,.84,.16],...P.visible?[[6,K,.57,.22]]:[]];function F(q,De){be.load(q),we&&p.remove(we),L=-1,we=De,Ge=q,ee=De.scale.x,M=r[q].loading==="left",[Ue,ye]=De.children,it=ye.position.clone(),C=Ue.geometry.boundingBox,p.add(we),Ve=Ne=Math.max(0,a().indexOf(s(q)[l()])),D=ke=0,B="",Je=-1e6}function T(q,De){let Qe=e.photoMode()&&!q,It=n("Previous","Anterior","Anterior"),tt=n("Next","Siguiente","Seg\xFCent"),St=n("MAKE","CREAR","CREA"),Mt=Qe?n("PICK","FOTO","FOTO"):q?St:De===0?n("PHOTO","FOTO","FOTO"):De===4?"KIT \u2193":n("GUIDE","GU\xCDA","GUIA"),Ot=Qe?n("DONE","FIN","FI"):q?"KIT \u2193":De===0?n("PRINT","IMPR.","IMPR."):De===1?n("BUILD","UNIR","MUNTA"):De===4?n("NEW","OTRO","NOU"):n("DONE","FIN","FI"),Bt=[e.lang(),Qe,q,De,l(),Ge,s(o()),a()].join("/");if(S.visible=!q&&De===0&&Qe,E.visible=!q,_.visible=!S.visible,ii(y,Qe?n("RESET","INICIO","INICI"):n("THEMES","TEMAS","TEMES"),"#ffdcab"),ii(x,"KIT \u2193","#2c130d"),ii(O,q?n("ALL 15","LOS 15","TOTS"):n("BACK","ATR\xC1S","TORNA"),"#ffe6ac"),ii(_,q?n("COLLECTION","COLECCI\xD3N","COL\xB7LECCI\xD3"):n("DOWNLOAD","DESCARGA","BAIXA"),"#ffe6ac"),!q&&!S.visible?(_.position.x=-.245,_.scale.x=.58):(_.position.x=0,_.scale.x=1),ii(k,n("GET KIT \u2193","KIT \u2193","KIT \u2193")),B!==Bt){B=Bt;for(let bt of[2,4]){let mt=i.keys[bt],Kt=bt===2?Mt:Ot;ii(mt.legend,Kt),ii(mt.back,Kt,bt===2?"#fff4db":"#321408")}he=[null,Qe?"Zoom \u2212":It,Mt,Qe?"Zoom +":tt,Ot,q?n("All frames","Todos los marcos","Tots els marcs"):n("Back","Atr\xE1s","Enrere"),q?"Space Age":n("Download kit","Descargar kit","Baixa el kit"),"Space Age"];let Jt=document.querySelector("#access");Jt.replaceChildren();let wt=(bt,mt)=>{let Kt=document.createElement("button");Kt.textContent=mt,Kt.onclick=()=>e.action(bt),Jt.append(Kt)};he.forEach((bt,mt)=>{bt&&!(q&&(mt===5||mt===6))&&wt(mt,bt)}),Qe&&wt(8,y.userData.value.split("#")[0]),!q&&!Qe&&De===0&&(wt(8,n("Add color","A\xF1adir color","Afegeix un color")),s(Ge).forEach((bt,mt)=>wt(30+mt,n("Band ","Franja ","Franja ")+(mt+1)+" "+h(bt))),a().forEach((bt,mt)=>wt(100+mt,h(bt))))}}function W(){p.visible=P.visible=!1,u.visible=g.visible=v.visible=!0,i.heightLimit.value=999,i.name.visible=i.note.visible=!0,T(!0,-1),i.note.visible=u.visible=g.visible=!1,ii(i.note,n("TAP TO MAKE","TOCA PARA CREAR","TOCA PER CREAR"),"#ffda9c")}function R(){let q=ie();return e.photoMode()?q.push([9,we,.75,.7]):j&&(ne.forEach((De,Qe)=>{De.visible&&q.push([10+Qe,De,.18,.17])}),Z.visible&&q.push([8,ge,.17,.17]),ae.forEach(De=>{Z.visible&&De.visible&&q.push([100+De.userData.ink,De,.185,.19])}),q.push([2,we,.51,.37])),q}function J(q){let De=s(Ge),Qe=a();if(L=-1,q>=100){let tt=Qe[q-100];if(!tt)return;De[l()]!==tt&&e.change(tt),Q();return}else{let tt=q>=30?q-30:Zs(De).steps.map((St,Mt)=>(Mt+l()+1)%De.length).find(St=>Zs(De).steps[St]===q-9);tt!=null&&e.setBand(tt)}Q()}function Q(){L=-1,te(),i.recolor(Ge,s(Ge)),Ne=Ve=a().indexOf(s(Ge)[l()]),t()}function te(){Je<0||(i.advance(1),i.recolor(Ge,s(Ge)),i.tint(0),Je=-1e6)}function de(q){z=q,Je>=0&&(q-Je>=630?te():i.advance(Fr((q-Je)/630,0,1)))}let Ie=Zt(p),pe;function Ze(){return pe??=Promise.all([0,1,2,3].map(q=>id("cast"+q+".bin"))).then(q=>{q.forEach((De,Qe)=>_i(Ie,De,Ii([4631203,15971160,14772009,16772294][Qe])).scale.setScalar(.0114))})}function $e(q,De,Qe,It,tt){tt||(u.visible=g.visible=!0),Ie.visible=!1,p.visible=!0,i.disc.visible=!1,i.glass.material.opacity=.29;let St=r[Ge],Mt=tt?.inks||s(Ge),Ot=Zs(Mt),Bt=a(),Jt=(Ot.steps[l()]||1)-1,wt=!tt&&e.photoMode(),bt=q<.57?0:q<2.9?1:q<6.48?2:4;if(j=bt===0,tt?.inks){let Ye=Bt.indexOf(Mt[l()]);Ye>=0&&(Ve+=Ye-Ve-Math.round((Ye-Ve)/Bt.length)*Bt.length)}T(!1,bt);let mt=Qe?1:1-Math.exp(-15*De);Ne=Math.abs(Ve-Ne)<.002?Ve:As(Ne,Ve,mt),ke=Math.abs(ke-D)<.001?D:As(ke,D,mt);let Kt=Qe?0:Math.sin(vn*Fr((z-Je)/630,0,1)),An=wt?1:1-It*(1-Dn(q,.04,.77)),$t=Dn(q,.38,.97)*(1-Dn(q,2,2.74)),dt=Fr(q-1,0,1),ai=Dn(q,2.05,3),zt=Dn(q,4,5),fn=Dn(q,5,6),yn=Dn(q,6,7)*It,Li=ai*(1-zt),Di=2.89*Li+.34*Math.sin(vn*zt),yi=1-.23*(ai-fn)-.06*yn,b=C.getSize(new V),{band:X,elevation:fe,layer:Y}=Zl(St,C.min.z,C.max.z,dt),H=Ot.steps[X]-1;i.heightLimit.value=q<.73||q>=2?999:dt===0?-999:fe;let Ce=1-Dn(q,.22,.71),Oe=As(.547,yi,An)-.25*$t+.33*Li,Fe=(M?.255:0)*(zt-fn),Be=(M?0:.19)*(zt-fn);if(we.scale.setScalar(ee*Oe),we.position.set(Fe,.37*(1-An)+Be+$t*(-.21+b.z*ee*.34),.26*ai+.075*yn),we.rotation.set(-.055-1.065*$t-.17*Math.sin(vn*zt),ke*(1-$t)+Di,.028*Math.sin(vn*fn)),$t>.001){let Ye=b.z*ee*.375;we.position.y=As(we.position.y,oe.position.y+Ye*Math.sin(1.12),$t),we.position.z=As(we.position.z,.02+Ye*Math.cos(1.12),$t)}Ue.visible=q<2.83||q>4.01,Ue.scale.setScalar(1-.999*Dn(q,2.57,2.83)*(1-Dn(q,4.01,4.27))),Ue.position.z=-C.getCenter(new V).z+Math.sin(vn*zt)*.22/ee,ye.visible=q<.44||q>=5,ye.position.copy(it);let Ke=(1-fn)*64;q>=5&&(M?ye.position.x-=Ke:ye.position.y-=Ke);let st=(Ye,Re)=>{Ye.scale.copy(we.scale),Ye.quaternion.copy(we.quaternion),Ye.position.copy(Re).multiply(we.scale).applyQuaternion(we.quaternion).add(we.position),M||Ye.rotateZ(vn/2)};st(_e,ye.position),Xe.position.z=-.28,_e.visible=q>=5;let ut=.42*Math.sin(vn*zt);st(me,it),me.translateZ(-ut),me.visible=q>2.18,xe.forEach((Ye,Re)=>{let Tt=Dn(q,3+Re*.255,3.43+Re*.255);Ye.visible=q>=3,Ye.position.z=-7-22*(1-Tt),Ye.rotation.y=.42*(1-Tt)}),Z.visible=!wt&&Ce>.01&&It>.025,Z.position.y=-.37*An,Z.scale.y=Math.max(.01,Ce*It),Z.position.z=.04-.24*An;let We=j?Jt:H;if(G.visible=!wt&&q<2.54&&It>.025,G.position.y=As(-.2,.568,An),G.scale.setScalar(It*(1-.32*An)*(1-.99*Dn(q,2,2.54))),ne.forEach((Ye,Re)=>{Ye.visible=Re<Ot.colors.length,Ye.visible&&(Ye.thread.color.set(Ot.colors[Re]),Ye.position.set((Re-(Ot.colors.length-1)/2)*.38,.01+(Re===We?.02:0),Re===We?.2:.095),Ye.scale.setScalar((Re===We?.36:.317)*(1-(Re===le?.42*Kt:0))),Ye.rotation.y=dt*27+(Re===We?Kt*5:0))}),Se.position.x=ne[We].position.x,Se.position.y=-.38,N.visible=Kt>.001&&j,N.visible){let Ye=Dn(z-Je,0,630);N.scale.setScalar(.34*Kt),N.position.set(As(I,ne[Jt].position.x,Ye),As(-.635,-.18,Ye),.21+Kt*.31),N.rotation.y=vn*Ye*2}ae.forEach((Ye,Re)=>{let Tt=Math.round(Ne)+Re-3,ct=Tt-Ne,nn=(Tt%Bt.length+Bt.length)%Bt.length;Ye.visible=ct>-.56&&ct<3.57,Ye.userData.ink=nn,Ye.thread.color.set(Bt[nn]),Ye.position.set(-.387+ct*.392,0,.093),Ye.scale.setScalar((nn===L?.395:.341)*(Dn(ct,-.56,-.06)*(1-Dn(ct,3.03,3.57)))),Ye.rotation.y=Ne*1.35+Re}),Ae.visible=!1,Ae.scale.setScalar(Math.max(.001,$t)),Ae.position.z=.02*$t;let rt=!1;if(Ae.visible&&(rt=be.move(we,Ue,fe,Y,dt,Ot.colors[H],z,!Qe&&q>1&&q<2&&tt?.amount!==1),ze.position.set(He.position.x,.12,(He.position.z-.08)/2),ze.scale.z=Math.abs(He.position.z+.08)+.04,Te.material.color.set(Ot.colors[H])),re.visible=!1,re.visible){let Ye=new V(ne[H].position.x*G.scale.x,G.position.y,.09),Re=new V(He.position.x,Le.position.y+.232,He.position.z+.062);Ee.position.copy(Ye).lerp(Re,.5),Ee.scale.y=Ye.distanceTo(Re),Ee.quaternion.setFromUnitVectors(new V(0,1,0),Re.sub(Ye).normalize()),Me.color.set(Ot.colors[H])}ue.visible=!j,ue.children.forEach((Ye,Re)=>Ye.material=Re<=q*27/7?$:ri),U.rotation.x=1.27*Math.sin(vn*Fr((z-se)/320,0,1)),U.position.y=-U.rotation.x*.046;let Nt=Qe?0:Math.sin(vn*Fr((z-A)/380,0,1));E.position.z=.072-.039*Nt,w.material.emissive.setRGB(.6*Nt,.34*Nt,.06*Nt),P.visible=yn>.02,P.scale.y=Math.max(.001,yn),P.rotation.x=-.17-.25*(1-yn),i.name.visible=i.note.visible=!0;let At=n("Ticket ready","Ficha lista","Fitxa a punt"),nt;if(j?nt=[n("Choose your colors","Elige los colores","Tria els colors"),n("Tap a reel, then a color below. Scroll down to print.","Toca una bobina y un color abajo. Desliza para imprimir.","Toca una bobina i un color a baix. Llisca per imprimir."),h(Mt[l()]),n("BAND","FRANJA","FRANJA")+" "+(l()+1)+" / "+Mt.length]:q<=1?nt=[n("Load the printer","Prepara la impresora","Prepara la impressora"),n("Scroll to print. Reverse to unwind.","Desliza para imprimir o retroceder.","Llisca per imprimir o retrocedir."),"PLA  \xB7  \xD8 "+c(.4)+" mm",e.dim(St)]:q<2.35?nt=[n("Print the front","Imprime el frente","Imprimeix el frontal"),n("First layer 0.18 mm, then 0.08 mm.","Primera capa de 0,18 mm, luego 0,08 mm.","Primera capa de 0,18 mm, despr\xE9s 0,08 mm."),n("LAYER ","CAPA ","CAPA ")+Y+"  \xB7  "+h(Mt[X]),e.spools(Ot.colors.length)]:q<3.02?nt=[n("Print the back","Imprime el dorso","Imprimeix el dors"),n("Opaque PLA, no supports. Scroll to fit the magnets.","PLA opaco, sin soportes. Desliza para encajar los imanes.","PLA opac, sense suports. Llisca per encaixar els imants."),n("SHARED BACK","DORSO COM\xDAN","DORS COM\xDA"),"15%  \xB7  GYROID"]:q<=4?nt=[n("Seat the magnets","Encaja los imanes","Encaixa els imants"),n("Glue three 6 \xD7 3 mm discs into the pockets. Let them cure.","Pega tres discos de 6 \xD7 3 mm. Deja secar.","Enganxa tres discs de 6 \xD7 3 mm. Deixa assecar."),"\xD8 6 \xD7 3 mm",xe.filter(Ye=>Ye.position.z>=-7.01).length+" / 3"]:q<5?nt=[n("Join the halves","Une las piezas","Uneix les peces"),n("Dry-fit first. Keep glue out of the photo slot and springs.","Prueba primero. Evita poner cola en la ranura y los muelles.","Prova primer. Evita posar cola a la ranura i les molles."),n("DRY FIT","PRUEBA","PROVA"),n("NO PHOTO","SIN FOTO","SENSE FOTO")]:q<6.48?nt=[n("Slide in your photo","Inserta la foto","Insereix la foto"),n("Once cured, slide the untrimmed print in ","Cuando seque, inserta la foto sin cortar ","Quan sigui sec, insereix la foto sense retallar ")+e.side(St)+".","INSTAX MINI","86 \xD7 54 mm"]:nt=[St.title,n("Press KIT to download.","Pulsa KIT para descargar.","Prem KIT per baixar els fitxers."),At,e.spools(Ot.colors.length)],wt){let[Ye]=e.crop();nt=[n("Frame your shot","Encuadra la foto","Enquadra la foto"),n("Pick a photo, drag it to position, and use the arrows to zoom. It stays in this tab.","Elige una foto, arr\xE1strala y ajusta el zoom con las flechas. Se queda en esta pesta\xF1a.","Tria una foto, arrossega-la i ajusta el zoom amb les fletxes. Es queda en aquesta pestanya."),"INSTAX MINI   \xB7   "+Math.round(Ye*100)+"%","\u2212   ZOOM   +"]}if(!wt&&j&&L>=0&&(nt[2]=h(Bt[L]||Mt[l()])),tt){let{page:Ye,stage:Re,turn:Tt}=tt;u.visible=g.visible=!1;let ct=Ye==="about",nn=Ye==="palette";nn&&(Z.visible=!1,we.scale.setScalar(ee*.81),we.position.y=.18,G.position.y=-.52,nt[2]=tt.theme||h(Mt[l()]),nt[3]=tt.whole?n("ALL 15","LOS 15","TOTS 15"):e.spools(Ot.colors.length));let tn=ct?n("ALL 15","LOS 15","TOTS"):nn?n("APPLY","USAR","APLICA"):"KIT \u2193";for(let sn of[2,4]){let kt=sn===2?tn:n("OUT","SALIR","SURT");ii(i.keys[sn].legend,kt),ii(i.keys[sn].back,kt,sn===2?"#fff7d9":"#31180d")}(ct||Ye==="files"&&q===6)&&(ct&&(we.position.z-=.46*(1-tt.arrive),we.rotation.z+=.045*Math.sin(tt.arrive*vn)),we.rotation.y=Tt,we.rotation.x=-.09,me.visible=_e.visible=ue.visible=!1,nt[2]=St.title,nt[3]=e.dim(St)),Ye==="casting"?(Ie.visible=!0,we.visible=me.visible=_e.visible=ue.visible=!1,Ie.rotation.set(-.56,.6*Tt-.3,.04),Ie.children.forEach((sn,kt)=>{sn.visible=kt===Re||kt===1&&Re>=2,sn.rotation.y=kt===2?.56*(1-Tt):0,sn.position.z=kt===2?.115+.39*(1-Tt):kt===1&&Re===3?.14+.28*Tt:0,sn.scale.z=kt===1&&Re===1?.0114*(.1+.9*Tt):.0114}),nt[2]=n("CASTING","MOLDEO","MOTLLE"),nt[3]="0"+(Re+1)+" / 04"):we.visible=!0}return ii(i.name,nt[2].toUpperCase(),"#ffe6b4",.85),ii(i.note,nt[3].toUpperCase(),"#ffc884",.93),tt||f("0"+Math.min(bt+2,5)+" / 05   \xB7   "+St.title,nt[0],nt[1]),rt||Ne!==Ve||ke!==D||Je>=0||z-se<330||z-A<390}return{refreshInks:Q,dispense(){A=performance.now()},loadCasting:Ze,endRead(){B="",Ie.visible=!1,we&&(we.visible=!0),u.visible=g.visible=!0},set:F,update:$e,gallery:W,hitList:R,targets:ie,choose:J,before:de,finishChange:te,backing:ve,hover(q){if(q!==L&&(L=q,Ge!==void 0&&j&&p.visible&&Je<0)){let De=[...s(Ge)];q>=0&&a()[q]&&(De[l()]=a()[q]),i.recolor(Ge,De),t()}},pull(){se=performance.now(),t()},turn(q){D=Fr(q,-1.1,1.1),t()},get angle(){return D},spin(q){Ve=q,t()},get choice(){return Ve},get drawer(){return j}}}var{smoothstep:es,lerp:ad,clamp:Lh}=en,ts=Math.PI,un=(...i)=>new V(...i),Bn=(i,...e)=>hd(i,new jt,...e);function hd(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var ns=(i,e,t,...n)=>hd(i,new ht(t,e),...n),Ct=(i,e,t,n,s,r,...o)=>ns(i,e,new Ri(t,n,s,2,r),...o),oi=(i,e,t,n,...s)=>ns(i,e,new Pn(t,t,n,32),...s),ld=(i,e,t,n,...s)=>ns(i,e,new Wn(t,n,8,48),...s),Js=(i,e=.26,t=.21)=>new Rt({color:i,metalness:e,roughness:t}),Jl=i=>new ln({color:i});function Bo(i){for(let e of new Set(i.children.map(t=>t.material).filter(Boolean))){let t=i.children.filter(s=>s.material===e&&!s.paint);if(t.length<2)continue;let n=t.map(s=>(s.updateMatrix(),i.remove(s),(s.geometry.index?s.geometry.toNonIndexed():s.geometry).applyMatrix4(s.matrix)));ns(i,e,Dr(n))}}function Dh(i,e,t){let n=new ds(Array.from({length:4},()=>un())),s=new Bs(new Sr(un(),un(0,1,0)),24,e,7,!1),r=ns(i,t,s);r.frustumCulled=!1;let{normal:o,position:a}=s.attributes,l=un(),c=(h,f,p,u)=>{n.points=[h,f,p,u],n.updateArcLengths();let g=n.computeFrenetFrames(24,!1);for(let v=0;v<=24;v++){n.getPointAt(v/24,l);for(let m=0;m<=7;m++){let d=m*ts*2/7,_=v*8+m,S=g.normals[v],y=g.binormals[v],E=-S.x*Math.cos(d)+y.x*Math.sin(d),w=-S.y*Math.cos(d)+y.y*Math.sin(d),x=-S.z*Math.cos(d)+y.z*Math.sin(d);o.setXYZ(_,E,w,x),a.setXYZ(_,l.x+E*e,l.y+w*e,l.z+x*e)}}o.needsUpdate=a.needsUpdate=!0};return c.pipe=r,c.curve=n,c}function cd(i,e,t,n,s,r,o,a){return Qi(i,e,t,n,s,r,(l,c,h)=>{l.fillStyle=a,l.textBaseline="middle",l.textAlign="center",l.font="italic 900 "+h*.86+"px Arial",l.fillText(o,c/2,h*.54,c*.97)},384)}function ud(i,e,t,n,s,r){let{t:o,frames:a}=t,l=Js(16771006,.21),c=Js(15223319,.35),h=Js(15246419,.82),f=Js(16772307,.91,.17),p=Js(2692886,.36),u=Js(1052178,.16,.43),g=Jl(16768138),v=Jl(9633772),m=Bn(i,5.9,0,0),d=Bn(m),_=Bn(d),S=Bn(d),y=Bn(S),E=Bn(y);m.visible=!1;let w=-.73,x=Qi(m,4.2,.58,0,-1.81,.72,($,ue,me)=>{$.scale(ue,me);let _e=$.createRadialGradient(.5,.5,.02,.5,.5,.49);_e.addColorStop(0,"#080403ec"),_e.addColorStop(.53,"#120605c2"),_e.addColorStop(1,"#13070100"),$.fillStyle=_e,$.fillRect(0,0,1,1)},512);Ct(_,u,2.81,.23,2.12,.11,0,-1.42,0),Ct(_,f,2.96,.17,2.24,.083,0,-1.31,0),Ct(_,c,2.92,.54,2.22,.23,0,-1.12,0),Ct(_,h,2.88,.08,2.17,.039,0,-.938,0),Ct(_,l,2.83,.15,2.1,.073,0,-.906,0),Ct(_,p,2.39,.095,1.88,.042,0,w-.06,.04),ns(_,Yl(!0),new an(2.34,1.84),0,w,.04).rotation.x=-ts/2;for(let $ of[-1,1]){let ue=$*1.285;Ct(_,l,.37,1.91,.53,.179,ue,-.02,-.68),Ct(_,c,.29,1.8,.16,.077,ue,.025,-.46),Ct(_,f,.16,1.55,.11,.05,ue,.04,-.38),oi(_,h,.039,1.54,ue,.04,-.31),oi(_,f,.034,1.54,ue-$*.095,.04,-.31),Ct(_,g,.025,1.3,.036,.01,ue+$*.103,.04,-.366);for(let me=0;me<8;me++)Ct(_,p,.032,.043,.22,.015,ue+$*.178,.13+me*.062,-.67);Ct(S,c,.28,.25,.34,.088,ue,.18,-.305),Ct(S,h,.19,.12,.19,.027,ue,.176,-.169);for(let me of[-.75,.85])oi(_,h,.052,.044,$*1.08,w+.013,me),oi(_,p,.027,.046,$*1.08,w+.016,me)}Ct(_,f,2.91,.37,.64,.18,0,.89,-.63),Ct(_,c,2.96,.385,.625,.185,0,.92,-.58),Ct(_,l,2.84,.26,.43,.128,0,.853,-.432),Ct(_,p,2.15,.182,.101,.05,0,.854,-.24),cd(_,1.5,.128,0,.85,-.18,"ORBITAL   /   04","#ffeac3");for(let $ of[-.91,.91])for(let ue=0;ue<3;ue++)Ct(_,v,.031,.08,.02,.009,$+ue*.056-.056,.85,-.18);Ct(_,g,2.26,.025,.075,.01,0,.717,-.37);for(let $ of[.102,.253])oi(S,f,.029,2.6,0,$,-.285).rotation.z=ts/2;Ct(S,p,2.53,.051,.037,.014,0,.177,-.29);let A=Bn(S);Ct(A,c,.32,.284,.25,.08,0,.186,-.294);let N=Ct(A,f,.114,.071,1,.026,0,.213,0);Ct(y,f,.37,.28,.337,.11,0,.262,0),Ct(y,c,.357,.255,.22,.09,0,.26,.091),ld(y,h,.104,.017,0,.267,.204),oi(y,p,.095,.018,0,.267,.21).rotation.x=ts/2,E.position.set(0,.267,.227);for(let $=0;$<7;$++){let ue=$*2*ts/7;Ct(E,f,.028,.061,.012,.005,.051*Math.sin(ue),.051*Math.cos(ue),0).rotation.z=.38-ue}oi(y,h,.029,.023,0,.267,.226).rotation.x=ts/2;for(let $=0;$<4;$++)oi(y,$%2?p:h,.076,.017,0,.077+$*.018,0);ns(y,h,new Pn(.067,.011,.073,18),0,.039,0);let L=Jl(16766849);oi(y,L,.017,.009,0,.005,0),oi(y,h,.061,.085,0,.412,0);let I=Dh(d,.027,p),U=Dh(d,.012,L),O=Array.from({length:Math.max(...a.map($=>$.palette.length))},()=>{let $=Bn(m),ue=Oo($);Bo(ue);let me=Bn(m);oi(me,p,.086,.085),oi(me,h,.065,.075,0,.043,0);let _e=ld(me,v,.078,.014,0,.035,0);_e.rotation.x=ts/2;let xe=Dh(m,.014,ue.thread),Xe=ns(m,Jl(16772521),new Os(.026,10,7));return{pivot:$,roll:ue,feed:xe,collar:me,lamp:_e,glint:Xe}});Bo(_),Bo(y),Bo(E),Bo(S);let P=[];for(let[$,ue,me,_e]of[[1,-.973,.41,"\u25C0"],[2,-.344,.72,o("GUIDE","GU\xCDA","GUIA")],[3,.286,.41,"\u25B6"],[4,.887,.69,o("BUILD","UNIR","MUNTA")]]){let xe=Bn(d,ue,-1.113,1.081);Ct(xe,h,me+.054,.284,.111,.05),Ct(xe,p,me+.026,.262,.118,.048,0,0,.024);let Xe=Bn(xe);Ct(Xe,$===2?c:l,me,.223,.112,.043),cd(Xe,me*.84,.128,0,0,.06,_e,$===2?"#fff4d5":"#321707"),P.push([$,Xe,me/2,.148])}let K=Bn(m),k=Qi(K,3.24,1.08,0,0,0,()=>{},1152);Ct(K,h,3.32,1.16,.075,.037,0,0,-.067),Ct(K,p,3.29,1.135,.069,.034,0,0,-.036);let Z=Bn(d),ce=Bn(Z),G=Js(11127233,.18,.38),ne={value:8};G.onBeforeCompile=$=>{$.uniforms.ceiling=ne,$.vertexShader=`uniform float ceiling;
`+$.vertexShader.replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,min(ceiling,position.z));")};let ae,ge,Se,re,Me,Ee,Ae,oe;n.then($=>{$.computeBoundingBox(),ae=ns(ce,G,$),s()}),r("back").then($=>{oe=$,s()}).catch(console.error);let Le=new Pt,He=new Wt(new Float32Array(1440),3).setUsage(Po);Le.setAttribute("position",He);let Te=new Us(Le,new fs);Te.frustumCulled=!1,d.add(Te);function be($,ue,me,_e,xe){let Xe=[$,ue,me,xe,Math.floor(_e*100)].join("|");Ee!==Xe&&(Ee=Xe,k.paint((ve,we,Ge)=>{ve.scale(we/1080,Ge/360);let ke=ve.createLinearGradient(0,0,0,360);ke.addColorStop(0,"#41281d"),ke.addColorStop(.18,"#211716"),ke.addColorStop(1,"#141012"),ve.fillStyle=ke,ve.fillRect(0,0,1080,360),ve.fillStyle="#ffd4a208";for(let D=0;D<360;D+=6)ve.fillRect(0,D,1080,2);ve.fillStyle="#ffaf64",ve.font="bold 46px monospace",ve.fillText($,42,73,998),ve.fillStyle="#fff1d0",ve.font="bold 54px Arial",ve.fillText(ue,42,158,998),ve.fillStyle=xe,ve.beginPath(),ve.arc(68,248,23,0,2*ts),ve.fill(),ve.strokeStyle="#ffe4ae",ve.lineWidth=3,ve.stroke(),ve.fillStyle="#bcfff2",ve.font="bold 45px monospace",ve.fillText(me,114,264,920),ve.fillStyle="#553824",ve.fillRect(42,310,996,10),ve.fillStyle="#ffbd68",ve.fillRect(42,310,996*_e,10)}))}function ze($,ue,me,_e,xe,Xe=!1){let ve=a[$],we=t.colors($),Ge=Zs(we);$!==Se&&(ge&&ce.remove(ge),Se=$,ge=e.exhibit($).children[0],ce.add(ge),re=null,r($).then(wt=>{Se===$&&(re=wt,s())}).catch(console.error));let ke=ue>=2.17,D=es(ue,2,2.17),Ve=Lh(ke?(ue-2.17)/.54:ue-1,0,1),Ne=ke?ae:ge;if(!Ne)return!0;let Je=Ne.geometry.boundingBox,le=Je.getSize(un()),it=Je.getCenter(un()),ye=ke?oe:re,Ue=Zl(ve,Je.min.z,Je.max.z,Ve),C=oe?.length??99,M=ke?Math.min(C,1+Math.floor(Ve*C)):Ue.layer,ee=ke?0:Ue.band,B=Ge.steps[ee]-1,z=Ge.colors[B],he=Math.min(1.92/le.x,1.57/le.y),se=Math.min(le.z,(ke?.2:.18)+(M-1)*.08),j=ke?Math.max(1-es(ue,2.17,2.2),es(ue,2.68,2.77)):Math.max(1-es(ue,1,1.047),es(ue,1.99,2.045)),ie=_e?0:me*.001,F=es(ue,.92,1.68)*(1-es(ue,2.53,2.9));d.rotation.set(.22+.212*F,-.345+.53*F,0,"YXZ"),d.position.y=xe?-.395:-.005,x.position.y=d.position.y-1.73,m.updateMatrixWorld(!0);let T=d.localToWorld(un(0,1.15,-.57)).sub(m.position),W=xe?1.29:1.68,R=Math.min(.78,2.49/Ge.colors.length);O.forEach(({pivot:wt,roll:bt,feed:mt,collar:Kt,lamp:An,glint:$t},dt)=>{let ai=dt<Ge.colors.length;if(wt.visible=Kt.visible=mt.pipe.visible=ai,$t.visible=!1,!ai)return;let zt=dt===B,fn=dt-(Ge.colors.length-1)/2,yn=.039*Math.sin(ie*1.7+dt*1.92);wt.position.set(fn*R,W+yn+(zt?.062:0),zt?.31:.03),wt.scale.setScalar(Math.min(.68,R)*(zt?1:.86)),wt.rotation.z=(dt%2?-.11:.14)+.06*Math.sin(ie+dt);let Li=Ge.steps.reduce((b,X,fe)=>b+(X===dt+1?Lh((ke?1:Ve)*we.length-fe,0,1):0),0);bt.rotation.y=Li*9+(ke&&zt?Ve*9:0)+dt*.71,bt.thread.color.set(Ge.colors[dt]),An.material=zt?v:p,Kt.position.copy(T).add(un(fn*.215,0,0));let Di=wt.position.clone().add(un(.16,-.12,-.015)),yi=Kt.position.clone();mt(Di,Di.clone().add(un(.082,-.22,0)),yi.clone().add(un(fn*.06,.166,.05)),yi),$t.visible=zt&&Ve>0&&Ve<1&&!_e,$t.visible&&mt.curve.getPointAt((Ve*19+ie*1.5)%1,$t.position)});let J=ye?.[M-1];Me!==ue&&(Me=ue,Ae=me);let Q=me-Ae,te=Ve>0&&Ve<1,de=!_e&&te?es(Q,80,4100):0,Ie=(Ve*6.78+de)%1,pe=J?ql(J,Ie):{x:it.x,y:it.y,travel:!0,n:0},Ze=(pe.x-it.x)*he,$e=-(pe.y-it.y)*he+.04;y.position.set(ad(Ze,-.97,j),0,ad($e,-.4,j)),S.position.y=w+se*he+(pe.travel?.023:.002)+j*.58,A.position.x=y.position.x,N.position.z=(y.position.z-.29)/2,N.scale.z=Math.abs(y.position.z+.29)+.036,E.rotation.z=Ve*183+de*74,L.color.set(z);let q=un(0,.71,-.47),De=un(y.position.x,S.position.y+.45,y.position.z),Qe=un(.14,.509,.015),It=De.clone().add(un(.09,.22,.03));if(I(q,Qe,It,De),U(q.clone().add(un(0,0,.027)),Qe.clone().add(un(0,0,.027)),It.clone().add(un(0,0,.027)),De.clone().add(un(0,0,.027))),ge.visible=!ke&&Ve>0,ae&&(ae.visible=ke&&Ve>0,G.color.set(z)),Ne.position.set(-it.x,-it.y,-Je.min.z),ce.rotation.x=-ts/2,ce.scale.setScalar(he),Z.position.set(ke?0:6.1*D,w+.002+(ke?0:.21*D),.04),Z.rotation.z=ke?0:-.26*D,e.heightLimit.value=ke?999:Je.min.z+se,ne.value=se,Te.visible=!!J&&te&&j<.1,Te.visible){Te.material.color.set(z).multiplyScalar(2);let wt=0,bt=mt=>He.setXYZ(wt++,(mt.x-it.x)*he,w+se*he+.006,-(mt.y-it.y)*he+.04);for(let mt=1;mt<=pe.n;mt++)J.lines[mt].travel||(bt(J.lines[mt-1]),bt(mt===pe.n?pe:J.lines[mt]));He.needsUpdate=!0,Le.setDrawRange(0,wt)}for(let[wt,bt]of P){let mt=e.keys[wt];bt.position.z=.108-(mt.held?.042:.038*(1-es(me-mt.pressed,0,180)))}let tt=ve.after.find((wt,bt)=>wt>=M&&Ge.steps[bt]!==Ge.steps[bt+1]),St=ue<=1,Mt=ue>=2&&ue<2.17,Ot=St?o("LOAD","CARGA","C\xC0RREGA")+"   /   "+ve.title:ke?o("02   /   BACK","02   /   DORSO","02   /   DORS"):o("01   /   FRONT","01   /   FRENTE","01   /   FRONTAL"),Bt=St?t.spools(Ge.colors.length)+"   \xB7   PLA   \xB7   \xD8 "+t.fmt(.4)+" mm":Mt?o("Clear the bed","Retira la pieza","Retira la pe\xE7a"):ke?o("Opaque PLA \xB7 No supports","PLA opaco \xB7 Sin soportes","PLA opac \xB7 Sense suports"):tt?o("Swap after layer ","Cambia tras la capa ","Canvia despr\xE9s de la capa ")+tt:o("Finish this color","Termina este color","Acaba aquest color"),Jt=St?o("Scroll to print","Desliza para imprimir","Llisca per imprimir"):o("LAYER ","CAPA ","CAPA ")+M+" / "+(ye?.length||"\u2026")+"   \xB7   "+t.name(z);return K.visible=!Xe,Xe||(K.position.set(xe?0:-3.17,xe?2.49:.28,xe?.05:.26),K.scale.setScalar(xe?.98:.91),K.rotation.y=xe?0:.18,K.rotation.x=xe?-.06:.027,be(Ot,Bt,Jt,Ve,z),t.caption(Ot,Bt,Jt)),!_e&&(te&&Q<4100||Q<1250)}return{root:m,update:ze,keys:P}}function Br(i){return Math.max(.77,.505/i)}function Kl(i,e){return Math.max(.686,.505/i)+.052*e}function zo(i){let e=Math.min(.188,.34/i);return{shift:i<1?.148:e,crop:Math.max(.736,.473/(i*(i<1?.675:.555)))}}var{smoothstep:Ks,clamp:fd}=en,dd=new URLSearchParams(location.search),ko=dd.get("shot");function pd(){let t=new Uint16Array(524288),n=(r,o)=>Math.exp(-r*r/(o*o));for(let r=0;r<256;r++)for(let o=0;o<512;o++){let a=o/512,l=r/256,c=.035+n(l-.255,.12)*.54+n(l-.73,.036)*2.2+(n(a-.522,.009)+n(a-.935,.015)+n(a-.308,.006))*n(l-.54,.17)*13+n(l-.51,.006)*3+n(l-.89,.062)*4,h=n(l-.6,.115)*(n(a-.244,.094)+n(a-.85,.053)),f=n(a-.69,.032)*n(l-.64,.085)*4,p=(r*512+o)*4;[c+h*.2+f,c*.63+h*.72+f,c*.37+h*1.74+f,1].forEach((u,g)=>t[p+g]=no.toHalfFloat(u))}let s=new yr(t,512,256,Zn,Yn);return s.mapping=Ms,s.needsUpdate=!0,s}async function md(){let i=await new wr().loadAsync("lounge.webp");i.colorSpace=Ht;let e=new Rn(new V(0,-1,0),-1.74),t=new Vn,n=new ks,s=new xn(2,2,{colorSpace:Ht,samples:devicePixelRatio<1.45?4:0,generateMipmaps:!0,minFilter:qn}),r=Array.from({length:4},()=>new Lt),o=r.map(()=>new je),a={spots:{value:r},swatches:{value:o}},l=0;function c(O,P,K,k){l>=4||(r[l].set(O,P,K,1),o[l++].set(k))}for(let[O,P]of Object.entries({room:i,objects:s.texture,lens:new Lt,dolly:0,aperture:0,port:new Lt,shot:0,pulse:0,level:0,land:0,focus:0,sparkTime:0,tint:0}))a[O]={value:P};let h=new mn({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:`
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
 }`}),f=new ht(new an(2,2),h);f.frustumCulled=!1,t.add(f);let p=matchMedia("(prefers-reduced-motion:reduce)").matches,u=p||!!location.hash&&location.hash!=="#gallery"||ko==="end",g,v,m=0,d=u?1:0,_=0,S=.72,y=0,E=!1,w=!1;try{w=sessionStorage.getItem("haloSeen")==="yes"&&!dd.has("replay")}catch{}for(let O of["wheel","pointerdown","keydown"])window.addEventListener(O,()=>{u=!0},{capture:!0,once:!0,passive:!0});let x=new Pe,A=new V;function N(O,P,K,k,Z=1,ce=0,G=.72,ne=0){return _=ce,S=G,y=ne,O.position.set(0,0,6.4),O.lookAt(0,0,0),O.setViewOffset(O.aspect,1,-ce*O.aspect,ne,O.aspect,1),O.fov=2*Math.atan(G/2)*180/Math.PI,O.updateProjectionMatrix(),E=!1,a.tint.value=0,a.aperture.value=0,1}function L(O,P,K){if(u)return d=1,!1;if(g||(g=P),K&&(u=!0),v&&!document.hidden&&(m+=Math.min(P-v,245)),v=P,d=u?1:ko==="mid"?.565:ko==="rise"?.816:Math.min(1,m/(w?1520:4070)),d>=1){try{u||sessionStorage.setItem("haloSeen","yes")}catch{}return u=!0,!1}let k=Ks(d,.035,.94),Z=zo(O.aspect);return N(O,1,1,null,1,Z.shift*k,Z.crop*(1.13-.13*k),.046*Ks(O.aspect,.86,1.48)*k),E=!0,e.constant=5,!0}let I=null;function U(O,P,K,k=!0,Z=null){Z===null&&!E&&!k&&(a.tint.value=0);let ce=E?d:1,G=Ks(ce,.12,.29)*(1-Ks(ce,.57,.68)),ne=O.getRenderTarget();O.getDrawingBufferSize(x),ne&&x.set(ne.width,ne.height),(s.width!==x.x||s.height!==x.y)&&(I=null,s.setSize(x.x,x.y));let ae=P.aspect,ge=fd(_/zo(ae).shift,0,1);(Z===null||Z!==I)&&(I=Z,O.setRenderTarget(s),O.setClearColor(0,0),O.clear(),k&&ce>.24&&(E||(e.constant=5),O.clippingPlanes=[e],O.render(K,P),O.clippingPlanes=[])),O.setRenderTarget(ne),O.setClearColor(0,1),O.clear(),a.lens.value.set(ae,S,.5+_,.5+y),a.shot.value=Ks(ce,.035,.94),a.pulse.value=G,a.level.value=2.37*Ks(ce,.24,.655),a.land.value=Ks(ce,.48,.63),a.focus.value=1-fd(ge,0,1),a.sparkTime.value=p?0:m*.00175;for(let Se=l;Se<4;Se++)r[Se].w=0;l=0,O.render(t,n),O.clearDepth()}return{traverse(O){a.dolly.value=O},gate(O,P,K,k,Z){a.aperture.value=Z,a.port.value.set(O,P,K,k)},yaw(O){a.tint.value=O},invalidate(){I=null},shadow:c,update:N,arrive:L,clip:e,compose:U,get progress(){return d},get freeze(){return!u&&(ko==="mid"||ko==="rise")},get opening(){return E}}}function gd(i){let e=new Vn,t=new Zi(-1,1,1,-1,.1,900);e.environment=i,e.environmentIntensity=1.65,t.position.z=500;let n=new vs(16772822,2.3);n.position.set(-3,4,4),e.add(n,new zs(16774369,7419666,1.52));let s=new Rt({color:15706965,metalness:.84,roughness:.22}),r=new Rt({color:16771540,metalness:.95,roughness:.21}),o=new Rt({color:2693143,roughness:.46}),a=new Rt({color:11810582,metalness:.32,roughness:.23}),l=new ln({color:16762229}),c=new jt,h=new jt;e.add(c),c.add(h);function f(m,d,_,S,y,E=c){let w=new ht(m,d);return w.position.set(_,S,y),E.add(w),w}let p=(m,d,_,S,y,E,w)=>f(new Pn(d,d,_,36).rotateZ(Math.PI/2),m,S,y,E,w),u=(m,d,_,S,y,...E)=>f(new Ri(d,_,S,2,y),m,...E);u(o,482,900,20,10,0,-422,-28),u(r,486,75,32,13,0,-2,-18),u(a,479,67,32,13,0,-2,-11),u(o,451,50,25,10,0,-4,0),p(r,5,440,0,16,13),p(s,3,440,0,-26,16),p(o,15,414,0,-5,12);for(let m of[-1,1]){u(s,15,890,12,5,m*233,-460,-12),u(r,6,900,9,3,m*223,-460,-9),p(s,22,30,m*215,-5,14),p(r,18,12,m*199,-5,14);for(let d=0;d<9;d++)p(o,22.4,1.1,m*(204+d*3),-5,14);u(l,125,2,2,1,m*112,24,9)}h.position.set(0,-5,12);for(let m=0;m<12;m++){let d=m*Math.PI/6;u(s,382,1.2,1.2,.4,0,15*Math.sin(d),15*Math.cos(d),h)}for(let m of[c,h])for(let d of[o,r,s]){let _=m.children.filter(y=>y.material===d);if(_.length<2)continue;let S=_.map(y=>(y.updateMatrix(),m.remove(y),(y.geometry.index?y.geometry.toNonIndexed():y.geometry).applyMatrix4(y.matrix)));f(Dr(S),d,0,0,0,m)}let g=m=>{let d=innerWidth,_=innerHeight;t.left=-d/2,t.right=d/2,t.top=_/2,t.bottom=-_/2,t.updateProjectionMatrix(),m.clearDepth(),m.render(e,t)};function v(m,d,_,S){let y=innerWidth,E=innerHeight;c.scale.setScalar(d.width/440),c.position.set(d.left+d.width/2-y/2,E/2-d.top+24*d.width/440-(1-S)*E*.48,0),c.rotation.x=(1-S)*-.72,h.rotation.x=-_/15,g(m)}return v}var Pi=(i,e=15)=>(i%e+e)%e,Go=(i,e)=>Math.round(i+Pi(e-i+7.5)-7.5);function xd(i,e){return Math.round(i+Math.max(-3.4,Math.min(3.4,e*.145)))}function $l(i,e,t,n,s=15){let r=i-t,o=e+s*r,a=Math.exp(-s*n);return[t+(r+o*n)*a,(e-s*o*n)*a]}var vi=(i,e,t)=>i+(e-i)*t,Ql=i=>Math.min(1,Math.max(0,i));function zn(i,e,t){let n=Ql((i-e)/(t-e));return n*n*(3-2*n)}function _d(i,e){let t=zn(i/e,.75,1.58);return{wide:t,cut:vi(.744,.81,t)*e,gate:vi(.169,.348,t)*i,span:Math.min(e*.305,i*.265),center:vi(.16,.309,t)*i}}function $_(i,e,t,n,s,r){let{wide:o,gate:a,span:l,center:c}=r,h=Pi(2+e-i+7.5)-7.5,f=Math.max(-2.65,Math.min(2.7,h+t*vi(-4,.7,zn(h,1,2)))),p=f*2*Math.PI/15,u=Math.cos(p),g=Math.sin(p),v=zn(f,1,1.31),m=i*2.39996,d=1-v,_=vi(c+l*(1.84*(1-u)-.13*g+.081*Math.sin(m+.8)),a,v),S=s*(vi(.383,.408,o)+g*.568+Math.sign(f)*.16*Math.max(0,Math.abs(f)-1))+l*.043*Math.cos(m)*d,y=.21+1.86*u-.58*g+.24*Math.sin(m+.35),E=l*Math.max(.74,(.82+.06*u+.034*Math.sin(m))*4.38/(6.4-y));return{x:_,y:S,z:y,diameter:E,slot:h,q:f,turn:.61*Math.cos(p*5.9)+.19*g+.19*Math.sin(m),tilt:.78*g-.08+.27*Math.cos(m+.4),roll:.24*Math.cos(p*7)+g*.22+.19*Math.sin(m-.9)}}function vd(i,e,t,n){let s=Math.max(0,e),r=i*2.39996,o=1-zn(s,2.55,3.55),a=zn(s,0,.2)*o*Math.exp(-.71*s),l=o*t*Math.sin(8.6*s)*Math.exp(-3.4*s);return{bob:a*.038*Math.sin(3.7*s+r)+l*.056,yaw:a*.132*Math.sin(3.12*s+r)+l*.11,tilt:a*.098*Math.cos(3.85*s+r*.7)-l*.135,roll:a*.072*Math.sin(3.47*s+r+.35)+l*.09+n*.056}}function yd(i){return{seat:1-zn(i,0,.34),feed:zn(i,.34,.76),pop:Ql((i-.78)/.22),wide:1-zn(i,.56,1)}}function Nh(i,e,t,n,s,r){let o=$_(i,i-Math.min(e,4),t,n,s,r);if(e<=4)return o;let{span:a,crown:l,behind:c}=r,h=2.39996*i,f=e-5,p=zn(e,4,5),u=f+t*2.6,g=zn(u,1,2),v=Math.sin(Math.PI*Ql(u)),m=Math.sin(Math.PI*.5*Ql(u)),d=c+a*(.025*Math.sin(h)+.065*v-.09*g),_=Math.max(.06*s,l-.14*a),S=vi(_,.515*s,u)+.27*s*g+a*.018*Math.sin(h+.5),y=-1.48-1.06*m-.55*v+.32*Math.cos(h),E={x:d,y:S,z:y,diameter:a*4.44/(6.4-y),turn:vi(.54,-.61,zn(f,0,1))+.16*Math.cos(h),tilt:vi(-.48,.39,zn(f,0,1))+.16*Math.sin(h),roll:vi(.31,-.28,zn(f,0,1))+.11*Math.sin(h+.3)};for(let w of["x","y","z","diameter","turn","tilt","roll"]){let x=w==="x"?zn(e,4,4.72):p;o[w]=vi(o[w],E[w],x)}return o}function Md(i,e,t){let n=new jt,s=new ht(new Os(1,32,20),new Rt({color:2308428,metalness:.84,roughness:.18})),r=new ht(new Wn(1.42,.106,8,56),new Rt({color:16764812,roughness:.19,metalness:.66,emissive:9521688}));r.rotation.set(1.08,-.28,-.26),n.add(s,r),i.add(n),n.visible=!1;let o=new ht(new an(2,2),new mn({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:0}},vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;uniform float opacity;void main(){gl_FragColor=vec4(.043,.009,.004,opacity*(1.-smoothstep(.25,1.,length(q))));}"}));o.rotation.x=-Math.PI/2,o.visible=!1,i.add(o);let a=document.createElement("style");a.textContent=`.stack.eclipse,.stack.eclipse *{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Ccircle cx='4' cy='4' r='2' stroke='%23261710' fill='%23fff9d4'/%3E%3C/svg%3E") 4 4,crosshair!important}`,document.head.append(a);let l;function c(){l=null,e.classList.remove("eclipse"),t()}function h(f){f.pointerType==="touch"&&!f.buttons||(l=[f.clientX,f.clientY],t())}return e.addEventListener("pointermove",h),e.addEventListener("pointerdown",h),e.addEventListener("pointerup",f=>{f.pointerType==="touch"&&c()}),e.addEventListener("pointerleave",c),e.addEventListener("pointercancel",c),(f,p)=>{if(n.visible=!!l&&p,e.classList.toggle("eclipse",n.visible),o.visible=!1,!n.visible)return;let u=.725,g=f.position.z-u,v=n.position.set(l[0]/innerWidth*2-1,1-l[1]/innerHeight*2,0).unproject(f);v.sub(f.position).multiplyScalar(g/-v.z).add(f.position);let m=Math.min(.126,22*g*Math.tan(f.fov*Math.PI/360)/innerHeight);if(n.scale.setScalar(m),n.rotation.z=-.24+v.x*.21,v.y<.1&&v.y>-1.73){let d=1.912/(.18-v.y),_=-3.05+(v.x+3.05)*d,S=-.36+(v.z+.36)*d;Math.hypot(_,S+.85)<5.9&&Math.abs(_)>1.42&&(o.visible=!0,o.position.set(_,-1.732,S),o.scale.setScalar(d*(m+.065)),o.material.uniforms.opacity.value=.52/d)}}}function Sd(i,e,t){let n=i>=e?5:3,s=15/n,r=Math.max(9,e*.025),o=e-r-t-6,a=Math.min(i*.965/n,o/s*1.38),l=Math.min(o/s,a*1.36),c=Math.max(10,Math.min(16,a/10.45,l*.122)),h=Math.min(a*.77,(l-c-13)*.86),f=Array.from({length:15},(p,u)=>{let g=u%n,v=Math.floor(u/n);return{x:i*.5+(g-(n-1)*.5)*a,y:r+o*.5+(v-(s-1)*.5)*l-(c+4)*.5,diameter:h,delay:.14*(v+g)/(n+s-2)}});return{cols:n,width:a,height:l,font:c,cells:f}}var{lerp:Rs,clamp:bd,smoothstep:Uh}=en;function Td(i){let e=new Vn,t=new Zi(-1,1,1,-1,0,2),n={plate:{value:null},amount:{value:0},radius:{value:0}},s=new mn({uniforms:n,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;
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
   }`});e.add(new ht(new an(2,2),s));let r;function o(){r?.dispose(),r=null,n.plate.value=null}function a(l,c){if(!l){r&&o(),c();return}if(!r){let h=i.getDrawingBufferSize(new Pe),f=Math.min(1,1250/Math.max(h.x,h.y));r=new xn(Math.floor(h.x*f),Math.floor(h.y*f),{colorSpace:Ht,generateMipmaps:!0,minFilter:qn}),i.setRenderTarget(r),c(),i.setRenderTarget(null),n.plate.value=r.texture}n.amount.value=l,n.radius.value=l*Math.min(r.width,r.height)*.029,i.clear(),i.render(e,t)}return{reset:o,draw:a}}function wd(i,e){let t,n=0,s=0,r=0,o=0,a=-1,l=0,c=0,h=0,f=i.map(()=>0),p=document.querySelector("#gridbar");for(let d of i){let _=document.createElement("span");_.textContent=d.ariaLabel,d.append(_)}function u(d,_){let S=document.querySelector("#view-tools"),y=S?Math.max(52,S.getBoundingClientRect().bottom+3):0;if(t=Sd(d,_,y||p.offsetHeight||56),y)for(let E of t.cells)E.y+=y;document.documentElement.style.setProperty("--grid-font",t.font+"px")}function g(d,_=!1){!d&&!n&&!s||(s||(h=performance.now()),o=n,r=performance.now(),s=d?1:-1,(_||e.matches)&&(n=+d,s=c=0),a=-1,d&&(p.hidden=!1,u(innerWidth,innerHeight)),document.body.classList.toggle("in-grid",d||n>0),p.inert=!d)}function v(d,_){if(s){{let E=+(s>0),w=bd((d-h)/1e3,0,.05);h=d,[n,c]=$l(n,c,E,w,11.8),n=bd(n,0,1),Math.abs(E-n)<.003&&Math.abs(c)<.04&&(n=E,c=0)}n===(s===1?1:0)&&(s=0,l=d)}!n&&!s&&!p.hidden&&(p.hidden=!0,document.body.classList.remove("in-grid"));let S=Uh(n,0,1),y=!1;for(let E=0;E<15;E++){let w=+(a===E&&n===1);f[E]=e.matches||Math.abs(f[E]-w)<.006?w:Rs(f[E],w,1-Math.exp(-_*16)),f[E]!==w&&(y=!0)}return{amount:S,active:s!==0||y||n===1&&!e.matches&&d-l<440}}function m(d,_,S,y,E,w,x,A,N=x*.5,L=1){let{cells:I,width:U,height:O}=t,{x:P,y:K,delay:k,diameter:Z}=I[d],ce=Uh(n,k,.86+k)*L,G=Math.sin(Math.PI*ce),ne=d%2?1:-1,ae=(S-l)/1e3,ge=0,Se=1.47+.08*Math.sin(d*1.9)+.16*f[d],re=y*(6.4-Se),Me=(P-w*(.5+E))*re,Ee=(N-K)*re;_.position.set(Rs(_.position.x,Me,ce)+G*.15*ne,Rs(_.position.y,Ee,ce)+G*.22,Rs(_.position.z,Se,ce)+G*.32);let Ae=Z*re/1.55*(1+.084*f[d]+.025*ge);_.scale.setScalar(Rs(_.scale.x,Ae,ce)),_.rotation.set(Rs(_.rotation.x,Math.atan2(Ee,6.4-Se)-.044,ce)+.18*G,Rs(_.rotation.y,Math.atan2(-Me,6.4-Se)+ne*(.055+.11*f[d]),ce)+ne*(.36*G+.12*ge),Rs(_.rotation.z,0,ce)+ne*(.085*G+.04*ge));let oe=i[d];oe.style.width=U+"px",oe.style.height=O+"px",oe.style.transform="translate3d("+P+"px,"+K+"px,0) translate(-50%,-50%)",oe.style.pointerEvents=n>.97&&s>=0&&L===1?"auto":"none",oe.style.zIndex="3",oe.firstChild.style.opacity=Uh(n,.68,1),oe.tabIndex=s>=0||A?0:-1}return{size:u,move:g,tick:v,place:m,get phase(){return n},get open(){return s===1||n===1&&s===0},get cols(){return t?.cols||3},highlight(d){return a===d?!1:(a=d,!0)}}}var Q_=Math.PI*2,gn=en.clamp,Vt=en.lerp,_t=en.smoothstep;function Ad({gpu:i,env:e,fetchModel:t,cam:n,scene:s,film:r,m:o,getPosition:a,game:l,extraHit:c},h,f,p,u,g){let v=wd(f,u),m=Td(i),d=new Vn;d.environment=e,d.environmentIntensity=.79;for(let R of s.children)R.isLight&&d.add(R.clone());let _=f.map(()=>new jt);d.add(..._);let S=null,y=Md(d,h,se),E=new V,w=new Yi;w.moveTo(-1.31,-1.56),w.lineTo(-1.31,1.25),w.quadraticCurveTo(-1.31,1.6,-1.01,1.6),w.lineTo(1.01,1.6),w.quadraticCurveTo(1.31,1.6,1.31,1.25),w.lineTo(1.31,-1.56),w.lineTo(1.37,-1.56),w.lineTo(1.37,-1.73),w.lineTo(-1.37,-1.73),w.lineTo(-1.37,-1.56),w.closePath();let x=new ht(new yo(w),new ln({colorWrite:!1,side:Un}));x.position.z=.56,x.renderOrder=-100,d.add(x);let A;async function N(){let R=await fetch("outer.bin"+window.rev);if(!R.ok)throw Error("Gallery detail unavailable");let J=await R.arrayBuffer(),Q=0;return _.map(()=>{let te=new DataView(J).getUint32(Q,!0);Q+=4;let de=new Wt(new Uint16Array(J,Q,te),1);return Q+=te*2,de})}let L=!1,I=0,U=0,O=0,P=0,K=0,k=null,Z=0,ce=0,G=null,ne,ae,ge,Se,re,Me,Ee,Ae,oe,Le,He,Te,be=0,ze=0,$=0,ue=0,me=0,_e=0,xe=new Rn,Xe=_.map(()=>-1e4),ve=_.map(()=>!1),we=_.map(()=>-1e5),Ge=!1,ke=!1,D=null,Ve=0,Ne=0,Je=!1,le=null,it=null,ye=null,Ue={x:0,y:0,r:1};function C(R){let J=Math.max(8,R.timeStamp-le.time);le.vx=gn((R.clientX-le.x)/J,-1.5,1.5),le.vy=gn((R.clientY-le.y)/J,-1.5,1.5),le.x=R.clientX,le.y=R.clientY,le.time=R.timeStamp,le.distance=Math.hypot(R.clientX-Ue.x,R.clientY-Ue.y)/le.radius}let M=_.map(()=>[0,0]);function ee(){ne=innerWidth,ae=innerHeight,v.size(ne,ae),m.reset();let R=ne/ae;Le=Br(R),{shift:Ae,crop:oe}=zo(R),He=oe/ae;let J=ne*(.5+Ae),Q=Math.max(.164*ne,J-.405/He);re=(J-Q)*.56,ge=Q+re,Se=ae/2-.24/(He*5.562),Me=Math.max(ae*.55,re*1.03),Te=Me*Q_/15*.64,Ee=Math.min(Te*.98,ne*.293)}function B(R,J=!1){R!==U&&(U=R,p(R,J))}function z(R){if(G||!L||k?.scrub||le)return;ue=0;let J=Go(ze,R);o.keys[J>be?3:1].pressed=performance.now(),ze=J,$=0,B(R),se()}function he(R){if(I=0,!L||document.querySelector("#notes").open)return;let J=gn((R-ce)/1e3,0,.1);ce=R;let Q=v.tick(R,J),te=it?1-_t(R-it.at,0,360):0;te||(it=null);let de=u.matches?1:gn((R-Z)/1550,0,1),Ie=G?u.matches?1:gn((R-G.start)/1160,0,1):0,pe=G?yd(Ie):null,Ze=_t(de,0,1)*(1-_t(Ie,0,1));x.visible=!0;let $e=k?.scrub||R<ue||k&&!k.moved&&be!==ze;if(le?.released&&(le.age+=Math.min(50,J*1e3),(u.matches||le.age>=(le.accept?430:320))&&(le.accept&&O!==le.i&&(O=le.i,o.show(O)),Xe[le.i]=R,le=null)),v.phase||u.matches||G)D=null;else if(!le&&!D&&O!==U&&_[U].children.length){let Y=Go(O,U)>O;D={a:Y?O:U,b:Y?U:O,t:Y?0:600,last:R,down:Y}}if(D){(U===D.a||U===D.b)&&(D.down=U===D.b);let Y=gn(R-D.last,0,50);D.last=R,D.t=gn(D.t+(D.down?Y:-Y),0,600);let H=D.t>400?D.b:D.t<260?D.a:O;H!==O&&(O=H,o.show(O)),D.t===(D.down?600:0)&&(D=null)}Ge=!!le||!!D||U!==O&&!v.phase,!$e&&!Ge&&(u.matches||Math.abs(ze-be)<.001&&Math.abs($)<.02?(be=ze,$=0):[be,$]=$l(be,$,ze,J)),k||(P*=Math.exp(-8*J),K*=Math.exp(-8*J));let q=Vt(a(),1,_t(de,0,.46)),De=pe?pe.wide:G?_t(Ze,0,.56):r.arrive?ke?_t(de,.445,.69):1:_t(de,.42,.73),Qe=.046*_t(ne/ae,.86,1.48)*De*(1-Q.amount),It=r.update(n,q,Le*5.87,se,1,Ae*De,q===1?Vt(Le,oe,De):0,Qe),tt=r.arrive?.(n,R,!!G||!!k||v.phase>0||u.matches||ze!==be);tt&&(Z=R-1550*_t(r.progress,.65,1),r.freeze||se()),n.updateMatrixWorld(),(v.phase||u.matches)&&U!==O&&_[U].children.length&&(o.show(U),O=U),ye&&(ye.i!==U||D||le||G||v.open)&&(ye=null);let St=1;ye&&_[O].children.length?(ye.ready||(o.show(O),r.invalidate?.(),ye.ready=!0,(u.matches||tt&&r.progress<=.24||!tt&&!ye.waited)&&(ye=null)),ye&&((!tt||r.progress>.62)&&(ye.at??=R),St=ye.at==null?0:gn((R-ye.at)/310,0,1),St===1?ye=null:r.freeze||se())):ye&&(ye.waited=!0),o.update(It,R,0,0,!0,null,!0),l.gallery();let Mt=-(Vt(.29,.385,_t(ne/ae,.83,1.65))+.36*(1-_t(r.progress,.48,.948)))*De;o.rig.rotation.y=Mt,o.disc.position.x=-.33*Math.tan(Mt),x.rotation.y=Mt,x.position.set(.56*Math.sin(Mt),0,.56*Math.cos(Mt)),r.yaw(Mt);let Ot=G?_t(Ze,.42,.72):_t(de,.56,.73);o.disc.visible=Ot<.015||!_[U].children.length;{let Y=r.progress,H=_t(Y,.726,.868);if(o.jewels.tube.color.setHex(7676932).lerp(new je(16772517),H),o.jewels.pin.color.setHex(6827528).lerp(new je(16768901),H),o.name.visible=ye?ye.ready&&St>.24:tt?Y>.24:pe?pe.pop>0||Ie<.06:!D||D.t<260||D.t>400,o.disc.visible=!!G&&Ie>=1||!!tt&&Y<=.62&&!ye&&!!_[O].children.length,St<1){let Ce=Math.sin(Math.PI*St);o.jewels.tube.color.lerp(new je(16775124),Ce),o.jewels.pin.color.lerp(new je(16777215),Ce)}o.body.position.y=Y<.74?0:.047*Math.sin((Y-.74)*62)*Math.exp(-22*(Y-.74))*(1-_t(Y,.87,.96));for(let Ce of o.keys)Ce.id&&(Ce.hit.material.emissiveIntensity*=H)}let Bt=G?_t(Ie,.04,.57):1-_t(de,.66,1),Jt=Math.min(ae-Math.min(48,ae*.065),ae*.5+.34/He),wt=(Jt-Se)/.72,bt=.72,mt=ge-re*Math.sqrt(Math.max(0,1-bt**2))-re*.12*bt,Kt=Math.min(Ee*.79,ne*.19),An=0,$t=Q.active||!!it,dt=_d(ne,ae),ai=tt?1-_t(r.progress,.65,1):pe?pe.feed:1-_t(de,.36,1),zt=2*Math.tan(n.fov*Math.PI/360)/ae,fn=(1-n.projectionMatrix.elements[8])*ne/2,yn=(1+n.projectionMatrix.elements[9])*ae/2,Li=-.33*Math.tan(Mt),Di=Li*Math.cos(Mt)+.838*Math.sin(Mt),yi=.838*Math.cos(Mt)-Li*Math.sin(Mt),b=zt*(6.4-yi);Ue.x=fn+Di/b,Ue.y=yn-.24/b,Ue.r=1.1/b,dt.behind=fn,dt.crown=yn-1.6/(zt*(6.4-.56/Math.cos(Mt)));let X=le?.accept,fe=le?.released?_t(le.age,0,X?280:300):0;if(le){let Y=le.released?Number(X):1-_t(le.distance,.52,1.48);le.pull=u.matches?Y:Vt(le.pull,Y,1-Math.exp(-J*23)),le.vx*=Math.exp(-J*9),le.vy*=Math.exp(-J*9),le.pull>.7&&(o.name.visible=!1),X&&le.age>=195&&(O!==le.i&&(O=le.i,o.show(O)),o.name.visible=!0),o.jewels.pin.color.lerp(new je(16777215),le.pull)}{let Y=(Vt(dt.cut,1.45*ae,Q.amount)-yn)*zt;xe.setComponents(0,1,-Y,6.4*Y).normalize();let H=be-Ne;Ne=be,Ve=u.matches?0:Vt(Ve,gn(H/(J+.001)*.16,-1,1),1-Math.exp(-7*J));let Ce=!!$e||Math.abs(H)>.006||ai>0;Je&&!Ce&&Xe.fill(R),Je=Ce}for(let Y=0;Y<15;Y++){let H=_[Y],Ce=Y===U,Oe=f[Y],Fe=Ce&&(!$e&&Math.abs(ze-be)<.32||G)?1:0,[Be,Ke]=M[Y];Be=+(Y===O),Ke=0,M[Y]=[Be,Ke];let st=!1;{let Ye=u.matches?0:1-_t(R-we[Y],0,615),Re=D?.t??0,Tt=le?.from??D?.a??O,ct=X?le.i:D?.b??O,nn=Pi(Y-Tt),tn=Pi(Y-ct),sn=Y===ct,kt=Y===Tt&&(!!D||!!le),Kn=at=>at>=1&&at<=6?at:7,vt=X?_t(le.age,0,425):_t(Re,0,385),rn=Vt(Kn(nn),Kn(tn),vt),Nn=tt?1-_t(r.progress,.64+.016*nn,.9+.016*nn):ai,gt=Nh(Y,rn,Math.max(Ye,Nn),ne,ae,dt);Ye>0&&!tt&&($t=!0);let Qt=u.matches?10:(R-Xe[Y])/1e3,En=vd(Y,Qt,1,Ve),zr=pe?.seat??0,Ni=tt?1:pe?pe.pop:kt&&le?1-Math.max(le.pull,X?_t(le.age,0,155):0):kt?1-gn(Re/260,0,1):D?gn((Re-400)/200,0,1):1,li=sn&&pe&&!Ni,$s=kt||sn&&Ni>0,Fh=sn&&!$s&&!li,Ui=$s?1:li?zr:0,jl=Math.sin(Math.PI*Ui);if(Fh){let at=_t(Re,0,340),Mn=Nh(Y,Kn(nn),0,ne,ae,dt),$n=_t(at,0,.27);gt.x=Vt(Mn.x,dt.gate,$n),gt.y=Vt(Mn.y,dt.cut+dt.span*.72,at),gt.z=Vt(Mn.z,1.55,$n)+.68*Math.sin(at*Math.PI),gt.diameter=Vt(Mn.diameter,dt.span*.76,$n);for(let is of["turn","tilt","roll"])gt[is]=Mn[is]*(1-$n)}let ec=li?dt.span*.76:gt.diameter,Ed=li?dt.gate:gt.x,Rd=li?dt.cut+ec*.94:gt.y,tc=li?1.42:gt.z,Vo=zt*(6.4-tc),Ho=(1-.66*Ui)*(1-Q.amount)*(1-Bt*+(G!==null)),Oh=(Ed-fn)*Vo,Bh=_t(Ui,.24,1),Cd=Ui*(1.39-.39*Ui);H.position.set(Vt(Oh,Di,Bh),Vt((yn-Rd)*Vo,.24,Cd)+jl*.059+En.bob*ec*Vo*Ho,Vt(tc,yi,Ui)+jl*1.02),H.scale.setScalar(Vt(ec*Vo/1.55,1,Bh));let Id=Math.atan2(-Oh,6.4-tc)+(li?.36:gt.turn);if(H.rotation.set(Vt(li?.22:gt.tilt,K,Ui)+En.tilt*Ho,Vt(Id,Mt+P,Ui)+jl*.21+En.yaw*Ho,(li?-.14:gt.roll)*(1-Ui)+En.roll*Ho),$s&&Ni<1){let at=Math.sin(Math.PI*Ni)*(1-Ni);H.scale.multiplyScalar(kt?_t(Ni,0,1):_t(Ni,0,.64)+.25*at),H.position.z+=.36*at,H.rotation.z-=.15*at}if(sn&&St<1){let at=Math.sin(Math.PI*St);H.scale.setScalar(_t(St,0,.67)+.075*at*(1-St)),H.position.z+=.12*at,H.rotation.z-=.045*at}if(le?.i===Y){let at=le,Mn=.36*at.pull,$n=Vt(at.x+at.ox,Ue.x,Mn),is=Vt(at.y+at.oy,Ue.y,Mn),Wo=u.matches?1:_t(R-at.start,0,145),Xo=Vt(at.z,2.54,Wo),kr=zt*(6.4-Xo),Pd=Vt(at.width*(1+.13*Wo),1.36/b,at.pull)*kr/1.55,zh=u.matches?0:Math.sin(fe*Math.PI),nc=X&&!u.matches?Math.sin(gn((at.age-165)/265,0,1)*Math.PI*2)*(1-_t(at.age,180,430)):0;H.position.lerpVectors(at.point.set(($n-fn)*kr,(yn-is)*kr,Xo),H.position,fe),H.position.z+=zh*.15+.105*nc,H.position.y+=zh*.095+.025*nc,H.scale.setScalar(Vt(Pd,H.scale.x,fe));let Ld=u.matches?0:Math.sin((R-at.start)*.006)*.045;at.pose.setFromEuler(at.euler.set(.08+at.vy*.18,Vt(.12,Mt,at.pull)-at.vx*.21,Ld-at.vx*.11)),at.pose.slerp(at.initial,1-Wo),H.quaternion.slerp(at.pose,1-fe),H.rotation.z+=.048*nc}if(it){let at=it.poses[Y];H.position.lerp(at.at,te),H.scale.lerp(at.scale,te),H.quaternion.slerp(at.orientation,te)}if(!v.phase){Oe.tabIndex=Ce?0:-1,E.copy(H.position).project(n);let at=(E.x+1)*ne/2,Mn=(1-E.y)*ae/2,$n=1.55*H.scale.x/(zt*(6.4-H.position.z)),is=(Mn-dt.cut)/Math.max(.001,$n);if(H.visible=(!kt||Ni>0)&&is<1.05&&Mn>-$n&&(!Ce||!o.disc.visible),H.visible&&!H.children.length&&(ve[Y]=!0),H.visible&&H.children.length){!$s&&at<ne*.51&&r.shadow(at/ne,Mn/ae,$n/ae,o.frameColor(Y)),!tt&&Qt<3.55&&($t=!0);let kr=1-_t(Math.abs(is),.18,.69);(Fh||li)&&(An=Math.max(An,kr))}let Xo=!(H.position.z<0&&Mn>=dt.crown)&&!D&&H.visible&&H.children.length>0&&!tt&&!G&&is<.14&&Mn>=0;Oe.style.pointerEvents=Xo?"auto":"none",Oe.style.width=Oe.style.height=Math.max(44,$n)+"px",Oe.style.transform="translate3d("+at+"px,"+Mn+"px,0) translate(-50%,-50%)",Oe.style.clipPath=H.position.z<0?"inset(0 0 "+Math.max(0,Mn+Math.max(44,$n)/2-dt.crown)+"px 0)":"",Oe.style.zIndex=$s?"3":H.position.z>0?"2":"1";continue}}if(v.phase>0){{let Re=u.matches?1:_t(R-we[Y],0,615);H.children.length||(ve[Y]=!0),Re<1&&($t=!0),Oe.style.clipPath="",v.place(Y,H,R,zt,fn/ne-.5,ne,ae,Ce,yn,Re)}H.visible=H.scale.x>1e-4;let Ye=H.children[0]?.children[0];Ye?.userData.outer&&(Ye.geometry=Q.amount>.94||Be>.12?Ye.userData.full:Ye.userData.outer);continue}Oe.tabIndex=Ce?0:-1,E.copy(H.position).project(n);let ut=(E.x+1)*ne/2,We=(1-E.y)*ae/2,rt=1.55*H.scale.x/(He*(6.4-H.position.z)),Nt=st&&We-rt*.65>Jt||We+rt*.62<0||We-rt*.62>ae||ut+rt*.62<0||ut-rt*.62>ne,At=H.position.z<0&&Math.abs(ut-ne*(.5+Ae))+rt*.55<.21/He&&Math.abs(We-ae/2)+rt*.55<.25/He;H.visible=Ot>=.015&&rt>1&&!Nt&&!At&&(!o.disc.visible||!Ce);let nt=H.children[0]?.children[0];nt?.userData.outer&&(nt.geometry=Be>.12?nt.userData.full:nt.userData.outer),Oe.style.pointerEvents=H.visible&&(!st||We<Jt)&&(H.position.z>0||Math.abs(We-ae/2)>.29/He)&&rt>18?"auto":"none",Oe.style.width=Oe.style.height=Math.max(44,rt)+"px",Oe.style.transform="translate3d("+ut+"px,"+We+"px,0) translate(-50%,-50%)",Oe.style.zIndex=Be>.5?"2":"1"}if(r.gate(dt.gate/ne,1-dt.cut/ae,dt.span*Vt(.88,1,dt.wide)/ae,An,De*(1-Q.amount)*_t(r.progress,.44,.61)),m.draw(Q.amount,()=>{{let Y=!ye&&!le&&!D&&!tt&&!G&&de>=1&&!o.disc.visible&&!Q.amount&&!o.keys.some(H=>H.held||R-H.pressed<340);return r.compose(i,n,s,!0,Y?O:null)}r.draw(i,n),tt&&(i.clippingPlanes=[r.clip]),(!tt||r.clip.constant>-1.72)&&i.render(s,n),tt&&(i.clippingPlanes=[])}),y?.(n,!tt&&!G&&!v.phase),tt&&r.progress<=.62){window.landCabinet();return}if(i.clearDepth(),i.clippingPlanes=[xe],i.render(d,n),i.clippingPlanes=[],tt){window.landCabinet();return}if(window.landCabinet(),Ie===1){let Y=G.done;G=null,L=!1,Y();return}(de<1||G||Ge||$t||R<ue||!$e&&be!==ze||!k&&Math.abs(P)+Math.abs(K)>.002)&&se()}function se(){L&&!I&&(I=requestAnimationFrame(he))}function j(){L&&(ee(),se())}window.addEventListener("resize",j),new ResizeObserver(j).observe(h);function ie(R,J){let Q=Math.min(46,Math.max(21,.24/He/5.55)),te=0;for(let de of o.keys.slice(1)){de.hit.getWorldPosition(E).project(n);let Ie=Math.hypot((de.id===2?.77:1)*(R-(E.x+1)*ne/2),J-(1-E.y)*ae/2);Ie<Q&&(te=de.id,Q=Ie)}return te||c(l.targets(),R,J)}function F(){ze=Math.round(be),B(Pi(ze),!0)}h.onpointerdown=R=>{if(le||v.phase||v.open||G||k||R.button!==0||!L)return;let J=f.indexOf(R.target.closest("button"));be=ze,$=0,k={id:R.pointerId,i:J,x:R.clientX,y:R.clientY,turn:P,moved:!1,origin:be,speed:0,time:R.timeStamp},h.setPointerCapture(R.pointerId)},h.onpointermove=R=>{if(!k||R.pointerId!==k.id)return;let J=R.clientX-k.x,Q=R.clientY-k.y;if(!k.moved){if(Math.hypot(J,Q)<5)return;if(!D&&k.i>=0&&k.i!==O&&_[k.i].visible){if(J>0&&J>Math.abs(Q)*.29||_[k.i].position.z<0&&Q>0){let te=_[k.i],de=te.position.z;E.copy(te.position).project(n),le={i:k.i,from:O,radius:Math.min(Ue.r,.74*Math.hypot(k.x-Ue.x,k.y-Ue.y)),start:performance.now(),time:k.time,x:k.x,y:k.y,ox:(E.x+1)*ne/2-k.x,oy:(1-E.y)*ae/2-k.y,z:de,width:1.55*te.scale.x*ae/((6.4-de)*2*Math.tan(n.fov*Math.PI/360)),initial:te.quaternion.clone(),pose:new ei,point:new V,euler:new fi,pull:0,age:0,accept:!1,released:!1}}else if(Math.hypot(J,Q)<13)return}k.moved=!0,k.rotate=k.i===U&&Math.abs(J)>Math.abs(Q),k.horizontal=Math.abs(J)>1.25*Math.abs(Q),k.origin=be}if(le){C(R),se();return}if(k.rotate)P=gn(k.turn+J*.011,-1.21,1.21),K=gn(Q*.004,-.38,.38);else{k.scrub=!0,ue=0;let te=(k.horizontal?-J:Q)/Te,de=k.origin+gn(te,-1,1),Ie=Math.max(4,R.timeStamp-k.time);k.speed=Vt(k.speed,gn((de-be)*1e3/Ie,-21,21),1-Math.exp(-Ie/38)),k.time=R.timeStamp,be=de,$=0,F()}se()};function T(R,J){let{scrub:Q,time:te,origin:de}=k;le?(J||C(R),le.released=!0,le.accept=!J&&le.distance<=1,le.accept&&(be=ze=Go(ze,le.i),$=0,B(le.i))):Q&&($=J||u.matches||R.timeStamp-te>85?0:k.speed,ze=J?Math.round(de):xd(be,$),ze=gn(ze,de-1,de+1),be=ze,$=0,B(Pi(ze))),k=null,se()}h.onpointercancel=R=>{k&&T(R,!0)},h.onlostpointercapture=h.onpointercancel,h.onpointerup=R=>{if(R.pointerId!==k?.id)return;let{moved:J,i:Q}=k;if(T(R,!1),!J){let te=ie(R.clientX,R.clientY);te?(o.keys[te]&&(o.keys[te].pressed=performance.now()),se(),g(te)):Q>=0&&f[Q].click()}},h.addEventListener("wheel",R=>{if(!L||le||k||G||R.ctrlKey||h.inert||(R.preventDefault(),v.open||v.phase))return;let Q=(Math.abs(R.deltaX)>Math.abs(R.deltaY)?R.deltaX:R.deltaY)*(R.deltaMode===1?20:R.deltaMode===2?ae:1);if(Q){{let te=performance.now(),de=Math.sign(Q);(te>=ue||de!==me)&&(_e=0,me=de);let Ie=_e;_e+=Math.abs(Q),Ie<8&&_e>=8&&z(Pi(ze+de)),ue=te+110;return}if(u.matches){z(Pi(ze+Math.sign(Q)));return}be+=gn(Q/Math.min(120,Te),-2,2),$=0,ue=performance.now()+85,F(),se()}},{passive:!1}),f.forEach((R,J)=>{let Q=te=>{v.open&&v.highlight(te)&&se(),te>=0&&!v.phase&&!u.matches&&!k&&(Xe[te]=performance.now(),se())};R.onpointerenter=R.onfocus=()=>Q(J),R.onpointerleave=R.onblur=()=>Q(-1)});function W(R,J=U,Q=!1){R&&!v.phase&&(le||D||r.opening)&&!Q&&!u.matches&&(it={at:performance.now(),poses:_.map(te=>({at:te.position.clone(),scale:te.scale.clone(),orientation:te.quaternion.clone()}))}),le=null,D=null,k=null,ue=$=P=K=0,!R&&J!==U&&(B(J,!0),M.forEach((te,de)=>M[de]=[de===U?1:0,0])),be=ze=Go(be,U),v.move(R,Q),se()}return{arrange:W,get columns(){return v.cols},exchange:z,wake:se,resize:j,stop(){le=null,L=!1,v.move(!1,!0),m.reset(),document.querySelector("#gridbar").hidden=!0,k=null,G&&G.done(),G=null,cancelAnimationFrame(I),I=0},async load(R){if(!_[R].children.length){let J=await t(R),Q=R===U?null:await A;if(Q){let te=J.children[0],de=te.geometry,Ie=new Pt;Ie.setAttribute("position",de.attributes.position),Ie.setAttribute("normal",de.attributes.normal),Ie.setIndex(Q[R]),Ie.boundingSphere=de.boundingSphere,te.userData={outer:Ie,full:de}}_[R].children.length||(ve[R]&&L&&(we[R]=performance.now()),ve[R]=!1,_[R].add(J),l.backing.then(te=>{let de=new ht(te,new Rt({color:3483680,roughness:.31}));de.position.copy(J.children[1].position),J.children[1].geometry.parameters.width<50&&(de.rotation.z=Math.PI/2),de.position.z=J.children[0].position.z+J.children[0].geometry.boundingBox.min.z-8.5,J.add(de),se()}))}se()},start(R,J,Q=!1){r.invalidate?.(),L=!0,O=U=R,ce=performance.now(),Z=ce-(Q?1550:J?1020:710*a()),G=k=null,ye=_[R].children.length?null:{i:R,ready:!1,waited:!1},it=le=null,Ge=!1,ke=!J,D=null,Ve=0,Ne=R,Xe.fill(ce),Je=!1,we.fill(-1e5),be=ze=R,P=K=$=ue=0,_.forEach((te,de)=>M[de]=[R===de?1:0,0]),ee(),se()},leave(){return new Promise(R=>{le=null,k=null,ue=0,G={start:performance.now(),done:R},se()})}}}window.startDiner=async function(i,e){let{frames:t,select:n,sound:s,colors:r,initial:o,getPage:a,getBase:l}=i,c=F=>document.querySelector(F),h=c("#scene"),f=c("#notes"),p=matchMedia("(prefers-reduced-motion:reduce)"),u=new Hl({canvas:h,antialias:devicePixelRatio<=1.3});u.autoClear=!1,u.localClippingEnabled=!0;let g=u.getContext(),v=g.getExtension("WEBGL_debug_renderer_info"),m=v&&/swiftshader|llvmpipe|software/i.test(g.getParameter(v.UNMASKED_RENDERER_WEBGL)),d=new Cn(42,1,.1,80),_=new Vn,[S,y]=[await md(),pd()];y.mapping=Ms,_.environment=y,_.environmentIntensity=.75,_.add(new zs(16771534,15508600,.72));for(let[F,T,W,R,J]of[[-4,5,4,16770759,2.1],[4,1,3,16763286,1.2],[1,4,-3,16773839,3]]){let Q=new vs(R,J);Q.position.set(F,T,W),Q.intensity*=.44,_.add(Q)}let E=new vs(16749908,.31);E.position.set(-3,-1,1),_.add(E);let w=e.map(F=>{let T=new Xi(F);return T.colorSpace=Ht,T}),x=$f(_,t,w,i.lang()),A=[],N=0,L="",I=o(),U,O=0;async function P(F){return A[F]||(A[F]=fetch(String(F+1).padStart(2,"0")+".bin").then(T=>{if(!T.ok)throw Error("mesh");return T.arrayBuffer()}).then(T=>{x.parse(T,F),x.recolor(F,r(F))}).catch(T=>{throw A[F]=null,T})),await A[F],x.exhibit(F)}let K=c(".stack"),k=t.map((F,T)=>{let W=document.createElement("button");return W.ariaLabel=F.title,W.tabIndex=T===o()?0:-1,W.onclick=R=>{if(i.overview()){s.click(),i.arrange(!1,T);return}T===o()?i.openFrame():ee(T)},K.append(W),W});function Z(){u.setPixelRatio(devicePixelRatio),u.setSize(innerWidth,innerHeight,!1),d.aspect=innerWidth/innerHeight}let ce=0,G=0,ne=0,ae=0,ge=!1,Se=0,re=!1,{clamp:Me,lerp:Ee,smoothstep:Ae}=en,oe=od(x,i,C),Le,He=0;function Te(F,T,W,R,J){let Q=d.aspect,te=!J||J.page==="files"?Ae(F,.54,1)*(1-Ae(F,2.73,3.05)):0;He=te;let de=oe.update(F,W,p.matches,R,J);if(Le&&(Le.root.visible=te>0),S.traverse(te),x.rig.visible=te<.999,!te)return de;Le||(Le=ud(_,x,i,oe.backing,C,Ch)),Le.root.visible=!0;let Ie=Q<1.25||!!J,pe=Ie?Math.max(.956,.663/Q):Math.max(.742,1.16/Q),Ze=Ie?0:.217;if(J)d.fov=2*Math.atan(Math.tan(d.fov*Math.PI/360)*(1+.22*te))*180/Math.PI,d.updateProjectionMatrix();else{let q=Ee(Br(Q),Kl(Q,0),R);S.update(d,1,1,C,1,Ze*te,Ee(q,pe,te)+.051*Math.sin(Math.PI*te),Ee(.012*R,Ie?-.045:0,te))}d.position.x=5.9*te,d.updateMatrixWorld();let $e=Le.update(I,F,T,p.matches,Ie,!!J);return de||$e}function be(){He=0,S.traverse(0),x.rig.visible=!0,Le&&(Le.root.visible=!1)}let ze=new V;function $(F,T,W){He>.5&&Le&&(F=Le.keys);let R=1/0,J=0;for(let[Q,te,de,Ie]of F){te.getWorldPosition(ze);let pe=innerHeight/((6.4-ze.z)*2*Math.tan(d.fov*Math.PI/360));ze.project(d);let Ze=Math.abs((ze.x+1)*innerWidth*.5-T),$e=Math.abs((1-ze.y)*innerHeight*.5-W),q=Ze*Ze+$e*$e;Ze<Math.max(21,de*pe)&&$e<Math.max(21,Ie*pe)&&q<R&&(R=q,J=Q)}return J}let ue=gd(y),me=Ad({gpu:u,env:y,cam:d,scene:_,m:x,film:S,fetchModel:P,getPosition:()=>1,game:oe,extraHit:$},K,k,(F,T)=>{T||s.click(),n(F)},p,z),_e=null,xe=-1e3,Xe=0,ve=0,we=!1,Ge=0,ke,D=-1;function Ve(){we&&!ve&&(ve=requestAnimationFrame(Ne))}function Ne(F){if(ve=0,!we||!a())return;let T=i.paperState(),W={top:f.offsetTop,left:f.offsetLeft,width:f.offsetWidth},{page:R,progress:J,model:Q,inks:te}=T,de=_e?_e.start*(1-Ae(F-_e.time,0,285)):p.matches?1:Ae(F-Ge,0,465);if(_e&&de<=0){let Bt=_e.done;_e=null,Bt();return}T.arrive=p.matches?1:Ae(F-xe,0,300);let Ie=innerWidth,pe=innerHeight,Ze=Ie/pe,{side:$e,amount:q}=i.feed.view,De=$e?Math.max(.32*Ie,W.left-20):Ie,Qe=$e?pe:Math.max(.29*pe,W.top-W.width*.15);T.amount=q;let It=Ae(q,.65,.94),tt=$e?(De/Ie-1)/2*(1-It):0,St=(1-Qe/pe)/2*(1-It),Mt=Ee(Math.max(.69,.639*pe/Qe,.52*pe/De),.84,It);S.update(d,1,1,Ve,1,Ee(ke.x,tt,de),Ee(ke.crop,Mt,de),Ee(ke.y,St,de)),oe.before(F),x.update(1,F,0,0,!0),te&&x.recolor(I,te);let Ot=Te(J,F,.025,1,T);if(Q!==D&&R==="about"){D=Q;let Bt=Xe;P(Q).then(Jt=>{Bt!==Xe||Q!==D||(oe.set(Q,Jt),xe=performance.now(),Ve())}).catch(console.error)}if(S.compose(u,d,_,q<.94),q>.025){let Bt=$e?Math.min(W.width,Ie-W.left):W.width;ue(u,{...W,width:Bt},f.scrollTop,de)}f.style.setProperty("--feed",de),f.style.setProperty("--advance",-f.scrollTop%22+"px"),window.landCabinet(),(_e||de<1||T.arrive<1||Ot||F<ae)&&Ve()}function Je(F){if(!we||p.matches)return F();_e||(_e={done:F,time:performance.now(),start:Number(f.style.getPropertyValue("--feed"))}),Ve()}async function le(){if(_e=null,xe=-1e3,!a()||!re||ge)return;let F=++Xe;we||(Ge=performance.now()-(L==="detail"&&a()==="files"?500:0),ke={crop:2*Math.tan(d.fov*Math.PI/360),x:d.view?.enabled?-d.view.offsetX/d.aspect:0,y:d.view?.enabled?d.view.offsetY:0}),we=!0,U=null,me.stop(),oe.finishChange(),x.stop(),cancelAnimationFrame(O),O=0;let T=await P(o());F!==Xe||!a()||(I=o(),D=I,x.recolor(I,r(I)),x.show(I),oe.set(I,T),a()==="casting"&&oe.loadCasting().then(Ve).catch(console.error),Ve())}function it(){we&&(_e=null,Ue=null,++Xe,we=!1,cancelAnimationFrame(ve),ve=0,oe.endRead(),x.heightLimit.value=999)}function ye(F){if(F===4||F===5)return i.back();if(F===2||F>=10)return i.paperKey(F);f.scrollBy({top:(F===1?-1:1)*f.clientHeight*.65,behavior:p.matches?"instant":"smooth"})}h.addEventListener("wheel",F=>{!we||F.ctrlKey||(F.preventDefault(),f.scrollTop+=F.deltaY*(F.deltaMode===1?18:1))},{passive:!1});let Ue;h.addEventListener("pointerdown",F=>{if(!we||F.button!==0)return;let T=x.keys.slice(1).map(R=>[R.id,R.hit,R.id===2?.31:.22,.2]);a()==="palette"&&T.push(...oe.hitList().filter(([R])=>R>=10));let W=i.feed.view.amount>=.82?0:$(T,F.clientX,F.clientY);Ue={id:W,y:F.clientY,top:f.scrollTop},h.setPointerCapture(F.pointerId),W&&x.keys[W]&&(x.keys[W].pressed=performance.now(),ae=performance.now()+350,Ve())}),h.addEventListener("pointermove",F=>{if(!we||!Ue)return;let T=Ue.y-F.clientY;Math.abs(T)>5&&(Ue.id=0,f.scrollTop=Ue.top+T)}),h.addEventListener("pointerup",()=>{let F=Ue?.id;Ue=null,we&&F&&(s.click(),ye(F))}),h.addEventListener("pointercancel",()=>Ue=null);function C(){if(we)return Ve();if(!(ge||a())){if(L==="gallery"){me.wake();return}re&&!O&&(O=requestAnimationFrame(M))}}function M(F){if(O=0,L!=="detail"||a()||ge||we)return;let T=Me((F-ne)/1e3,.001,.14);ne=F;let W=p.matches?1:Ae(F-Se,0,460),R=ce<1&&G>=1||ce>2.73&&G<=2.73||ce>=.54&&ce<1&&G<.54||ce<=3.05&&ce>2.73&&G>3.05,J=U?38:R?5.6:11,Q=ce;ce=p.matches||Math.abs(G-ce)<.001?G:Ee(ce,G,1-Math.exp(-J*T)),(Math.floor(Q)!==Math.floor(ce)||[3.43,3.685,3.94].some(pe=>Q<pe!=ce<pe))&&s.click(),i.report(ce);let te=d.aspect,de=Ae(ce,6.1,7);S.update(d,1,1,C,1,0,Ee(Br(te),Kl(te,de),W),W*(.012+.046*de)),oe.before(F),x.update(1,F,0,0,!0);let Ie=Te(ce,F,T,W);S.compose(u,d,_),window.landCabinet(),(ce!==G||W<1||Ie||F<ae)&&C()}function ee(F){L==="gallery"&&me.exchange(F)}function B(F){G=Me(F,0,7),C()}function z(F){if(a()||ge||!re)return;let T=x.keys[F];if(T&&(T.pressed=performance.now(),ae=T.pressed+320,C()),s.click(),F===7)return i.navigate("about");if(L==="gallery"){if(F===5)return i.navigate("all");if(F===6)return i.navigate("about");if(F===4)return i.download();if(F===2)return i.openFrame();ee((o()+(F===1?-1:1)+15)%15);return}if(i.photoMode()){let[W,R,J]=i.crop();if(F===1||F===3)return i.setCrop(W+(F===1?-.15:.15),R,J);if(F===2||F===9)return i.upload();if(F===4||F===5)return i.navigate("color");if(F===8)return i.clearPhoto()}if(F===5){oe.pull(),G<.57?i.navigate("gallery"):B(G>=6.48?5:G>=2.35?1:0);return}if(F===8)return i.addInk();if(F===6){oe.dispense(),i.download(),C();return}if(F>=10){oe.finishChange(),oe.choose(F);return}if(F===2&&ce>=6.48)return i.download();if(F===2)return i.navigate(oe.drawer?"photo":"files");if(F===4){if(ce>=6.48)return i.navigate("gallery");B(oe.drawer?1:He>.5?3.06:ce<2.35?3:7);return}if(oe.drawer)oe.spin(Math.round(oe.choice)+(F===1?-1:1));else{let W=[0,1,...t[I].levels.map((R,J)=>1+(J+1)/r(I).length),2,2.17,2.47,2.71,3.06,3.43,3.69,4,4.48,5,5.52,6,7];B(F===1?W.findLast(R=>R<G-.015)??0:W.find(R=>R>G+.015)??7)}}i.action=z;async function he(F){let T=performance.now();for(;N===F;){let W=await new Promise(requestAnimationFrame);if(N!==F)return;let R=1-Ae(W-T,0,340),J=d.aspect,Q=Ae(ce,6.1,7);if(S.update(d,1,1,C,1,0,Ee(Br(J),Kl(J,Q),R),R*(.012+.046*Q)),oe.before(W),x.update(1,W,0,0,!0),Te(ce*R,W,.016,R),S.compose(u,d,_),!R)break}}async function se(F,T,W){it();let R=++N;cancelAnimationFrame(O),O=0,U=null,ge=!0,oe.finishChange(),x.stop(),me.stop(),x.heightLimit.value=999;try{let J=!L&&F==="gallery"&&!a()&&!i.overview(),Q=J?null:await P(T);if(R!==N||L==="detail"&&W==="detail"&&F==="gallery"&&T===I&&!p.matches&&(await he(R),R!==N)||(be(),Z(),I=T,t.forEach((te,de)=>x.recolor(de,r(de))),J||x.show(T),x.tint(0),x.disc.visible=!J,oe.gallery(),F==="detail"&&L==="gallery"&&W==="gallery"&&(me.start(T,!0,!0),await me.leave(),R!==N)))return;if(L=F,re=!0,ge=!1,L==="gallery"){if(!J&&(await me.load(T),R!==N))return;i.restoreCaption(),me.start(T,W!=="detail",!W||W==="gallery"),a()&&le(),i.overview()&&me.arrange(!0,T);let te=t.map((Ie,pe)=>(T+(pe%2?(pe+1)/2:-pe/2)+15)%15);{let Ie=[T,(T+1)%15,(T+2)%15,(T+3)%15,(T+5)%15,(T+6)%15];te.splice(0,15,...new Set([...Ie,...te]))}async function de(){for(;te.length&&R===N;){let Ie=te.shift();try{await me.load(Ie)}catch(pe){if(J&&Ie===T&&R===N)throw pe}}}await Promise.all([de(),de(),de()]);return}ce=G=i.position(),oe.set(T,Q),ne=performance.now(),Se=ne,await oe.backing,R===N&&(a()?le():C())}catch(J){console.error(J),i.fail()}}function j(){let F=we;if(it(),F&&L==="detail"&&l()==="detail"&&I===o()){t.forEach((T,W)=>x.recolor(W,r(W))),ce=G=i.position(),ne=performance.now(),Se=ne-500,P(I).then(T=>{!we&&L==="detail"&&(oe.set(I,T),C())});return}if(F){se(l(),o(),"");return}t.forEach((T,W)=>x.recolor(W,r(W))),x.translate(i.lang()),C()}h.onpointerleave=()=>oe.hover(-1),h.onpointerdown=F=>{if(oe.hover(-1),U||F.button!==0||L!=="detail"||a()||ge)return;let T=x.keys.slice(1).map(R=>[R.id,R.hit,R.id===2?.31:.222,.191]),W=$([...T,...oe.hitList()],F.clientX,F.clientY);U={pointer:F.pointerId,x:F.clientX,y:F.clientY,id:W,crop:i.crop(),start:ce,spin:oe.choice,angle:oe.angle},h.setPointerCapture(F.pointerId),G=ce,W===5&&oe.pull(),x.keys[W]&&W&&(x.keys[W].held=!0,C())},h.onpointermove=F=>{let T=U;if(!T&&F.pointerType==="mouse"&&L==="detail"&&!ge&&!we){let J=$(oe.hitList(),F.clientX,F.clientY);h.style.cursor=J?"pointer":"grab",oe.hover(J>=100?J-100:-1)}if(!T||F.pointerId!==T.pointer)return;let W=F.clientX-T.x,R=T.y-F.clientY;if(!T.axis&&Math.hypot(W,R)>6&&(T.axis=Math.abs(W)>Math.abs(R)?"x":"y"),!!T.axis){if(x.keys[T.id]&&(x.keys[T.id].held=!1),i.photoMode()){let[J,Q,te]=T.crop;return i.setCrop(J,Q-W/95,te+R/95)}T.axis==="y"&&T.id===5||(T.axis==="y"?B(T.start+R/Me(innerHeight*.29,128,270)):oe.drawer&&T.id>=100?oe.spin(T.spin-W/Math.min(102,innerWidth*.14)):oe.turn(T.angle+W*.009))}};function ie(F){if(!U||F.pointerId!==U.pointer)return;let T=U;U=null,x.keys[T.id]&&(x.keys[T.id].held=!1),(!T.axis||T.id===5)&&T.id&&F.type==="pointerup"&&z(T.id),T.axis==="x"&&(oe.spin(Math.round(oe.choice)),oe.turn(0)),T.axis==="y"&&Math.abs(Math.round(G)-G)<.065&&B(Math.round(G)),C()}return h.onpointerup=h.onpointercancel=h.onlostpointercapture=ie,h.addEventListener("wheel",F=>{if(!(F.ctrlKey||a()||L!=="detail")){if(F.preventDefault(),i.photoMode()){let[T,W,R]=i.crop();return i.setCrop(T-F.deltaY*.002,W,R)}if(oe.hover(-1),oe.drawer&&Math.abs(F.deltaX)>Math.abs(F.deltaY)){oe.spin(oe.choice+F.deltaX/92);return}B(G+Me(F.deltaY*(F.deltaMode===1?17:F.deltaMode===2?innerHeight:1)/Me(innerHeight*.57,320,610),-.32,.32))}},{passive:!1}),window.addEventListener("resize",()=>{Z(),C()}),h.addEventListener("webglcontextlost",i.fail),l()==="gallery"&&!a()&&!i.overview()?P(I).catch(()=>{}):(await P(I),x.show(I)),Z(),{refreshInks:oe.refreshInks,read:le,retractPaper:Je,refreshPaper:Ve,isReading:()=>we,place:se,action:z,resume:j,arrange:me.arrange,get columns(){return me.columns},resetView(){G=ce=0,oe.turn(0),C()},translate:x.translate,paint:Ve,light(F){S.invalidate?.(),E.color.set(F),C()},photos(F){w.forEach((T,W)=>{T.image=F[W],T.needsUpdate=!0}),C()}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
