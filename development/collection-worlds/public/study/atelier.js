import {finish as roomFinish,contact as jointShade,lightProfile} from './surfaces.mjs?v=227';import * as SharedBench from './workshop.mjs?v=263';import {inscription} from './inscription.js?v=154';
var vd=0,Ou=1,yd=2;var ia=1,Md=2,Nr=3,zi=0,Fn=1,Gt=2,Js=0,Dr=1,Is=2,Bu=3,zu=4,Ad=5;var js=100,bd=101,Sd=102,Td=103,wd=104,Ed=200,Rd=201,Cd=202,Pd=203,ku=204,Hu=205,Id=206,Ld=207,Nd=208,Dd=209,Ud=210,Fd=211,Od=212,Bd=213,zd=214,il=0,sl=1,rl=2,Mr=3,ol=4,al=5,ll=6,cl=7,Gu=0,kd=1,Hd=2,ki=0,Vu=1,_u=2,Wu=3,Xu=4,qu=5,Yu=6,Zu=7,Tu="attached",Gd="detached",Ku=300,Qs=301,Ur=302,Nl=303,Dl=304,Di=1e3,ri=1001,yi=1002,nn=1003,Ul=1004;var $s=1005;var Jt=1006,Fr=1007;var An=1008;var Xn=1009,Ju=1010,ju=1011,Or=1012,Fl=1013,Ei=1014,ei=1015,ti=1016,Ol=1017,Bl=1018,er=1020,Qu=35902,$u=35899,eh=1021,th=1022,ci=1023,ts=1026,hs=1027,zl=1028,kl=1029,Hi=1030,Hl=1031;var Gl=1033,sa=33776,ra=33777,oa=33778,aa=33779,Vl=35840,_l=35841,Wl=35842,Xl=35843,ql=36196,Yl=37492,Zl=37496,Kl=37488,Jl=37489,la=37490,jl=37491,Ql=37808,$l=37809,ec=37810,tc=37811,nc=37812,ic=37813,sc=37814,rc=37815,oc=37816,ac=37817,lc=37818,cc=37819,uc=37820,hc=37821,fc=36492,dc=36494,pc=36495,mc=36283,gc=36284,ca=36285,xc=36286,Vd=2200,_d=2201,Wd=2202,Vs=2300,_s=2301,tl=2302,wu=2303,Hs=2400,Gs=2401,So=2402,vc=2500,Xd=2501,nh=0,ua=1,Br=2,qd=3200;var yc=0,Yd=1,fs="",ct="srgb",yn="srgb-linear",To="linear",Ut="srgb";var nl=7680;var Zd=519,Kd=512,Jd=513,jd=514,ih=515,Qd=516,$d=517,sh=518,rh=519,oh=35044,Mc=35048;var ah="300 es",oi=2e3,Ar=2001;function i0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function s0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ep(){let s=br("canvas");return s.style.display="block",s}var Ef={},Sr=null;function wo(...s){let e="THREE."+s.shift();Sr?Sr("log",e,...s):console.log(e,...s)}function tp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function je(...s){s=tp(s);let e="THREE."+s.shift();if(Sr)Sr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function st(...s){s=tp(s);let e="THREE."+s.shift();if(Sr)Sr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ws(...s){let e=s.join(" ");e in Ef||(Ef[e]=!0,je(...s))}function np(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ip={[il]:il,[rl]:ll,[ol]:ol,[Mr]:al,[sl]:sl,[ll]:rl,[cl]:cl,[al]:Mr},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rf=1234567,yo=Math.PI/180,Ws=180/Math.PI;function Ri(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[s&255]+Tn[s>>8&255]+Tn[s>>16&255]+Tn[s>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function gt(s,e,t){return Math.max(e,Math.min(t,s))}function lh(s,e){return(s%e+e)%e}function r0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function o0(s,e,t){return s!==e?(t-s)/(e-s):0}function Mo(s,e,t){return(1-t)*s+t*e}function a0(s,e,t,n){return Mo(s,e,1-Math.exp(-t*n))}function l0(s,e=1){return e-Math.abs(lh(s,e*2)-e)}function c0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function u0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function h0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function f0(s,e){return s+Math.random()*(e-s)}function d0(s){return s*(.5-Math.random())}function p0(s){s!==void 0&&(Rf=s);let e=Rf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m0(s){return s*yo}function g0(s){return s*Ws}function x0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function v0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ch(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function y0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*u,a*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ac(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uh(s,e){if(e.constructor===Float32Array)return s;let t=Ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function hh(s,e){if(e.constructor===Float32Array)return s;let t=Ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var dt={DEG2RAD:yo,RAD2DEG:Ws,generateUUID:Ri,clamp:gt,euclideanModulo:lh,mapLinear:r0,inverseLerp:o0,lerp:Mo,damp:a0,pingpong:l0,smoothstep:c0,smootherstep:u0,randInt:h0,randFloat:f0,randFloatSpread:d0,seededRandom:p0,degToRad:m0,radToDeg:g0,isPowerOfTwo:x0,ceilPowerOfTwo:v0,floorPowerOfTwo:ch,setQuaternionFromProperEuler:y0,normalize:hh,denormalize:uh},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*v;g<0&&(f=-f,d=-d,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),A=Math.sin(y);m=Math.sin(m*y)/A,a=Math.sin(a*y)/A,l=l*m+f*a,c=c*m+d*a,u=u*m+p*a,h=h*m+v*a}else{l=l*m+f*a,c=c*m+d*a,u=u*m+p*a,h=h*m+v*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new N,Cf=new Ft,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],y=i[1],A=i[4],M=i[7],T=i[2],w=i[5],x=i[8];return r[0]=o*v+a*y+l*T,r[3]=o*g+a*A+l*w,r[6]=o*m+a*M+l*x,r[1]=c*v+u*y+h*T,r[4]=c*g+u*A+h*w,r[7]=c*m+u*M+h*x,r[2]=f*v+d*y+p*T,r[5]=f*g+d*A+p*w,r[8]=f*m+d*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new at,Pf=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let s={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ut&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(i.r=yr(i.r),i.g=yr(i.g),i.b=yr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fs?To:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yn]:{primaries:e,whitePoint:n,transfer:To,toXYZ:Pf,fromXYZ:If,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Pf,fromXYZ:If,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}}),s}var pt=M0();function es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rr,ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=br("canvas")),rr.width=e.width,rr.height=e.height;let i=rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},A0=0,Xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push($c(i[o].image)):r.push($c(i[o]))}else r=$c(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function $c(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ul.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Eo=class extends Xs{constructor(e=null){ws('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},b0=0,eu=new N,Ht=class s extends Mi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ri,i=ri,r=Jt,o=An,a=ci,l=Xn,c=s.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ri(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case yi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case yi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Ku;Ht.DEFAULT_ANISOTROPY=1;var wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,M=(d+1)/2,T=(m+1)/2,w=(u+f)/4,x=(h+v)/4,b=(p+g)/4;return A>M&&A>T?A<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(A),i=w/n,r=x/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=w/i,r=b/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=x/r,i=b/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ro=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var it=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,p,v,g)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,T0)}lookAt(e,t,n){let i=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),vs.crossVectors(n,Zn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),vs.crossVectors(n,Zn)),vs.normalize(),Ca.crossVectors(Zn,vs),i[0]=vs.x,i[4]=Ca.x,i[8]=Zn.x,i[1]=vs.y,i[5]=Ca.y,i[9]=Zn.y,i[2]=vs.z,i[6]=Ca.z,i[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],A=n[7],M=n[11],T=n[15],w=i[0],x=i[4],b=i[8],L=i[12],R=i[1],F=i[5],B=i[9],H=i[13],D=i[2],k=i[6],P=i[10],O=i[14],_=i[3],U=i[7],X=i[11],q=i[15];return r[0]=o*w+a*R+l*D+c*_,r[4]=o*x+a*F+l*k+c*U,r[8]=o*b+a*B+l*P+c*X,r[12]=o*L+a*H+l*O+c*q,r[1]=u*w+h*R+f*D+d*_,r[5]=u*x+h*F+f*k+d*U,r[9]=u*b+h*B+f*P+d*X,r[13]=u*L+h*H+f*O+d*q,r[2]=p*w+v*R+g*D+m*_,r[6]=p*x+v*F+g*k+m*U,r[10]=p*b+v*B+g*P+m*X,r[14]=p*L+v*H+g*O+m*q,r[3]=y*w+A*R+M*D+T*_,r[7]=y*x+A*F+M*k+T*U,r[11]=y*b+A*B+M*P+T*X,r[15]=y*L+A*H+M*O+T*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15],y=l*d-c*f,A=a*d-c*h,M=a*f-l*h,T=o*d-c*u,w=o*f-l*u,x=o*h-a*u;return t*(v*y-g*A+m*M)-n*(p*y-g*T+m*w)+i*(p*A-v*T+m*x)-r*(p*M-v*w+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=t*a-n*o,A=t*l-i*o,M=t*c-r*o,T=n*l-i*a,w=n*c-r*a,x=i*c-r*l,b=u*v-h*p,L=u*g-f*p,R=u*m-d*p,F=h*g-f*v,B=h*m-d*v,H=f*m-d*g,D=y*H-A*B+M*F+T*R-w*L+x*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(a*H-l*B+c*F)*k,e[1]=(i*B-n*H-r*F)*k,e[2]=(v*x-g*w+m*T)*k,e[3]=(f*w-h*x-d*T)*k,e[4]=(l*R-o*H-c*L)*k,e[5]=(t*H-i*R+r*L)*k,e[6]=(g*M-p*x-m*A)*k,e[7]=(u*x-f*M+d*A)*k,e[8]=(o*B-a*R+c*b)*k,e[9]=(n*R-t*B-r*b)*k,e[10]=(p*w-v*M+m*y)*k,e[11]=(h*M-u*w-d*y)*k,e[12]=(a*L-o*F-l*b)*k,e[13]=(t*F-n*L+i*b)*k,e[14]=(v*A-p*T-g*y)*k,e[15]=(u*T-h*A+f*y)*k,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,v=o*u,g=o*h,m=a*h,y=l*c,A=l*u,M=l*h,T=n.x,w=n.y,x=n.z;return i[0]=(1-(v+m))*T,i[1]=(d+M)*T,i[2]=(p-A)*T,i[3]=0,i[4]=(d-M)*w,i[5]=(1-(f+m))*w,i[6]=(g+y)*w,i[7]=0,i[8]=(p+A)*x,i[9]=(g-y)*x,i[10]=(1-(f+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=or.set(i[0],i[1],i[2]).length(),a=or.set(i[4],i[5],i[6]).length(),l=or.set(i[8],i[9],i[10]).length();r<0&&(o=-o),gi.copy(this);let c=1/o,u=1/a,h=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,t.setFromRotationMatrix(gi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=oi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===oi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ar)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=oi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===oi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ar)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new N,gi=new it,S0=new N(0,0,0),T0=new N(1,1,1),vs=new N,Ca=new N,Zn=new N,Lf=new it,Nf=new Ft,En=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},w0=0,Df=new N,ar=new Ft,Zi=new it,Pa=new N,lo=new N,E0=new N,R0=new Ft,Uf=new N(1,0,0),Ff=new N(0,1,0),Of=new N(0,0,1),Bf={type:"added"},C0={type:"removed"},lr={type:"childadded",child:null},tu={type:"childremoved",child:null},Xt=class s extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new En,n=new Ft,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new at}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(Uf,e)}rotateY(e){return this.rotateOnAxis(Ff,e)}rotateZ(e){return this.rotateOnAxis(Of,e)}translateOnAxis(e,t){return Df.copy(e).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uf,e)}translateY(e){return this.translateOnAxis(Ff,e)}translateZ(e){return this.translateOnAxis(Of,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(lo,Pa,this.up):Zi.lookAt(Pa,lo,this.up),this.quaternion.setFromRotationMatrix(Zi),i&&(Zi.extractRotation(i.matrixWorld),ar.setFromRotationMatrix(Zi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bf),lr.child=e,this.dispatchEvent(lr),lr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C0),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bf),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,E0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,R0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xt.DEFAULT_UP=new N(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},P0={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function nu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=lh(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nu(o,r,e+1/3),this.g=nu(o,r,e),this.b=nu(o,r,e-1/3)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,t=ct){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return pt.workingToColorSpace(wn.copy(this),e),Math.round(gt(wn.r*255,0,255))*65536+Math.round(gt(wn.g*255,0,255))*256+Math.round(gt(wn.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(wn.copy(this),t);let n=wn.r,i=wn.g,r=wn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ct){pt.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,i=wn.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(Ia);let n=Mo(ys.h,Ia.h,t),i=Mo(ys.s,Ia.s,t),r=Mo(ys.l,Ia.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Ze;Ze.NAMES=sp;var Ai=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new N,Ki=new N,iu=new N,Ji=new N,cr=new N,ur=new N,zf=new N,su=new N,ru=new N,ou=new N,au=new wt,lu=new wt,cu=new wt,Ts=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xi.subVectors(e,t),i.cross(xi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){xi.subVectors(i,t),Ki.subVectors(n,t),iu.subVectors(e,t);let o=xi.dot(xi),a=xi.dot(Ki),l=xi.dot(iu),c=Ki.dot(Ki),u=Ki.dot(iu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return au.setScalar(0),lu.setScalar(0),cu.setScalar(0),au.fromBufferAttribute(e,t),lu.fromBufferAttribute(e,n),cu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(au,r.x),o.addScaledVector(lu,r.y),o.addScaledVector(cu,r.z),o}static isFrontFacing(e,t,n,i){return xi.subVectors(n,t),Ki.subVectors(e,t),xi.cross(Ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),xi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;cr.subVectors(i,n),ur.subVectors(r,n),su.subVectors(e,n);let l=cr.dot(su),c=ur.dot(su);if(l<=0&&c<=0)return t.copy(n);ru.subVectors(e,i);let u=cr.dot(ru),h=ur.dot(ru);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(cr,o);ou.subVectors(e,r);let d=cr.dot(ou),p=ur.dot(ou);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ur,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return zf.subVectors(r,i),a=(h-u)/(h-u+(d-p)),t.copy(i).addScaledVector(zf,a);let m=1/(g+v+f);return o=v*m,a=f*m,t.copy(n).addScaledVector(cr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),Na.subVectors(this.max,co),hr.subVectors(e.a,co),fr.subVectors(e.b,co),dr.subVectors(e.c,co),Ms.subVectors(fr,hr),As.subVectors(dr,fr),Os.subVectors(hr,dr);let t=[0,-Ms.z,Ms.y,0,-As.z,As.y,0,-Os.z,Os.y,Ms.z,0,-Ms.x,As.z,0,-As.x,Os.z,0,-Os.x,-Ms.y,Ms.x,0,-As.y,As.x,0,-Os.y,Os.x,0];return!uu(t,hr,fr,dr,Na)||(t=[1,0,0,0,1,0,0,0,1],!uu(t,hr,fr,dr,Na))?!1:(Da.crossVectors(Ms,As),t=[Da.x,Da.y,Da.z],uu(t,hr,fr,dr,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new N,new N,new N,new N,new N,new N,new N,new N],vi=new N,La=new mn,hr=new N,fr=new N,dr=new N,Ms=new N,As=new N,Os=new N,co=new N,Na=new N,Da=new N,Bs=new N;function uu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Bs.fromArray(s,r);let a=i.x*Math.abs(Bs.x)+i.y*Math.abs(Bs.y)+i.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),u=n.dot(Bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var an=new N,Ua=new ve,I0=0,nt=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oh,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?Ac(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hh(e,this.array)}};var Po=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Io=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},L0=new mn,uo=new N,hu=new N,Hn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):L0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(uo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(hu)),this.expandByPoint(uo.copy(e.center).sub(hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},N0=0,si=new it,fu=new Xt,pr=new N,Kn=new mn,ho=new mn,pn=new N,lt=class s extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(i0(e)?Io:Po)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return fu.lookAt(e),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Kn.min,ho.min),Kn.expandByPoint(pn),pn.addVectors(Kn.max,ho.max),Kn.expandByPoint(pn)):(Kn.expandByPoint(ho.min),Kn.expandByPoint(ho.max))}Kn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)pn.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(e,c),pn.add(pr)),i=Math.max(i,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new N,l[L]=new N;let u=new N,h=new N,f=new N,d=new ve,p=new ve,v=new ve,g=new N,m=new N;function y(L,R,F){c[L]=c[R]=c[F]=1,u.fromBufferAttribute(n,L),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,F),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,F),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let B=1/(p.x*v.y-v.x*p.y);isFinite(B)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(B),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(B),a[L].add(g),a[R].add(g),a[F].add(g),l[L].add(m),l[R].add(m),l[F].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,R=A.length;L<R;++L){let F=A[L],B=F.start,H=F.count;for(let D=B,k=B+H;D<k;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new N,T=new N,w=new N,x=new N;function b(L){w.fromBufferAttribute(i,L),x.copy(w);let R=a[L];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(x,R);let B=T.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,B)}for(let L=0,R=n.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new nt(f,u,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oh,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function kf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ri()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Dn=new N,ai=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Ac(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hh(e,this.data.array)}},du=new N,D0=new N,U0=new at,Un=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=du.subVectors(n,t).cross(D0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(du),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||U0.getNormalMatrix(e),i=this.coplanarPoint(du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},F0=0,Gn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Dr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ku,this.blendDst=Hu,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Qi=new N,pu=new N,Fa=new N,Oa=new N,qs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){pu.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(pu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fa),a=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(pu).addScaledVector(Fa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,g=t.z-o.z,m=n.x-o.x,y=n.y-o.y,A=n.z-o.z,M=Math.abs(l),T=Math.abs(c),w=Math.abs(u),x,b,L,R,F,B,H,D,k,P,O,_;if(M>=T&&M>=w?(L=l,B=h,k=p,_=m,l>=0?(x=c,b=u,R=f,F=d,H=v,D=g,P=y,O=A):(x=u,b=c,R=d,F=f,H=g,D=v,P=A,O=y)):T>=w?(L=c,B=f,k=v,_=y,c>=0?(x=u,b=l,R=d,F=h,H=g,D=p,P=A,O=m):(x=l,b=u,R=h,F=d,H=p,D=g,P=m,O=A)):(L=u,B=d,k=g,_=A,u>=0?(x=l,b=c,R=h,F=f,H=p,D=v,P=m,O=y):(x=c,b=l,R=f,F=h,H=v,D=p,P=y,O=m)),L===0)return null;let U=x/L,X=b/L,q=1/L,oe=R-U*B,pe=F-X*B,K=H-U*k,ce=D-X*k,me=P-U*_,Oe=O-X*_,Ae=me*ce-Oe*K,xe=oe*Oe-pe*me,Ke=K*pe-ce*oe;if(i){if(Ae<0||xe<0||Ke<0)return null}else if((Ae<0||xe<0||Ke<0)&&(Ae>0||xe>0||Ke>0))return null;let Ee=Ae+xe+Ke;if(Ee===0)return null;let ue=q*(Ae*B+xe*k+Ke*_);return(Ee>0?ue<0:ue>0)?null:this.at(ue/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hf=new it,zs=new qs,Ba=new Hn,Gf=new N,za=new N,ka=new N,Ha=new N,mu=new N,Ga=new N,Vf=new N,Va=new N,Qe=class extends Xt{constructor(e=new lt,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(mu.fromBufferAttribute(h,e),o?Ga.addScaledVector(mu,u):Ga.addScaledVector(mu.sub(t),u))}t.add(Ga)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Ba.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ba,Gf)===null||zs.origin.distanceToSquared(Gf)>(e.far-e.near)**2))&&(Hf.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Hf),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),A=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,T=A;M<T;M+=3){let w=a.getX(M),x=a.getX(M+1),b=a.getX(M+2);i=_a(this,m,e,n,c,u,h,w,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=a.getX(g),A=a.getX(g+1),M=a.getX(g+2);i=_a(this,o,e,n,c,u,h,y,A,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),A=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,T=A;M<T;M+=3){let w=M,x=M+1,b=M+2;i=_a(this,m,e,n,c,u,h,w,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=g,A=g+1,M=g+2;i=_a(this,o,e,n,c,u,h,y,A,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function O0(s,e,t,n,i,r,o,a){let l;if(e.side===Fn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===zi,a),l===null)return null;Va.copy(a),Va.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Va);return c<t.near||c>t.far?null:{distance:c,point:Va.clone(),object:s}}function _a(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,za),s.getVertexPosition(l,ka),s.getVertexPosition(c,Ha);let u=O0(s,e,t,n,za,ka,Ha,Vf);if(u){let h=new N;Ts.getBarycoord(Vf,za,ka,Ha,h),i&&(u.uv=Ts.getInterpolatedAttribute(i,a,l,c,h,new ve)),r&&(u.uv1=Ts.getInterpolatedAttribute(r,a,l,c,h,new ve)),o&&(u.normal=Ts.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Ts.getNormal(za,ka,Ha,f.normal),u.face=f,u.barycoord=h}return u}var fo=new wt,_f=new wt,Wf=new wt,B0=new wt,Xf=new it,Wa=new N,gu=new Hn,qf=new it,xu=new qs,Lo=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gu.copy(this.boundingSphere),gu.applyMatrix4(i),e.ray.intersectsSphere(gu)!==!1&&(qf.copy(i).invert(),xu.copy(e.ray).applyMatrix4(qf),!(this.boundingBox!==null&&xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gd?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;_f.fromBufferAttribute(i.attributes.skinIndex,e),Wf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(fo.copy(t),t.set(0,0,0,0)):(fo.set(t.x,t.y,t.z,1),t.set(0,0,0)),fo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Wf.getComponent(r);if(o!==0){let a=_f.getComponent(r);Xf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(B0.copy(fo).applyMatrix4(Xf),o)}}return t.isVector4&&(t.w=fo.w),t.applyMatrix4(this.bindMatrixInverse)}},wr=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ui=class extends Ht{constructor(e=null,t=1,n=1,i,r,o,a,l,c=nn,u=nn,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yf=new it,z0=new it,No=class s{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:z0;Yf.multiplyMatrices(a,t[r]),Yf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ui(t,e,e,ci,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(je("Skeleton: No bone found with UUID:",r),o=new wr),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ns=class extends nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new it,Zf=new it,Xa=[],Kf=new mn,k0=new it,po=new Qe,mo=new Hn,Do=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,k0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),Kf.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(Kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),mo.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),e.ray.intersectsSphere(mo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,mr),Zf.multiplyMatrices(n,mr),po.matrixWorld=Zf,po.raycast(e,Xa);for(let o=0,a=Xa.length;o<a;o++){let l=Xa[o];l.instanceId=r,l.object=this,t.push(l)}Xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(i*this.count),i,this.count,zl,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new Hn,H0=new ve(.5,.5),qa=new N,Es=class{constructor(e=new Un,t=new Un,n=new Un,i=new Un,r=new Un,o=new Un){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],A=r[13],M=r[14],T=r[15];if(i[0].setComponents(c-o,d-u,m-p,T-y).normalize(),i[1].setComponents(c+o,d+u,m+p,T+y).normalize(),i[2].setComponents(c+a,d+h,m+v,T+A).normalize(),i[3].setComponents(c-a,d-h,m-v,T-A).normalize(),n)i[4].setComponents(l,f,g,M).normalize(),i[5].setComponents(c-l,d-f,m-g,T-M).normalize();else if(i[4].setComponents(c-l,d-f,m-g,T-M).normalize(),t===oi)i[5].setComponents(c+l,d+f,m+g,T+M).normalize();else if(t===Ar)i[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=H0.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(qa.x=i.normal.x>0?e.max.x:e.min.x,qa.y=i.normal.y>0?e.max.y:e.min.y,qa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new it,dl=class s{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Es),n[i].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Es),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var is=class extends Gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new N,ml=new N,jf=new it,go=new qs,Ya=new Hn,vu=new N,Qf=new N,Ys=class extends Xt{constructor(e=new lt,t=new is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)pl.fromBufferAttribute(t,i-1),ml.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=pl.distanceTo(ml);e.setAttribute("lineDistance",new ut(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(i),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;jf.copy(i).invert(),go.copy(e.ray).applyMatrix4(jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=c){let m=u.getX(v),y=u.getX(v+1),A=Za(this,e,go,l,m,y,v);A&&t.push(A)}if(this.isLineLoop){let v=u.getX(p-1),g=u.getX(d),m=Za(this,e,go,l,v,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=c){let m=Za(this,e,go,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Za(this,e,go,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Za(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(pl.fromBufferAttribute(a,i),ml.fromBufferAttribute(a,r),t.distanceSqToSegment(pl,ml,vu,Qf)>n)return;vu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(vu);if(!(c<e.near||c>e.far))return{distance:c,point:Qf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var $f=new N,ed=new N,Rs=class extends Ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)$f.fromBufferAttribute(t,i),ed.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$f.distanceTo(ed);e.setAttribute("lineDistance",new ut(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Uo=class extends Ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Er=class extends Gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},td=new it,Eu=new qs,Ka=new Hn,Ja=new N,Fo=class extends Xt{constructor(e=new lt,t=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(i),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;td.copy(i).invert(),Eu.copy(e.ray).applyMatrix4(td);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let g=c.getX(p);Ja.fromBufferAttribute(h,g),nd(Ja,g,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,v=d;p<v;p++)Ja.fromBufferAttribute(h,p),nd(Ja,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nd(s,e,t,n,i,r,o){let a=Eu.distanceSqToPoint(s);if(a<t){let l=new N;Eu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Oo=class extends Ht{constructor(e=[],t=Qs,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mn=class extends Ht{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends Ht{constructor(e,t,n=Ei,i,r,o,a=nn,l=nn,c,u=ts,h=1){if(u!==ts&&u!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bo=class extends ss{constructor(e,t=Ei,n=Qs,i,r,o=nn,a=nn,l,c=ts){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zo=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rn=class s extends lt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function p(v,g,m,y,A,M,T,w,x,b,L){let R=M/x,F=T/b,B=M/2,H=T/2,D=w/2,k=x+1,P=b+1,O=0,_=0,U=new N;for(let X=0;X<P;X++){let q=X*F-H;for(let oe=0;oe<k;oe++){let pe=oe*R-B;U[v]=pe*y,U[g]=q*A,U[m]=D,c.push(U.x,U.y,U.z),U[v]=0,U[g]=0,U[m]=w>0?1:-1,u.push(U.x,U.y,U.z),h.push(oe/x),h.push(1-X/b),O+=1}}for(let X=0;X<b;X++)for(let q=0;q<x;q++){let oe=f+q+k*X,pe=f+q+k*(X+1),K=f+(q+1)+k*(X+1),ce=f+(q+1)+k*X;l.push(oe,pe,ce),l.push(pe,K,ce),_+=6}a.addGroup(d,_,L),d+=_,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ko=class s extends lt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,v=i+1,g=new N,m=new N;for(let y=0;y<=p;y++){let A=0,M=0,T=0,w=0;if(y<=n){let L=y/n,R=L*Math.PI/2;M=-u-e*Math.cos(R),T=e*Math.sin(R),w=-e*Math.cos(R),A=L*h}else if(y<=n+r){let L=(y-n)/r;M=-u+L*t,T=e,w=0,A=h+L*f}else{let L=(y-n-r)/n,R=L*Math.PI/2;M=u+e*Math.sin(R),T=e*Math.cos(R),w=e*Math.sin(R),A=h+f+L*h}let x=Math.max(0,Math.min(1,A/d)),b=0;y===0?b=.5/i:y===p&&(b=-.5/i);for(let L=0;L<=i;L++){let R=L/i,F=R*Math.PI*2,B=Math.sin(F),H=Math.cos(F);m.x=-T*H,m.y=M,m.z=T*B,a.push(m.x,m.y,m.z),g.set(-T*H,w,T*B),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+b,x)}if(y>0){let L=(y-1)*v;for(let R=0;R<i;R++){let F=L+R,B=L+R+1,H=y*v+R,D=y*v+R+1;o.push(F,B,H),o.push(B,D,H)}}}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var gn=class s extends lt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],g=n/2,m=0;y(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function y(){let M=new N,T=new N,w=0,x=(t-e)/n;for(let b=0;b<=r;b++){let L=[],R=b/r,F=R*(t-e)+e;for(let B=0;B<=i;B++){let H=B/i,D=H*l+a,k=Math.sin(D),P=Math.cos(D);T.x=F*k,T.y=-R*n+g,T.z=F*P,h.push(T.x,T.y,T.z),M.set(k,x,P).normalize(),f.push(M.x,M.y,M.z),d.push(H,1-R),L.push(p++)}v.push(L)}for(let b=0;b<i;b++)for(let L=0;L<r;L++){let R=v[L][b],F=v[L+1][b],B=v[L+1][b+1],H=v[L][b+1];(e>0||L!==0)&&(u.push(R,F,H),w+=3),(t>0||L!==r-1)&&(u.push(F,B,H),w+=3)}c.addGroup(m,w,0),m+=w}function A(M){let T=p,w=new ve,x=new N,b=0,L=M===!0?e:t,R=M===!0?1:-1;for(let B=1;B<=i;B++)h.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),p++;let F=p;for(let B=0;B<=i;B++){let D=B/i*l+a,k=Math.cos(D),P=Math.sin(D);x.x=L*P,x.y=g*R,x.z=L*k,h.push(x.x,x.y,x.z),f.push(0,R,0),w.x=k*.5+.5,w.y=P*.5*R+.5,d.push(w.x,w.y),p++}for(let B=0;B<i;B++){let H=T+B,D=F+B;M===!0?u.push(D,D+1,H):u.push(D+1,D,H),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ve:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],r=[],o=[],a=new N,l=new it;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(gt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(gt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends Jn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gl=class extends Rr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var id=new N,sd=new N,yu=new fh,Mu=new fh,Au=new fh,Cs=class extends Jn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(sd.subVectors(i[0],i[1]).add(i[0]),c=sd);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(id.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=id),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),yu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,g),Mu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,g),Au.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(yu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Mu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Au.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(yu.calc(l),Mu.calc(l),Au.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function G0(s,e){let t=1-s;return t*t*e}function V0(s,e){return 2*(1-s)*s*e}function _0(s,e){return s*s*e}function Ao(s,e,t,n){return G0(s,e)+V0(s,t)+_0(s,n)}function W0(s,e){let t=1-s;return t*t*t*e}function X0(s,e){let t=1-s;return 3*t*t*s*e}function q0(s,e){return 3*(1-s)*s*s*e}function Y0(s,e){return s*s*s*e}function bo(s,e,t,n,i){return W0(s,e)+X0(s,t)+q0(s,n)+Y0(s,i)}var Ho=class extends Jn{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,i.x,r.x,o.x,a.x),bo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xl=class extends Jn{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,i.x,r.x,o.x,a.x),bo(e,i.y,r.y,o.y,a.y),bo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Go=class extends Jn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends Jn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Jn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ao(e,i.x,r.x,o.x),Ao(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Jn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ao(e,i.x,r.x,o.x),Ao(e,i.y,r.y,o.y),Ao(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(rd(a,l.x,c.x,u.x,h.x),rd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ve().fromArray(i))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:Cs,CubicBezierCurve:Ho,CubicBezierCurve3:xl,EllipseCurve:Rr,LineCurve:Go,LineCurve3:Cr,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:_o,SplineCurve:Wo}),yl=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new vl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Xo=class extends yl{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Go(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Vo(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Ho(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Rr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pr=class extends Xo{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Xo().fromJSON(i))}return this}};function Z0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=rp(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=$0(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,h=l;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return qo(r,o,t,a,l,c,0),o}function rp(s,e,t,n,i){let r;if(i===ug(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=od(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=od(o/n|0,s[o],s[o+1],r);return r&&Ir(r,r.next)&&(Zo(r),r=r.next),r}function Zs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Zo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&sg(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?J0(s,n,i,r):K0(s)){e.push(l.i,s.i,c.i),Zo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=j0(Zs(s),e),qo(s,e,t,n,i,r,2)):o===2&&Q0(s,e,t,n,i,r):qo(Zs(s),e,t,n,i,r,1);break}}}function K0(s){let e=s.prev,t=s,n=s.next;if(Kt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&xo(i,a,r,l,o,c,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function J0(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Kt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),v=Math.max(a,l,c),g=Math.max(u,h,f),m=Ru(d,p,e,t,n),y=Ru(v,g,e,t,n),A=s.prevZ,M=s.nextZ;for(;A&&A.z>=m&&M&&M.z<=y;){if(A.x>=d&&A.x<=v&&A.y>=p&&A.y<=g&&A!==i&&A!==o&&xo(a,u,l,h,c,f,A.x,A.y)&&Kt(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&xo(a,u,l,h,c,f,M.x,M.y)&&Kt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=m;){if(A.x>=d&&A.x<=v&&A.y>=p&&A.y<=g&&A!==i&&A!==o&&xo(a,u,l,h,c,f,A.x,A.y)&&Kt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&xo(a,u,l,h,c,f,M.x,M.y)&&Kt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function j0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ir(n,i)&&ap(n,t,t.next,i)&&Yo(n,i)&&Yo(i,n)&&(e.push(n.i,t.i,i.i),Zo(t),Zo(t.next),t=s=i),t=t.next}while(t!==s);return Zs(t)}function Q0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ag(o,a)){let l=lp(o,a);o=Zs(o,o.next),l=Zs(l,l.next),qo(o,e,t,n,i,r,0),qo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function $0(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=rp(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(og(c))}i.sort(eg);for(let r=0;r<i.length;r++)t=tg(i[r],t);return t}function eg(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function tg(s,e){let t=ng(s,e);if(!t)return e;let n=lp(t,s);return Zs(n,n.next),Zs(t,t.next)}function ng(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Ir(s,t))return t;do{if(Ir(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&op(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Yo(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&ig(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function ig(s,e){return Kt(s.prev,s,e.prev)<0&&Kt(e.next,s,s.next)<0}function sg(s,e,t,n){let i=s;do i.z===0&&(i.z=Ru(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,rg(i)}function rg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Ru(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function og(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function op(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function xo(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&op(s,e,t,n,i,r,o,a)}function ag(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!lg(s,e)&&(Yo(s,e)&&Yo(e,s)&&cg(s,e)&&(Kt(s.prev,s,e.prev)||Kt(s,e.prev,e))||Ir(s,e)&&Kt(s.prev,s,s.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ir(s,e){return s.x===e.x&&s.y===e.y}function ap(s,e,t,n){let i=Qa(Kt(s,e,t)),r=Qa(Kt(s,e,n)),o=Qa(Kt(t,n,s)),a=Qa(Kt(t,n,e));return!!(i!==r&&o!==a||i===0&&ja(s,t,e)||r===0&&ja(s,n,e)||o===0&&ja(t,s,n)||a===0&&ja(t,e,n))}function ja(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Qa(s){return s>0?1:s<0?-1:0}function lg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ap(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Yo(s,e){return Kt(s.prev,s,s.next)<0?Kt(s,e,s.next)>=0&&Kt(s,s.prev,e)>=0:Kt(s,e,s.prev)<0||Kt(s,s.next,e)<0}function cg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function lp(s,e){let t=Cu(s.i,s.x,s.y),n=Cu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function od(s,e,t,n){let i=Cu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Zo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Cu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ug(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Pu=class{static triangulate(e,t,n=2){return Z0(e,t,n)}},Li=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ad(e),ld(n,e);let o=e.length;t.forEach(ad);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,ld(n,t[l]);let a=Pu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ad(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ld(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ko=class s extends lt{constructor(e=new Pr([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ut(i,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:hg,A,M=!1,T,w,x,b;if(m){A=m.getSpacedPoints(u),M=!0,f=!1;let V=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,V),w=new N,x=new N,b=new N}f||(g=0,d=0,p=0,v=0);let L=a.extractPoints(c),R=L.shape,F=L.holes;if(!Li.isClockWise(R)){R=R.reverse();for(let V=0,se=F.length;V<se;V++){let he=F[V];Li.isClockWise(he)&&(F[V]=he.reverse())}}function H(V){let he=10000000000000001e-36,Ne=V[0];for(let fe=1;fe<=V.length;fe++){let ze=fe%V.length,Ie=V[ze],Fe=Ie.x-Ne.x,tt=Ie.y-Ne.y,Ve=Fe*Fe+tt*tt,I=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(Ne.x),Math.abs(Ne.y)),Pe=he*I*I;if(Ve<=Pe){V.splice(ze,1),fe--;continue}Ne=Ie}}H(R),F.forEach(H);let D=F.length,k=R;for(let V=0;V<D;V++){let se=F[V];R=R.concat(se)}function P(V,se,he){return se||st("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(se,he)}let O=R.length;function _(V,se,he){let Ne,fe,ze,Ie=V.x-se.x,Fe=V.y-se.y,tt=he.x-V.x,Ve=he.y-V.y,I=Ie*Ie+Fe*Fe,Pe=Ie*Ve-Fe*tt;if(Math.abs(Pe)>Number.EPSILON){let Be=Math.sqrt(I),ke=Math.sqrt(tt*tt+Ve*Ve),ee=se.x-Fe/Be,We=se.y+Ie/Be,Se=he.x-Ve/ke,Xe=he.y+tt/ke,C=((Se-ee)*Ve-(Xe-We)*tt)/(Ie*Ve-Fe*tt);Ne=ee+Ie*C-V.x,fe=We+Fe*C-V.y;let S=Ne*Ne+fe*fe;if(S<=2)return new ve(Ne,fe);ze=Math.sqrt(S/2)}else{let Be=!1;Ie>Number.EPSILON?tt>Number.EPSILON&&(Be=!0):Ie<-Number.EPSILON?tt<-Number.EPSILON&&(Be=!0):Math.sign(Fe)===Math.sign(Ve)&&(Be=!0),Be?(Ne=-Fe,fe=Ie,ze=Math.sqrt(I)):(Ne=Ie,fe=Fe,ze=Math.sqrt(I/2))}return new ve(Ne/ze,fe/ze)}let U=[];for(let V=0,se=k.length,he=se-1,Ne=V+1;V<se;V++,he++,Ne++)he===se&&(he=0),Ne===se&&(Ne=0),U[V]=_(k[V],k[he],k[Ne]);let X=[],q,oe=U.concat();for(let V=0,se=D;V<se;V++){let he=F[V];q=[];for(let Ne=0,fe=he.length,ze=fe-1,Ie=Ne+1;Ne<fe;Ne++,ze++,Ie++)ze===fe&&(ze=0),Ie===fe&&(Ie=0),q[Ne]=_(he[Ne],he[ze],he[Ie]);X.push(q),oe=oe.concat(q)}let pe;if(g===0)pe=Li.triangulateShape(k,F);else{let V=[],se=[];for(let he=0;he<g;he++){let Ne=he/g,fe=d*Math.cos(Ne*Math.PI/2),ze=p*Math.sin(Ne*Math.PI/2)+v;for(let Ie=0,Fe=k.length;Ie<Fe;Ie++){let tt=P(k[Ie],U[Ie],ze);xe(tt.x,tt.y,-fe),Ne===0&&V.push(tt)}for(let Ie=0,Fe=D;Ie<Fe;Ie++){let tt=F[Ie];q=X[Ie];let Ve=[];for(let I=0,Pe=tt.length;I<Pe;I++){let Be=P(tt[I],q[I],ze);xe(Be.x,Be.y,-fe),Ne===0&&Ve.push(Be)}Ne===0&&se.push(Ve)}}pe=Li.triangulateShape(V,se)}let K=pe.length,ce=p+v;for(let V=0;V<O;V++){let se=f?P(R[V],oe[V],ce):R[V];M?(x.copy(T.normals[0]).multiplyScalar(se.x),w.copy(T.binormals[0]).multiplyScalar(se.y),b.copy(A[0]).add(x).add(w),xe(b.x,b.y,b.z)):xe(se.x,se.y,0)}for(let V=1;V<=u;V++)for(let se=0;se<O;se++){let he=f?P(R[se],oe[se],ce):R[se];M?(x.copy(T.normals[V]).multiplyScalar(he.x),w.copy(T.binormals[V]).multiplyScalar(he.y),b.copy(A[V]).add(x).add(w),xe(b.x,b.y,b.z)):xe(he.x,he.y,h/u*V)}for(let V=g-1;V>=0;V--){let se=V/g,he=d*Math.cos(se*Math.PI/2),Ne=p*Math.sin(se*Math.PI/2)+v;for(let fe=0,ze=k.length;fe<ze;fe++){let Ie=P(k[fe],U[fe],Ne);xe(Ie.x,Ie.y,h+he)}for(let fe=0,ze=F.length;fe<ze;fe++){let Ie=F[fe];q=X[fe];for(let Fe=0,tt=Ie.length;Fe<tt;Fe++){let Ve=P(Ie[Fe],q[Fe],Ne);M?xe(Ve.x,Ve.y+A[u-1].y,A[u-1].x+he):xe(Ve.x,Ve.y,h+he)}}}me(),Oe();function me(){let V=i.length/3;if(f){let se=0,he=O*se;for(let Ne=0;Ne<K;Ne++){let fe=pe[Ne];Ke(fe[2]+he,fe[1]+he,fe[0]+he)}se=u+g*2,he=O*se;for(let Ne=0;Ne<K;Ne++){let fe=pe[Ne];Ke(fe[0]+he,fe[1]+he,fe[2]+he)}}else{for(let se=0;se<K;se++){let he=pe[se];Ke(he[2],he[1],he[0])}for(let se=0;se<K;se++){let he=pe[se];Ke(he[0]+O*u,he[1]+O*u,he[2]+O*u)}}n.addGroup(V,i.length/3-V,0)}function Oe(){let V=i.length/3,se=0;Ae(k,se),se+=k.length;for(let he=0,Ne=F.length;he<Ne;he++){let fe=F[he];Ae(fe,se),se+=fe.length}n.addGroup(V,i.length/3-V,1)}function Ae(V,se){let he=V.length;for(;--he>=0;){let Ne=he,fe=he-1;fe<0&&(fe=V.length-1);for(let ze=0,Ie=u+g*2;ze<Ie;ze++){let Fe=O*ze,tt=O*(ze+1),Ve=se+Ne+Fe,I=se+fe+Fe,Pe=se+fe+tt,Be=se+Ne+tt;Ee(Ve,I,Pe,Be)}}}function xe(V,se,he){l.push(V),l.push(se),l.push(he)}function Ke(V,se,he){ue(V),ue(se),ue(he);let Ne=i.length/3,fe=y.generateTopUV(n,i,Ne-3,Ne-2,Ne-1);$(fe[0]),$(fe[1]),$(fe[2])}function Ee(V,se,he,Ne){ue(V),ue(se),ue(Ne),ue(se),ue(he),ue(Ne);let fe=i.length/3,ze=y.generateSideWallUV(n,i,fe-6,fe-3,fe-2,fe-1);$(ze[0]),$(ze[1]),$(ze[3]),$(ze[1]),$(ze[2]),$(ze[3])}function ue(V){i.push(l[V*3+0]),i.push(l[V*3+1]),i.push(l[V*3+2])}function $(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new vl[i.type]().fromJSON(i)),new s(n,e.options)}},hg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new ve(r,o),new ve(a,l),new ve(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-h),new ve(f,1-p),new ve(v,1-m)]:[new ve(a,1-l),new ve(u,1-h),new ve(d,1-p),new ve(g,1-m)]}};function fg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fi=class s extends lt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=gt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new N,f=new ve,d=new N,p=new N,v=new N,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=t;y++){let A=n+y*u*i,M=Math.sin(A),T=Math.cos(A);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*M,h.y=e[w].y,h.z=e[w].x*T,o.push(h.x,h.y,h.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);let x=l[3*w+0]*M,b=l[3*w+1],L=l[3*w+0]*T;c.push(x,b,L)}}for(let y=0;y<t;y++)for(let A=0;A<e.length-1;A++){let M=A+y*e.length,T=M,w=M+e.length,x=M+e.length+1,b=M+1;r.push(T,w,b),r.push(x,b,w)}this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var tn=class s extends lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let y=m*f-o;for(let A=0;A<c;A++){let M=A*h-r;p.push(M,-y,0),v.push(0,0,1),g.push(A/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let A=y+c*m,M=y+c*(m+1),T=y+1+c*(m+1),w=y+1+c*m;d.push(A,M,w),d.push(M,T,w)}this.setIndex(d),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Si=class s extends lt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new N,f=new N,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let y=[],A=m/n,M=o+A*a,T=e*Math.cos(M),w=Math.sqrt(e*e-T*T),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let L=b/t,R=i+L*r;h.x=-w*Math.cos(R),h.y=T,h.z=w*Math.sin(R),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(L+x,1-A),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let A=u[m][y+1],M=u[m][y],T=u[m+1][y],w=u[m+1][y+1];(m!==0||o>0)&&d.push(A,M,w),(m!==n-1||l<Math.PI)&&d.push(M,T,w)}this.setIndex(d),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vn=class s extends lt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],f=new N,d=new N,p=new N;for(let v=0;v<=n;v++){let g=o+v/n*a;for(let m=0;m<=i;m++){let y=m/i*r;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/i),h.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let m=(i+1)*v+g-1,y=(i+1)*(v-1)+g-1,A=(i+1)*(v-1)+g,M=(i+1)*v+g;l.push(m,y,M),l.push(y,A,M)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Jo=class s extends lt{constructor(e=new _o(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new ve,u=new N,h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function v(){for(let A=0;A<t;A++)g(A);g(r===!1?t:0),y(),m()}function g(A){u=e.getPointAt(A/t,u);let M=o.normals[A],T=o.binormals[A];for(let w=0;w<=i;w++){let x=w/i*Math.PI*2,b=Math.sin(x),L=-Math.cos(x);l.x=L*M.x+b*T.x,l.y=L*M.y+b*T.y,l.z=L*M.z+b*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let A=1;A<=t;A++)for(let M=1;M<=i;M++){let T=(i+1)*(A-1)+(M-1),w=(i+1)*A+(M-1),x=(i+1)*A+M,b=(i+1)*(A-1)+M;p.push(T,w,b),p.push(w,x,b)}}function y(){for(let A=0;A<=t;A++)for(let M=0;M<=i;M++)c.x=A/t,c.y=M/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new vl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function tr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(cd(i))i.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(cd(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Cn(s){let e={};for(let t=0;t<s.length;t++){let n=tr(s[t]);for(let i in n)e[i]=n[i]}return e}function cd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function dg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function dh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var bc={clone:tr,merge:Cn},pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(i.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new at().fromArray(i.value);break;case"m4":this.uniforms[n].value=new it().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ml=class extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mt=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wt=class extends Mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Al=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ss(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function vo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function gg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ud(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function xg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Oi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends Oi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hs,endingEnd:Hs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gs:r=e,a=2*t-n;break;case So:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gs:o=e,l=2*n-t;break;case So:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,A=(-1-d)*g+(1.5+d)*v+.5*p,M=d*g-d*v;for(let T=0;T!==a;++T)r[T]=m*o[u+T]+y*o[c+T]+A*o[l+T]+M*o[h+T];return r}},jo=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Tl=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},wl=class extends Oi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(i-t),v=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let v=o[c+p],g=o[l+p],m=d*f+p*2,y=h[m],A=h[m+1],M=e*f+p*2,T=u[M],w=u[M+1],x=yg(n,t,y,T,i);r[p]=cp(x,v,A,w,g)}return r}};function cp(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function vg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function yg(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=cp(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=vg(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _n=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),vo(e.settings)&&(n.settings={inTangents:Ss(e.settings.inTangents,Array),outTangents:Ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break;case wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;vo(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;vo(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&s0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===tl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,vo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function hd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function fd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=_s;var rs=class extends _n{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Vs;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};Qo.prototype.ValueTypeName="color";var Ti=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};Ti.prototype.ValueTypeName="number";var El=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ft.slerpFlat(r,0,o,c-a,o,c,l);return r}},wi=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}};wi.prototype.ValueTypeName="quaternion";wi.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends _n{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Vs;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};Bi.prototype.ValueTypeName="vector";var as=class{constructor(e="",t=-1,n=[],i=vc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ag(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(_n.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=gg(l);l=ud(l,1,u),c=ud(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ti(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Mg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ti;case"vector":case"vector2":case"vector3":case"vector4":return Bi;case"color":return Qo;case"quaternion":return wi;case"bool":case"boolean":return rs;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ag(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Mg(s.type);if(s.times===void 0){let n=[],i=[];xg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),vo(s.settings)&&(t.settings={inTangents:Ss(s.settings.inTangents,Float32Array),outTangents:Ss(s.settings.outTangents,Float32Array)}),t}var Ni={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(dd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!dd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function dd(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Rl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},up=new Rl,li=class{constructor(e){this.manager=e!==void 0?e:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};li.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i={},Iu=class extends Error{constructor(e,t){super(e),this.response=t}},ls=class extends li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if($i[e]!==void 0){$i[e].push({onLoad:t,onProgress:n,onError:i});return}$i[e]=[],$i[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=$i[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,g=new ReadableStream({start(m){y();function y(){h.read().then(({done:A,value:M})=>{if(A)m.close();else{v+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let w=0,x=u.length;w<x;w++){let b=u[w];b.onProgress&&b.onProgress(T)}m.enqueue(M),y()}},A=>{m.error(A)})}}});return new Response(g)}else throw new Iu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ni.add(`file:${e}`,c);let u=$i[e];delete $i[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=$i[e];if(u===void 0)throw this.manager.itemError(e),c;delete $i[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var gr=new WeakMap,Cl=class extends li{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ni.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=gr.get(o);h===void 0&&(h=[],gr.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=br("img");function l(){u(),t&&t(this);let h=gr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}gr.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Ni.remove(`image:${e}`);let f=gr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Wn=class extends li{constructor(e){super(e)}load(e,t,n,i){let r=new Ht,o=new Cl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ks=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cs=class extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bu=new it,pd=new N,md=new N,Lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(md),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ar||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$a=new N,el=new Ft,Ii=new N,$o=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($a,el,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,el,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose($a,el,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,el,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new N,gd=new ve,xd=new ve,Zt=class extends $o{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,gd,xd),t.subVectors(xd,gd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lu=class extends Lr{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ws*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ea=class extends Ks{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Nu=class extends Lr{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},us=class extends Ks{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},jn=class extends $o{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Du=class extends Lr{constructor(){super(new jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qn=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $n=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Su=new WeakMap,ta=class extends li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ni.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Su.has(o)===!0?(i&&i(Su.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Su.set(l,c),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=-90,vr=1,Ps=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Zt(xr,vr,e,t);i.layers=this.layers,this.add(i);let r=new Zt(xr,vr,e,t);r.layers=this.layers,this.add(r);let o=new Zt(xr,vr,e,t);o.layers=this.layers,this.add(o);let a=new Zt(xr,vr,e,t);a.layers=this.layers,this.add(a);let l=new Zt(xr,vr,e,t);l.layers=this.layers,this.add(l);let c=new Zt(xr,vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pl=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Il=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ft.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Ft.multiplyQuaternionsFlat(e,o,e,t,e,n),Ft.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},ph="\\[\\]\\.:\\/",bg=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Sg="[^"+ph.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",mh),wg=/(WCOD+)?/.source.replace("WCOD",Sg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Cg=new RegExp("^"+Tg+wg+Eg+Rg+"$"),Pg=["material","materials","bones","map"],Uu=class{constructor(e,t,n){let i=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Uu;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ll=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Hs,endingEnd:Hs};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=_d,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Xd:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case vc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Wd;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Vd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Gs,i.endingEnd=Gs):(e?i.endingStart=this.zeroSlopeAtStart?Gs:Hs:i.endingStart=So,t?i.endingEnd=this.zeroSlopeAtEnd?Gs:Hs:i.endingEnd=So)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Ig=new Float32Array(1),na=class extends Mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,p=u[d];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;p=new Il(zt.create(n,d,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new jo(new Float32Array(2),new Float32Array(2),1,Ig),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?as.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=vc),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Ll(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?as.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Fu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function gh(s,e,t,n){let i=Lg(n);switch(t){case eh:return s*e;case zl:return s*e/i.components*i.byteLength;case kl:return s*e/i.components*i.byteLength;case Hi:return s*e*2/i.components*i.byteLength;case Hl:return s*e*2/i.components*i.byteLength;case th:return s*e*3/i.components*i.byteLength;case ci:return s*e*4/i.components*i.byteLength;case Gl:return s*e*4/i.components*i.byteLength;case sa:case ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case oa:case aa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _l:case Xl:return Math.max(s,16)*Math.max(e,8)/4;case Vl:case Wl:return Math.max(s,8)*Math.max(e,8)/2;case ql:case Yl:case Kl:case Jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Zl:case la:case jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case rc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case fc:case dc:case pc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case mc:case gc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ca:case xc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lg(s){switch(s){case Xn:case Ju:return{byteLength:1,components:1};case Or:case ju:case ti:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case Ei:case Fl:case ei:return{byteLength:4,components:1};case Qu:case $u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Np(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Dg(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let v=h[d];s.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fg=`#ifdef USE_ALPHAHASH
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
#endif`,Og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hg=`#ifdef USE_AOMAP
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
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
#endif`,_g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ix=`#define PI 3.141592653589793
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
} // validated`,sx=`vec3 transformedNormal = objectNormal;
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
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hx=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mx=`#ifdef USE_GRADIENTMAP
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
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ix=`PhysicalMaterial material;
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
#endif`,Lx=`uniform sampler2D dfgLUT;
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
}`,Nx=`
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_x=`#if defined( USE_POINTS_UV )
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
#endif`,Wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nv=`#ifdef USE_NORMALMAP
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
#endif`,iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ov=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vv=`float getShadowMask() {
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,Sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uv=`uniform sampler2D t2D;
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ov=`uniform float backgroundBlurriness;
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`#include <common>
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
}`,Hv=`#if DEPTH_PACKING == 3200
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
}`,Gv=`#define DISTANCE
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
}`,Vv=`#define DISTANCE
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`uniform float scale;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Kv=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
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
}`,jv=`#define MATCAP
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
}`,Qv=`#define MATCAP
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
}`,$v=`#define NORMAL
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
}`,ey=`#define NORMAL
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
}`,ty=`#define PHONG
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
}`,ny=`#define PHONG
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
}`,iy=`#define STANDARD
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
}`,sy=`#define STANDARD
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
}`,ry=`#define TOON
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
}`,oy=`#define TOON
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
}`,ay=`uniform float size;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,uy=`uniform vec3 color;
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
}`,hy=`uniform float rotation;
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
}`,fy=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Ug,alphahash_pars_fragment:Fg,alphamap_fragment:Og,alphamap_pars_fragment:Bg,alphatest_fragment:zg,alphatest_pars_fragment:kg,aomap_fragment:Hg,aomap_pars_fragment:Gg,batching_pars_vertex:Vg,batching_vertex:_g,begin_vertex:Wg,beginnormal_vertex:Xg,bsdfs:qg,iridescence_fragment:Yg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:Kg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Qg,color_fragment:$g,color_pars_fragment:ex,color_pars_vertex:tx,color_vertex:nx,common:ix,defaultnormal_vertex:sx,displacementmap_pars_vertex:rx,displacementmap_vertex:ox,emissivemap_fragment:ax,emissivemap_pars_fragment:lx,colorspace_fragment:cx,colorspace_pars_fragment:ux,envmap_fragment:hx,envmap_common_pars_fragment:fx,envmap_pars_fragment:dx,envmap_pars_vertex:px,envmap_physical_pars_fragment:wx,envmap_vertex:mx,fog_vertex:gx,fog_pars_vertex:xx,fog_fragment:vx,fog_pars_fragment:yx,gradientmap_pars_fragment:Mx,lightmap_pars_fragment:Ax,lights_lambert_fragment:bx,lights_lambert_pars_fragment:Sx,lights_pars_begin:Tx,lights_toon_fragment:Ex,lights_toon_pars_fragment:Rx,lights_phong_fragment:Cx,lights_phong_pars_fragment:Px,lights_physical_fragment:Ix,lights_physical_pars_fragment:Lx,lights_fragment_begin:Nx,lights_fragment_maps:Dx,lights_fragment_end:Ux,lightprobes_pars_fragment:Fx,logdepthbuf_fragment:Ox,logdepthbuf_pars_fragment:Bx,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:kx,map_fragment:Hx,map_pars_fragment:Gx,map_particle_fragment:Vx,map_particle_pars_fragment:_x,metalnessmap_fragment:Wx,metalnessmap_pars_fragment:Xx,morphinstance_vertex:qx,morphcolor_vertex:Yx,morphnormal_vertex:Zx,morphtarget_pars_vertex:Kx,morphtarget_vertex:Jx,normal_fragment_begin:jx,normal_fragment_maps:Qx,normal_pars_fragment:$x,normal_pars_vertex:ev,normal_vertex:tv,normalmap_pars_fragment:nv,clearcoat_normal_fragment_begin:iv,clearcoat_normal_fragment_maps:sv,clearcoat_pars_fragment:rv,iridescence_pars_fragment:ov,opaque_fragment:av,packing:lv,premultiplied_alpha_fragment:cv,project_vertex:uv,dithering_fragment:hv,dithering_pars_fragment:fv,roughnessmap_fragment:dv,roughnessmap_pars_fragment:pv,shadowmap_pars_fragment:mv,shadowmap_pars_vertex:gv,shadowmap_vertex:xv,shadowmask_pars_fragment:vv,skinbase_vertex:yv,skinning_pars_vertex:Mv,skinning_vertex:Av,skinnormal_vertex:bv,specularmap_fragment:Sv,specularmap_pars_fragment:Tv,tonemapping_fragment:wv,tonemapping_pars_fragment:Ev,transmission_fragment:Rv,transmission_pars_fragment:Cv,uv_pars_fragment:Pv,uv_pars_vertex:Iv,uv_vertex:Lv,worldpos_vertex:Nv,background_vert:Dv,background_frag:Uv,backgroundCube_vert:Fv,backgroundCube_frag:Ov,cube_vert:Bv,cube_frag:zv,depth_vert:kv,depth_frag:Hv,distance_vert:Gv,distance_frag:Vv,equirect_vert:_v,equirect_frag:Wv,linedashed_vert:Xv,linedashed_frag:qv,meshbasic_vert:Yv,meshbasic_frag:Zv,meshlambert_vert:Kv,meshlambert_frag:Jv,meshmatcap_vert:jv,meshmatcap_frag:Qv,meshnormal_vert:$v,meshnormal_frag:ey,meshphong_vert:ty,meshphong_frag:ny,meshphysical_vert:iy,meshphysical_frag:sy,meshtoon_vert:ry,meshtoon_frag:oy,points_vert:ay,points_frag:ly,shadow_vert:cy,shadow_frag:uy,sprite_vert:hy,sprite_frag:fy},Ge={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Vi={basic:{uniforms:Cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Cn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Cn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ze(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Cn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Cn([Ge.points,Ge.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Cn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Cn([Ge.common,Ge.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Cn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Cn([Ge.sprite,Ge.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Cn([Ge.common,Ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Cn([Ge.lights,Ge.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Vi.physical={uniforms:Cn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Sc={r:0,b:0,g:0},dy=new it,Dp=new at;Dp.set(-1,0,0,0,1,0,0,0,1);function py(s,e,t,n,i,r){let o=new Ze(0),a=i===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let A=y.isScene===!0?y.background:null;if(A&&A.isTexture){let M=y.backgroundBlurriness>0;A=e.get(A,M)}return A}function p(y){let A=!1,M=d(y);M===null?g(o,a):M&&M.isColor&&(g(M,1),A=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(y,A){let M=d(A);M&&M.isCubeTexture?(c===void 0&&(c=new Qe(new Rn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:tr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dy.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dp),c.material.toneMapped=pt.getTransfer(M.colorSpace)!==Ut,(u!==M||h!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Qe(new tn(2,2),new xn({name:"BackgroundMaterial",uniforms:tr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=pt.getTransfer(M.colorSpace)!==Ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,A){y.getRGB(Sc,dh(s)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,A,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,A=1){o.set(y),a=A,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:p,addToRenderList:v,dispose:m}}function my(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(F,B,H,D,k){let P=!1,O=h(F,D,H,B);r!==O&&(r=O,c(r.object)),P=d(F,D,H,k),P&&p(F,D,H,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,M(F,B,H,D),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function u(F){return s.deleteVertexArray(F)}function h(F,B,H,D){let k=D.wireframe===!0,P=n[B.id];P===void 0&&(P={},n[B.id]=P);let O=F.isInstancedMesh===!0?F.id:0,_=P[O];_===void 0&&(_={},P[O]=_);let U=_[H.id];U===void 0&&(U={},_[H.id]=U);let X=U[k];return X===void 0&&(X=f(l()),U[k]=X),X}function f(F){let B=[],H=[],D=[];for(let k=0;k<t;k++)B[k]=0,H[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:D,object:F,attributes:{},index:null}}function d(F,B,H,D){let k=r.attributes,P=B.attributes,O=0,_=H.getAttributes();for(let U in _)if(_[U].location>=0){let q=k[U],oe=P[U];if(oe===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(oe=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(oe=F.instanceColor)),q===void 0||q.attribute!==oe||oe&&q.data!==oe.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function p(F,B,H,D){let k={},P=B.attributes,O=0,_=H.getAttributes();for(let U in _)if(_[U].location>=0){let q=P[U];q===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(q=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(q=F.instanceColor));let oe={};oe.attribute=q,q&&q.data&&(oe.data=q.data),k[U]=oe,O++}r.attributes=k,r.attributesNum=O,r.index=D}function v(){let F=r.newAttributes;for(let B=0,H=F.length;B<H;B++)F[B]=0}function g(F){m(F,0)}function m(F,B){let H=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;H[F]=1,D[F]===0&&(s.enableVertexAttribArray(F),D[F]=1),k[F]!==B&&(s.vertexAttribDivisor(F,B),k[F]=B)}function y(){let F=r.newAttributes,B=r.enabledAttributes;for(let H=0,D=B.length;H<D;H++)B[H]!==F[H]&&(s.disableVertexAttribArray(H),B[H]=0)}function A(F,B,H,D,k,P,O){O===!0?s.vertexAttribIPointer(F,B,H,k,P):s.vertexAttribPointer(F,B,H,D,k,P)}function M(F,B,H,D){v();let k=D.attributes,P=H.getAttributes(),O=B.defaultAttributeValues;for(let _ in P){let U=P[_];if(U.location>=0){let X=k[_];if(X===void 0&&(_==="instanceMatrix"&&F.instanceMatrix&&(X=F.instanceMatrix),_==="instanceColor"&&F.instanceColor&&(X=F.instanceColor)),X!==void 0){let q=X.normalized,oe=X.itemSize,pe=e.get(X);if(pe===void 0)continue;let K=pe.buffer,ce=pe.type,me=pe.bytesPerElement,Oe=ce===s.INT||ce===s.UNSIGNED_INT||X.gpuType===Fl;if(X.isInterleavedBufferAttribute){let Ae=X.data,xe=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,Ke=X.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Ee=0;Ee<U.locationSize;Ee++)m(U.location+Ee,Ae.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Ee=0;Ee<U.locationSize;Ee++)g(U.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Ee=0;Ee<U.locationSize;Ee++)A(U.location+Ee,oe/U.locationSize,ce,q,xe*me,(Ke+oe/U.locationSize*Ee)*me,Oe)}else{if(X.isInstancedBufferAttribute){for(let Ae=0;Ae<U.locationSize;Ae++)m(U.location+Ae,X.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Ae=0;Ae<U.locationSize;Ae++)g(U.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Ae=0;Ae<U.locationSize;Ae++)A(U.location+Ae,oe/U.locationSize,ce,q,oe*me,oe/U.locationSize*Ae*me,Oe)}}else if(O!==void 0){let q=O[_];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(U.location,q);break;case 3:s.vertexAttrib3fv(U.location,q);break;case 4:s.vertexAttrib4fv(U.location,q);break;default:s.vertexAttrib1fv(U.location,q)}}}}y()}function T(){L();for(let F in n){let B=n[F];for(let H in B){let D=B[H];for(let k in D){let P=D[k];for(let O in P)u(P[O].object),delete P[O];delete D[k]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let H in B){let D=B[H];for(let k in D){let P=D[k];for(let O in P)u(P[O].object),delete P[O];delete D[k]}}delete n[F.id]}function x(F){for(let B in n){let H=n[B];for(let D in H){let k=H[D];if(k[F.id]===void 0)continue;let P=k[F.id];for(let O in P)u(P[O].object),delete P[O];delete k[F.id]}}}function b(F){for(let B in n){let H=n[B],D=F.isInstancedMesh===!0?F.id:0,k=H[D];if(k!==void 0){for(let P in k){let O=k[P];for(let _ in O)u(O[_].object),delete O[_];delete k[P]}delete H[D],Object.keys(H).length===0&&delete n[B]}}}function L(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function gy(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==ci&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Xn&&x!==ei&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:M,maxSamples:T,samples:w}}function vy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Un,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,A=y*4,M=m.clippingState||null;l.value=M,M=u(p,f,A,d);for(let T=0;T!==A;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,M=d;A!==v;++A,M+=4)o.copy(h[A]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var nr=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Oo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Js});r.uniforms.tEquirect.value=t;let o=new Qe(i,r),a=t.minFilter;return t.minFilter===An&&(t.minFilter=Jt),new Ps(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},hp=256,yy=3,My=20,Up=256,Fp=16,Ay=3,by=new N,Sy=new Ze,wc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new Qe(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=by}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Sy));let g=new Ps(n,i,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hp,ch(e))}_fromTexture(e,t){e.mapping===Qs||e.mapping===Ur?this._setSize(e.image.length===0?hp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fp(e,!1,!1),n=Math.log2(e)-yy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Qs||e.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ty(),this._integrationMaterial=wy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Fp);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Ay)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Up*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ey());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function fp(s,e,t){return new nr(s,{minFilter:An,generateMipmaps:e,type:ti,colorSpace:yn,depthBuffer:t})}function da(s,e,t){return new xn({name:s,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Fn,blending:Js,depthTest:!1,depthWrite:!1})}function Ty(){return da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Up}u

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
	`)}function wy(){return da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fp}},`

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
	`)}function Ey(){return da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${My}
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
	`)}function dp(){return da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pp(){return da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ry(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Nl||d===Dl)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new nr(p.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Nl||d===Dl,v=d===Qs||d===Ur;if(p||v){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new wc(s)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new wc(s)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===Nl?f.mapping=Qs:d===Dl&&(f.mapping=Ur),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function Cy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ws("WebGLRenderer: "+n+" extension not supported."),i}}}function Py(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)e.update(v[g],s.ARRAY_BUFFER)}function h(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=v!==null?v.array.length:g.array.length/3-1,A=g.count>=65535?Io:Po,M=new A(Math.ceil(y/3)*6,1),T=M.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,L=0;b<y;b+=3){let R=x[b+0],F=x[b+1],B=x[b+2];T[L++]=R,T[L++]=F,T[L++]=F,T[L++]=B,T[L++]=B,T[L++]=R}}else{m=g.version;for(let x=0,b=0;x<y;x+=3){let L=x+0,R=x+1,F=x+2;T[b++]=L,T[b++]=R,T[b++]=R,T[b++]=F,T[b++]=F,T[b++]=L}}M.version=m;let w=r.get(p);w&&e.remove(w),r.set(p,M)}function f(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Iy(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ly(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ny(s,e,t){let n=new WeakMap,i=new wt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;d===!0&&(A=1),p===!0&&(A=2),v===!0&&(A=3);let M=a.attributes.position.count*A,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*T*4*h),x=new Ro(w,M,T,h);x.type=ei,x.needsUpdate=!0;let b=A*4;for(let R=0;R<h;R++){let F=g[R],B=m[R],H=y[R],D=M*T*4*R;for(let k=0;k<F.count;k++){let P=k*b;d===!0&&(i.fromBufferAttribute(F,k),w[D+P+0]=i.x,w[D+P+1]=i.y,w[D+P+2]=i.z,w[D+P+3]=0),p===!0&&(i.fromBufferAttribute(B,k),w[D+P+4]=i.x,w[D+P+5]=i.y,w[D+P+6]=i.z,w[D+P+7]=0),v===!0&&(i.fromBufferAttribute(H,k),w[D+P+8]=i.x,w[D+P+9]=i.y,w[D+P+10]=i.z,w[D+P+11]=H.itemSize===4?i.w:1)}}f={count:h,texture:x,size:new ve(M,T)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Dy(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Uy={[Vu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[Wu]:"CINEON_TONE_MAPPING",[Xu]:"ACES_FILMIC_TONE_MAPPING",[Yu]:"AGX_TONE_MAPPING",[Zu]:"NEUTRAL_TONE_MAPPING",[qu]:"CUSTOM_TONE_MAPPING"};function Fy(s,e,t,n,i,r){let o=new un(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new lt;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let h=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qe(u,h),d=new jn(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,y=null,A=[],M=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let x=0;x<A.length;x++){let b=A[x];b.setSize&&b.setSize(T,w)}},this.setEffects=function(T){A=T,M=A.length>0&&A[0].isRenderPass===!0;let w=o.width,x=o.height;A.length>0&&a===null&&(a=new un(w,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new un(w,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&A.some(L=>L.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new ss(w,x),r===!0&&(c.format=hs,c.type=er)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let L=0;L<A.length;L++){let R=A[L];R.setSize&&R.setSize(w,x),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(g||T.toneMapping===ki&&A.length===0)return!1;if(y=w,w!==null){let x=w.width,b=w.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return M===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=ki,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=m,g=!0;let x=o,b=a;for(let L=0;L<A.length;L++){let R=A[L];R.enabled!==!1&&(R.render(T,b,x,w),R.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,h.defines={},pt.getTransfer(p)===Ut&&(h.defines.SRGB_TRANSFER="");let L=Uy[v];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(y),T.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Op=new Ht,Bp=new ss(1,1),zp=new Bo(1),kp=new Ro,Hp=new fl,Gp=new Oo,mp=[],gp=[],xp=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function Hr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=mp[i];if(r===void 0&&(r=new Float32Array(i),mp[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function hn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function fn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ec(s,e){let t=gp[e];t===void 0&&(t=new Int32Array(e),gp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Oy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function By(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2fv(this.addr,e),fn(t,e)}}function zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;s.uniform3fv(this.addr,e),fn(t,e)}}function ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4fv(this.addr,e),fn(t,e)}}function Hy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;yp.set(n),s.uniformMatrix2fv(this.addr,!1,yp),fn(t,n)}}function Gy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;vp.set(n),s.uniformMatrix3fv(this.addr,!1,vp),fn(t,n)}}function Vy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;xp.set(n),s.uniformMatrix4fv(this.addr,!1,xp),fn(t,n)}}function _y(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2iv(this.addr,e),fn(t,e)}}function Xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;s.uniform3iv(this.addr,e),fn(t,e)}}function qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4iv(this.addr,e),fn(t,e)}}function Yy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2uiv(this.addr,e),fn(t,e)}}function Ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;s.uniform3uiv(this.addr,e),fn(t,e)}}function Jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4uiv(this.addr,e),fn(t,e)}}function Rc(s){return s.version===0&&(s.compareFunction=rh,s.needsUpdate=!0),s}function jy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Rc(Bp):r=Op,t.setTexture2D(e||r,i)}function Qy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hp,i)}function $y(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Rc(zp):r=Gp,t.setTextureCube(e||r,i)}function e1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||kp,i)}function t1(s){switch(s){case 5126:return Oy;case 35664:return By;case 35665:return zy;case 35666:return ky;case 35674:return Hy;case 35675:return Gy;case 35676:return Vy;case 5124:case 35670:return _y;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return Zy;case 36295:return Ky;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return e1}}function n1(s,e){s.uniform1fv(this.addr,e)}function i1(s,e){let t=Hr(e,this.size,2);s.uniform2fv(this.addr,t)}function s1(s,e){let t=Hr(e,this.size,3);s.uniform3fv(this.addr,t)}function r1(s,e){let t=Hr(e,this.size,4);s.uniform4fv(this.addr,t)}function o1(s,e){let t=Hr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function a1(s,e){let t=Hr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function l1(s,e){let t=Hr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function c1(s,e){s.uniform1iv(this.addr,e)}function u1(s,e){s.uniform2iv(this.addr,e)}function h1(s,e){s.uniform3iv(this.addr,e)}function f1(s,e){s.uniform4iv(this.addr,e)}function d1(s,e){s.uniform1uiv(this.addr,e)}function p1(s,e){s.uniform2uiv(this.addr,e)}function m1(s,e){s.uniform3uiv(this.addr,e)}function g1(s,e){s.uniform4uiv(this.addr,e)}function x1(s,e,t){let n=this.cache,i=e.length,r=Ec(t,i);hn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Rc(Bp):o=Op;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function v1(s,e,t){let n=this.cache,i=e.length,r=Ec(t,i);hn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Hp,r[o])}function y1(s,e,t){let n=this.cache,i=e.length,r=Ec(t,i);hn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Rc(zp):o=Gp;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function M1(s,e,t){let n=this.cache,i=e.length,r=Ec(t,i);hn(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||kp,r[o])}function A1(s){switch(s){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return o1;case 35675:return a1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return u1;case 35668:case 35672:return h1;case 35669:case 35673:return f1;case 5125:return d1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return M1}}var yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t1(t.type)}},Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A1(t.type)}},Ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Mp(s,e){s.seq.push(e),s.map[e.id]=e}function b1(s,e,t){let n=s.name,i=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Mp(t,c===void 0?new yh(a,s,e):new Mh(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Ah(a),Mp(t,h)),t=h}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);b1(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ap(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var S1=37297,T1=0;function w1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bp=new at;function E1(s){pt._getMatrix(bp,pt.workingColorSpace,s);let e=`mat3( ${bp.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(s)){case To:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Sp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+w1(s.getShaderSource(e),a)}else return r}function R1(s,e){let t=E1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C1={[Vu]:"Linear",[_u]:"Reinhard",[Wu]:"Cineon",[Xu]:"ACESFilmic",[Yu]:"AgX",[Zu]:"Neutral",[qu]:"Custom"};function P1(s,e){let t=C1[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new N;function I1(){pt.getLuminanceCoefficients(Tc);let s=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function N1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function fa(s){return s!==""}function Tp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(s){return s.replace(U1,F1)}function F1(s,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bh(t)}var O1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(s){return s.replace(O1,B1)}function B1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Rp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var z1={[ia]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function k1(s){return z1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H1={[Ur]:"ENVMAP_MODE_REFRACTION"};function G1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":H1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V1={[Gu]:"ENVMAP_BLENDING_MULTIPLY",[kd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function _1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":V1[s.combine]||"ENVMAP_BLENDING_NONE"}function W1(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=k1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=G1(t),h=_1(t),f=L1(t),d=N1(r),p=i.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fa).join(`
`),g.length>0&&(g+=`
`)):(v=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),g=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?xt.tonemapping_pars_fragment:"",t.toneMapping!==ki?P1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,R1("linearToOutputTexel",t.outputColorSpace),I1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),o=bh(o),o=Tp(o,t),o=wp(o,t),a=bh(a),a=Tp(a,t),a=wp(a,t),o=Ep(o),a=Ep(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+v+o,A=m+g+a,M=Ap(i,i.VERTEX_SHADER,y),T=Ap(i,i.FRAGMENT_SHADER,A);i.attachShader(p,M),i.attachShader(p,T),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(p)||"",B=i.getShaderInfoLog(M)||"",H=i.getShaderInfoLog(T)||"",D=F.trim(),k=B.trim(),P=H.trim(),O=!0,_=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,T);else{let U=Sp(i,M,"vertex"),X=Sp(i,T,"fragment");st("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+U+`
`+X)}else D!==""?je("WebGLProgram: Program Info Log:",D):(k===""||P==="")&&(_=!1);_&&(R.diagnostics={runnable:O,programLog:D,vertexShader:{log:k,prefix:v},fragmentShader:{log:P,prefix:g}})}i.deleteShader(M),i.deleteShader(T),x=new zr(i,p),b=D1(i,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(p,S1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var X1=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Th(e),t.set(e,n)),n}},Th=class{constructor(e){this.id=X1++,this.code=e,this.usedTimes=0}};function q1(s){return s===Hi||s===la||s===ca}function Y1(s,e,t,n,i,r){let o=new Co,a=new Sh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,L,R,F,B){let H=R.fog,D=F.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||k,P),_=f[x.type],U=n.precision;x.precision!==null&&(U=n.getMaxPrecision(x.precision),U!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=X!==void 0?X.length:0,oe=0;D.morphAttributes.position!==void 0&&(oe=1),D.morphAttributes.normal!==void 0&&(oe=2),D.morphAttributes.color!==void 0&&(oe=3);let pe,K,ce,me;if(_){let ge=Vi[_];pe=ge.vertexShader,K=ge.fragmentShader}else{pe=x.vertexShader,K=x.fragmentShader;let ge=a.getVertexShaderStage(x),mt=a.getFragmentShaderStage(x);a.update(x,ge,mt),ce=ge.id,me=mt.id}let Oe=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),xe=F.isInstancedMesh===!0,Ke=F.isBatchedMesh===!0,Ee=!!x.map,ue=!!x.matcap,$=!!O,V=$&&O.isPMREMTexture===!0,se=!!x.aoMap,he=!!x.lightMap,Ne=!!x.bumpMap&&x.wireframe===!1,fe=!!x.normalMap,ze=!!x.displacementMap,Ie=!!x.emissiveMap,Fe=!!x.metalnessMap,tt=!!x.roughnessMap,Ve=x.anisotropy>0,I=x.clearcoat>0,Pe=x.diffuseRoughness>0,Be=x.dispersion>0,ke=x.retroreflectivity>0,ee=x.iridescence>0,We=x.sheen>0,Se=x.transmission>0,Xe=Ve&&!!x.anisotropyMap,C=I&&!!x.clearcoatMap,S=I&&!!x.clearcoatNormalMap,W=I&&!!x.clearcoatRoughnessMap,de=Pe&&!!x.diffuseRoughnessMap,ie=ee&&!!x.iridescenceMap,be=ee&&!!x.iridescenceThicknessMap,Te=We&&!!x.sheenColorMap,re=We&&!!x.sheenRoughnessMap,ae=!!x.specularMap,we=!!x.specularColorMap,z=!!x.specularIntensityMap,te=Se&&!!x.transmissionMap,j=Se&&!!x.thicknessMap,ye=!!x.gradientMap,Me=!!x.alphaMap,Ce=x.alphaTest>0,Q=!!x.alphaHash,J=!!x.extensions,le=ki;x.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(le=s.toneMapping);let Re=V?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,De={shaderID:_,shaderType:x.type,shaderName:x.name,vertexShader:pe,fragmentShader:K,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:Ke,batchingColor:Ke&&F._colorsTexture!==null,instancing:xe,instancingColor:xe&&F.instanceColor!==null,instancingMorph:xe&&F.morphTexture!==null,outputColorSpace:Oe===null?s.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ee,matcap:ue,envMap:$,envMapMode:$&&O.mapping,envMapPMREM:V,envMapMaxLod:V?Re.length-1:null,envMapSize:V?Re[0].width:null,aoMap:se,lightMap:he,bumpMap:Ne,normalMap:fe,displacementMap:ze,emissiveMap:Ie,normalMapObjectSpace:fe&&x.normalMapType===Yd,normalMapTangentSpace:fe&&x.normalMapType===yc,packedNormalMap:fe&&x.normalMapType===yc&&q1(x.normalMap.format),metalnessMap:Fe,roughnessMap:tt,anisotropy:Ve,anisotropyMap:Xe,clearcoat:I,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Pe,diffuseRoughnessMap:de,dispersion:Be,retroreflection:ke,iridescence:ee,iridescenceMap:ie,iridescenceThicknessMap:be,sheen:We,sheenColorMap:Te,sheenRoughnessMap:re,specularMap:ae,specularColorMap:we,specularIntensityMap:z,transmission:Se,transmissionMap:te,thicknessMap:j,gradientMap:ye,opaque:x.transparent===!1&&x.blending===Dr&&x.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ce,alphaHash:Q,combine:x.combine,mapUv:Ee&&d(x.map.channel),aoMapUv:se&&d(x.aoMap.channel),lightMapUv:he&&d(x.lightMap.channel),bumpMapUv:Ne&&d(x.bumpMap.channel),normalMapUv:fe&&d(x.normalMap.channel),displacementMapUv:ze&&d(x.displacementMap.channel),emissiveMapUv:Ie&&d(x.emissiveMap.channel),metalnessMapUv:Fe&&d(x.metalnessMap.channel),roughnessMapUv:tt&&d(x.roughnessMap.channel),anisotropyMapUv:Xe&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:be&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&d(x.sheenRoughnessMap.channel),specularMapUv:ae&&d(x.specularMap.channel),specularColorMapUv:we&&d(x.specularColorMap.channel),specularIntensityMapUv:z&&d(x.specularIntensityMap.channel),transmissionMapUv:te&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:Me&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(fe||Ve),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Ee||Me),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:oe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:Ee&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===Ut,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gt,flipSided:x.side===Fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:J&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(J&&x.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)b.push(L),b.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=f[x.type],L;if(b){let R=Vi[b];L=bc.clone(R.uniforms)}else L=x.uniforms;return L}function A(x,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new W1(s,b,x,i),c.push(L),u.set(b,L)),L}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function Z1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function K1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Cp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Pp(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,g,m){let y=s[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},s[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=g,y.group=m),e++,y}function l(f,d,p,v,g,m,y){y.reversedDepth===!0&&(g=-g);let A=a(f,d,p,v,g,m);p.transmission>0?n.push(A):p.transparent===!0?i.push(A):t.push(A)}function c(f,d,p,v,g,m){let y=a(f,d,p,v,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||K1),n.length>1&&n.sort(d||Cp),i.length>1&&i.sort(d||Cp)}function h(){for(let f=e,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function J1(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Pp,s.set(n,[o])):i>=r.length?(o=new Pp,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function j1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ze};break;case"SpotLight":t={position:new N,direction:new N,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function Q1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var $1=0;function eM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function tM(s){let e=new j1,t=Q1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new it,o=new it;function a(c){let u=0,h=0,f=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,A=0,M=0,T=0,w=0,x=0,b=0,L=0,R=0;c.sort(eM);for(let B=0,H=c.length;B<H;B++){let D=c[B],k=D.color,P=D.intensity,O=D.distance,_=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Hi?_=D.shadow.map.texture:_=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*P,h+=k.g*P,f+=k.b*P;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],P);R++}else if(D.isSunLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,q=t.get(D);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=_;let oe=X.getViewportCount();for(let pe=0;pe<oe;pe++)n.sunShadowMatrix[v+pe]=X.getMatrix(pe),n.sunShadowCascade[v+pe]=X._cascadeData[pe];v+=oe,p++}n.sun[d]=U,d++}else if(D.isDirectionalLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,q=t.get(D);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=_,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=U,g++}else if(D.isSpotLight){let U=e.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(k).multiplyScalar(P),U.distance=O,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[y]=U;let X=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,X.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[y]=X.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=_,x++}y++}else if(D.isRectAreaLight){let U=e.get(D);U.color.copy(k).multiplyScalar(P),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=U,A++}else if(D.isPointLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let X=D.shadow,q=t.get(D);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=_,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=U,m++}else if(D.isHemisphereLight){let U=e.get(D);U.skyColor.copy(D.color).multiplyScalar(P),U.groundColor.copy(D.groundColor).multiplyScalar(P),n.hemi[M]=U,M++}}A>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let F=n.hash;(F.sunLength!==d||F.directionalLength!==g||F.pointLength!==m||F.spotLength!==y||F.rectAreaLength!==A||F.hemiLength!==M||F.numSunShadows!==p||F.numDirectionalShadows!==T||F.numPointShadows!==w||F.numSpotShadows!==x||F.numSpotMaps!==b||F.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=A,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,F.sunLength=d,F.directionalLength=g,F.pointLength=m,F.spotLength=y,F.rectAreaLength=A,F.hemiLength=M,F.numSunShadows=p,F.numDirectionalShadows=T,F.numPointShadows=w,F.numSpotShadows=x,F.numSpotMaps=b,F.numLightProbes=R,n.version=$1++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let M=c[y];if(M.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),f++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Ip(s){let e=new tM(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function nM(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Ip(s),e.set(i,[a])):r>=o.length?(a=new Ip(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var iM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sM=`uniform sampler2D shadow_pass;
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
}`,rM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],oM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Lp=new it,ha=new N,vh=new N;function aM(s,e,t){let n=new Es,i=new ve,r=new ve,o=new wt,a=new Al,l=new bl,c={},u=t.maxTextureSize,h={[zi]:Fn,[Fn]:zi,[Gt]:Gt},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:iM,fragmentShader:sM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new lt;p.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let m=this.type;this.render=function(w,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Md&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ia);let L=s.getRenderTarget(),R=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Js),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=m!==this.type;H&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=w.length;D<k;D++){let P=w[D],O=P.shadow;if(O===void 0){je("WebGLShadowMap:",P,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let _=O.getFrameExtents();i.multiply(_),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/_.x),i.x=r.x*_.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/_.y),i.y=r.y*_.y,O.mapSize.y=r.y));let U=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=U,O.map===null||H===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Nr){if(P.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new un(i.x,i.y,{format:Hi,type:ti,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),O.map.texture.name=P.name+".shadowMap",O.map.depthTexture=new ss(i.x,i.y,ei),O.map.depthTexture.name=P.name+".shadowMapDepth",O.map.depthTexture.format=ts,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=nn,O.map.depthTexture.magFilter=nn}else P.isPointLight?(O.map=new nr(i.x),O.map.depthTexture=new Bo(i.x,Ei)):(O.map=new un(i.x,i.y),O.map.depthTexture=new ss(i.x,i.y,Ei)),O.map.depthTexture.name=P.name+".shadowMap",O.map.depthTexture.format=ts,this.type===ia?(O.map.depthTexture.compareFunction=U?sh:ih,O.map.depthTexture.minFilter=Jt,O.map.depthTexture.magFilter=Jt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=nn,O.map.depthTexture.magFilter=nn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let X=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();P.isPointLight!==!0&&O.updateMatrices(P,b);let q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let oe=0;oe<X;oe++){let pe=O.getCamera(oe);if(P.isPointLight){let K=O.camera,ce=O.matrix,me=P.distance||K.far;me!==K.far&&(K.far=me,K.updateProjectionMatrix()),ha.setFromMatrixPosition(P.matrixWorld),K.position.copy(ha),vh.copy(K.position),vh.add(rM[oe]),K.up.copy(oM[oe]),K.lookAt(vh),K.updateMatrixWorld(),ce.makeTranslation(-ha.x,-ha.y,-ha.z),Lp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Lp,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,oe),s.clear();else{oe===0&&(s.setRenderTarget(O.map),s.clear());let K=O.getViewport(oe);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(o)}n=O.getFrustum(oe),M(x,b,pe,P,q,this.type)}O.isPointLightShadow!==!0&&this.type===Nr&&y(O,b),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(L,R,F)};function y(w,x){let b=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new un(i.x,i.y,{format:Hi,type:ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,b,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,b,d,v,null)}function A(w,x,b,L){let R=null,F=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)R=F;else if(R=b.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=R.uuid,H=x.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let k=D[H];k===void 0&&(k=R.clone(),D[H]=k,x.addEventListener("dispose",T)),R=k}if(R.visible=x.visible,R.wireframe=x.wireframe,L===Nr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=s.properties.get(R);B.light=b}return R}function M(w,x,b,L,R,F){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===Nr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let D=e.update(w),k=w.material;if(Array.isArray(k)){let P=D.groups;for(let O=0,_=P.length;O<_;O++){let U=P[O],X=k[U.materialIndex];if(X&&X.visible){let q=A(w,X,L,F);w.onBeforeShadow(s,w,x,b,D,q,U),s.renderBufferDirect(b,null,D,q,w,U),w.onAfterShadow(s,w,x,b,D,q,U)}}}else if(k.visible){let P=A(w,k,L,F);w.onBeforeShadow(s,w,x,b,D,P,null),s.renderBufferDirect(b,null,D,P,w,null),w.onAfterShadow(s,w,x,b,D,P,null)}}let H=w.children;for(let D=0,k=H.length;D<k;D++)M(H[D],x,b,L,R,F)}function T(w){w.target.removeEventListener("dispose",T);for(let b in c){let L=c[b],R=w.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function lM(s,e){function t(){let z=!1,te=new wt,j=null,ye=new wt(0,0,0,0);return{setMask:function(Me){j!==Me&&!z&&(s.colorMask(Me,Me,Me,Me),j=Me)},setLocked:function(Me){z=Me},setClear:function(Me,Ce,Q,J,le){le===!0&&(Me*=J,Ce*=J,Q*=J),te.set(Me,Ce,Q,J),ye.equals(te)===!1&&(s.clearColor(Me,Ce,Q,J),ye.copy(te))},reset:function(){z=!1,j=null,ye.set(-1,0,0,0)}}}function n(){let z=!1,te=!1,j=null,ye=null,Me=null;return{setReversed:function(Ce){if(te!==Ce){let Q=e.get("EXT_clip_control");Ce?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),te=Ce;let J=Me;Me=null,this.setClear(J)}},getReversed:function(){return te},setTest:function(Ce){Ce?Ae(s.DEPTH_TEST):xe(s.DEPTH_TEST)},setMask:function(Ce){j!==Ce&&!z&&(s.depthMask(Ce),j=Ce)},setFunc:function(Ce){if(te&&(Ce=ip[Ce]),ye!==Ce){switch(Ce){case il:s.depthFunc(s.NEVER);break;case sl:s.depthFunc(s.ALWAYS);break;case rl:s.depthFunc(s.LESS);break;case Mr:s.depthFunc(s.LEQUAL);break;case ol:s.depthFunc(s.EQUAL);break;case al:s.depthFunc(s.GEQUAL);break;case ll:s.depthFunc(s.GREATER);break;case cl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=Ce}},setLocked:function(Ce){z=Ce},setClear:function(Ce){Me!==Ce&&(Me=Ce,te&&(Ce=1-Ce),s.clearDepth(Ce))},reset:function(){z=!1,j=null,ye=null,Me=null,te=!1}}}function i(){let z=!1,te=null,j=null,ye=null,Me=null,Ce=null,Q=null,J=null,le=null;return{setTest:function(Re){z||(Re?Ae(s.STENCIL_TEST):xe(s.STENCIL_TEST))},setMask:function(Re){te!==Re&&!z&&(s.stencilMask(Re),te=Re)},setFunc:function(Re,De,ge){(j!==Re||ye!==De||Me!==ge)&&(s.stencilFunc(Re,De,ge),j=Re,ye=De,Me=ge)},setOp:function(Re,De,ge){(Ce!==Re||Q!==De||J!==ge)&&(s.stencilOp(Re,De,ge),Ce=Re,Q=De,J=ge)},setLocked:function(Re){z=Re},setClear:function(Re){le!==Re&&(s.clearStencil(Re),le=Re)},reset:function(){z=!1,te=null,j=null,ye=null,Me=null,Ce=null,Q=null,J=null,le=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,g=!1,m=null,y=null,A=null,M=null,T=null,w=null,x=null,b=new Ze(0,0,0),L=0,R=!1,F=null,B=null,H=null,D=null,k=null,P=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,_=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(_=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=_>=1):U.indexOf("OpenGL ES")!==-1&&(_=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=_>=2);let X=null,q={},oe=s.getParameter(s.SCISSOR_BOX),pe=s.getParameter(s.VIEWPORT),K=new wt().fromArray(oe),ce=new wt().fromArray(pe);function me(z,te,j,ye){let Me=new Uint8Array(4),Ce=s.createTexture();s.bindTexture(z,Ce),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Q=0;Q<j;Q++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(te,0,s.RGBA,1,1,ye,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(te+Q,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return Ce}let Oe={};Oe[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),Oe[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Oe[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ae(s.DEPTH_TEST),o.setFunc(Mr),Ne(!1),fe(Ou),Ae(s.CULL_FACE),se(Js);function Ae(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function xe(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function Ke(z,te){return f[z]!==te?(s.bindFramebuffer(z,te),f[z]=te,z===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=te),z===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=te),!0):!1}function Ee(z,te){let j=p,ye=!1;if(z){j=d.get(te),j===void 0&&(j=[],d.set(te,j));let Me=z.textures;if(j.length!==Me.length||j[0]!==s.COLOR_ATTACHMENT0){for(let Ce=0,Q=Me.length;Ce<Q;Ce++)j[Ce]=s.COLOR_ATTACHMENT0+Ce;j.length=Me.length,ye=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ye=!0);ye&&s.drawBuffers(j)}function ue(z){return v!==z?(s.useProgram(z),v=z,!0):!1}let $={[js]:s.FUNC_ADD,[bd]:s.FUNC_SUBTRACT,[Sd]:s.FUNC_REVERSE_SUBTRACT};$[Td]=s.MIN,$[wd]=s.MAX;let V={[Ed]:s.ZERO,[Rd]:s.ONE,[Cd]:s.SRC_COLOR,[ku]:s.SRC_ALPHA,[Ud]:s.SRC_ALPHA_SATURATE,[Nd]:s.DST_COLOR,[Id]:s.DST_ALPHA,[Pd]:s.ONE_MINUS_SRC_COLOR,[Hu]:s.ONE_MINUS_SRC_ALPHA,[Dd]:s.ONE_MINUS_DST_COLOR,[Ld]:s.ONE_MINUS_DST_ALPHA,[Fd]:s.CONSTANT_COLOR,[Od]:s.ONE_MINUS_CONSTANT_COLOR,[Bd]:s.CONSTANT_ALPHA,[zd]:s.ONE_MINUS_CONSTANT_ALPHA};function se(z,te,j,ye,Me,Ce,Q,J,le,Re){if(z===Js){g===!0&&(xe(s.BLEND),g=!1);return}if(g===!1&&(Ae(s.BLEND),g=!0),z!==Ad){if(z!==m||Re!==R){if((y!==js||T!==js)&&(s.blendEquation(s.FUNC_ADD),y=js,T=js),Re)switch(z){case Dr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Is:s.blendFunc(s.ONE,s.ONE);break;case Bu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:st("WebGLState: Invalid blending: ",z);break}else switch(z){case Dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bu:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",z);break}A=null,M=null,w=null,x=null,b.set(0,0,0),L=0,m=z,R=Re}return}Me=Me||te,Ce=Ce||j,Q=Q||ye,(te!==y||Me!==T)&&(s.blendEquationSeparate($[te],$[Me]),y=te,T=Me),(j!==A||ye!==M||Ce!==w||Q!==x)&&(s.blendFuncSeparate(V[j],V[ye],V[Ce],V[Q]),A=j,M=ye,w=Ce,x=Q),(J.equals(b)===!1||le!==L)&&(s.blendColor(J.r,J.g,J.b,le),b.copy(J),L=le),m=z,R=!1}function he(z,te){z.side===Gt?xe(s.CULL_FACE):Ae(s.CULL_FACE);let j=z.side===Fn;te&&(j=!j),Ne(j),z.blending===Dr&&z.transparent===!1?se(Js):se(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ye=z.stencilWrite;a.setTest(ye),ye&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ie(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Ae(s.SAMPLE_ALPHA_TO_COVERAGE):xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(z){F!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),F=z)}function fe(z){z!==vd?(Ae(s.CULL_FACE),z!==B&&(z===Ou?s.cullFace(s.BACK):z===yd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xe(s.CULL_FACE),B=z}function ze(z){z!==H&&(O&&s.lineWidth(z),H=z)}function Ie(z,te,j){z?(Ae(s.POLYGON_OFFSET_FILL),(D!==te||k!==j)&&(D=te,k=j,o.getReversed()&&(te=-te,j=-j),s.polygonOffset(te,j))):xe(s.POLYGON_OFFSET_FILL)}function Fe(z){z?Ae(s.SCISSOR_TEST):xe(s.SCISSOR_TEST)}function tt(z){z===void 0&&(z=s.TEXTURE0+P-1),X!==z&&(s.activeTexture(z),X=z)}function Ve(z,te,j){j===void 0&&(X===null?j=s.TEXTURE0+P-1:j=X);let ye=q[j];ye===void 0&&(ye={type:void 0,texture:void 0},q[j]=ye),(ye.type!==z||ye.texture!==te)&&(X!==j&&(s.activeTexture(j),X=j),s.bindTexture(z,te||Oe[z]),ye.type=z,ye.texture=te)}function I(){let z=q[X];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Pe(){try{s.compressedTexImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function Be(){try{s.compressedTexImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function ke(){try{s.texSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function ee(){try{s.texSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function We(){try{s.compressedTexSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function Se(){try{s.compressedTexSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function Xe(){try{s.texStorage2D(...arguments)}catch(z){st("WebGLState:",z)}}function C(){try{s.texStorage3D(...arguments)}catch(z){st("WebGLState:",z)}}function S(){try{s.texImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function W(){try{s.texImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function de(z){return h[z]!==void 0?h[z]:s.getParameter(z)}function ie(z,te){h[z]!==te&&(s.pixelStorei(z,te),h[z]=te)}function be(z){K.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),K.copy(z))}function Te(z){ce.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),ce.copy(z))}function re(z,te){let j=c.get(te);j===void 0&&(j=new WeakMap,c.set(te,j));let ye=j.get(z);ye===void 0&&(ye=s.getUniformBlockIndex(te,z.name),s.uniformBlockBinding(te,ye,ye),j.set(z,ye))}function ae(z,te,j){let Me=c.get(te).get(z);l[Me]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,Me,j),l[Me]=j)}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},X=null,q={},f={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,y=null,A=null,M=null,T=null,w=null,x=null,b=new Ze(0,0,0),L=0,R=!1,F=null,B=null,H=null,D=null,k=null,K.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ae,disable:xe,bindFramebuffer:Ke,drawBuffers:Ee,useProgram:ue,setBlending:se,setMaterial:he,setFlipSided:Ne,setCullFace:fe,setLineWidth:ze,setPolygonOffset:Ie,setScissorTest:Fe,activeTexture:tt,bindTexture:Ve,unbindTexture:I,compressedTexImage2D:Pe,compressedTexImage3D:Be,texImage2D:S,texImage3D:W,pixelStorei:ie,getParameter:de,updateUBOMapping:re,uniformBlockBinding:ae,texStorage2D:Xe,texStorage3D:C,texSubImage2D:ke,texSubImage3D:ee,compressedTexSubImage2D:We,compressedTexSubImage3D:Se,scissor:be,viewport:Te,reset:we}}function cM(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return g?new OffscreenCanvas(C,S):br("canvas")}function y(C,S,W){let de=1,ie=Xe(C);if((ie.width>W||ie.height>W)&&(de=W/Math.max(ie.width,ie.height)),de<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let be=Math.floor(de*ie.width),Te=Math.floor(de*ie.height);f===void 0&&(f=m(be,Te));let re=S?m(be,Te):f;return re.width=be,re.height=Te,re.getContext("2d").drawImage(C,0,0,be,Te),je("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+be+"x"+Te+")."),re}else return"data"in C&&je("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function A(C){return C.generateMipmaps}function M(C){s.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(C,S,W,de,ie,be=!1){if(C!==null){if(s[C]!==void 0)return s[C];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Te;de&&(Te=e.get("EXT_texture_norm16"),Te||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=S;if(S===s.RED&&(W===s.FLOAT&&(re=s.R32F),W===s.HALF_FLOAT&&(re=s.R16F),W===s.UNSIGNED_BYTE&&(re=s.R8),W===s.UNSIGNED_SHORT&&Te&&(re=Te.R16_EXT),W===s.SHORT&&Te&&(re=Te.R16_SNORM_EXT)),S===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(re=s.R8UI),W===s.UNSIGNED_SHORT&&(re=s.R16UI),W===s.UNSIGNED_INT&&(re=s.R32UI),W===s.BYTE&&(re=s.R8I),W===s.SHORT&&(re=s.R16I),W===s.INT&&(re=s.R32I)),S===s.RG&&(W===s.FLOAT&&(re=s.RG32F),W===s.HALF_FLOAT&&(re=s.RG16F),W===s.UNSIGNED_BYTE&&(re=s.RG8),W===s.UNSIGNED_SHORT&&Te&&(re=Te.RG16_EXT),W===s.SHORT&&Te&&(re=Te.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(re=s.RG8UI),W===s.UNSIGNED_SHORT&&(re=s.RG16UI),W===s.UNSIGNED_INT&&(re=s.RG32UI),W===s.BYTE&&(re=s.RG8I),W===s.SHORT&&(re=s.RG16I),W===s.INT&&(re=s.RG32I)),S===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(re=s.RGB8UI),W===s.UNSIGNED_SHORT&&(re=s.RGB16UI),W===s.UNSIGNED_INT&&(re=s.RGB32UI),W===s.BYTE&&(re=s.RGB8I),W===s.SHORT&&(re=s.RGB16I),W===s.INT&&(re=s.RGB32I)),S===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(re=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(re=s.RGBA16UI),W===s.UNSIGNED_INT&&(re=s.RGBA32UI),W===s.BYTE&&(re=s.RGBA8I),W===s.SHORT&&(re=s.RGBA16I),W===s.INT&&(re=s.RGBA32I)),S===s.RGB&&(W===s.UNSIGNED_SHORT&&Te&&(re=Te.RGB16_EXT),W===s.SHORT&&Te&&(re=Te.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(re=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(re=s.R11F_G11F_B10F)),S===s.RGBA){let ae=be?To:pt.getTransfer(ie);W===s.FLOAT&&(re=s.RGBA32F),W===s.HALF_FLOAT&&(re=s.RGBA16F),W===s.UNSIGNED_BYTE&&(re=ae===Ut?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&Te&&(re=Te.RGBA16_EXT),W===s.SHORT&&Te&&(re=Te.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(C,S){let W;return C?S===null||S===Ei||S===er?W=s.DEPTH24_STENCIL8:S===ei?W=s.DEPTH32F_STENCIL8:S===Or&&(W=s.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ei||S===er?W=s.DEPTH_COMPONENT24:S===ei?W=s.DEPTH_COMPONENT32F:S===Or&&(W=s.DEPTH_COMPONENT16),W}function b(C,S){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==nn&&C.minFilter!==Jt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function L(C){let S=new WeakRef(C);n.get(C).__ref=S,p.add(S),v.register(C,S,S)}function R(C){let S=n.get(C).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function F(C){H(C.target)}function B(C){D(C.target)}function H(C){C.removeEventListener("dispose",F),R(C),P(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function D(C){C.removeEventListener("dispose",B),R(C),_(C)}function k(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):H(S))}p.clear(),h.clear()}function P(C){let S=n.get(C);if(S.__webglInit===void 0)return;let W=C.source,de=d.get(W);if(de){let ie=de[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&O(C),Object.keys(de).length===0&&d.delete(W)}n.remove(C)}function O(C){let S=n.get(C);s.deleteTexture(S.__webglTexture);let W=C.source,de=d.get(W);delete de[S.__cacheKey],o.memory.textures--}function _(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&H(W),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let be=0;be<S.__webglFramebuffer[ie].length;be++)s.deleteFramebuffer(S.__webglFramebuffer[ie][be]);else s.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)s.deleteFramebuffer(S.__webglFramebuffer[ie]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let de=C.textures;for(let ie=0,be=de.length;ie<be;ie++){let Te=n.get(de[ie]);Te.__webglTexture&&(s.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(de[ie])}n.remove(C)}let U=0;function X(){U=0}function q(){return U}function oe(C){U=C}function pe(){let C=U;return C>=i.maxTextures&&je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,C}function K(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ce(C,S){let W=n.get(C);if(C.isVideoTexture&&We(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let de=C.image;if(de===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{he(W,C,S);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+S)}function me(C,S){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){he(W,C,S);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+S)}function Oe(C,S){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){he(W,C,S);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+S)}function Ae(C,S){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Ne(W,C,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+S)}let xe={[Di]:s.REPEAT,[ri]:s.CLAMP_TO_EDGE,[yi]:s.MIRRORED_REPEAT},Ke={[nn]:s.NEAREST,[Ul]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[Fr]:s.LINEAR_MIPMAP_NEAREST,[An]:s.LINEAR_MIPMAP_LINEAR},Ee={[Kd]:s.NEVER,[rh]:s.ALWAYS,[Jd]:s.LESS,[ih]:s.LEQUAL,[jd]:s.EQUAL,[sh]:s.GEQUAL,[Qd]:s.GREATER,[$d]:s.NOTEQUAL};function ue(C,S){if(S.type===ei&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Jt||S.magFilter===Fr||S.magFilter===$s||S.magFilter===An||S.minFilter===Jt||S.minFilter===Fr||S.minFilter===$s||S.minFilter===An)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,xe[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,xe[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,xe[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Ke[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Ke[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ee[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==$s&&S.minFilter!==An||S.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $(C,S){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",F),L(S));let de=S.source,ie=d.get(de);ie===void 0&&(ie={},d.set(de,ie));let be=K(S);if(be!==C.__cacheKey){ie[be]===void 0&&(ie[be]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[be].usedTimes++;let Te=ie[C.__cacheKey];Te!==void 0&&(ie[C.__cacheKey].usedTimes--,Te.usedTimes===0&&O(S)),C.__cacheKey=be,C.__webglTexture=ie[be].texture}return W}function V(C,S,W){return Math.floor(Math.floor(C/W)/S)}function se(C,S,W,de){let be=C.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,W,de,S.data);else{be.sort((z,te)=>z.start-te.start);let Te=0;for(let z=1;z<be.length;z++){let te=be[Te],j=be[z],ye=te.start+te.count,Me=V(j.start,S.width,4),Ce=V(te.start,S.width,4);j.start<=ye+1&&Me===Ce&&V(j.start+j.count-1,S.width,4)===Me?te.count=Math.max(te.count,j.start+j.count-te.start):(++Te,be[Te]=j)}be.length=Te+1;let re=t.getParameter(s.UNPACK_ROW_LENGTH),ae=t.getParameter(s.UNPACK_SKIP_PIXELS),we=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let z=0,te=be.length;z<te;z++){let j=be[z],ye=Math.floor(j.start/4),Me=Math.ceil(j.count/4),Ce=ye%S.width,Q=Math.floor(ye/S.width),J=Me,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(s.TEXTURE_2D,0,Ce,Q,J,le,W,de,S.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,re),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function he(C,S,W){let de=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(de=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(de=s.TEXTURE_3D);let ie=$(C,S),be=S.source;t.bindTexture(de,C.__webglTexture,s.TEXTURE0+W);let Te=n.get(be);if(be.version!==Te.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let le=pt.getPrimaries(pt.workingColorSpace),Re=S.colorSpace===fs?null:pt.getPrimaries(S.colorSpace),De=S.colorSpace===fs||le===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let ae=y(S.image,!1,i.maxTextureSize);ae=Se(S,ae);let we=r.convert(S.format,S.colorSpace),z=r.convert(S.type),te=w(S.internalFormat,we,z,S.normalized,S.colorSpace,S.isVideoTexture);ue(de,S);let j,ye=S.mipmaps,Me=S.isVideoTexture!==!0,Ce=Te.__version===void 0||ie===!0,Q=be.dataReady,J=b(S,ae);if(S.isDepthTexture)te=x(S.format===hs,S.type),Ce&&(Me?t.texStorage2D(s.TEXTURE_2D,1,te,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,te,ae.width,ae.height,0,we,z,null));else if(S.isDataTexture)if(ye.length>0){Me&&Ce&&t.texStorage2D(s.TEXTURE_2D,J,te,ye[0].width,ye[0].height);for(let le=0,Re=ye.length;le<Re;le++)j=ye[le],Me?Q&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,j.width,j.height,we,z,j.data):t.texImage2D(s.TEXTURE_2D,le,te,j.width,j.height,0,we,z,j.data);S.generateMipmaps=!1}else Me?(Ce&&t.texStorage2D(s.TEXTURE_2D,J,te,ae.width,ae.height),Q&&se(S,ae,we,z)):t.texImage2D(s.TEXTURE_2D,0,te,ae.width,ae.height,0,we,z,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Me&&Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,J,te,ye[0].width,ye[0].height,ae.depth);for(let le=0,Re=ye.length;le<Re;le++)if(j=ye[le],S.format!==ci)if(we!==null)if(Me){if(Q)if(S.layerUpdates.size>0){let De=gh(j.width,j.height,S.format,S.type);for(let ge of S.layerUpdates){let mt=j.data.subarray(ge*De/j.data.BYTES_PER_ELEMENT,(ge+1)*De/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,ge,j.width,j.height,1,we,mt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,ae.depth,we,j.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,te,j.width,j.height,ae.depth,0,j.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Q&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,ae.depth,we,z,j.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,te,j.width,j.height,ae.depth,0,we,z,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Me&&Ce&&t.texStorage2D(s.TEXTURE_2D,J,te,ye[0].width,ye[0].height);for(let le=0,Re=ye.length;le<Re;le++)j=ye[le],S.format!==ci?we!==null?Me?Q&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,j.width,j.height,we,j.data):t.compressedTexImage2D(s.TEXTURE_2D,le,te,j.width,j.height,0,j.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Q&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,j.width,j.height,we,z,j.data):t.texImage2D(s.TEXTURE_2D,le,te,j.width,j.height,0,we,z,j.data)}else if(S.isDataArrayTexture)if(Me){if(Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,J,te,ae.width,ae.height,ae.depth),Q)if(S.layerUpdates.size>0){let le=gh(ae.width,ae.height,S.format,S.type);for(let Re of S.layerUpdates){let De=ae.data.subarray(Re*le/ae.data.BYTES_PER_ELEMENT,(Re+1)*le/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Re,ae.width,ae.height,1,we,z,De)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,we,z,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,te,ae.width,ae.height,ae.depth,0,we,z,ae.data);else if(S.isData3DTexture)Me?(Ce&&t.texStorage3D(s.TEXTURE_3D,J,te,ae.width,ae.height,ae.depth),Q&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,we,z,ae.data)):t.texImage3D(s.TEXTURE_3D,0,te,ae.width,ae.height,ae.depth,0,we,z,ae.data);else if(S.isFramebufferTexture){if(Ce)if(Me)t.texStorage2D(s.TEXTURE_2D,J,te,ae.width,ae.height);else{let le=ae.width,Re=ae.height;for(let De=0;De<J;De++)t.texImage2D(s.TEXTURE_2D,De,te,le,Re,0,we,z,null),le>>=1,Re>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let le=s.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ae.parentNode!==le){le.appendChild(ae),h.add(S),le.onpaint=Re=>{let De=Re.changedElements;for(let ge of h)De.includes(ge.image)&&(ge.needsUpdate=!0)},le.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ae);else{let De=s.RGBA,ge=s.RGBA,mt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,De,ge,mt,ae)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Me&&Ce){let le=Xe(ye[0]);t.texStorage2D(s.TEXTURE_2D,J,te,le.width,le.height)}for(let le=0,Re=ye.length;le<Re;le++)j=ye[le],Me?Q&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,we,z,j):t.texImage2D(s.TEXTURE_2D,le,te,we,z,j);S.generateMipmaps=!1}else if(Me){if(Ce){let le=Xe(ae);t.texStorage2D(s.TEXTURE_2D,J,te,le.width,le.height)}Q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,z,ae)}else t.texImage2D(s.TEXTURE_2D,0,te,we,z,ae);A(S)&&S.mipmapsAutoUpdate===!0&&M(de),Te.__version=be.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ne(C,S,W){if(S.image.length!==6)return;let de=$(C,S),ie=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+W);let be=n.get(ie);if(ie.version!==be.__version||de===!0){t.activeTexture(s.TEXTURE0+W);let Te=pt.getPrimaries(pt.workingColorSpace),re=S.colorSpace===fs?null:pt.getPrimaries(S.colorSpace),ae=S.colorSpace===fs||Te===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let we=S.isCompressedTexture||S.image[0].isCompressedTexture,z=S.image[0]&&S.image[0].isDataTexture,te=[];for(let ge=0;ge<6;ge++)!we&&!z?te[ge]=y(S.image[ge],!0,i.maxCubemapSize):te[ge]=z?S.image[ge].image:S.image[ge],te[ge]=Se(S,te[ge]);let j=te[0],ye=r.convert(S.format,S.colorSpace),Me=r.convert(S.type),Ce=w(S.internalFormat,ye,Me,S.normalized,S.colorSpace),Q=S.isVideoTexture!==!0,J=be.__version===void 0||de===!0,le=ie.dataReady,Re=b(S,j);ue(s.TEXTURE_CUBE_MAP,S);let De;if(S.isDepthTexture){if(Ce=x(S.format===hs,S.type),J)if(Q)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ce,j.width,j.height);else for(let ge=0;ge<6;ge++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ce,j.width,j.height,0,ye,Me,null)}else if(we){Q&&J&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,Ce,j.width,j.height);for(let ge=0;ge<6;ge++){De=te[ge].mipmaps;for(let mt=0;mt<De.length;mt++){let Tt=De[mt];S.format!==ci?ye!==null?Q?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,mt,0,0,Tt.width,Tt.height,ye,Tt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,mt,Ce,Tt.width,Tt.height,0,Tt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,mt,0,0,Tt.width,Tt.height,ye,Me,Tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,mt,Ce,Tt.width,Tt.height,0,ye,Me,Tt.data)}}}else{if(De=S.mipmaps,Q&&J){De.length>0&&Re++;let ge=Xe(te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,Ce,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(z){Q?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,te[ge].width,te[ge].height,ye,Me,te[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ce,te[ge].width,te[ge].height,0,ye,Me,te[ge].data);for(let mt=0;mt<De.length;mt++){let zn=De[mt].image[ge].image;Q?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,mt+1,0,0,zn.width,zn.height,ye,Me,zn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,mt+1,Ce,zn.width,zn.height,0,ye,Me,zn.data)}}else{Q?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ye,Me,te[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ce,ye,Me,te[ge]);for(let mt=0;mt<De.length;mt++){let Tt=De[mt];Q?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,mt+1,0,0,ye,Me,Tt.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,mt+1,Ce,ye,Me,Tt.image[ge])}}}A(S)&&S.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),be.__version=ie.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function fe(C,S,W,de,ie,be){let Te=r.convert(W.format,W.colorSpace),re=r.convert(W.type),ae=w(W.internalFormat,Te,re,W.normalized,W.colorSpace),we=n.get(S),z=n.get(W);if(z.__renderTarget=S,!we.__hasExternalTextures){let te=Math.max(1,S.width>>be),j=Math.max(1,S.height>>be);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,be,ae,te,j,S.depth,0,Te,re,null):t.texImage2D(ie,be,ae,te,j,0,Te,re,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),ee(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,ie,z.__webglTexture,0,ke(S)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,de,ie,z.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(C,S,W){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let de=S.depthTexture,ie=de&&de.isDepthTexture?de.type:null,be=x(S.stencilBuffer,ie),Te=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ee(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke(S),be,S.width,S.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke(S),be,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,be,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,C)}else{let de=S.textures;for(let ie=0;ie<de.length;ie++){let be=de[ie],Te=r.convert(be.format,be.colorSpace),re=r.convert(be.type),ae=w(be.internalFormat,Te,re,be.normalized,be.colorSpace);ee(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke(S),ae,S.width,S.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke(S),ae,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ae,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(C,S,W){let de=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(S.depthTexture);ie.__renderTarget=S;let be=de?S.depthTexture.image[0]:S.depthTexture.image;(!ie.__webglTexture||be.width!==S.width||be.height!==S.height)&&(be.width=S.width,be.height=S.height,S.depthTexture.needsUpdate=!0),de?Ae(S.depthTexture,0):ce(S.depthTexture,0);let Te=ie.__webglTexture,re=ke(S),ae=de?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,we=S.depthTexture.format===hs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===ts)ee(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,ae,Te,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,we,ae,Te,0);else if(S.depthTexture.format===hs)ee(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,ae,Te,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,we,ae,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(C){let S=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let de=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),de){let ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,de.removeEventListener("dispose",ie)};de.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=de}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let de=0;de<6;de++)Ie(S.__webglFramebuffer[de],C,de);else C.texture.mipmaps.length>0?Ie(S.__webglFramebuffer[0],C,0):Ie(S.__webglFramebuffer,C,0);else if(W){S.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[de]),S.__webglDepthbuffer[de]===void 0)S.__webglDepthbuffer[de]=s.createRenderbuffer(),ze(S.__webglDepthbuffer[de],C,!1);else{let ie=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=S.__webglDepthbuffer[de];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,be)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ze(S.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,be)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(C,S,W){let de=n.get(C);S!==void 0&&fe(de.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Fe(C)}function Ve(C){let S=C.texture,W=n.get(C),de=n.get(S);C.addEventListener("dispose",B),L(C);let ie=C.textures,be=C.isWebGLCubeRenderTarget===!0,Te=ie.length>1;if(Te||(de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture()),de.__version=S.version,o.memory.textures++),be){W.__webglFramebuffer=[];for(let re=0;re<6;re++)if(S.mipmaps.length>0){W.__webglFramebuffer[re]=[];for(let ae=0;ae<S.mipmaps.length;ae++)W.__webglFramebuffer[re][ae]=s.createFramebuffer()}else W.__webglFramebuffer[re]=s.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let re=0;re<S.mipmaps.length;re++)W.__webglFramebuffer[re]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Te)for(let re=0,ae=ie.length;re<ae;re++){let we=n.get(ie[re]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&ee(C)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let re=0;re<ie.length;re++){let ae=ie[re];W.__webglColorRenderbuffer[re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[re]);let we=r.convert(ae.format,ae.colorSpace),z=r.convert(ae.type),te=w(ae.internalFormat,we,z,ae.normalized,ae.colorSpace,C.isXRRenderTarget===!0),j=ke(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,te,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,W.__webglColorRenderbuffer[re])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ze(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,de.__webglTexture),ue(s.TEXTURE_CUBE_MAP,S);for(let re=0;re<6;re++)if(S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)fe(W.__webglFramebuffer[re][ae],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else fe(W.__webglFramebuffer[re],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);A(S)?M(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let re=0,ae=ie.length;re<ae;re++){let we=ie[re],z=n.get(we),te=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,z.__webglTexture),ue(te,we),fe(W.__webglFramebuffer,C,we,s.COLOR_ATTACHMENT0+re,te,0),A(we)&&M(te)}t.unbindTexture()}else{let re=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(re,de.__webglTexture),ue(re,S),S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)fe(W.__webglFramebuffer[ae],C,S,s.COLOR_ATTACHMENT0,re,ae);else fe(W.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,re,0);A(S)?M(re):S.mipmaps.length>0&&s.texParameteri(re,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Fe(C)}function I(C){let S=C.textures;for(let W=0,de=S.length;W<de;W++){let ie=S[W];if(A(ie)&&ie.mipmapsAutoUpdate===!0){let be=T(C),Te=n.get(ie).__webglTexture;t.bindTexture(be,Te),M(be),t.unbindTexture()}}}let Pe=[];function Be(C){if(C.samples>0){if(ee(C)===!1){let S=C.textures,W=C.width,de=C.height,ie=s.COLOR_BUFFER_BIT,be=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(C),re=S.length>1;if(re)for(let we=0;we<S.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<S.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let z=n.get(S[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,z,0)}s.blitFramebuffer(0,0,W,de,0,0,W,de,ie,s.NEAREST),l===!0&&(Pe.length=0,Pe.push(s.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Pe.push(be),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),re)for(let we=0;we<S.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let z=n.get(S[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ke(C){return Math.min(i.maxSamples,C.samples)}function ee(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function We(C){let S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function Se(C,S){let W=C.colorSpace,de=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==yn&&W!==fs&&(pt.getTransfer(W)===Ut?(de!==ci||ie!==Xn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",W)),S}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=pe,this.resetTextureUnits=X,this.getTextureUnits=q,this.setTextureUnits=oe,this.setTexture2D=ce,this.setTexture2DArray=me,this.setTexture3D=Oe,this.setTextureCube=Ae,this.rebindTextures=tt,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ee,this.dispose=k}function uM(s,e){function t(n,i=fs){let r,o=pt.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===Ol)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return s.BYTE;if(n===ju)return s.SHORT;if(n===Or)return s.UNSIGNED_SHORT;if(n===Fl)return s.INT;if(n===Ei)return s.UNSIGNED_INT;if(n===ei)return s.FLOAT;if(n===ti)return s.HALF_FLOAT;if(n===eh)return s.ALPHA;if(n===th)return s.RGB;if(n===ci)return s.RGBA;if(n===ts)return s.DEPTH_COMPONENT;if(n===hs)return s.DEPTH_STENCIL;if(n===zl)return s.RED;if(n===kl)return s.RED_INTEGER;if(n===Hi)return s.RG;if(n===Hl)return s.RG_INTEGER;if(n===Gl)return s.RGBA_INTEGER;if(n===sa||n===ra||n===oa||n===aa)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===_l||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===la||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Yl)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return r.COMPRESSED_R11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===la)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===$l||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===uc||n===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===dc||n===pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===ca||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var hM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fM=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:hM,fragmentShader:fM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends Mi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new wh,m={},y=t.getContextAttributes(),A=null,M=null,T=[],w=[],x=new ve,b=null,L=null,R=new Zt;R.viewport=new wt;let F=new Zt;F.viewport=new wt;let B=[R,F],H=new Pl,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=T[K];return ce===void 0&&(ce=new Tr,T[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=T[K];return ce===void 0&&(ce=new Tr,T[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=T[K];return ce===void 0&&(ce=new Tr,T[K]=ce),ce.getHandSpace()};function P(K){let ce=w.indexOf(K.inputSource);if(ce===-1)return;let me=T[ce];me!==void 0&&(me.update(K.inputSource,K.frame,c||o),me.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",_);for(let K=0;K<T.length;K++){let ce=w[K];ce!==null&&(w[K]=null,T[K].disconnect(ce))}D=null,k=null,g.reset();for(let K in m)delete m[K];if(e.setRenderTarget(A),d=null,f=null,h=null,i=null,M=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(A=e.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",O),i.addEventListener("inputsourceschange",_),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Oe=null,Ae=null;y.depth&&(Ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?hs:ts,Oe=y.stencil?er:Ei);let xe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(xe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new un(f.textureWidth,f.textureHeight,{format:ci,type:Xn,depthTexture:new ss(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new un(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),pe.setContext(i),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function _(K){for(let ce=0;ce<K.removed.length;ce++){let me=K.removed[ce],Oe=w.indexOf(me);Oe>=0&&(w[Oe]=null,T[Oe].disconnect(me))}for(let ce=0;ce<K.added.length;ce++){let me=K.added[ce],Oe=w.indexOf(me);if(Oe===-1){for(let xe=0;xe<T.length;xe++)if(xe>=w.length){w.push(me),Oe=xe;break}else if(w[xe]===null){w[xe]=me,Oe=xe;break}if(Oe===-1)break}let Ae=T[Oe];Ae&&Ae.connect(me)}}function U(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ce=K.near,me=K.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(me=g.depthFar)),H.near=F.near=R.near=ce,H.far=F.far=R.far=me,(D!==H.near||k!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,k=H.far),H.layers.mask=K.layers.mask|6,R.layers.mask=H.layers.mask&-5,F.layers.mask=H.layers.mask&-3;let Oe=K.parent,Ae=H.cameras;U(H,Oe);for(let xe=0;xe<Ae.length;xe++)U(Ae[xe],Oe);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),X(K,H,Oe)};function X(K,ce,me){me===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ws*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(K){return m[K]};let q=null;function oe(K,ce){if(u=ce.getViewerPose(c||o),p=ce,u!==null){let me=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Oe=!1;me.length!==H.cameras.length&&(H.cameras.length=0,Oe=!0);for(let Ee=0;Ee<me.length;Ee++){let ue=me[Ee],$=null;if(d!==null)$=d.getViewport(ue);else{let se=h.getViewSubImage(f,ue);$=se.viewport,Ee===0&&(e.setRenderTargetTextures(M,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(M))}let V=B[Ee];V===void 0&&(V=new Zt,V.layers.enable(Ee),V.viewport=new wt,B[Ee]=V),V.matrix.fromArray(ue.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(ue.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set($.x,$.y,$.width,$.height),Ee===0&&(H.matrix.copy(V.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Oe===!0&&H.cameras.push(V)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Ee=h.getDepthInformation(me[0]);Ee&&Ee.isValid&&Ee.texture&&g.init(Ee,i.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Ee=0;Ee<me.length;Ee++){let ue=me[Ee].camera;if(ue){let $=m[ue];$||($=new zo,m[ue]=$);let V=h.getCameraImage(ue);$.sourceTexture=V}}}}for(let me=0;me<T.length;me++){let Oe=w[me],Ae=T[me];Oe!==null&&Ae!==void 0&&Ae.update(Oe,ce,c||o)}q&&q(K,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}let pe=new Np;pe.setAnimationLoop(oe),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}},dM=new it,Vp=new at;Vp.set(-1,0,0,0,1,0,0,0,1);function pM(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,dh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),A=y.envMap,M=y.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Vp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mM(s,e,t,n){let i={},r={};function o(y,A){let M=A.program;n.uniformBlockBinding(y,M,i[y.id])}function a(y,A){let M=i[y.id];M===void 0&&(p(y),M=l(y),i[y.id]=M,y.addEventListener("dispose",g));let T=A.program;n.updateUBOMapping(y,T);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let A=s.createBuffer(),M=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),A}function c(y){let A=i[y.id],M=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let w=0,x=M.length;w<x;w++){let b=M[w];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)u(b[L],w,L,T);else u(b,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,A,M,T){if(f(y,A,M,T)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let L=0;L<x.length;L++){let R=x[L],F=v(R,!0);h(R,y.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,y.__data)}}function h(y,A,M){typeof y=="number"||typeof y=="boolean"?A[M]=y:y.isMatrix3?(A[M]=y.elements[0],A[M+1]=y.elements[1],A[M+2]=y.elements[2],A[M+3]=0,A[M+4]=y.elements[3],A[M+5]=y.elements[4],A[M+6]=y.elements[5],A[M+7]=0,A[M+8]=y.elements[6],A[M+9]=y.elements[7],A[M+10]=y.elements[8],A[M+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-M),M):y.toArray(A,M)}function f(y,A,M,T){let w=y.value,x=A+"_"+M;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let b=T[x],L=!1;for(let R=0;R<w.length;R++)d(w[R],b,R)===!0&&(L=!0);return L}return d(w,T,x)}function d(y,A,M){if(A[M]===void 0)return typeof y=="number"||typeof y=="boolean"?A[M]=y:ArrayBuffer.isView(y)?A[M]=y.slice():A[M]=y.clone(),!0;{let T=A[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return A[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let A=y.uniforms,M=0,T=16;for(let x=0,b=A.length;x<b;x++){let L=Array.isArray(A[x])?A[x]:[A[x]];for(let R=0,F=L.length;R<F;R++){let B=L[R],H=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(A[x])||Array.isArray(B.value),k=M;for(let O=0,_=H.length;O<_;O++){let U=H[O],X=v(U,D),q=M%T,oe=q%X.boundary,pe=q+oe;M+=oe,pe!==0&&T-pe<X.storage&&(M+=T-pe),O===0&&(k=M),M+=X.storage}let P=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new P((M-k)/Float32Array.BYTES_PER_ELEMENT),B.__offset=k}}let w=M%T;return w>0&&(M+=T-w),y.__size=M,y.__cache={},this}function v(y,A){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):je("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let A=y.target;A.removeEventListener("dispose",g),s.deleteBuffer(i[A.id]),delete i[A.id],delete r[A.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:m}}var gM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function xM(){return Gi===null&&(Gi=new Ui(gM,16,16,Hi,ti),Gi.name="DFG_LUT",Gi.minFilter=Jt,Gi.magFilter=Jt,Gi.wrapS=ri,Gi.wrapT=ri,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var kr=class{constructor(e={}){let{canvas:t=ep(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Xn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,g=new Set([Gl,Hl,kl]),m=new Set([Xn,Ei,Or,er,Ol,Bl]),y=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,w=null,x=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,B=null,H=null,D=null,k=null;this._outputColorSpace=ct;let P=0,O=0,_=null,U=-1,X=null,q=new wt,oe=new wt,pe=null,K=new Ze(0),ce=0,me=t.width,Oe=t.height,Ae=1,xe=null,Ke=null,Ee=new wt(0,0,me,Oe),ue=new wt(0,0,me,Oe),$=!1,V=new Es,se=new dl,he=!1,Ne=!1,fe=new it,ze=new N,Ie=new wt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function Ve(){return _===null?Ae:1}let I=n;function Pe(E,G){return t.getContext(E,G)}let Be,ke,ee,We,Se,Xe,C,S,W,de,ie,be,Te,re,ae,we,z,te,j,ye,Me,Ce,Q;try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ge,!1),I===null){let G="webgl2";if(I=Pe(G,E),I===null)throw Pe(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}J()}catch(E){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),st("WebGLRenderer: "+E.message),E}function J(){Be=new Cy(I),Be.init(),Me=new uM(I,Be),ke=new xy(I,Be,e,Me),ee=new lM(I,Be),ke.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),H=I.createFramebuffer(),D=I.createFramebuffer(),k=I.createFramebuffer(),We=new Ly(I),Se=new Z1,Xe=new cM(I,Be,ee,Se,ke,Me,We),C=new Ry(R),S=new Dg(I),Ce=new my(I,S),W=new Py(I,S,We,Ce),de=new Dy(I,W,S,Ce,We),te=new Ny(I,ke,Xe),ae=new vy(Se),ie=new Y1(R,C,Be,ke,Ce,ae),be=new pM(R,Se),Te=new J1,re=new nM(Be),z=new py(R,C,ee,de,p,l),we=new aM(R,de,ke),Q=new mM(I,We,ke,ee),j=new gy(I,Be,We),ye=new Iy(I,Be,We),We.programs=ie.programs,R.capabilities=ke,R.extensions=Be,R.properties=Se,R.renderLists=Te,R.shadowMap=we,R.state=ee,R.info=We}v!==Xn&&(L=new Fy(v,t.width,t.height,a,i,r));let le=new Eh(R,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(E){E!==void 0&&(Ae=E,this.setSize(me,Oe,!1))},this.getSize=function(E){return E.set(me,Oe)},this.setSize=function(E,G,ne=!0){if(le.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}me=E,Oe=G,t.width=Math.floor(E*Ae),t.height=Math.floor(G*Ae),ne===!0&&(t.style.width=E+"px",t.style.height=G+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(me*Ae,Oe*Ae).floor()},this.setDrawingBufferSize=function(E,G,ne){me=E,Oe=G,Ae=ne,t.width=Math.floor(E*ne),t.height=Math.floor(G*ne),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(v===Xn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(q)},this.getViewport=function(E){return E.copy(Ee)},this.setViewport=function(E,G,ne,Z){E.isVector4?Ee.set(E.x,E.y,E.z,E.w):Ee.set(E,G,ne,Z),ee.viewport(q.copy(Ee).multiplyScalar(Ve()).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,G,ne,Z){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,G,ne,Z),ee.scissor(oe.copy(ue).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(E){ee.setScissorTest($=E)},this.setOpaqueSort=function(E){xe=E},this.setTransparentSort=function(E){Ke=E},this.getClearColor=function(E){return E.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,ne=!0){let Z=0;if(E){let Y=!1;if(_!==null){let Ue=_.texture.format;Y=g.has(Ue)}if(Y){let Ue=_.texture.type,_e=m.has(Ue),Le=z.getClearColor(),He=z.getClearAlpha(),Je=Le.r,ot=Le.g,ht=Le.b;_e?(y[0]=Je,y[1]=ot,y[2]=ht,y[3]=He,I.clearBufferuiv(I.COLOR,0,y)):(A[0]=Je,A[1]=ot,A[2]=ht,A[3]=He,I.clearBufferiv(I.COLOR,0,A))}else Z|=I.COLOR_BUFFER_BIT}G&&(Z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),z.dispose(),Te.dispose(),re.dispose(),Xe.dispose(),Se.dispose(),C.dispose(),de.dispose(),W.dispose(),Ce.dispose(),Q.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",bn),le.removeEventListener("sessionend",qt),Vt.stop()};function Re(E){E.preventDefault(),wo("WebGLRenderer: Context Lost."),F=!0}function De(){wo("WebGLRenderer: Context Restored."),F=!1;let E=We.autoReset,G=we.enabled,ne=we.autoUpdate,Z=we.needsUpdate,Y=we.type;J(),We.autoReset=E,we.enabled=G,we.autoUpdate=ne,we.needsUpdate=Z,we.type=Y}function ge(E){st("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function mt(E){let G=E.target;G.removeEventListener("dispose",mt),Tt(G)}function Tt(E){zn(E),Se.remove(E)}function zn(E){let G=Se.get(E).programs;G!==void 0&&(G.forEach(function(ne){ie.releaseProgram(ne)}),E.isShaderMaterial&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,ne,Z,Y,Ue){G===null&&(G=Fe);let _e=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Le=no(E,G,ne,Z,Y);ee.setMaterial(Z,_e);let He=ne.index,Je=1;if(Z.wireframe===!0){if(He=W.getWireframeAttribute(ne),He===void 0)return;Je=2}let ot=ne.drawRange,ht=ne.attributes.position,qe=ot.start*Je,vt=(ot.start+ot.count)*Je;Ue!==null&&(qe=Math.max(qe,Ue.start*Je),vt=Math.min(vt,(Ue.start+Ue.count)*Je)),He!==null?(qe=Math.max(qe,0),vt=Math.min(vt,He.count)):ht!=null&&(qe=Math.max(qe,0),vt=Math.min(vt,ht.count));let Ot=vt-qe;if(Ot<0||Ot===1/0)return;Ce.setup(Y,Z,Le,ne,He);let Rt,Ct=j;if(He!==null&&(Rt=S.get(He),Ct=ye,Ct.setIndex(Rt)),Y.isMesh)Z.wireframe===!0?(ee.setLineWidth(Z.wireframeLinewidth*Ve()),Ct.setMode(I.LINES)):Ct.setMode(I.TRIANGLES);else if(Y.isLine){let cn=Z.linewidth;cn===void 0&&(cn=1),ee.setLineWidth(cn*Ve()),Y.isLineSegments?Ct.setMode(I.LINES):Y.isLineLoop?Ct.setMode(I.LINE_LOOP):Ct.setMode(I.LINE_STRIP)}else Y.isPoints?Ct.setMode(I.POINTS):Y.isSprite&&Ct.setMode(I.TRIANGLES);if(Y.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let cn=Y._multiDrawStarts,Ye=Y._multiDrawCounts,Qt=Y._multiDrawCount,Pt=He?S.get(He).bytesPerElement:1,Yi=Se.get(Z).currentProgram.getUniforms();for(let on=0;on<Qt;on++)Yi.setValue(I,"_gl_DrawID",on),Ct.render(cn[on]/Pt,Ye[on])}else if(Y.isInstancedMesh)Ct.renderInstances(qe,Ot,Y.count);else if(ne.isInstancedBufferGeometry){let cn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ye=Math.min(ne.instanceCount,cn);Ct.renderInstances(qe,Ot,Ye)}else Ct.render(qe,Ot)};function Xi(E,G,ne,Z){B!==null&&E.isNodeMaterial&&B.setObject(Z,E),he===!0&&ae.setState(E,ne,!1),E.transparent===!0&&E.side===Gt&&E.forceSinglePass===!1?(E.side=Fn,E.needsUpdate=!0,ps(E,G,Z),E.side=zi,E.needsUpdate=!0,ps(E,G,Z),E.side=Gt):ps(E,G,Z)}this.compile=function(E,G,ne=null){ne===null&&(ne=E),B!==null&&B.renderStart(E,G,ne),w=re.get(ne),w.init(G),b.push(w),ne.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),E!==ne&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Ne=this.localClippingEnabled,he=ae.init(this.clippingPlanes,Ne),he===!0&&ae.setGlobalState(this.clippingPlanes,G),B!==null&&we.render(w.state.shadowsArray,ne,G);let Z=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ue=Y.material;if(Ue)if(Array.isArray(Ue))for(let _e=0;_e<Ue.length;_e++){let Le=Ue[_e];Xi(Le,ne,G,Y),Z.add(Le)}else Xi(Ue,ne,G,Y),Z.add(Ue)}),w=b.pop(),B!==null&&B.renderEnd(),Z},this.compileAsync=function(E,G,ne=null){let Z=this.compile(E,G,ne);return new Promise(Y=>{function Ue(){if(Z.forEach(function(_e){let He=Se.get(_e).currentProgram;(He===void 0||He.isReady())&&Z.delete(_e)}),Z.size===0){Y(E);return}setTimeout(Ue,10)}Be.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let kt=null;function vn(E){kt&&kt(E)}function bn(){Vt.stop()}function qt(){Vt.start()}let Vt=new Np;Vt.setAnimationLoop(vn),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(E){kt=E,le.setAnimationLoop(E),E===null?Vt.stop():Vt.start()},le.addEventListener("sessionstart",bn),le.addEventListener("sessionend",qt),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(E,G);let ne=le.enabled===!0&&le.isPresenting===!0,Z=L!==null&&(_===null||ne)&&L.begin(R,_);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(G),G=le.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,G,_),w=re.get(E,b.length),w.init(G),w.state.textureUnits=Xe.getTextureUnits(),b.push(w),fe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?se.setFromArrayCamera(G):V.setFromProjectionMatrix(fe,oi,G.reversedDepth),Ne=this.localClippingEnabled,he=ae.init(this.clippingPlanes,Ne),T=Te.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let _e=R.xr.getDepthSensingMesh();_e!==null&&dn(_e,G,-1/0,R.sortObjects)}dn(E,G,0,R.sortObjects),T.finish(),B!==null&&B.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(xe,Ke),tt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,tt&&z.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),he===!0&&ae.beginShadows();let Y=w.state.shadowsArray;if(we.render(Y,E,G),he===!0&&ae.endShadows(),(Z&&L.hasRenderPass())===!1){let _e=T.opaque,Le=T.transmissive;if(w.setupLights(),G.isArrayCamera){let He=G.cameras;if(Le.length>0)for(let Je=0,ot=He.length;Je<ot;Je++){let ht=He[Je];ni(_e,Le,E,ht)}tt&&z.render(E);for(let Je=0,ot=He.length;Je<ot;Je++){let ht=He[Je];ds(T,E,ht,ht.viewport)}}else Le.length>0&&ni(_e,Le,E,G),tt&&z.render(E),ds(T,E,G)}_!==null&&O===0&&(Xe.updateMultisampleRenderTarget(_),Xe.updateRenderTargetMipmap(_)),Z&&L.end(R),E.isScene===!0&&E.onAfterRender(R,E,G),Ce.resetDefaultState(),U=-1,X=null,b.pop(),b.length>0?(w=b[b.length-1],Xe.setTextureUnits(w.state.textureUnits),he===!0&&ae.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,B!==null&&B.renderEnd()};function dn(E,G,ne,Z){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)ne=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let _e=G.isArrayCamera?se:V;if(!E.frustumCulled||E.intersectsFrustum(_e)){Z&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);let Le=de.update(E),He=E.material;He.visible&&T.push(E,Le,He,ne,Ie.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let _e=G.isArrayCamera?se:V;if(!E.frustumCulled||E.intersectsFrustum(_e)){let Le=de.update(E),He=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ie.copy(Le.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(He)){let Je=Le.groups;for(let ot=0,ht=Je.length;ot<ht;ot++){let qe=Je[ot],vt=He[qe.materialIndex];vt&&vt.visible&&T.push(E,Le,vt,ne,Ie.z,qe,G)}}else He.visible&&T.push(E,Le,He,ne,Ie.z,null,G)}}}let Ue=E.children;for(let _e=0,Le=Ue.length;_e<Le;_e++)dn(Ue[_e],G,ne,Z)}function ds(E,G,ne,Z){let{opaque:Y,transmissive:Ue,transparent:_e}=E;w.setupLightsView(ne),he===!0&&ae.setGlobalState(R.clippingPlanes,ne),Z&&ee.viewport(q.copy(Z)),Y.length>0&&Us(Y,G,ne),Ue.length>0&&Us(Ue,G,ne),_e.length>0&&Us(_e,G,ne),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function ni(E,G,ne,Z){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let qe=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new un(1,1,{generateMipmaps:!0,type:qe?ti:Xn,minFilter:An,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Ue=w.state.transmissionRenderTarget[Z.id],_e=Z.viewport||q;Ue.setSize(_e.z*R.transmissionResolutionScale,_e.w*R.transmissionResolutionScale);let Le=R.getRenderTarget(),He=R.getActiveCubeFace(),Je=R.getActiveMipmapLevel();R.setRenderTarget(Ue),R.getClearColor(K),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),tt&&z.render(ne);let ot=R.toneMapping;R.toneMapping=ki;let ht=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),he===!0&&ae.setGlobalState(R.clippingPlanes,Z),Us(E,ne,Z),Xe.updateMultisampleRenderTarget(Ue),Xe.updateRenderTargetMipmap(Ue),Be.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let vt=0,Ot=G.length;vt<Ot;vt++){let Rt=G[vt],{object:Ct,geometry:cn,material:Ye,group:Qt}=Rt;if(Ye.side===Gt&&Ct.layers.test(Z.layers)){let Pt=Ye.side;Ye.side=Fn,Ye.needsUpdate=!0,In(Ct,ne,Z,cn,Ye,Qt),Ye.side=Pt,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(Xe.updateMultisampleRenderTarget(Ue),Xe.updateRenderTargetMipmap(Ue))}R.setRenderTarget(Le,He,Je),R.setClearColor(K,ce),ht!==void 0&&(Z.viewport=ht),R.toneMapping=ot}function Us(E,G,ne){let Z=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,Ue=E.length;Y<Ue;Y++){let _e=E[Y],{object:Le,geometry:He,group:Je}=_e,ot=_e.material;ot.allowOverride===!0&&Z!==null&&(ot=Z),Le.layers.test(ne.layers)&&In(Le,G,ne,He,ot,Je)}}function In(E,G,ne,Z,Y,Ue){B!==null&&Y.isNodeMaterial&&B.setObject(E,Y),E.onBeforeRender(R,G,ne,Z,Y,Ue),E.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(R,G,ne,Z,E,Ue),Y.transparent===!0&&Y.side===Gt&&Y.forceSinglePass===!1?(Y.side=Fn,Y.needsUpdate=!0,R.renderBufferDirect(ne,G,Z,Y,E,Ue),Y.side=zi,Y.needsUpdate=!0,R.renderBufferDirect(ne,G,Z,Y,E,Ue),Y.side=Gt):R.renderBufferDirect(ne,G,Z,Y,E,Ue),E.onAfterRender(R,G,ne,Z,Y,Ue)}function qi(E){let G=0;for(let ne of E)ne.texture!==null&&G++;return G}function ps(E,G,ne){G.isScene!==!0&&(G=Fe);let Z=Se.get(E),Y=w.state.lights,Ue=w.state.shadowsArray,_e=Y.state.version,Le=ie.getParameters(E,Y.state,Ue,G,ne,w.state.lightProbeGridArray),He=ie.getProgramCacheKey(Le),Je=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let ot=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=C.get(E.envMap||Z.environment,ot),Z.envMapRotation=Z.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Je===void 0&&(E.addEventListener("dispose",mt),Je=new Map,Z.programs=Je,Z.programVariants=new Map);let ht=Je.get(He);if(ht!==void 0){if(Z.currentProgram===ht&&Z.lightsStateVersion===_e)return to(E,Le),ht}else Le.uniforms=ie.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,ne,Le),E.onBeforeCompile(Le,R),ht=ie.acquireProgram(Le,He),Je.set(He,ht),Z.uniforms=Le.uniforms;let qe=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qe.clippingPlanes=ae.uniform),to(E,Le),Z.needsLights=ba(E),Z.lightsStateVersion=_e,Z.needsLights&&(qe.ambientLightColor.value=Y.state.ambient,qe.lightProbe.value=Y.state.probe,qe.sunLights.value=Y.state.sun,qe.sunLightShadows.value=Y.state.sunShadow,qe.directionalLights.value=Y.state.directional,qe.directionalLightShadows.value=Y.state.directionalShadow,qe.spotLights.value=Y.state.spot,qe.spotLightShadows.value=Y.state.spotShadow,qe.rectAreaLights.value=Y.state.rectArea,qe.ltc_1.value=Y.state.rectAreaLTC1,qe.ltc_2.value=Y.state.rectAreaLTC2,qe.pointLights.value=Y.state.point,qe.pointLightShadows.value=Y.state.pointShadow,qe.hemisphereLights.value=Y.state.hemi,qe.sunShadowMatrix.value=Y.state.sunShadowMatrix,qe.sunShadowCascade.value=Y.state.sunShadowCascade,qe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,qe.spotLightMatrix.value=Y.state.spotLightMatrix,qe.spotLightMap.value=Y.state.spotLightMap,qe.pointShadowMatrix.value=Y.state.pointShadowMatrix),Z.numLightProbeGrids=qi(w.state.lightProbeGridArray),Z.currentProgram=ht,Z.uniformsList=null,ht}function Ma(E,G,ne,Z,Y){let Ue=Se.get(E),_e=Ue.currentProgram.id+","+Z+","+Y,Le=Ue.programVariants.get(_e);return Le===void 0?(Le=ps(E,G,ne),Ue.programVariants.set(_e,Le)):(Ue.currentProgram=Le,Ue.uniformsList=null,Ue.outputColorSpace=Z,Ue.toneMapping=Y),Le}function Ln(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=zr.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function to(E,G){let ne=Se.get(E);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function no(E,G,ne,Z,Y){G.isScene!==!0&&(G=Fe),Xe.resetTextureUnits();let Ue=G.fog,_e=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Le=_===null?R.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:pt.workingColorSpace,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Je=C.get(Z.envMap||_e,He),ot=Z.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ht=!!ne.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),qe=!!ne.morphAttributes.position,vt=!!ne.morphAttributes.normal,Ot=!!ne.morphAttributes.color,Rt=ki;Z.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Rt=R.toneMapping);let Ct=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,cn=Ct!==void 0?Ct.length:0,Ye=Se.get(Z),Qt=w.state.lights;if(he===!0&&(Ne===!0||E!==X)){let Nt=E===X&&Z.id===U;ae.setState(Z,E,Nt)}let Pt=!1,Yi=!1;Z.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Qt.state.version||Y.isBatchedMesh&&Ye.batching===!1||!Y.isBatchedMesh&&Ye.batching===!0||Y.isBatchedMesh&&Ye.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ye.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ye.instancing===!1||!Y.isInstancedMesh&&Ye.instancing===!0||Y.isSkinnedMesh&&Ye.skinning===!1||!Y.isSkinnedMesh&&Ye.skinning===!0||Y.isInstancedMesh&&Ye.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ye.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ye.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ye.instancingMorph===!1&&Y.morphTexture!==null||Ye.envMap!==Je||Z.fog===!0&&Ye.fog!==Ue||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ae.numPlanes||Ye.numIntersection!==ae.numIntersection)||Ye.vertexAlphas!==ot||Ye.vertexTangents!==ht||Ye.morphTargets!==qe||Ye.morphNormals!==vt||Ye.morphColors!==Ot||Ye.morphTargetsCount!==cn||Ye.numLightProbeGrids!==qi(w.state.lightProbeGridArray)?Pt=!0:(Ye.outputColorSpace!==Le||Ye.toneMapping!==Rt)&&(Yi=!0):(Pt=!0,Ye.__version=Z.version);let on=Ye.currentProgram;(Pt===!0||Yi===!0)&&(on=Yi===!0?Ma(Z,G,Y,Le,Rt):ps(Z,G,Y),B&&Z.isNodeMaterial&&B.onUpdateProgram(Z,on,Ye));let ms=!1,di=!1,pi=!1,bt=on.getUniforms(),$t=Ye.uniforms;if(ee.useProgram(on.program)&&(ms=!0,di=!0,pi=!0),Z.id!==U&&(U=Z.id,di=!0),ms||X!==E){ee.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),bt.setValue(I,"projectionMatrix",E.projectionMatrix),bt.setValue(I,"viewMatrix",E.matrixWorldInverse);let Dt=bt.map.cameraPosition;Dt!==void 0&&Dt.setValue(I,ze.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&bt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&bt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,di=!0,pi=!0)}if(Ye.needsLights&&(Qt.state.sunShadowMap.length>0&&bt.setValue(I,"sunShadowMap",Qt.state.sunShadowMap,Xe),Qt.state.directionalShadowMap.length>0&&bt.setValue(I,"directionalShadowMap",Qt.state.directionalShadowMap,Xe),Qt.state.spotShadowMap.length>0&&bt.setValue(I,"spotShadowMap",Qt.state.spotShadowMap,Xe),Qt.state.pointShadowMap.length>0&&bt.setValue(I,"pointShadowMap",Qt.state.pointShadowMap,Xe)),Y.isSkinnedMesh){bt.setOptional(I,Y,"bindMatrix"),bt.setOptional(I,Y,"bindMatrixInverse");let Nt=Y.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),bt.setValue(I,"boneTexture",Nt.boneTexture,Xe))}Y.isBatchedMesh&&(bt.setOptional(I,Y,"batchingTexture"),bt.setValue(I,"batchingTexture",Y._matricesTexture,Xe),bt.setOptional(I,Y,"batchingIdTexture"),bt.setValue(I,"batchingIdTexture",Y._indirectTexture,Xe),bt.setOptional(I,Y,"batchingColorTexture"),Y._colorsTexture!==null&&bt.setValue(I,"batchingColorTexture",Y._colorsTexture,Xe));let kn=ne.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&te.update(Y,ne,on),(di||Ye.receiveShadow!==Y.receiveShadow)&&(Ye.receiveShadow=Y.receiveShadow,bt.setValue(I,"receiveShadow",Y.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&($t.envMapIntensity.value=G.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=xM()),di){if(bt.setValue(I,"toneMappingExposure",R.toneMappingExposure),Ye.needsLights&&Aa($t,pi),Ue&&Z.fog===!0&&be.refreshFogUniforms($t,Ue),be.refreshMaterialUniforms($t,Z,Ae,Oe,w.state.transmissionRenderTarget[E.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Nt=M,Dt=0;for(let mi of w.state.lightProbeGridArray)mi.texture!==null&&(Nt.textures[Dt]=mi.texture,Nt.min[Dt]=mi.boundingBox.min,Nt.max[Dt]=mi.boundingBox.max,Nt.resolution[Dt]=mi.resolution,Dt++);for(let mi in Nt)Nt[mi].length=Dt;$t.probesSH.value=Nt.textures,$t.probesMin.value=Nt.min,$t.probesMax.value=Nt.max,$t.probesResolution.value=Nt.resolution}zr.upload(I,Ln(Ye),$t,Xe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(zr.upload(I,Ln(Ye),$t,Xe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&bt.setValue(I,"center",Y.center),bt.setValue(I,"modelViewMatrix",Y.modelViewMatrix),bt.setValue(I,"normalMatrix",Y.normalMatrix),bt.setValue(I,"modelMatrix",Y.matrixWorld),Z.uniformsGroups!==void 0){let Nt=Z.uniformsGroups;for(let Dt=0,mi=Nt.length;Dt<mi;Dt++){let Sa=Nt[Dt];Q.update(Sa,on),Q.bind(Sa,on)}}return on}function Aa(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function ba(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(E,G,ne){let Z=Se.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Se.get(E.texture).__webglTexture=G,Se.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ne,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let ne=Se.get(E);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,ne=0){_=E,P=G,O=ne;let Z=null,Y=!1,Ue=!1;if(E){let Le=Se.get(E);if(Le.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(I.FRAMEBUFFER,Le.__webglFramebuffer),q.copy(E.viewport),oe.copy(E.scissor),pe=E.scissorTest,ee.viewport(q),ee.scissor(oe),ee.setScissorTest(pe),U=-1;return}else if(Le.__webglFramebuffer===void 0)Xe.setupRenderTarget(E);else if(Le.__hasExternalTextures)Xe.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ot=E.depthTexture;if(Le.__boundDepthTexture!==ot){if(ot!==null&&Se.has(ot)&&(E.width!==ot.image.width||E.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(E)}}let He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ue=!0);let Je=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[G])?Z=Je[G][ne]:Z=Je[G],Y=!0):E.samples>0&&Xe.useMultisampledRTT(E)===!1?Z=Se.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?Z=Je[ne]:Z=Je,q.copy(E.viewport),oe.copy(E.scissor),pe=E.scissorTest}else q.copy(Ee).multiplyScalar(Ae).floor(),oe.copy(ue).multiplyScalar(Ae).floor(),pe=$;if(ne!==0&&(Z=H),ee.bindFramebuffer(I.FRAMEBUFFER,Z)&&ee.drawBuffers(E,Z),ee.viewport(q),ee.scissor(oe),ee.setScissorTest(pe),Y){let Le=Se.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,ne)}else if(Ue){let Le=G;for(let He=0;He<E.textures.length;He++){let Je=Se.get(E.textures[He]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+He,Je.__webglTexture,ne,Le)}}else if(E!==null&&ne!==0){let Le=Se.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Le.__webglTexture,ne)}U=-1};function io(E){let G=Se.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=ke.textureFormatReadable(E.format),G.__typeReadable=ke.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,ne,Z,Y,Ue,_e,Le=0){if(!(E&&E.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(He=He[_e],Array.isArray(He)&&(He=He[0])),He){ee.bindFramebuffer(I.FRAMEBUFFER,He);try{let Je=E.textures[Le],ot=Je.format,ht=Je.type;E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le);let qe=io(Je);if(qe.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Z&&ne>=0&&ne<=E.height-Y&&I.readPixels(G,ne,Z,Y,Me.convert(ot),Me.convert(ht),Ue)}finally{let Je=_!==null?Se.get(_).__webglFramebuffer:null;ee.bindFramebuffer(I.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(E,G,ne,Z,Y,Ue,_e,Le=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(He=He[_e],Array.isArray(He)&&(He=He[0])),He)if(G>=0&&G<=E.width-Z&&ne>=0&&ne<=E.height-Y){ee.bindFramebuffer(I.FRAMEBUFFER,He);let Je=E.textures[Le],ot=Je.format,ht=Je.type;E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le);let qe=io(Je);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,vt),I.bufferData(I.PIXEL_PACK_BUFFER,Ue.byteLength,I.STREAM_READ),I.readPixels(G,ne,Z,Y,Me.convert(ot),Me.convert(ht),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Ot=_!==null?Se.get(_).__webglFramebuffer:null;ee.bindFramebuffer(I.FRAMEBUFFER,Ot);let Rt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await np(I,Rt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,vt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ue),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(vt),I.deleteSync(Rt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,ne=0){let Z=Math.pow(2,-ne),Y=Math.floor(E.image.width*Z),Ue=Math.floor(E.image.height*Z),_e=G!==null?G.x:0,Le=G!==null?G.y:0;Xe.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,ne,0,0,_e,Le,Y,Ue),ee.unbindTexture()},this.copyTextureToTexture=function(E,G,ne=null,Z=null,Y=0,Ue=0){let _e,Le,He,Je,ot,ht,qe,vt,Ot,Rt=E.isCompressedTexture?E.mipmaps[Ue]:E.image;if(ne!==null)_e=ne.max.x-ne.min.x,Le=ne.max.y-ne.min.y,He=ne.isBox3?ne.max.z-ne.min.z:1,Je=ne.min.x,ot=ne.min.y,ht=ne.isBox3?ne.min.z:0;else{let bt=Math.pow(2,-Y);_e=Math.floor(Rt.width*bt),Le=Math.floor(Rt.height*bt),E.isDataArrayTexture?He=Rt.depth:E.isData3DTexture?He=Math.floor(Rt.depth*bt):He=1,Je=0,ot=0,ht=0}Z!==null?(qe=Z.x,vt=Z.y,Ot=Z.z):(qe=0,vt=0,Ot=0);let Ct=Me.convert(G.format),cn=Me.convert(G.type),Ye;G.isData3DTexture?(Xe.setTexture3D(G,0),Ye=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Xe.setTexture2DArray(G,0),Ye=I.TEXTURE_2D_ARRAY):(Xe.setTexture2D(G,0),Ye=I.TEXTURE_2D),ee.activeTexture(I.TEXTURE0),ee.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),ee.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ee.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let Qt=ee.getParameter(I.UNPACK_ROW_LENGTH),Pt=ee.getParameter(I.UNPACK_IMAGE_HEIGHT),Yi=ee.getParameter(I.UNPACK_SKIP_PIXELS),on=ee.getParameter(I.UNPACK_SKIP_ROWS),ms=ee.getParameter(I.UNPACK_SKIP_IMAGES);ee.pixelStorei(I.UNPACK_ROW_LENGTH,Rt.width),ee.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Rt.height),ee.pixelStorei(I.UNPACK_SKIP_PIXELS,Je),ee.pixelStorei(I.UNPACK_SKIP_ROWS,ot),ee.pixelStorei(I.UNPACK_SKIP_IMAGES,ht);let di=E.isDataArrayTexture||E.isData3DTexture,pi=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let bt=Se.get(E),$t=Se.get(G),kn=Se.get(bt.__renderTarget),Nt=Se.get($t.__renderTarget);ee.bindFramebuffer(I.READ_FRAMEBUFFER,kn.__webglFramebuffer),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<He;Dt++)di&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(E).__webglTexture,Y,ht+Dt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(G).__webglTexture,Ue,Ot+Dt)),I.blitFramebuffer(Je,ot,Je+_e,ot+Le,qe,vt,qe+_e,vt+Le,I.DEPTH_BUFFER_BIT,I.NEAREST);ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Se.has(E)){let bt=Se.get(E),$t=Se.get(G);ee.bindFramebuffer(I.READ_FRAMEBUFFER,D),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,k);for(let kn=0;kn<He;kn++)di?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.__webglTexture,Y,ht+kn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,bt.__webglTexture,Y),pi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$t.__webglTexture,Ue,Ot+kn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,$t.__webglTexture,Ue),Y!==0?I.blitFramebuffer(Je,ot,Je+_e,ot+Le,qe,vt,qe+_e,vt+Le,I.COLOR_BUFFER_BIT,I.NEAREST):pi?I.copyTexSubImage3D(Ye,Ue,qe,vt,Ot+kn,Je,ot,_e,Le):I.copyTexSubImage2D(Ye,Ue,qe,vt,Je,ot,_e,Le);ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else pi?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ye,Ue,qe,vt,Ot,_e,Le,He,Ct,cn,Rt.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(Ye,Ue,qe,vt,Ot,_e,Le,He,Ct,Rt.data):I.texSubImage3D(Ye,Ue,qe,vt,Ot,_e,Le,He,Ct,cn,Rt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ue,qe,vt,_e,Le,Ct,cn,Rt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ue,qe,vt,Rt.width,Rt.height,Ct,Rt.data):I.texSubImage2D(I.TEXTURE_2D,Ue,qe,vt,_e,Le,Ct,cn,Rt);ee.pixelStorei(I.UNPACK_ROW_LENGTH,Qt),ee.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pt),ee.pixelStorei(I.UNPACK_SKIP_PIXELS,Yi),ee.pixelStorei(I.UNPACK_SKIP_ROWS,on),ee.pixelStorei(I.UNPACK_SKIP_IMAGES,ms),Ue===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&I.generateMipmap(Ye),ee.unbindTexture()},this.initRenderTarget=function(E){Se.get(E).__webglFramebuffer===void 0&&Xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xe.setTextureCube(E,0):E.isData3DTexture?Xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xe.setTexture2DArray(E,0):Xe.setTexture2D(E,0),ee.unbindTexture()},this.resetState=function(){P=0,O=0,_=null,ee.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var _p=new N,Rh=new Ft,Cc=new Ft,Gr=new En;function Wp(s,e,t,n,i,r,o=!1,a=0,touch=false){
 // A centered finger can turn through 360 degrees before reaching the edge.
 const travel=touch?.21*Math.min(i,r):Math.max(108,Math.min(180,i*.36,r*.42))
 let l=Math.PI/travel,c=Math.hypot(t,n);Cc.setFromEuler(Gr.set(s,e,a,"YXZ")),c&&(_p.set(n,t,0).normalize(),Cc.premultiply(Rh.setFromAxisAngle(_p,c*l))),Gr.setFromQuaternion(Cc,"YXZ");let u=[Gr.x,Gr.y,Gr.z];if(!o)return u;let h=Math.PI/2,f=u.map(d=>Math.round(d/h)*h);return Rh.setFromEuler(Gr.set(...f,"YXZ")),Cc.angleTo(Rh)<.09?f:u}var Xp=new Map,vM=new Set;function Ch(s,e){vM.add(s);let t=Xp.get(s);if(!t)return null;Xp.delete(s);let n=()=>t.controller.abort();return e?.aborted&&n(),e?.addEventListener("abort",n,{once:!0}),t.ready.finally(()=>e?.removeEventListener("abort",n))}async function Vr(s,e){let t=Ch(s,e?.signal);if(t){let n=await t;if(n)return new Response(n)}return fetch(s,e)}var qp=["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"];var yM;function Yp(){return yM??=Promise.all(qp.map(async(s,e)=>{if(typeof Image>"u")return new Ht;let t=await new Wn().loadAsync("data:image/webp;base64,"+s);return t.wrapS=t.wrapT=e<2?Di:yi,t.anisotropy=4,t}))}function _r(s,e,t){let n=e==="print",i=e==="resin",r=new Wt({color:s,roughness:n?.42:i?.27:.64,clearcoat:i?.38:.06,clearcoatRoughness:.29,side:Gt,emissive:s,emissiveIntensity:n?.12:.16});return r.userData.contact={value:0},r.customProgramCacheKey=()=>e,r.onBeforeCompile=o=>{o.uniforms.contact=r.userData.contact,o.uniforms.skin={value:t[n?0:i?3:2]},o.uniforms.wallMap={value:t[1]};let a=`varying vec3 stock; varying vec3 axis;
`;o.vertexShader=a+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 stock=position;axis=normal;`),o.fragmentShader=a+`uniform sampler2D skin,wallMap; uniform float contact;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    vec3 w=pow(abs(normalize(axis)),vec3(6.));
    w/=max(dot(w,vec3(1.)),.0001);
    vec3 loc=stock/${n?"20.":i?"96.":"119."}+.5;
    float face=texture2D(skin,loc.xy).r;
    float sideX=texture2D(${n?"wallMap":"skin"},loc.yz).r;
    float sideY=texture2D(${n?"wallMap":"skin"},loc.xz).r;
    float grain=dot(w,vec3(sideX,sideY,face))-.5;
    vec3 pigment=1.+grain*${i?"vec3(.42,.77,1.16)":n?"vec3(.58)":"vec3(.87,.68,.68)"};
    // Recesses and the two clamped interfaces lose indirect light.
    ${n?`
    float bore=length(abs(stock.xy)-vec2(65.,36.));
    pigment*=1.-.43*(1.-smoothstep(2.9,4.25,bore));
    float margin=min(56.-abs(stock.x),44.-abs(stock.y));
    pigment*=1.-.25*smoothstep(-.1,1.6,margin)*exp(-abs(stock.z-4.)*.52)*exp(-abs(margin)*.35);
    `:i?`
    float well=min(length(stock.xy-vec2(30.,0.)),length(vec2(stock.x+30.,abs(stock.y)-15.)));
    pigment*=1.-.48*(1.-smoothstep(3.,3.55,well))*(1.-smoothstep(3.,7.9,stock.z));
    `:`
    pigment*=1.-contact*(.38*exp(-abs(stock.z)*.68)+.32*exp(-abs(stock.z-${e==="lid"?"8.":"14."})*.5));
    `}
    diffuseColor.rgb*=pigment;
    totalEmissiveRadiance*=pigment;
    roughnessFactor=clamp(roughnessFactor-.49*grain,.14,.88);
    `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    // Surface gradient from the same filtered height field as the pigment.
    vec3 dpX=normalize(dFdx(-vViewPosition)),dpY=normalize(dFdy(-vViewPosition));
    vec3 cx=cross(dpY,normal),cy=cross(normal,dpX);
    vec3 slope=(cx*dFdx(grain)+cy*dFdy(grain))*sign(dot(dpX,cx));
    normal=normalize(normal-slope*${n?"1.15":i?".18":".66"});
    `)},r}function Wr(s){let e=new Wt({color:s,side:Gt,roughness:.16,clearcoat:1,clearcoatRoughness:.09,emissive:s,emissiveIntensity:.32});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eye=normalize(vViewPosition);
   vec3 ray=reflect(-eye,normal);
   float edge=pow(1.-abs(dot(eye,normal)),3.);
   float soft=exp(-12.*pow(abs(ray.x+.35*ray.y+.32),2.));
   float strip=exp(-600.*pow(abs(ray.x+.24*ray.y+.44),2.));
   float glint=exp(-210.*pow(abs(ray.y-.78),2.));
   outgoingLight+=vec3(.81,.94,1.)*(.45*edge+.12*soft+.33*strip+.17*glint);
   #include <opaque_fragment>
  `)},e}function Kp(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new lt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<s.length;++u){let h=s[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Zp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let p=Zp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Zp(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new nt(o,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let v=u.getComponent(f,p);a.setComponent(f+h,p,v)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Ih(s,e){if(e===nh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Br||e===ua){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Br)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Xr(s,e=Math.PI/3){let t=s.index?s.toNonIndexed():s,n=t.attributes.position,i=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(i*3);for(let M=0;M<i;M++)r[3*M+0]=n.getX(M),r[3*M+1]=n.getY(M),r[3*M+2]=n.getZ(M)}let o=Math.cos(e),a=(1+1e-10)*100,l=i/3,c=new Float64Array(l*3);for(let M=0;M<l;M++){let T=9*M,w=r[T+0],x=r[T+1],b=r[T+2],L=r[T+3],R=r[T+4],F=r[T+5],B=r[T+6],H=r[T+7],D=r[T+8],k=B-L,P=H-R,O=D-F,_=w-L,U=x-R,X=b-F,q=P*X-O*U,oe=O*_-k*X,pe=k*U-P*_,K=1/(Math.sqrt(q*q+oe*oe+pe*pe)||1);c[3*M+0]=q*K,c[3*M+1]=oe*K,c[3*M+2]=pe*K}let u=new Int32Array(i),h=new Float64Array(i*3),f=1;for(;f<i*2;)f<<=1;let d=f-1,p=new Int32Array(f),v=0;for(let M=0;M<i;M++){let T=3*M,w=Math.trunc(r[T+0]*a),x=Math.trunc(r[T+1]*a),b=Math.trunc(r[T+2]*a),L=(Math.imul(w,73856093)^Math.imul(x,19349663)^Math.imul(b,83492791))&d;for(;;){let R=p[L];if(R===0){let B=3*v;h[B+0]=w,h[B+1]=x,h[B+2]=b,p[L]=v+1,u[M]=v++;break}let F=3*(R-1);if(h[F+0]===w&&h[F+1]===x&&h[F+2]===b){u[M]=R-1;break}L=L+1&d}}let g=new Int32Array(v+1);for(let M=0;M<i;M++)g[u[M]+1]++;for(let M=0;M<v;M++)g[M+1]+=g[M];let m=new Int32Array(i),y=g.slice(0,v);for(let M=0;M<l;M++){let T=3*M;m[y[u[T+0]]++]=M,m[y[u[T+1]]++]=M,m[y[u[T+2]]++]=M}let A=new Float32Array(i*3);for(let M=0;M<l;M++){let T=3*M,w=c[T+0],x=c[T+1],b=c[T+2];for(let L=0;L<3;L++){let R=T+L,F=u[R],B=0,H=0,D=0;for(let P=g[F],O=g[F+1];P<O;P++){let _=3*m[P],U=c[_+0],X=c[_+1],q=c[_+2];w*U+x*X+b*q>o&&(B+=U,H+=X,D+=q)}let k=1/(Math.sqrt(B*B+H*H+D*D)||1);A[3*R+0]=B*k,A[3*R+1]=H*k,A[3*R+2]=D*k}}return t.setAttribute("normal",new nt(A,3,!1)),t}var pa=new N;function ui(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;pa.copy(e),pa[n]=0,pa.normalize();let c=.5*o/(o+a),u=1-pa.angleTo(s)/l;return Math.sign(pa[t])===1?u*c:a/(o+a)+c+c*(1-u)}var qr=class s extends Rn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,u=new N(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new N,g=.5/o;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[y+0]=ui(v,c,"z","y",r,n),d[y+1]=1-ui(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[y+0]=1-ui(v,c,"z","y",r,n),d[y+1]=1-ui(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[y+0]=1-ui(v,c,"x","z",r,e),d[y+1]=ui(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-ui(v,c,"x","z",r,e),d[y+1]=1-ui(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-ui(v,c,"x","y",r,e),d[y+1]=1-ui(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[y+0]=ui(v,c,"x","y",r,e),d[y+1]=1-ui(v,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var ma=(s,e=.12,t=.27)=>new Mt({color:s,metalness:e,roughness:t}),Jp=s=>new _t({color:s}),hT=ma(16771518),fT=ma(16771783,.92,.17),dT=ma(15047504,.78,.22),pT=ma(2299410,.3),mT=ma(13318413,.3),gT=Jp(16768928),xT=Jp(1445133);function MM(s,e,t=0,n=0,i=0){return s.add(e),e.position.set(t,n,i),e}function Yr(s,e,t,n,i,r,o,a=Math.min(1024,Math.ceil(440*e))){let l=document.createElement("canvas");l.width=a,l.height=Math.max(2,Math.round(a*t/e));let c=l.getContext("2d"),u=new Mn(l);u.colorSpace=ct,u.anisotropy=4;let h=MM(s,new Qe(new tn(e,t),new _t({map:u,transparent:!0,depthWrite:!1})),n,i,r);return h.paint=f=>{c.clearRect(0,0,l.width,l.height),c.save();try{f(c,l.width,l.height)}finally{c.restore()}u.needsUpdate=!0},h.paint(o),h}function jp(s){let e=Yr(s,.643,.262,-.087,-.984,.921,()=>{},512);e.name="printer-meter",e.material.transparent=!1,e.material.depthWrite=!0,e.material.toneMapped=!1;let t=-1;return e.setProgress=n=>{let i=Math.max(0,Math.min(100,Math.floor(n)));i!==t&&(t=i,e.paint((r,o,a)=>{let l=r.createLinearGradient(0,0,0,a);l.addColorStop(0,"#070f10"),l.addColorStop(.18,"#142827"),l.addColorStop(1,"#091917"),r.fillStyle=l,r.fillRect(0,0,o,a);let c=p=>"bold "+p+"px monospace";r.font=c(132);let u=String(i),h=r.measureText(u).width;r.font=c(82);let f=(o-h-10-r.measureText("%").width)/2;r.fillStyle="#ffda8e",r.shadowColor="#f6b75466",r.shadowBlur=7,r.fillText("%",f+h+10,123),r.font=c(132),r.fillText(u,f,140),r.shadowBlur=0,r.fillStyle="#25413c",r.fillRect(40,a-41,o-80,9),r.fillStyle="#83ead3",r.fillRect(40,a-41,(o-80)*i/100,9);let d=r.createLinearGradient(0,0,o,a);d.addColorStop(0,"#ffffff16"),d.addColorStop(.46,"#ffffff00"),r.fillStyle=d,r.fillRect(0,0,o,a)}))},e.setProgress(0),e}function Qp(s,e){let t=s.attributes.position,n=s.index.array,i=new Map,r=h=>t.getZ(h);function o(h,f){h>f&&([h,f]=[f,h]);let d=h*t.count+f;if(!i.has(d)){let p=(e-r(h))/(r(f)-r(h)),v=g=>new ve(t.getX(g),t.getY(g));i.set(d,{point:v(h).lerp(v(f),p),links:[]})}return i.get(d)}for(let h=0;h<n.length;h+=3){let f=n[h],d=n[h+1],p=n[h+2],v=r(f)<e,g=r(d)<e,m=r(p)<e;if(v===g&&v===m)continue;let y=v!==g?o(f,d):o(f,p),A=o(g!==m?d:f,p);y.links.push(A),A.links.push(y)}let a=[];for(let h of i.values()){if(h.seen)continue;let f=[],d=h;for(;d;)d.seen=!0,f.push(d.point),d=d.links.find(p=>!p.seen);f.length>=3&&a.push({pts:f,area:Math.abs(Li.area(f)),holes:[],depth:0})}function l(h,f){let d=!1,p=h.at(-1);for(let v of h)p.y>f.y!=v.y>f.y&&f.x<(v.x-p.x)*(f.y-p.y)/(v.y-p.y)+p.x&&(d=!d),p=v;return d}a.sort((h,f)=>h.area-f.area);for(let h=a.length-1;h>=0;h--){let f=a[h],d=a.slice(h+1).find(p=>l(p.pts,f.pts[0]));d&&(f.depth=d.depth+1,f.depth%2&&d.holes.push(f.pts))}let c=[];for(let{pts:h,holes:f,depth:d}of a){if(d%2)continue;let p=Li.triangulateShape(h,f),v=h.concat(...f);for(let g of p)for(let m of g)c.push(v[m].x,v[m].y,0)}let u=new lt;return u.setAttribute("position",new ut(c,3)),u.computeVertexNormals(),u}var AM="M2 6H6L8 3H16L18 6H22V21H2ZM7 13a5 5 0 1 0 10 0a5 5 0 1 0-10 0M9 13a3 3 0 1 1 6 0a3 3 0 1 1-6 0",bM={camera:AM,left:"M4 12L19 3V21Z",right:"M20 12L5 3V21Z",color:"M12 2C10 5 5 10 5 14A7 7 0 0 0 19 14C19 10 14 5 12 2Z",printer:"M6 3H18V7H6ZM2 9H22V18H19V14H5V18H2ZM7 16H17V21H7Z",download:"M9 2H15V10H21L12 18L3 10H9ZM3 20H21V23H3Z",jukebox:"M1 10L11 1V7H14Q23 7 23 16V22H18V16Q18 12 14 12H11V19Z"};function Lh(s,e,t="#180c07"){s.userData.value!==e+t&&(s.userData.value=e+t,s.paint((n,i,r)=>{let o=Math.min(i,r)/24;n.translate(i/2,r/2),n.scale(o,o),n.translate(-12,-12),n.fillStyle=t,n.fill(new Path2D(bM[e]),"evenodd")}))}function Nh(s,e){let{lines:t,total:n}=s,i=n*e,r=Math.max(1,t.findIndex(c=>c.d>=i)),o=t[r-1],a=t[r],l=(i-o.d)/(a.d-o.d||1);return{x:o.x+(a.x-o.x)*l,y:o.y+(a.y-o.y)*l,n:r,travel:a.travel}}function $p(s){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle=s?"#393330":"#3c302a",t.fillRect(0,0,512,512);let n=19;function i(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<28e3;o++)t.fillStyle=i()>.5?"#ffdbaf30":"#140a0260",t.fillRect(i()*512,i()*512,s?1.8:12,1);if(s){for(let o=16;o<512;o+=24)t.fillStyle=o%120===16?"#fdd49c87":"#ebdfac38",t.fillRect(o,16,1,480),t.fillRect(16,o,480,1);t.strokeStyle="#e7be89",t.lineWidth=4,t.strokeRect(8,8,496,496),t.fillStyle="#f2c478",t.font="900 17px monospace",t.fillText("SA \xB7 01   ///   PEI",26,486)}else{t.fillStyle="#ef6623",t.fillRect(0,0,512,102),t.fillStyle="#ffeca9",t.font="900 67px monospace",t.fillText("SA   0.4",70,77);for(let o=0;o<5;o++)t.fillStyle="#100a07",t.fillRect(65,173+59*o,384,31)}let r=new Mn(e);return r.colorSpace=ct,r.anisotropy=4,new Mt({map:r,metalness:.36,roughness:.52})}function Dh(s,e,t,n){let i=[e,...s.levels,t],r=Math.ceil((Math.round(t*100)-Math.round(e*100)-18)/8)+1,o=i.length-1,a=Math.max(0,Math.min(1,n))*o,l=Math.min(o-1,Math.floor(a)),c=a-l,u=l?s.after[l-1]+1:1,h=s.after[l]??r;return{band:l,elevation:i[l]+(i[l+1]-i[l])*c,layer:Math.min(h,u+Math.floor(c*(h-u+1)))}}function em(s){let e=[],t=new Map,n=s.map(i=>{let r=i.toUpperCase();return t.has(r)||(e.push(r),t.set(r,e.length)),t.get(r)});return{colors:e,steps:n}}function Pc(s){let e=em(s);return{...e,changes:e.steps.flatMap((t,n)=>t===e.steps[n-1]?[]:[{slot:t,i:n,reused:e.steps.indexOf(t)<n}])}}var{smoothstep:HT,lerp:GT,clamp:VT}=dt,Uh=Math.PI,Zr=(s,e=.22,t=.26)=>new Mt({color:s,metalness:e,roughness:t}),SM=s=>new _t({color:s}),TM=Zr(14786119,.86),wM=Zr(16773074,.93,.18),tm=Zr(2233881,.38),_T=Zr(16772547),WT=Zr(13381899,.32),XT=SM(16764535);function nm(s,e,t=0,n=0,i=0){return s.add(e),e.position.set(t,n,i),e}var EM=(s,...e)=>nm(s,new rt,...e),ga=(s,e,t,...n)=>nm(s,new Qe(e,t),...n);function im(s){let e=EM(s),t=Zr(16738626,.08,.38),n=[];for(let i=0;i<=17;i++)n.push(new ve(.38,i*.033-.29),new ve(.394,i*.033-.274));ga(e,new Fi(n,32),t);for(let i of[-1,1]){let r=[[.09,.23],[.43,.26],[.47,.29],[.47,.34],[.445,.36],[.34,.36],[.31,.325],[.18,.325],[.17,.38],[.09,.38],[.09,.23]],o=new Fi(r.map(([a,l])=>new ve(a,l*i)),32);ga(e,o,tm),ga(e,new Vn(.441,.015,5,32),TM,0,.355*i).rotation.x=Uh/2,ga(e,new Vn(.247,.063,6,32),t,0,.323*i).rotation.x=Uh/2,ga(e,new Vn(.135,.032,6,24),wM,0,.375*i).rotation.x=Uh/2}return e.rotation.x=.56,e.rotation.z=-.19,e.thread=t,e}tm.side=Gt;async function sm(s="back.bin"){let e=await Vr(s).then(i=>i.arrayBuffer()),t=new Uint32Array(e,0,1)[0],n=new lt;return n.setAttribute("position",new nt(Float32Array.from(new Int16Array(e,4,t*3),i=>i/100),3)),n.setIndex(new nt(new Uint16Array(e,4+6*t),1)),n.computeVertexNormals(),n}async function RM(s){let e=new Wn,t=Ch(s),n=t&&await t;if(!n)return e.loadAsync(s);let i=URL.createObjectURL(n);try{return await e.loadAsync(i)}finally{URL.revokeObjectURL(i)}}var Fh=new Map;function am(s=""){let e=s?"?v=74":"";return Fh.has(s)||Fh.set(s,Promise.all([Vr(s+"housing.bin"+e).then(t=>{if(!t.ok)throw Error(t.status);return t.arrayBuffer()}),...["enamel","polish"].map(t=>RM(s+t+".webp"+e))]).then(([t,n,i])=>{let r=new DataView(t).getUint32(0,!0),o=new lt,a=new bi(new Int16Array(t,4,r*8),8),l=new bi(new Uint16Array(t,4,r*8),8);o.setAttribute("position",new ai(a,3,0)),o.setAttribute("normal",new ai(a,3,3,!0)),o.setAttribute("uv",new ai(l,2,6,!0)),o.setIndex(new nt(new Uint16Array(t,4+r*16),1)),n.flipY=i.flipY=!1,n.colorSpace=ct,n.anisotropy=4;let c=new Mt({map:n,roughnessMap:i,metalnessMap:i,metalness:.85,roughness:.86});return new Qe(o,c)}).catch(()=>null)),Fh.get(s)}var{smoothstep:et,lerp:ln,clamp:Nc}=dt,Lt=Math.PI,At=(...s)=>new N(...s),Bt=(s,...e)=>Dc(s,new rt,...e);function Dc(s,e,t=0,n=0,i=0){return s.add(e),e.position.set(t,n,i),e}var Pn=(s,e,t,...n)=>Dc(s,new Qe(t,e),...n),Et=(s,e,t,n,i,r,...o)=>Pn(s,e,new qr(t,n,i,2,r),...o),sn=(s,e,t,n,...i)=>Pn(s,e,new gn(t,t,n,32),...i),Kr=(s,e,t,n,...i)=>Pn(s,e,new Vn(t,n,8,48),...i),hi=(s,e=.26,t=.21)=>new Mt({color:s,metalness:e,roughness:t}),Ic=s=>new _t({color:s});function Jr(s){for(let e of new Set(s.children.map(t=>t.material).filter(Boolean))){let t=s.children.filter(i=>i.material===e&&!i.paint);if(t.length<2)continue;let n=t.map(i=>(i.updateMatrix(),s.remove(i),(i.geometry.index?i.geometry.toNonIndexed():i.geometry).applyMatrix4(i.matrix)));Pn(s,e,Kp(n))}}function Oh(s,e,t){let n=new Cs(Array.from({length:4},()=>At())),i=new Jo(new Cr(At(),At(0,1,0)),24,e,7,!1),r=Pn(s,t,i);r.frustumCulled=!1;let{normal:o,position:a}=i.attributes,l=At(),c=(u,h,f,d)=>{n.points=[u,h,f,d],n.updateArcLengths();let p=n.computeFrenetFrames(24,!1);for(let v=0;v<=24;v++){n.getPointAt(v/24,l);for(let g=0;g<=7;g++){let m=g*Lt*2/7,y=v*8+g,A=p.normals[v],M=p.binormals[v],T=-A.x*Math.cos(m)+M.x*Math.sin(m),w=-A.y*Math.cos(m)+M.y*Math.sin(m),x=-A.z*Math.cos(m)+M.z*Math.sin(m);o.setXYZ(y,T,w,x),a.setXYZ(y,l.x+T*e,l.y+w*e,l.z+x*e)}}o.needsUpdate=a.needsUpdate=!0};return c.pipe=r,c.curve=n,c}function CM(s,e,t,n,i,r,o,a){return Yr(s,e,t,n,i,r,(l,c,u)=>{l.fillStyle=a,l.textBaseline="middle",l.textAlign="center",l.font="italic 900 "+u*.86+"px Arial",l.fillText(o,c/2,u*.54,c*.97)},384)}var Lc=new WeakMap;function rm(s,e,t){return Lc.has(s)?Lc.get(s)||s:(Lc.set(s,null),Vr("motion/"+e+".idx").then(n=>{if(!n.ok)throw Error("Missing motion mesh");return n.arrayBuffer()}).then(n=>{let i=new Uint16Array(n);if(!i.length||i.length%3||i.some(o=>o>=s.attributes.position.count))return;let r=new lt;for(let[o,a]of Object.entries(s.attributes))r.setAttribute(o,a);r.setIndex(new nt(i,1)),r.boundingBox=s.boundingBox,Lc.set(s,r),t()}).catch(()=>{}),s)}function om(){let s=Array.from({length:4},()=>new Ze),e=new N,t=new xn({uniforms:{palette:{value:s},levels:{value:e}},vertexShader:`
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
   }`});return(n,i)=>(s.forEach((r,o)=>r.set(n[o]||n[0])),e.set(i[0]??1e3,i[1]??1e3,i[2]??1e3),t)}// The Rococo back uses signed millimetres. Its bonding rails sit at z = -2.34.
function Bh(root,rail=false){
 return SharedBench.applicator(root,{Group:rt,Mesh:Qe,Standard:Mt,Physical:Wt,Color:Ze,FloatAttribute:ut,Sphere:Si,Capsule:ko,Lathe:Fi,Vec2:ve},rail?{z:-2.34}:null)
}
function PM(s,e,t,n,i,r,o=!1){let{frames:a,t:l}=t,c=hi(16771006,.21),u=hi(15223319,.35),h=hi(15246419,.82),f=hi(16772307,.91,.17),d=hi(2692886,.36),p=hi(1052178,.16,.43);t.casework&&(u.color.set(2180152),f.color.set(14992265));let v=Ic(16768138),g=Ic(9633772),m=Bt(s,5.9,0,0),y=Bt(m),A=Bt(y),M=Bt(y),T=Bt(M),w=Bt(T);m.visible=!1;let x=-.407,b=o?.15:.04,L=o?1.2:1.46,R=Q=>Math.min((o?1.78:1.92)/Q.x,L/Q.y);m.userData.support={node:y,x:1.23,y:-1.575,z:.849};let F=!1,B,H=Bt(y);H.visible=!!t.housing,t.casework?(t.casework(y),F=!0):(t.housing??am()).then(Q=>{if(H.visible=!1,Q){if(o){let J=Q.geometry.clone(),le=J.attributes.position;for(let Re=0;Re<le.count;Re++){let De=le.getX(Re)*1.72/12e3,ge=le.getY(Re)*2.55/12e3-.32,Tt=.115*(et(Math.abs(De),.98,1.18)*(1-et(Math.abs(De),1.23,1.48)))*et(ge,-.8,-.54)*(1-et(ge,.49,.76));le.setX(Re,Math.round((De+Math.sign(De)*Tt)*12e3/1.72))}Q.geometry=J,Q.name="enclosure"}Q.scale.set(1.72/12e3,2.55/12e3,2.08/12e3),Dc(y,Q,0,-.32,0)}else H.visible=!0;F=!0,i()}),Et(H,p,2.81,.23,2.12,.11,0,-1.42,0),Et(H,f,2.96,.17,2.24,.083,0,-1.31,0),Et(H,u,2.92,.54,2.22,.23,0,-1.12,0),Et(H,h,2.88,.08,2.17,.039,0,-.938,0),Et(H,c,2.83,.15,2.1,.073,0,-.906,0),Et(H,f,2.91,.37,.64,.18,0,.89,-.63),Et(H,u,2.96,.385,.625,.185,0,.92,-.58),Et(H,c,2.84,.26,.43,.128,0,.853,-.432),Et(H,d,2.15,.182,.101,.05,0,.854,-.24),CM(H,1.5,.128,0,.85,-.18,"ORBITAL   /   04","#ffeac3");for(let Q of[-.91,.91])for(let J=0;J<3;J++)Et(H,g,.031,.08,.02,.009,Q+J*.056-.056,.85,-.18);Et(H,v,2.26,.025,.075,.01,0,.717,-.37),Jr(H),Dc(y,new us(16766364,1.3,2.4),0,.34,.47),Et(A,v,1.89,.034,.059,.016,0,.53,.4);let D=Bt(y),k=Bt(y);if(D.name="build-plate",M.name="cross-rail",k.name="guides",Et(D,d,o?2.31:2.39,.095,o?1.76:1.88,.042,0,x-.06,b),o){for(let Q of[-.78,.78])Et(D,f,.09,.063,1.55,.022,Q,x-.137,.12);Et(A,d,2.01,.045,1.54,.015,0,x-.188,.08)}Pn(D,$p(!0),new tn(o?2.27:2.34,o?1.72:1.84),0,x,b).rotation.x=-Lt/2;for(let Q of[-1,1]){let J=Q*(o?1.14:1.19);if(o){let le=Bt(y),Re=Q*1.237;le.name="lift-post",Et(le,d,.063,.91,.112,.022,Re,-.019,-.42),sn(le,f,.026,.91,Re,-.019,-.344),Et(k,d,.064,.118,.213,.023,Re,.18,-.383),sn(k,f,.025,1.54,J,.18,-.044).rotation.x=Lt/2;for(let De of[-.814,.726])Et(k,d,.137,.094,.042,.016,Q*1.18,.18,De),sn(k,h,.029,.014,J,.18,De+.021).rotation.x=Lt/2;Et(k,f,.028,.059,1.55,.01,Q*1.222,.18,-.044)}else Et(A,d,.17,1.14,.14,.055,J,.034,-.43),sn(A,f,.042,1.14,J,.034,-.325),sn(A,h,.021,1.14,J-Q*.079,.034,-.325),Et(A,v,.021,1.03,.022,.01,J+Q*.08,.044,-.355);Et(M,u,o?.122:.22,.25,o?.18:.34,.055,J,.18,o?-.235:-.305),Et(M,h,o?.122:.19,.12,.12,.027,J,.176,-.169);for(let le of o?[-.6,.9]:[-.75,.85])sn(D,h,.052,.044,Q*1.08,x+.013,le),sn(D,d,.027,.046,Q*1.08,x+.016,le)}const [P,O,q]=SharedBench.toolhead(
 {rail:M,head:T,rotor:w,compact:o,steel:f,accent:u,brass:h,dark:d},
 {box:Et,disk:sn,ring:Kr,mesh:Pn,group:Bt,Shape:Pr,Extrude:Ko,Cylinder:gn,metal:hi,light:Ic})
let oe=Oh(y,.027,d),pe=Oh(y,.012,q),K=Array.from({length:Math.max(...a.map(Q=>Q.palette.length))},()=>{let Q=Bt(m),J=im(Q);Jr(J);let le=Bt(m);sn(le,d,.086,.085),sn(le,h,.065,.075,0,.043,0);let Re=Kr(le,g,.078,.014,0,.035,0);Re.rotation.x=Lt/2;let De=Oh(m,.014,J.thread),ge=Pn(m,Ic(16772521),new Si(.026,10,7));return{pivot:Q,roll:J,feed:De,collar:le,lamp:Re,glint:ge}});o||(Et(A,f,2.09,.43,.143,.07,0,-.952,1.105),Et(A,d,2.02,.376,.105,.05,0,-.951,1.147)),Jr(A),Jr(T),Jr(w),Jr(M);let ce=[];if(!o)for(let[Q,J]of[4,1,3,5].entries()){let le=(Q-1.5)*.54,Re=.481,De=Bt(y,le,-.878,1.216);Et(De,h,Re+.055,.313,.112,.05),Et(De,d,Re+.023,.29,.125,.044,0,0,.023);let ge=Bt(De),mt=hi(J===4?16733975:J===5?8576465:16767895,.16,.19);mt.emissive.set(J===4?7935488:3544580),Et(ge,mt,Re,.249,.125,.048);let Tt=Yr(ge,.25,.165,0,0,.066,()=>{},192);Lh(Tt,{4:"jukebox",1:"left",3:"right",5:"download"}[J],J===4?"#fff7de":"#301608"),ce.push([J,ge,.262,.213])}let me=[],Oe=o?jp(y):null;if(!o)for(let Q=0;Q<15;Q++){let J=sn(y,d,.019,.024,(Q-7)*.118,o?-.92:-.746,1.19);J.rotation.x=Lt/2,me.push(J)}if(o){m.position.set(0,1.575,0),m.visible=!0,y.scale.z=.86;for(let Q of K)Q.post=sn(m,f,.046,.65)}if(t.chassisOnly){let Q=(J,le,Re,De)=>{M.position.set(0,le,Re),T.position.x=J,SharedBench.drive(M,k,T,P,O,w,De*182),Oe.setProgress(De*100);let ge=y.userData.outlet||At(0,.595,-.17),mt=At(J,le+.45,Re),Tt=At(J,Math.min(.57,le+.66),Re)
 oe.pipe.material=q
 pe.pipe.visible=false
 y.userData.tintFeed?.(q)
 oe(ge,At(.05,.47,ge.z-.04),Tt,mt)};return Q(-.88,-.02,-.4,0),{root:m,machine:y,bedY:x,bedCenter:b,move:Q}}let Ae=new xn({transparent:!0,depthWrite:!1,blending:Is,uniforms:{power:{value:1}},vertexShader:`varying vec3 n;varying vec3 v;
   void main(){n=normalMatrix*normal;v=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(v,1.);}`,fragmentShader:`varying vec3 n;varying vec3 v;uniform float power;
   void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),2.);
   float line=smoothstep(.52,.97,sin(v.y*220.));
   gl_FragColor=vec4(.32,.94,1.,power*(.13+.38*line+.73*rim));}`}),xe=Bt(m),Ke=Bt(xe),Ee=om(),ue=om(),$=Bt(m),V=Bt($),se=Bt(V);V.name="back-in-flight";let he=[];for(let[Q,J]of[[36,0],[-36,18],[-36,-18]]){let le=Bt(se,Q,J,0),Re=hi(15134207,.88,.19);sn(le,Re,3,3).rotation.x=Lt/2,Kr(le,f,2.58,.16,0,0,-1.44);let De=Kr(se,g,3.7,.24,Q,J,-.24);he.push({x:Q,y:J,slug:le,halo:De})}let Ne=Bh(se),fe=Bt($),ze=Et(fe,hi(16774102,.01,.54),86,54,.32,.14),Ie=At(),Fe=Bt(m),tt,Ve,I,Pe,Be,ke=[],ee=Bt(y),We=Bt(ee),Se=hi(11127233,.18,.38),Xe={value:8};Se.onBeforeCompile=Q=>{if(Q.uniforms.ceiling=Xe,o){Q.vertexShader=`varying float rearZ;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rearZ=position.z;`),Q.fragmentShader=`varying float rearZ;uniform float ceiling;
`+Q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(rearZ>ceiling)discard;`),Q.fragmentShader=Q.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
    if(fwidth(rearZ)<.002) normal=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));`);return}Q.vertexShader=`uniform float ceiling;
`+Q.vertexShader.replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,min(ceiling,position.z));")};let C=Pn(We,hi(16777215,.04,.43),new lt);C.visible=!1,C.name="completed-layer";let S=null,W,de,ie,be,Te,re,ae,we;n.then(Q=>{de=Q;let J=o?Xr(Q,Lt/6):Q;J.computeBoundingBox(),W=Pn(We,Se,J),Pe=Pn(se,Se,J),i()}),r("back").then(Q=>{we=Q,i()}).catch(console.error);let z=new lt,te=new nt(new Float32Array(o?8190:1440),3).setUsage(Mc);z.setAttribute("position",te);let j=o?new Qe(z,new _t({side:Gt})):new Rs(z,new is);j.frustumCulled=!1,y.add(j);function ye(Q,J,le,Re,De,ge=!1,mt,Tt=!1,zn=0,Xi=J,kt){let vn=a[Q],bn=t.colors(Q),qt=Pc(bn);if(Q!==be){ie&&We.remove(ie),be=Q;let $e=e.exhibit(Q);ie=$e.children[0],Te=null,I&&fe.remove(I),I=$e.children[1]||new rt,We.add(ie),Ie.copy(I.position),fe.add(I),Ke.clear(),tt=Pn(Ke,Ae,ie.geometry),Ve&&$.remove(Ve),Ve=Bt($),Ve.name="front-in-flight",Ve.add(ie.clone()),r(Q).then(ft=>{be===Q&&(Te=ft,i())}).catch(console.error)}let Vt=J>=2.17,dn=Nc(Vt?(J-2.17)/.54:J-1,0,1),ds=Vt?W:ie;if(!ds)return B=null,!0;let ni=ds.geometry.boundingBox,Us=ni.getSize(At()),In=ni.getCenter(At()),qi=Vt?we:Te,ps=Dh(vn,ni.min.z,ni.max.z,dn),Ma=we?.length??99,Ln=kt?.layer??(Vt?Math.min(Ma,1+Math.floor(dn*Ma)):ps.layer),to=Vt?0:ps.band,no=qt.steps[to]-1,Aa=Ve.children[0];if(Aa.geometry=Tt?rm(ie.geometry,String(Q+1).padStart(2,"0"),i):ie.geometry,Aa.material=Tt?Ee(bn,vn.levels):ie.material,W){let $e=se.children.at(-1);$e.geometry=kt?.solid??(Tt?rm(W.geometry,"back",i):W.geometry),$e.material=kt?.resin??(Tt?ue([bn[0]],[]):Se)}let ba=Vt?-1:vn.after.findIndex(($e,ft)=>ft>=to&&qt.steps[ft]!==qt.steps[ft+1]),io=ba<0?null:vn.after[ba],E=qt.colors.map(()=>0),G=dn*bn.length;for(let $e=0;$e<bn.length;$e++){let ft=$e?et(G,$e-.17,$e+.17):1,St=$e===bn.length-1?0:et(G,$e+.83,$e+1.17);E[qt.steps[$e]-1]+=ft-St}let ne=et(J,2.035,2.17);E.forEach(($e,ft)=>E[ft]=ln($e,ft===qt.steps[0]-1?1:0,ne));let Z=qt.colors[no],Y=R(Us),Ue=Math.min(Us.z,(Vt?.2:.18)+(Ln-1)*.08),_e=kt?.printing?Ln===1?0:(Vt?.2:.18)+(Ln-2)*.08:Ue,Le=kt?.printing?kt.parked||0:Vt?Math.max(1-et(J,2.17,2.2),et(J,2.68,2.77)):Math.max(1-et(J,1,1.047),et(J,1.99,2.045)),He=Re?0:le*.001,Je=ln(et(J,.92,1.68)*(1-et(J,2.53,2.9)),.84,zn);y.rotation.set(o?0:.294,o?0:-.146+.155*Je,0,"XYZ"),y.position.y=o?0:De?-.395:-.005,y.updateWorldMatrix(!0,!1);let ot=m.worldToLocal(y.localToWorld(At(0,.92,-.17))),ht=De?et(J,1.86,2.04):0,qe=De?1.17:1.57;ke.length=0;let vt=Math.min(.92,3.02/qt.colors.length);K.forEach(({pivot:$e,roll:ft,feed:St,collar:It,lamp:en,glint:Yn},Yt)=>{let Nn=Yt<qt.colors.length;if($e.visible=It.visible=St.pipe.visible=Nn,Yn.visible=!1,o&&(K[Yt].post.visible=Nn),!Nn)return;let Fs=Yt===no,ii=Yt-(qt.colors.length-1)/2,Jm=.039*Math.sin(He*1.7+Yt*1.92),ao=E[Yt],Ra=ii<0?-1:1,Sf=Ra<0?Yt:qt.colors.length-1-Yt,jm=et(ht,0,.68),Qm=Sf?et(ht,.28,1):ht;$e.position.set(ln(ii*vt,Ra*1.41,Qm),qe+Jm+.089*ao+ht*.06+jm*Sf*.87,ln(.015+.38*ao,-.16,ht)),o&&($e.position.set(ii*Math.min(.81,2.58/qt.colors.length),1.55,-.14),K[Yt].post.position.set($e.position.x,1.2,-.14)),ke.push([30+Yt,$e,.31,.32]),$e.scale.setScalar(Math.min(.79,vt)*(.8+.2*ao)*(1-.14*ht)),$e.rotation.z=(Yt%2?-.11:.14)+.06*Math.sin(He+Yt)+.12*Math.sin(ao*Lt);let $m=qt.steps.reduce((e0,t0,n0)=>e0+(t0===Yt+1?Nc((Vt?1:dn)*bn.length-n0,0,1):0),0);o&&($e.rotation.z=0),ft.rotation.y=$m*9+(Vt&&Fs?dn*9:0)+Yt*.71,ft.thread.color.set(qt.colors[Yt]),en.material=Fs?g:d,It.position.copy(ot).add(At(ii*.215,.047*ao,0));let Tf=m.worldToLocal($e.localToWorld(At(-Ra*.302,-.16,.04))),wf=It.position.clone();St(Tf,Tf.clone().add(At(-Ra*.082,-.22,0)),wf.clone().add(At(ii*.06,.166,.05)),wf),Yn.visible=Fs&&dn>0&&dn<1&&!Re,Yn.visible&&St.curve.getPointAt((dn*19+He*1.5)%1,Yn.position)});let Ot=qi?.[Ln-1];re!==J&&(re=J,ae=le);let Rt=le-ae,Ct=dn>0&&dn<1,cn=!Re&&Ct?et(Rt,80,4100):0,Ye=kt?.fraction??(dn*6.78+cn)%1,Qt=Ot?Nh(Ot,Ye):{x:In.x,y:In.y,travel:!0,n:0},Pt=(Qt.x-In.x)*Y,Yi=-(Qt.y-In.y)*Y+b,on=ln(Yi,-.4,Le);M.position.z=o?on:0,T.position.set(ln(Pt,o?-.88:-.97,Le),0,o?0:on);let ms=x+Ue*Y+(Qt.travel?.023:.002);M.position.y=ln(ms,o?Math.min(-.012,ms+.235+.115*(kt?.parked||0)):ms+.32,Le),SharedBench.drive(M,k,T,P,O,w,kt?.printing?le*.009:dn*183+cn*74),q.color.set(Z);let di=At(0,.595,-.17),pi=At(T.position.x,M.position.y+.45,on),bt=At(.14,.509,.015),$t=pi.clone().add(At(.09,.22,.03));o&&($t.y=Math.min(.485,$t.y)),(!Tt||!F||!Ot)&&(oe(di,bt,$t,pi),pe(di.clone().add(At(0,0,.027)),bt.clone().add(At(0,0,.027)),$t.clone().add(At(0,0,.027)),pi.clone().add(At(0,0,.027))));let kn=ie.geometry.boundingBox,Nt=kn.getCenter(At()),Dt=kn.getSize(At()),mi=De?1.36:2.16;xe.position.set(De?0:-3.1,De?2.54:.54,De?0:.12),xe.rotation.set(-.12,De?.25:.37+.075*Math.sin(He*1.8),-.085),xe.scale.setScalar(mi/Math.max(Dt.x,Dt.y)),tt.position.copy(Nt).negate(),Ae.uniforms.power.value=1-et(J,1.94,2.045),Ke.visible=!o&&!ge&&Ae.uniforms.power.value>0,o&&(xe.position.set(0,.94,1.72),xe.scale.setScalar(Math.min(2.36/Dt.x,1.41/Dt.y)),xe.rotation.set(-.06,.14-Lt*et(J,3.76,4.17),-.035,"YXZ"));let Sa=et(J,2.71,2.79)*(1-et(J,2.85,3.06)),Ta=et(J,2.79,3.12),Om=et(J,2,2.078)*(1-et(J,2.114,2.17));D.position.z=.57*(Om+Sa),ee.position.set(0,x+.002,b+D.position.z),We.rotation.x=-Lt/2,We.scale.setScalar(Y),ds.position.set(-In.x,-In.y,-ni.min.z),ie.visible=!Vt&&dn>0&&J<=2.045,W&&(W.visible=Vt&&dn>0&&J<=2.755,Se.color.set(kt?.solid?15183447:Z)),kt?.printing&&Ln===1&&(ie.visible=!1,W&&(W.visible=!1)),e.heightLimit.value=J>=2?999:ni.min.z+_e,Xe.value=kt?.solid?10:ni.min.z+_e,C.visible=!!(o&&kt?.printing&&Ln>1&&qi),C.visible&&S!==qi[Ln-2]&&(S=qi[Ln-2],C.geometry.dispose(),C.geometry=Qp(Vt?de:ds.geometry,ni.min.z+(Ln===2?_e/2:_e-.04)+1e-5),C.position.copy(ds.position),C.position.z+=ni.min.z+_e,C.material.color.set(bn[Vt?0:vn.after.filter($e=>Ln-1>$e).length]));let Sn=vn.loading==="left",qc=Sn?0:Lt/2,gs=et(J,4.56,5),Bm=et(J,4.76,5),zm=et(J,5.48,6.36),so=et(J,6.45,7),Yc=et(J,3.76,4.17),km=et(J,4.55,4.73)*(1-et(J,5.01,5.38)),xs=et(J,5,5.36)*(1-et(J,6.42,7)),Hm=De?1.86-(Sn?.63:.47)*xs:2.02-.23*xs,Gm=Math.min(2.62/Dt.x,2.46/Dt.y),Vm=Math.min((Sn?1.72:2)/Dt.x,(Sn?1.78:1.32)/Dt.y),ro=o?ln(Gm,Vm,xs):Hm/Math.max(Dt.x,Dt.y),sr=et(J,4.65,4.86),Zc=ln((o?Sn?1.69:1.31:De?1.7:2.1)/87.4,ro,o?sr:gs),_m=Lt-.31+.24*et(J,3,3.66)-3.26*Yc-.69*Math.sin(Lt*gs)+.39*et(J,4.93,5.46)+.24*so,Wm=De?0:-2.15;Fe.position.set(ln(De?0:-1.16,Wm,gs),ln(De?.14:.08,De?.32:.05,gs),2.43-.24*Bm+.19*so),Sn?Fe.position.x+=(De?.48:.52)*xs:Fe.position.y+=.55*xs,o&&Fe.position.set(0,.08+.35*xs,1.85),Fe.rotation.set(-.19+.09*gs+.08*so,_m,.05*Math.sin(Lt*gs)-.043*so,"YXZ"),o&&(Fe.position.set((Sn?.49*xs:0)-.15*sr,ln(-.64,.2,sr)+(Sn?0:.5)*xs,1.93),Fe.rotation.set(-.1*(1-Yc),(Lt-.24+.2*et(J,3,3.66))*(1-Yc)-Lt*km+.23*so,0,"YXZ")),Fe.scale.setScalar(Zc);let wa=o?Sn?7:-7:vn.wideRight?8:-8,Xm=At(-Nt.x+(Sn?wa:0),-Nt.y+(Sn?o&&Q===10?-.5:0:wa),vn.photoZ-Nt.z-.02).multiplyScalar(o?sr:gs),Ea=At(0,0,kt?.solid?-7.78:-6.38).add(Xm).add(In.clone().applyAxisAngle(At(0,0,1),qc)).multiplyScalar(Zc).applyQuaternion(Fe.quaternion).add(Fe.position),Kc=.41*Math.sin(Lt*gs),oo=At(0,0,1).applyQuaternion(Fe.quaternion);if(Ea.addScaledVector(oo,-Kc),o&&Ea.addScaledVector(oo,Kc),Ve.visible=J>2.045&&kt?.phase===void 0,Ve.visible){let $e=et(J,2.045,2.17),ft=et(J,2.088,2.17);ie.updateWorldMatrix(!0,!1),Ve.position.copy(m.worldToLocal(ie.localToWorld(Nt.clone()))),Ve.position.z+=1.17*et(J,2.045,2.094),Ve.position.lerp(xe.position,ft),Ve.position.y+=.16*Math.sin($e*Lt),ie.getWorldQuaternion(Ve.quaternion).premultiply(m.getWorldQuaternion(new Ft).invert()).slerp(xe.quaternion,ft);let St=et(J,4.55,4.82);if(Ve.position.lerp(Fe.position,St).addScaledVector(oo,Kc*St),Ve.position.z+=.35*Math.sin(Lt*St),Ve.quaternion.slerp(Fe.quaternion,St),Ve.scale.setScalar(ln(ln(R(Dt),xe.scale.x,ft),ro,St)),o&&J>=4.55){let It=et(J,4.55,4.7),en=et(J,4.86,5);Ve.position.copy(xe.position).lerp(Fe.position,sr),Ve.position.z=ln(xe.position.z,Fe.position.z,It),Ve.position.addScaledVector(oo,.56*It*(1-en)),Ve.quaternion.copy(xe.quaternion).slerp(Fe.quaternion,It),Ve.position.addScaledVector(oo,.22*Math.sin(Lt*It)),Ve.scale.setScalar(ln(xe.scale.x,ro,sr))}Ve.children[0].position.copy(Nt).negate()}if(Be=J<5,V.visible=J>2.755&&!!W,V.visible&&(W.visible=!1,W.updateWorldMatrix(!0,!1),se.position.copy(In).negate(),V.position.copy(m.worldToLocal(W.localToWorld(In.clone()))),V.position.z+=1.28*et(J,2.755,2.82),V.position.lerp(Ea,Ta),V.position.y+=(o?0:.34)*Math.sin(Lt*Ta),o&&(V.position.z=ln(V.position.z,Ea.z,et(J,2.755,2.795))),W.getWorldQuaternion(V.quaternion).premultiply(m.getWorldQuaternion(new Ft).invert()).slerp(Fe.quaternion.clone().multiply(new Ft().setFromAxisAngle(At(0,0,1),qc)),Ta),V.scale.setScalar(ln(Y,Zc,o?et(J,2.755,2.79):Ta)),he.forEach(({x:$e,y:ft,slug:St,halo:It},en)=>{let Yn=et(J,3.12,3.49),Yt=et(J,3.49,3.64),Nn=1-Yn;St.visible=J>3.12,kt?.solid&&($e*=30/36,ft*=15/18),It.position.set($e,ft,-.24),St.position.set($e+($e>0?1:-1)*Nn*38,ft+(en===2?-1:1)*Nn*29,1.5-15*(1-Yt)-5*Nn),St.rotation.set(Nn*1.4,Nn*2.2,.4*Nn),It.visible=Yn>.08&&Yt<1,It.scale.setScalar(1+Nn*.7+.28*Math.sin(Lt*Yt))})),Ne(J,kt?.solid),fe.visible=J>5,fe.visible){let $e=et(J,5.03,5.36),ft=1-zm;fe.scale.setScalar(ro),fe.quaternion.copy(Fe.quaternion);let St=Sn?At(vn.wideRight?-104:-88,0,0):At(0,-88,0);fe.position.copy(Ie).addScaledVector(St,ft).multiplyScalar(ro).applyQuaternion(Fe.quaternion).add(Fe.position),o?fe.scale.multiplyScalar($e):(fe.position.x+=Sn?-4*(1-$e):0,fe.position.y+=Sn?.29*(1-$e):-4*(1-$e),fe.rotation.z+=.24*(1-$e)),ze.rotation.z=qc,ze.position.set(Sn?wa:0,Sn?o&&Q===10?-.5:0:wa,-.21),I.position.set(0,0,0),ke.push([9,I,.53,.44])}if(o){let $e=(St,It)=>{if(!St.visible||!It)return;let en=new Ft().setFromAxisAngle(At(0,1,0),-83*Lt/180*It);St.position.z-=5.77+.96*It,St.position.applyQuaternion(en),St.position.z+=5.77,St.quaternion.premultiply(en)};$e(Ve,et(J,2.096,2.17)),$e(V,et(J,2.8,3.12)),$e(fe,1);let ft=kt?.printing?Math.floor(100*(kt.layer-1+kt.fraction)/kt.total):100;Oe.setProgress(ft)}if(j.visible=!!Ot&&Ct&&Le<.1,j.visible){j.material.color.set(Z).multiplyScalar(o?1:2);let $e=0,ft=(St,It=0,en=0,Yn=0)=>te.setXYZ($e++,(St.x-In.x+It)*Y,x+Ue*Y+(o?.0025-Yn:.006),-(St.y-In.y+en)*Y+b);for(let St=1;St<=Qt.n;St++)if(!Ot.lines[St].travel){let It=Ot.lines[St-1],en=St===Qt.n?Qt:Ot.lines[St];if(!o){ft(It),ft(en);continue}let Yn=Math.hypot(en.x-It.x,en.y-It.y);if(!Yn)continue;let Yt=.21*(en.y-It.y)/Yn,Nn=.21*(It.x-en.x)/Yn,Fs=Math.min(.18*Y,.002);for(let ii of[-1,1])ft(It),ft(en),ft(en,Yt*ii,Nn*ii,Fs),ft(It),ft(en,Yt*ii,Nn*ii,Fs),ft(It,Yt*ii,Nn*ii,Fs)}te.needsUpdate=!0,z.setDrawRange(0,$e)}for(let[$e,ft]of ce){let St=e.keys[$e]||{pressed:-1e3},It=$e===1&&Xi<=(ge?.02:1.015)||$e===3&&Xi>=(ge?6.98:6.985);if(ft.userData.disabled=It,$e===1||$e===3){let en=ft.children[0].material;en.color.set(It?9596754:16767895),en.emissiveIntensity=It?.05:1,ft.children[1].material.opacity=It?.43:1}ft.position.z=It?.086:.108-(St.held?.042:.038*(1-et(le-St.pressed,0,180)))}if(me.forEach(($e,ft)=>$e.material=ft<=J*14/7?ft%3===0?g:v:d),B=Tt&&F&&Ot?{root:m,ready:F,index:be,keys:ce,machine:y,head:T,trolley:P,work:ee,strand:j,tube:oe,wire:pe,bank:K,narrow:De,lang:t.lang?.(),pal:bn,f:vn,reverse:Vt,rows:qi,layer:Ln,k:Y,center:In,bedY:x,printing:ie.visible||W.visible,colors:qt.colors,slot:no,payload:$,lamps:me,bed:D,projection:Ke,dock:xe,p:J}:null,o||J>=2.92)return!1;if(ge)return!Re&&Ct&&Rt<4100;if(J<.77||J>2.91)return!Re&&(Ct&&Rt<4100||Rt<1250);let Jc=J<=1,qm=J>=2&&J<2.17,Ym=Jc?l("LOAD","CARGA","C\xC0RREGA")+"   /   "+vn.title:Vt?l("02   /   BACK","02   /   DORSO","02   /   DORS"):l("01   /   FRONT","01   /   FRENTE","01   /   FRONTAL"),Zm=Jc?t.spools(qt.colors.length)+"   \xB7   PLA   \xB7   \xD8 "+t.fmt(.4)+" mm":qm?l("Clear the bed","Retira la pieza","Retira la pe\xE7a"):Vt?l("Opaque PLA \xB7 No supports","PLA opaco \xB7 Sin soportes","PLA opac \xB7 Sense suports"):io?l("Swap after layer ","Cambia tras la capa ","Canvia despr\xE9s de la capa ")+io:l("Finish this color","Termina este color","Acaba aquest color"),Km=Jc?l("Scroll to print","Desliza para imprimir","Llisca per imprimir"):l("LAYER ","CAPA ","CAPA ")+Ln+" / "+(qi?.length||"\u2026")+"   \xB7   "+t.name(Z);return t.caption(Ym,Zm,Km),!Re&&(Ct&&Rt<4100||Rt<1250)}ee.name="physical-build";let Me=Bt(y);Me.add(j);function Ce(){let Q=new Qe(W.geometry,new Mt({roughness:.45}));Q.name="inspection-back";let J=ze.clone();J.rotation.set(0,0,0),J.position.set(0,0,6.38-.21),Q.add(J);for(let{slug:le,x:Re,y:De}of he){let ge=le.clone();ge.position.set(Re,De,1.5),ge.rotation.set(0,0,0),ge.visible=!0,Q.add(ge)}return Q}return{root:m,update:ye,payload:$,inspectionBack:Ce,get backGeometry(){return W?.geometry},get delivered(){return Ve},get backInFlight(){return V.visible?Pe:null},get separate(){return Be},loading(Q){ee.visible=Me.visible=!Q,$.visible=!Q},get ready(){return F},keys:ce,targets:ke,get subject(){return fe.visible?[Ve.children[0],I]:null},get shot(){return B},seekSpool(Q,J){let le=Pc(t.colors(be)),Re=le.steps.flatMap((De,ge)=>De===Q-29?[1+(ge+.36)/le.steps.length]:[]);return Re.find(De=>De>J+.005)??Re[0]??J}}}function Uc(s,e,t){let n=t?null:am().then(i=>i?.clone());return PM(s,null,{frames:[{palette:[]}],housing:n,casework:t,chassisOnly:!0},null,e,null,!0)}var lm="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";var{smoothstep:_i,lerp:Fc}=dt,jr=64,Oc=Math.PI,hm=(s,e)=>Array.from({length:jr},(t,n)=>{let i=2*Oc*n/jr;return new N(14-s*Math.cos(i),s*Math.sin(i),e)}),zh=hm(10,-31),cm=hm(14,0);function IM(){let s=new lt,e=new nt(new Float32Array(jr*36),3);s.setAttribute("position",e);function t(n,i){let r=f=>f.z*Math.cos(n)+f.x*Math.sin(n)-i,o=[],a=0;function l(f){for(let d=2;d<f.length;d++)for(let p of[f[0],f[d-1],f[d]])e.setXYZ(a++,p.x,p.y,p.z)}function c(f){let d=[],p=f.at(-1);for(let v of f){let g=r(p),m=r(v);if(g>0!=m>0){let y=p.clone().lerp(v,g/(g-m));d.push(y),o.push(y)}m<=0&&d.push(v),p=v}l(d)}c(zh);for(let f=0;f<jr;f++){let d=(f+1)%jr;c([zh[f],cm[f],cm[d],zh[d]])}let u=o.reduce((f,d)=>f.add(d),new N).divideScalar(o.length||1),h=f=>Math.atan2(f.y-u.y,f.x-u.x);l(o.sort((f,d)=>h(f)-h(d))),e.needsUpdate=!0,s.setDrawRange(0,a),s.computeVertexNormals()}return{geo:s,fill:t}}function Bc(s,e){let t=0;for(let n=0;n<40;n++){let i=(n+.5)/40,r=14-4*i,o=((e+31*i*Math.cos(s))/Math.sin(s)-14)/r,a=Math.max(-1,Math.min(1,o));t+=r*r*(Math.acos(-a)+a*Math.sqrt(1-a*a))}return t}function um(s,e,t){for(let n=0;n<12;n++){let i=(s+e)/2;t(i)?s=i:e=i}return(s+e)/2}var LM=Bc(.39,0),NM=Bc(1.31,0);function fm(s){let e=new rt;s.add(e),e.name="Mixing cup";let t=new Wt({color:14218495,roughness:.065,ior:1.47,transparent:!0,opacity:.08,side:Gt,depthWrite:!1,envMapIntensity:2.4});t.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 v=normalize(vViewPosition);
   vec3 r=reflect(-v,normal);
   float grazing=1.-clamp(abs(dot(v,normal)),0.,1.);
   float fresnel=.036+.964*pow(grazing,5.);
   // Cool ceiling strips and a warm bounce from the counter.
   float u=r.x+.27*r.y;
   float strip=1.-smoothstep(.012,.027+min(.04,fwidth(u)),abs(u-.43));
   float partner=1.-smoothstep(.004,.011+fwidth(u),abs(u-.52));
   float window=exp(-60.*pow(abs(u+.57),2.));
   float cove=exp(-420.*pow(abs(r.y-.63),2.));
   float warm=exp(-110.*pow(abs(r.y+.64),2.));
   float lamp=(strip+.58*partner)*smoothstep(-.8,.22,r.y)+window*.34+cove*.74;
   float shine=lamp+.37*warm;
   outgoingLight=outgoingLight*.4+vec3(.33,.49,.55)*fresnel+
     vec3(.85,.96,1.)*lamp*1.7+vec3(1.,.62,.29)*warm;
   diffuseColor.a=min(.94,.026+.74*fresnel+.45*shine);
   #include <opaque_fragment>`)};let n=[[0,-32.35],[9.6,-32.35],[10.1,-32.3],[10.38,-32.1],[10.55,-31.7],[10.62,-31],[14.61,-.4],[14.69,-.19],[14.66,.03],[14.55,.16],[14.32,.21],[14.12,.15],[14,0],[10,-31],[9.93,-31.06],[9.6,-31.1],[0,-31.1]].map(f=>new ve(...f)),i=new Qe(new Fi(n,jr),t);i.position.x=14,i.rotation.x=Oc/2,e.add(i);let r=new _t({color:15002856,transparent:!0,opacity:.74,depthWrite:!1});for(let f=1;f<21;f++){let d=-31+f*1.45,p=new Qe(new Vn(14.64+4*d/31,.053,6,24,f%5===0?.75:f%2?.23:.4),r);p.position.set(14,0,d),p.rotation.z=-1.53,e.add(p)}let o=IM(),a=new Qe(o.geo,r);a.frustumCulled=!1,e.add(a);let l=new Qe(new gn(1,1,1,16,32,!0),r);l.name="Pour strand",l.frustumCulled=!1,s.add(l);let c=l.geometry.attributes.position,u=(f,d)=>new N(d===2?-30:-52,(d===2?12:17)+6*_i(f,.2,.73),44+155*(1-_i(f,0,.16))+155*_i(f,.81,1)-4*_i(f,.18,.7));function h(f,d,p,v){let g=[2.05,1.73,1.27][d],m=Fc(LM,NM,_i(f,.16,.81)),y=um(.39,1.31,b=>Bc(b,0)>m),A=Fc(.07,y,_i(f,0,.16))-.98*_i(f,.81,1);e.position.copy(u(f,d)),e.rotation.set(0,-A,Oc,"ZYX"),e.scale.setScalar(g),e.visible=f<1,o.fill(A,f<.16||f>.81?um(-32,0,b=>Bc(A,b)<m):0),a.material=l.material=v;let T=.098/[10,9,12][d],w=Math.max(0,(f-.81)/T),x=Math.min(1,(f-.16)/T);if(l.visible=w<x,!!l.visible){for(let b=0;b<=32;b++){let L=Fc(w,x,b/32),R=f-L*T,F=u(R,d),B=_i(R,.16,.22)*(1-_i(R,.745,.81)),H=(d===2?1.58:2.36)*Math.sqrt(B/(1+2.3*L))*(1+.95*_i(L,.93,1)+.25*Math.exp(-15*L)),D=Fc(F.z+.22,p-.32,.22*L+.78*L*L);for(let k=0;k<=16;k++){let P=k*Oc/8;c.setXYZ(b*17+k,F.x+2.6*L*(2-L)+H*Math.cos(P),F.y+H*Math.sin(P),D)}}c.needsUpdate=!0,l.geometry.computeVertexNormals()}}return h}var{smoothstep:rn,lerp:xa}=dt,Ls=Math.PI,pm=[["Print the tools","In the kit, choose Solid-Flat 01 Aligned and 02 Lid. Print two plates, four stops and two locator pins from Fixtures.",6],["Pour the cavity half","Level tray 01 (about 106 mL). Mix silicone as directed by the supplier. Pour at the edge and let the silicone rise over the pattern.",10],["Pour the lid half","Fill tray 02 separately with about 79 mL of silicone. Let both halves cure for the full time specified for your silicone.",9],["Release the silicone","Peel both halves free. Turn the deep half cavity-up. Check the keys, four vent paths and the three plugs on the lid.",8],["Fill the open mold","Mix the resin to its specified ratio. Wet the four small locator recesses, then fill the open silicone cavity to the rim.",12],["Close the mold","Match the keys at one short end. Roll the lid down toward the other end. Leave the vent paths open over a spill tray.",8],["Clamp and cure","Fit four stops between the plates. Tighten evenly to the stops. Follow the resin supplier\u2019s full cure time before opening.",8],["Release and trim","Remove the plates and peel off the silicone. Trim vent tabs flush. Check all four nubs and the three magnet pockets.",9]],zc=(s,e,t=0,n=0,i=0)=>(s.add(e),e.position.set(t,n,i),e),DM=(s,e=.44,t=.04)=>new Mt({color:s,roughness:e,metalness:t,side:Gt});function dm(s,e){let t=s.attributes.position,n=s.index.array,i=[];for(let o=0;o<n.length;o+=3){let a=[n[o],n[o+2],n[o+1]];if(!a.some(l=>Math.abs(t.getX(l))>56.01||Math.abs(t.getY(l))>44.01))for(let l of a)i.push(t.getX(l),t.getY(l),t.getZ(l)-4)}i.push(-56,-44,e,56,-44,e,56,44,e,-56,-44,e,56,44,e,-56,44,e);let r=new lt;return r.setAttribute("position",new ut(i,3)),r.computeVertexNormals(),r}async function mm(s){let e=["cavity","lid","plate","stop","pin","solid","overflow"],t=Object.fromEntries(await Promise.all(e.map(async P=>[P,await sm("mold-"+P+".bin")]))),n=zc(s,new rt,0,1.66,5.77);n.rotation.y=-83*Ls/180;let i=zc(n,new rt,0,0,-4.8),r=zc(i,new rt,0,0,0);r.name="Aligned casting tools",r.visible=!1;let o=await Yp(),a=_r(14575657,"print",o),l=_r(5617836,"rubber",o),c=DM(12169635,.24,.78),u=_r(3690603,"print",o),h=_r(14259513,"resin",o),f=(P,O,_,U,X)=>zc(r,new Qe(P,O),_,U,X),d=[t.cavity,t.lid].map(P=>f(Xr(P,Ls/6),a));for(let P of["solid","overflow"])t[P]=Xr(t[P],Ls/6);let p=[f(dm(t.cavity,14),l),f(dm(t.lid,8),_r(5617836,"lid",o))];p[0].name="Cavity rubber",p[1].name="Lid rubber";for(let P of["plate","stop","pin"])t[P]=Xr(t[P],Ls/6);let v=[f(t.plate,u),f(t.plate,u)],g=[-65,65].flatMap(P=>[-36,36].map(O=>f(t.stop,u,P,O,-14))),m=g.map(P=>f(new gn(2.5,2.5,45,20).rotateX(Ls/2),c,P.position.x,P.position.y,-3)),y=[-1,1].map(P=>f(t.pin,a,P*8,-58,0)),A=f(t.solid,h),M=f(t.overflow,h);A.name="Trimmed casting",M.name="Casting with vents";let T=fm(r),w=Uint8Array.from(atob(lm),P=>P.charCodeAt(0)),x=new Uint8Array(await new Response(new Blob([w]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());for(let P=0;P<x.length;P+=41*616+2464)for(let O=P+616;O<P+41*616;O++)x[O]+=x[O-616];let b=[Wr(4705211),Wr(15900206)],L=Wr(4705211),R=L.onBeforeCompile;L.onBeforeCompile=P=>{R(P),P.vertexShader=`attribute float wetAge; varying float age;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
age=wetAge;`),P.fragmentShader=`varying float age;
`+P.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float rim=1.-smoothstep(0.,max(.002,fwidth(age)*1.4),age);
   if(age<0.)discard;
   diffuseColor.rgb+=vec3(.33,.39,.38)*rim;`)};let F=f(new tn(111.98,87.98,111,87),L);F.name="Flowing surface";let B=F.geometry.attributes.position,H=new nt(new Float32Array(B.count),1);F.geometry.setAttribute("wetAge",H),F.frustumCulled=!1;function D(P,O){let _=rn(P,0,.16)*(1-rn(P,.81,1));r.position.x=.235*_,r.position.y=-.32*_,r.scale.setScalar(.018-.00345*_);let U=P-.098/pm[[1,2,4][O]][2],X=rn(U,.16,.22)*(1-rn(U,.745,.81)),q=O===2,oe=b[+q],pe=dt.clamp((U-.16)/.65,0,1),K=Math.min(39,Math.floor(40*pe)),ce=O*(41*616+2464),me=ce+K*616,Oe=rn(U,.74,.89),Ae=[18,12,-.055][O],xe=q?-27.4:-49.4,Ke=(q?12:17)+6*rn(U,.2,.73),Ee=q?-8:4,ue=1/0;for(let $=0;$<B.count;$++){let V=B.getX($),se=B.getY($),he=kh(x,ce+41*616,V,se,2)/255,Ne=kh(x,me,V,se,4),fe=kh(x,me+616,V,se,4),ze=xa(Ne,fe,40*pe-K)*.1-(q?10:0),Ie=Math.hypot(V-xe,se-Ke),Fe=X*Math.exp(-Ie*.105)*(.39*Math.sin(Ie*1.35-68*pe)-.44*Math.exp(-Ie*Ie*.24)),tt=q?0:.26*Math.exp(-Math.min(56-Math.abs(V),44-Math.abs(se))),Ve=Math.min(Ae,xa(ze,Ae,Oe)+tt+Fe);H.setX($,q&&he>=1?-1:pe-he+(q?0:Oe*.04)),B.setZ($,Ve),Ie<ue&&(ue=Ie,Ee=Ve)}H.needsUpdate=!0,T(P,O,Ee,oe),L.color.copy(oe.color),L.emissive.copy(oe.emissive),F.visible=U>.16,B.needsUpdate=!0,F.geometry.computeVertexNormals()}function k(P,O){if(r.visible=P>=0,P<0)return;r.rotation.x=-.78,r.scale.setScalar(.018),r.position.set(0,0,0);for(let xe of r.children)xe.visible=!1;let _=p[0],U=p[1],X=d[0],q=d[1],oe=P===5?rn(O,.83,1):P===6?1:P===7?1-rn(O,.12,.23):0;for(let xe of p)xe.material.userData.contact.value=oe;let pe=P===0?1-rn(O,.58,1):0;if(P===0||P===3){let xe=P===3?rn(O,.04,.38):0;r.scale.setScalar(.0095+.0085*(P===0?1-pe:rn(O,.73,1)));for(let[Ke,Ee]of d.entries()){let ue=Ke?1:-1;if(Ee.visible=!0,Ee.scale.setScalar(1),Ee.position.set(ue*64*(P===0?pe:1),0,-58*xe),P===3){let $=p[Ke];$.visible=!0;let V=rn(O,.73,1),se=rn(O,.38,.73);$.position.set(Ke?64+210*rn(O,.64,1):-64*(1-V),0,4+16*xe-20*V),$.rotation.set(Ke?.35*se:Ls*se,0,0),Ee.visible=O<.38}}for(let Ke of y)Ke.visible=P===0&&pe>.99;P===0&&(q.visible=pe>.01,q.position.x=64+96*(1-pe),q.scale.setScalar(pe));return}if(P<3){let xe=d[P-1];xe.visible=!0,xe.scale.setScalar(1),xe.position.set(0,0,0),D(O,P-1);return}let K=P===7?rn(O,.12,.68):0,ce=P===6?rn(O,0,.7):P===7?1-rn(O,0,.22):0;if(_.visible=P<7||O<.76,_.rotation.x=Ls,_.position.set(0,0,-55*K),P===4){D(O,2);return}U.visible=P<7||O<.67;let me=P===5?1.35*(1-rn(O,.08,.96)):K*1.42;U.rotation.set(0,-me,0),U.position.set(56*(Math.cos(me)-1),0,56*Math.sin(me)+K*26);let Oe=P===7?rn(O,.6,.94):0,Ae=P===7?rn(O,.13,.49)*(1-rn(O,.67,.95)):0;r.position.y=-.13*Ae,r.scale.setScalar(.018-.003*ce-.005*Ae);for(let[xe,Ke]of v.entries())Ke.visible=ce>0,Ke.position.z=xe?8+50*(1-ce):-20-50*(1-ce);for(let xe of[...g,...m])xe.visible=ce>.01,xe.scale.z=ce;M.visible=Oe<.5,A.visible=!M.visible;for(let xe of[M,A])xe.rotation.x=Ls-.46*Oe,xe.position.z=K*12}return{stage:r,exit(P){i.visible=P<1,i.scale.setScalar(1-P)},solid:t.solid,resin:h,update:k}}function kh(s,e,t,n,i){let r=112/i,o=88/i,a=dt.clamp((t+56)/i-.5,0,r-1),l=dt.clamp((n+44)/i-.5,0,o-1),c=Math.min(r-2,Math.floor(a)),u=Math.min(o-2,Math.floor(l)),h=e+c+u*r;return xa(xa(s[h],s[h+1],a-c),xa(s[h+r],s[h+r+1],a-c),l-u)}function gm(s){let e=new Map,t=new Map,n=s.clone();return xm(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function xm(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)xm(s.children[n],e.children[n],t)}var kc=class extends li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Hc(t,yt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hc(t,yt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new af(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=$n.extractUrlBase(e);o=$n.resolveURL(c,this.path)}else o=$n.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ls(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===bm){try{o[yt.KHR_BINARY_GLTF]=new lf(e)}catch(h){i&&i(h);return}r=JSON.parse(o[yt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new mf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case yt.KHR_MATERIALS_UNLIT:o[h]=new Wh;break;case yt.KHR_DRACO_MESH_COMPRESSION:o[h]=new cf(r,this.dracoLoader);break;case yt.KHR_TEXTURE_TRANSFORM:o[h]=new uf;break;case yt.KHR_MESH_QUANTIZATION:o[h]=new hf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function UM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function jt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_h=class{constructor(e){this.parser=e,this.name=yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ze(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],yn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Qn(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new us(u),c.distance=h;break;case"spot":c=new ea(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Wh=class{constructor(){this.name=yt.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(e,t,n){let i=[];e.color=new Ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],yn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ct))}return Promise.all(i)}},Xh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},qh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(r,r)}return Promise.all(i)}},Yh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Zh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Jh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ct)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},jh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Qh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ze().setRGB(r[0],r[1],r[2],yn),Promise.all(i)}},$h=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ef=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ze().setRGB(r[0],r[1],r[2],yn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ct)),Promise.all(i)}},tf=class{constructor(e){this.parser=e,this.name=yt.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},nf=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},sf=class{constructor(e){this.parser=e,this.name=yt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},rf=class{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},of=class{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Hc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},af=class{constructor(e){this.name=yt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==fi.TRIANGLES&&c.mode!==fi.TRIANGLE_STRIP&&c.mode!==fi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let v=new it,g=new N,m=new Ft,y=new N(1,1,1),A=new Do(p.geometry,p.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,T),l.SCALE&&y.fromBufferAttribute(l.SCALE,T),A.setMatrixAt(T,v.compose(g,m,y));let M=null;for(let T in l)if(T==="_COLOR_0"){let w=l[T];A.instanceColor=new ns(w.array,w.itemSize,w.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){let x=A.geometry;M=new lt,M.name=x.name;for(let b in x.attributes)M.setAttribute(b,x.attributes[b]);for(let b in x.morphAttributes)M.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(let b of x.groups)M.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),A.geometry=M}let w=l[T];M.setAttribute(T,new ns(w.array,w.itemSize,w.normalized))}Xt.prototype.copy.call(A,p),this.parser.assignFinalMaterial(A),d.push(A)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},bm="glTF",va=12,vm={JSON:1313821514,BIN:5130562},lf=class{constructor(e){this.name=yt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-va,r=new DataView(e,va),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===vm.JSON){let c=new Uint8Array(e,va+o,a);this.content=n.decode(c)}else if(l===vm.BIN){let c=va+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=yt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=df[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=df[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Qr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let p in d.attributes){let v=d.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}h(d)},a,c,yn,f)})})}},uf=class{constructor(){this.name=yt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},hf=class{constructor(){this.name=yt.KHR_MESH_QUANTIZATION}},Gc=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,v=p-c,g=-2*d+3*f,m=d-f,y=1-g,A=m-f+h;for(let M=0;M!==a;M++){let T=o[v+M+a],w=o[v+M+l]*u,x=o[p+M+a],b=o[p+M]*u;r[M]=y*T+A*w+g*x+m*b}return r}},FM=new Ft,ff=class extends Gc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return FM.fromArray(r).normalize().toArray(r),r}},fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ym={9728:nn,9729:Jt,9984:Ul,9985:Fr,9986:$s,9987:An},Mm={33071:ri,33648:yi,10497:Di},Hh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},df={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},OM={CUBICSPLINE:void 0,LINEAR:_s,STEP:Vs},Gh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function BM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Mt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),s.DefaultMaterial}function ir(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zM(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function kM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function HM(s){let e,t=s.extensions&&s.extensions[yt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vh(t.attributes):e=s.indices+":"+Vh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Vh(s.targets[n]);return e}function Vh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function pf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function GM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var VM=new it,mf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new UM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Wn(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ta(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ls(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ir(r,a,i),Wi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[yt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load($n.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Hh[i.type],a=Qr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new nt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Hh[i.type],c=Qr[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,v,g;if(d&&d!==h){let m=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,A=t.cache.get(y);A||(v=new c(a,m*d,i.count*d/u),A=new bi(v,d/u),t.cache.add(y,A)),g=new ai(A,l,f%d/u,p)}else a===null?v=new c(i.count*l):v=new c(a,f,i.count*l),g=new nt(v,l,p);if(i.sparse!==void 0){let m=Hh.SCALAR,y=Qr[i.sparse.indices.componentType],A=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,T=new y(o[1],A,i.sparse.count*m),w=new c(o[2],M,i.sparse.count*l);a!==null&&(g=new nt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,b=T.length;x<b;x++){let L=T[x];if(g.setX(L,w[x*l]),l>=2&&g.setY(L,w[x*l+1]),l>=3&&g.setZ(L,w[x*l+2]),l>=4&&g.setW(L,w[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=ym[f.magFilter]||Jt,u.minFilter=ym[f.minFilter]||An,u.wrapS=Mm[f.wrapS]||Di,u.wrapT=Mm[f.wrapT]||Di,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==Jt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(g){let m=new Ht(g);m.needsUpdate=!0,d(m)}),t.load($n.resolveURL(f,r.path),v,void 0,p)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),Wi(f,o),f.userData.mimeType=o.mimeType||GM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[yt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[yt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[yt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Er,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new is,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Mt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[yt.KHR_MATERIALS_UNLIT]){let h=i[yt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ze(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],yn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,ct)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Gt);let u=r.alphaMode||Gh.OPAQUE;if(u===Gh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Gh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==_t&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==_t){let h=r.emissiveFactor;a.emissive=new Ze().setRGB(h[0],h[1],h[2],yn)}return r.emissiveTexture!==void 0&&o!==_t&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ct)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Wi(h,r),t.associations.set(h,{materials:e}),r.extensions&&ir(i,h,r),h})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Am(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=HM(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[yt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Am(new lt,c,t),c.mode===fi.TRIANGLE_STRIP?f=f.then(d=>Ih(d,ua)):c.mode===fi.TRIANGLE_FAN&&(f=f.then(d=>Ih(d,Br))),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?BM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let v=u[d],g=o[d],m,y=c[d];if(g.mode===fi.TRIANGLES||g.mode===fi.TRIANGLE_STRIP||g.mode===fi.TRIANGLE_FAN||g.mode===void 0){let A=r.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");A&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=A&&M?new Lo(v,y):new Qe(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===fi.LINES)m=new Rs(v,y);else if(g.mode===fi.LINE_STRIP)m=new Ys(v,y);else if(g.mode===fi.LINE_LOOP)m=new Uo(v,y);else if(g.mode===fi.POINTS)m=new Fo(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&kM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Wi(m,r),g.extensions&&ir(i,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&ir(i,h[0],r),h[0];let f=new rt;r.extensions&&ir(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(dt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new jn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new it;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new No(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],p=i.samplers[d.sampler],v=d.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],v=h[3],g=h[4],m=[];for(let A=0,M=f.length;A<M;A++){let T=f[A],w=d[A],x=p[A],b=v[A],L=g[A];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,w,x,b,L);if(R)for(let F=0;F<R.length;F++)m.push(R[F])}let y=new as(r,void 0,m);return Wi(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,VM)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new N().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new wr:c.length>1?u=new rt:c.length===1?u=c[0]:u=new Xt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Wi(u,r),r.extensions&&ir(n,u,r),r.matrix!==void 0){let h=new it;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new rt;n.name&&(r.name=i.createUniqueName(n.name)),Wi(r,n),n.extensions&&ir(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(gm(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Gn||f instanceof Ht)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ns[r.path]===Ns.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Ns[r.path]){case Ns.weights:u=Ti;break;case Ns.rotation:u=wi;break;case Ns.translation:case Ns.scale:u=Bi;break;default:n.itemSize===1?u=Ti:u=Bi;break}let h=i.interpolation!==void 0?OM[i.interpolation]:_s,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let v=new u(l[d]+"."+Ns[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=pf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof wi?ff:Gc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _M(s,e,t){let n=e.attributes,i=new mn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let u=pf(Qr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let v=pf(Qr[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Hn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Am(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=df[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return pt.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Wi(s,e),_M(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?zM(s,e.targets,t):s})}var gf=new WeakMap,WM=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),XM=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),qM=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),bw={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},Vc=class extends li{constructor(e){super(e),this.decoderPaths={js:XM,wasm:WM,dep_js:qM},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=$n.resolveURL("draco_wasm_wrapper.js",e),t.wasm=$n.resolveURL("draco_decoder.wasm",e),t.dep_js=$n.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){let r=new ls(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,ct,n).catch(n)}decodeDracoFile(e,t,n,i,r=yn,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(gf.has(e)){let l=gf.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(l=>(i=l,new Promise((c,u)=>{i._callbacks[r]={resolve:c,reject:u},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),gf.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new lt;e.index&&t.setIndex(new nt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:i,array:r,itemSize:o,stride:a,vertexColorSpace:l}=e.attributes[n],c;if(o===a)c=new nt(r,o);else{let u=new bi(r,a);c=new ai(u,o,0)}i==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(i,c)}return t}_assignVertexColorSpace(e,t){if(t!==ct)return;let n=new Ze;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i),pt.colorSpaceToWorking(n,ct),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new ls(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(i=>{let r=i[0];e||(this.decoderConfig.wasmBinary=i[1]);let o=YM.toString(),a=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){let o=r.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function YM(){let s,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":s=a.decoderConfig,e=new Promise(function(u){s.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(s)});break;case"decode":let l=a.buffer,c=a.taskConfig;e.then(u=>{let h=u.draco,f=new h.Decoder;try{let d=t(h,f,new Int8Array(l),c),p=d.attributes.map(v=>v.array.buffer);d.index&&p.push(d.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:d},p)}catch(d){console.error(d),self.postMessage({type:"error",id:a.id,error:d.message})}finally{h.destroy(f)}});break}};function t(o,a,l,c){let u=c.attributeIDs,h=c.attributeTypes,f,d,p=a.GetEncodedGeometryType(l);if(p===o.TRIANGULAR_MESH)f=new o.Mesh,d=a.DecodeArrayToMesh(l,l.byteLength,f);else if(p===o.POINT_CLOUD)f=new o.PointCloud,d=a.DecodeArrayToPointCloud(l,l.byteLength,f);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!d.ok()||f.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+d.error_msg());let v={index:null,attributes:[]};for(let g in u){let m=self[h[g]],y,A;if(c.useUniqueIDs)A=u[g],y=a.GetAttributeByUniqueId(f,A);else{if(A=a.GetAttributeId(f,o[u[g]]),A===-1)continue;y=a.GetAttribute(f,A)}let M=i(o,a,f,g,m,y);g==="color"&&(M.vertexColorSpace=c.vertexColorSpace),v.attributes.push(M)}return p===o.TRIANGULAR_MESH&&(v.index=n(o,a,f)),o.destroy(f),v}function n(o,a,l){let u=l.num_faces()*3,h=u*4,f=o._malloc(h);a.GetTrianglesUInt32Array(l,h,f);let d=new Uint32Array(o.HEAPF32.buffer,f,u).slice();return o._free(f),{array:d,itemSize:1}}function i(o,a,l,c,u,h){let f=l.num_points(),d=h.num_components(),p=r(o,u),v=d*u.BYTES_PER_ELEMENT,g=Math.ceil(v/4)*4,m=g/u.BYTES_PER_ELEMENT,y=f*v,A=f*g,M=o._malloc(y);a.GetAttributeDataArrayForAllPoints(l,h,p,y,M);let T=new u(o.HEAPF32.buffer,M,y/u.BYTES_PER_ELEMENT),w;if(v===g)w=T.slice();else{w=new u(A/u.BYTES_PER_ELEMENT);let x=0;for(let b=0;b<f;b++){for(let L=0;L<d;L++)w[x+L]=T[b*d+L];x+=m}}return o._free(M),{name:c,count:f,itemSize:d,array:w,stride:m}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}function Sm(s,e,t,n){let[i,r]=s.children,o=e.loading==="left",a=o?"x":"y",l=e.wideRight?7:-7,c=i.geometry.boundingBox,u=c.min[a]+i.position[a],h=r.position.clone(),f=h[a]+l+43-u,d=c.max[a]-c.min[a],p=s.scale.clone(),v=s.position.clone(),g=s.quaternion.clone();n&&(n.children[0].visible=!1,n.rotation.z=o?0:Math.PI/2,n.position.copy(h),n.position[a]+=l,e.key==="space-age-R11"&&(n.position.y-=.5),n.position.z-=6.38,s.add(n));let m=new Ft().setFromEuler(new En(-.08,Math.PI-.3,o?.03:-Math.PI/2,"YXZ")).multiply(g),y=new rt,A=new Qe(new Rn(o?86:54,o?54:86,.32),new Mt({color:16445918,roughness:.64}));A.position[a]=l,A.position.z=-.19;let M=new Mn(t);M.colorSpace=ct;let T=r.material.clone();T.color=r.material.color,T.onBeforeCompile=r.material.onBeforeCompile,T.customProgramCacheKey=r.material.customProgramCacheKey;let w=new Qe(r.geometry,T);y.add(A,w),s.add(y),r.visible=!1;for(let F of y.children)F.material.transparent=!0,F.material.depthWrite=!0;A.renderOrder=1,w.renderOrder=2;let x=3.65,b=1.91;function L(F){let B=(oe,pe)=>dt.smoothstep(F,oe,pe),H=B(.12,.96)*(1-B(2.83,x)),D=F<=b,k=D?B(.93,b):1-B(b,2.87),P=(f+34)*k,O=dt.smoothstep(P,f,f+34),_=1-dt.smoothstep(O,.28,1),U=B(.23,1.23)*(1-B(2.58,3.56)),X=1-U*(1-d/(d+108));s.scale.copy(p).multiplyScalar(X),s.position.copy(v),s.position.x-=p.x*X*U*(f+12)*.46,s.position.y+=p.y*9*Math.sin(Math.PI*H),s.quaternion.copy(g).slerp(m,H),y.position.copy(h),y.position[a]-=P;let q=D?-1:1;y.position[o?"y":"x"]+=q*O*20,y.position.z-=O*12,y.rotation.set(.12*O,q*.32*O,q*.14*O),T.map=D?r.material.map:M,T.opacity=A.material.opacity=_}L(0);function R(){s.remove(y),n&&(s.remove(n),n.material.dispose()),s.position.copy(v),s.scale.copy(p),s.quaternion.copy(g),r.visible=!0,A.geometry.dispose(),A.material.dispose(),T.dispose(),M.dispose()}return{pose:L,dispose:R,duration:x,exchange:b}}function ZM(s,e){return Math.round(s+Math.max(-.85,Math.min(.85,e*.048)))}function KM(s,e,t,n,i=15){let r=s-t,o=e+i*r,a=Math.exp(-i*n);return[t+(r+o*n)*a,(e-i*o*n)*a]}function JM(s,e){let n=(1-e*.24/2)/.76,i=r=>(r-.24*Math.sin(Math.PI*r/.24)/Math.PI)/2;return s<.24?e*s+(n-e)*i(s):s>1-.24?1-n*i(1-s):n*(s-.24/2)+e*.24/2}var xf=s=>Uint8Array.from(atob(s),e=>e.charCodeAt(0)).buffer;function wm(env,redraw){return machine=>{
 const mount=new rt()
 mount.name='Atelier Louis XV'
 machine.add(mount)
 const enamel=new Mt({color:0x103631,roughness:.36,metalness:.22,envMap:env})
 const brass=new Mt({color:0xc19854,metalness:.71,roughness:.29,envMap:env})
 function block(material,w,h,d,x,y,z){
  const part=new Qe(new qr(w,h,d,2,Math.min(.032,h/3)),material)
  part.position.set(x,y,z);mount.add(part);return part
 }
 block(new Mt({color:0x242829}),2.86,2.22,.065,0,-.12,-1.04)
 block(enamel,2.48,.42,1.66,0,-.84,-.09)
 // Small fixed texture tiles keep the finish stable through the pan.
 function surface(w,h,paint,repeat=1){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  paint(c.getContext('2d'),w,h)
  const tex=new Ht(c)
  tex.wrapS=tex.wrapT=1000
  tex.repeat.set(repeat,repeat)
  tex.anisotropy=4;tex.needsUpdate=true
  return tex
 }
 let seed=1823
 function noise(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
 const grain=surface(256,256,(ctx,w,h)=>{
  const pixels=ctx.createImageData(w,h)
  for(let y=0;y<h;y++){
   const line=noise()*28
   for(let x=0;x<w;x++){
    const v=90+line+noise()*120
    pixels.data.set([v,v,v,255],4*(y*w+x))
   }
  }
  ctx.putImageData(pixels,0,0)
 },4)
 const patina=surface(768,128,(ctx,w,h)=>{
  const shade=ctx.createLinearGradient(0,0,0,h)
  for(const [pos,color] of [[0,'#426355'],[.11,'#255145'],[.38,'#163e36'],[.94,'#0c2821'],[1,'#305144']])shade.addColorStop(pos,color)
  ctx.fillStyle=shade;ctx.fillRect(0,0,w,h)
  for(let j=0;j<3200;j++){
   ctx.fillStyle=noise()<.48?'#f7efc908':'#06090811'
   ctx.fillRect(noise()*w,noise()*h,noise()*48,.8)
  }
  // Recessed cooling slots with a burnished lower lip.
  for(let j=0;j<19;j++){
   const x=47+17*j
   for(const [dy,color] of [[3,'#628171'],[0,'#071e1b']]){
    ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,36+dy,8,56,4);ctx.fill()
   }
  }
  for(const x of [18,w-18])for(const y of [20,h-20]){
   ctx.fillStyle='#061d15';ctx.beginPath();ctx.arc(x,y+1,6,0,2*Math.PI);ctx.fill()
   ctx.fillStyle='#ccaf74';ctx.beginPath();ctx.arc(x,y,4.5,0,2*Math.PI);ctx.fill()
   ctx.fillStyle='#624d27';ctx.fillRect(x-3,y-1,6,2)
  }
 })
 patina.colorSpace=ct
 const panel=new Mt({map:patina,metalness:.27,roughness:.55,roughnessMap:grain,bumpMap:grain,bumpScale:.0018,envMap:env})
 const bezel=new Mt({color:0xb99154,metalness:.68,roughness:.52,roughnessMap:grain,envMap:env})
 const inset=new Mt({color:0x091915,metalness:.37,roughness:.33,envMap:env})
 block(panel,2.77,.454,.053,-.164,-1.257,.933)
 block(bezel,.739,.355,.056,.8,-1.257,.964)
 block(inset,.698,.314,.043,.8,-1.257,.986)
 const dial=new Qe(new gn(.119,.124,.069,32),bezel)
 dial.rotation.x=Math.PI/2;dial.position.set(1.34,-1.257,1.005);mount.add(dial)
 const cap=new Qe(new gn(.096,.096,.008,32),brass)
 cap.rotation.x=Math.PI/2;cap.position.set(1.34,-1.257,1.042);mount.add(cap)
 block(inset,.013,.046,.006,1.34,-1.197,1.047)
 // Soft rectangular contact shadow on the writing desk.
 const pad=document.createElement('canvas')
 pad.width=256;pad.height=160
 const ctx=pad.getContext('2d')
 ctx.filter='blur(8px)';ctx.fillRect(18,16,220,128)
 const shade=new Ht(pad);shade.needsUpdate=true
 const shadow=new Qe(new tn(3.84,2.95),new _t({map:shade,color:0x130c07,transparent:true,opacity:.76,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.set(0,-1.574,-.02);mount.add(shadow)
 const reels=[-1,1].map(side=>{
  const x=side*.71
  const stand=new rt()
  mount.add(stand);stand.position.set(x,1.65,.06);stand.rotation.y=side*.34
  const spool=im(stand)
  spool.rotation.set(Math.PI/2,0,0);spool.scale.setScalar(.91)
  const witness=new Qe(new gn(.038,.038,.014,12),brass)
  witness.position.set(.377,.365,0);spool.add(witness)
  const axle=new Qe(new gn(.079,.079,.99,20),brass)
  axle.rotation.x=Math.PI/2;stand.add(axle)
  block(brass,.095,.64,.105,x-side*.153,1.37,-.37)
  block(enamel,.42,.09,.26,x-side*.153,1.18,-.37)
  const tube=new Cs([new N(x-side*.31,1.82,.18),new N(side*.21,1.64,.43),new N(side*.07,1.33,.79),new N(0,1.23,1.03)])
  mount.add(new Qe(new Jo(tube,12,.019,6,false),spool.thread))
  return spool
 })
 block(brass,.145,.19,.14,0,1.17,1.03)
 machine.userData.outlet=new N(0,1.09,1.03)
 let active=1
 machine.userData.tintFeed=m=>m.color.copy(reels[active].thread.color)
 machine.userData.setPair=pair=>reels.forEach((s,i)=>s.thread.color.set(pair[i]))
 machine.userData.feed=(mode,t)=>{
  const progress=mode==='base'?t:mode==='relief'?1+t:mode==='back'?2+t:mode==='clear'?2:null
  if(progress===null)return
  active=mode==='relief'||mode==='clear'?0:1
  reels.forEach((s,i)=>s.rotation.y=(i?1:-1)*SharedBench.feedAngle([2,1,2],i+1,progress))
 }
 machine.userData.loadHousing=function load(){
 delete machine.userData.loadHousing
 const map=new Image()
 map.fetchPriority='auto';map.src='./study/press.webp'
 Promise.all([fetch('./study/press.bin',{priority:'auto'}).then(r=>{if(!r.ok)throw Error('Missing housing');return r.arrayBuffer()}),map.decode()]).then(([data])=>{
  const count=new DataView(data).getUint32(0,true)
  const geo=new lt()
  geo.setAttribute('position',new nt(Float32Array.from(new Int16Array(data,4,count*3),v=>v/32000),3))
  geo.setAttribute('uv',new nt(new Uint16Array(data,4+count*6,count*2),2,true))
  geo.setIndex(new nt(new Uint16Array(data,4+count*10),1))
  geo.scale(1.71,1.57,1.35);geo.computeBoundingBox();geo.translate(0,-1.575-geo.boundingBox.min.y,-.06)
  geo.computeVertexNormals()
  const finish=new Ht(map)
  finish.colorSpace=ct;finish.flipY=false;finish.anisotropy=4;finish.needsUpdate=true
  mount.add(new Qe(geo,new Mt({map:finish,envMap:env,metalness:.28,roughness:.57,roughnessMap:grain,bumpMap:grain,bumpScale:.003,envMapIntensity:.78})))
  machine.userData.housingReady=true
  redraw()
 }).catch(err=>{machine.userData.loadHousing=load;console.warn('Retry housing on next workshop visit',err)})
 }
}}
var jM=[[-6,21,30,0,1.2,0,0,54],[-5,15,23,0,1.2,0,.03,54],[-4,7,14,0,1,1,.11,62],[-2,2.8,8.5,1,1.2,4.1,.19,73],[.7,1.53,7.1,3.6,1.29,3.8,.22,80],[3.2,1.82,5.98,3.8,1.42,2.22,.18,81],[5.14,2.27,3.8,1.3,1.52,.62,.08,76],[4.2,2.42,1.3,.15,1.47,.35,-.06,69],[2.42,2.12,-.07,.04,1.5,.72,-.1,66],[1.32,1.89,-.31,.13,1.57,1.31,-.055,65],[.7,1.78,-.13,.1,1.64,1.65,-.01,67],[.49,1.74,.07,.07,1.68,1.8,0,68],[.43,1.72,.15,.02,1.69,1.89,0,68]],yf=s=>new Cs(jM.map(e=>new N(...e.slice(s,s+3))),!1,"catmullrom",.45),QM=yf(0),$M=yf(3),eA=yf(6),{smoothstep:qn,lerp:vf,radToDeg:Em,degToRad:$r}=dt;function Rm(s,{radius:e,cx:t,cy:n}){let i=new Zt(54,1,.02,240),r=new N,o=new N,a=new N,l=new N(0,1,0),c=8.63/(166*e);return(u,h,f=0)=>{let d=.044*qn(u,.207,.355)*(1-qn(u,.355,.7)),p=u+d+(1-u)*Math.max(0,(u-.8)*5)**2,v=qn(p,0,.21);QM.getPoint(p,i.position),$M.getPoint(p,r),eA.getPoint(p,o);let g=Math.tan($r(o.y/2))*Math.max(1,.57/h)*vf(1,.81,qn(h,.75,1.7)),m=vf(c,g,v);if(v<1){a.subVectors(i.position,r);let b=83*c*Math.pow(a.length()*g/(83*c),v);a.normalize().lerp(s,1-v).normalize(),i.position.copy(r).addScaledVector(a,b/m)}let y=f*qn(p,.13,.255)*(1-qn(p,.255,.41));y&&(a.subVectors(i.position,r).applyAxisAngle(l,-.55*y),i.position.copy(r).add(a),i.position.y+=2.6*y,o.x-=.31*y),i.lookAt(r),i.rotateZ(o.x),i.fov=2*Em(Math.atan(m));let A=83*c/(i.position.distanceTo(r)*m),M=Math.min(t,1-t,n,1-n),T=Math.max(0,A-1)*M/Math.max(.001,.5-M),w=Math.min(qn(p,0,.2),T),x=1-w;return i.userData.departure={zoom:A,center:w},i.setViewOffset(h,1,(.5-t)*h*x,(.5-n)*x,h,1),i}}function Cm(s,{cx:e,cy:t}){let n=new Ai,i=new jn(-1,1,1,-1,0,2),r=new un(1,1),o=new Mn(null);o.colorSpace=ct,o.minFilter=An;let a={opacity:{value:1},shelf:{value:o},origin:{value:new ve(e,1-t)},move:{value:new wt},frame:{value:r.texture},drift:{value:new ve}},l=new xn({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
   void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coord;
   uniform sampler2D frame,shelf;
   uniform vec2 origin;
   uniform vec4 move;
   uniform float opacity;
   uniform vec2 drift;
   void main(){
    vec2 center=mix(origin,vec2(.5),move.y);
    vec2 p=coord-center;
    vec2 stepUV=(p*drift.y+vec2(drift.x,0.))*smoothstep(.15,.55,length(p));
    vec4 c=texture2D(frame,coord)*.28;
    for(int i=1;i<=4;i++){
     vec2 offset=stepUV*(float(i)*.25);
     c+=(texture2D(frame,coord+offset)+texture2D(frame,coord-offset))*.09;
    }
    if(move.z>0. && c.a<1.){
     // Integrate exposure along the outgoing optical flow. Keep the
     // aperture tight around the station and stretch peripheral highlights.
     vec2 radial=p/move.x;
     float shutter=move.w*smoothstep(.04,.44,length(p));
     vec2 sweep=clamp((radial+.44*(origin-.5)/move.x)*shutter,origin+radial-1.,origin+radial);
     // Match the footprint of each sample to the distance between taps.
     // Otherwise bright rims form separate echoes on long exposures.
     float span=length(sweep*vec2(textureSize(shelf,0)));
     float lod=log2(max(1.,span/14.));
     vec3 trail=vec3(0.);
     for(int i=0;i<16;i++){
      float k=(float(i)+.5)/16.;
      vec2 uv=origin+radial-sweep*k;
      trail+=textureLod(shelf,uv,lod).rgb;
     }
     float alpha=(1.-c.a)*move.z;
     c+=vec4(trail*(alpha/16.),alpha);
    }
    gl_FragColor=c;
    #include <colorspace_fragment>
    gl_FragColor*=opacity;
   }`}),c=new Qe(new tn(2,2),l);n.add(c);function u(h,f,d){let p=qn(d,.12,.34)*(1-qn(d,.56,.78)),v=1-qn(d,.085,.202),{zoom:g,center:m}=f.userData.departure;if(a.move.value.set(g,m,v,.63*qn(d,.015,.135)),!p&&!v)return s.render(h,f);let{width:y,height:A}=s.domElement,M=Math.min(1,1440/Math.max(y,A));r.setSize(Math.round(y*M),Math.round(A*M)),a.drift.value.set(.026*p*Math.cos((d-.35)*8),.069*p);let T=s.getRenderTarget();try{s.setRenderTarget(r),s.render(h,f)}finally{s.setRenderTarget(T)}s.render(n,i)}return u.overlay=(h,f,d)=>{let{width:p,height:v}=s.domElement,g=Math.min(1,1440/Math.max(p,v));r.setSize(Math.round(p*g),Math.round(v*g));let m=s.getRenderTarget();try{s.setRenderTarget(r),s.render(h,f)}finally{s.setRenderTarget(m)}return a.move.value.z=0,a.drift.value.set(0,0),a.opacity.value=d,l.transparent=!0,l.premultipliedAlpha=!0,()=>{let y=s.autoClear;try{s.autoClear=!1,s.render(n,i)}finally{s.autoClear=y}}},u.depart=h=>{o.image=h,o.needsUpdate=!0},u.dispose=()=>{o.dispose(),r.dispose(),c.geometry.dispose(),l.dispose()},u}var Pm=new it().makeRotationY(Math.PI).scale(new N(.29,.29,.29)).setPosition(0,1.0875+.29*1.94,0),_c=new it().makeRotationY($r(94)).scale(new N(.5,.5,.5)).setPosition(0,1.71,0),tA=Pm.clone().invert(),nA=new Ft().setFromAxisAngle(new N(0,1,0),-Math.PI);function Im(s,e,{yaw:t,pitch:n,h:i}){let r=t===268,o=r?_c.clone().invert():tA,a=r?new Ft().setFromAxisAngle(new N(0,1,0),$r(-94)):nA,l=qn(e,.735,1),c=new Ft().setFromEuler(new En($r(n),-$r(t),0,"YXZ")),u=s.quaternion.clone().premultiply(a).slerp(c,l),h=s.position.clone().applyMatrix4(o).multiplyScalar(1-l),f=new En().setFromQuaternion(u,"YXZ"),d=vf(Math.tan($r(s.fov/2)),i,l);return s.position.copy(h).applyMatrix4(r?_c:Pm),s.quaternion.copy(u).premultiply(a.clone().invert()),s.fov=Em(2*Math.atan(d)),s.updateProjectionMatrix(),{position:h,q:u,zoom:d,yaw:-f.y,tilt:f.x}}function Mf(s,e){let r=Math.max(0,Math.min(s,e)-360),o=.025,a=4e3,l=(1-o)*Math.exp(-r/112)+o*Math.exp(-r/a),c=(1-o)*112*-Math.expm1(-r/112)+o*a*-Math.expm1(-r/a),u=Math.max(0,s-360-r),h=Math.min(1,u/300),f=(1-l)*300*(h-h*h*h+.5*h**4);return{progress:(Math.min(s,360)+c+u-f)/3600,bank:qn(r,0,550),drift:r*.001,blend:qn(s-e,0,140)}}var Lm=['data:image/webp;base64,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', 'data:image/webp;base64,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'];var iA="study/station.bin?v=ae680ec5b6ab0d29a4b211cfdd070c95c7e468616513e5a9bf720ce7c5d0c96d";async function sA(s){let e=new Uint32Array(s,0,1)[0],t=4+Math.ceil(e/4)*4,{root:n,materials:i,tracks:r,duration:o,receivers:a}=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,e))),l=(U,[X,q])=>new U(s,t+X,q),c=(U,X)=>new nt(Float32Array.from(l(Int16Array,U),q=>q/3200),X),u=a.map(U=>{let X=Math.sqrt(U[1]/2),q=new Ui(l(Uint8Array,U),X,X,Hi);return q.magFilter=q.minFilter=Jt,q.needsUpdate=!0,q}),h=await Promise.all(i.map(async([U,X,q,oe,pe,K,ce])=>{let me=new Mt({color:new Ze(...U),metalness:q,roughness:X,emissive:new Ze(...oe),side:Gt,opacity:pe,transparent:pe<1,depthWrite:pe===1});if(K){let Oe=URL.createObjectURL(new Blob([l(Uint8Array,K)],{type:"image/jpeg"}));try{me.map=await new Wn().loadAsync(Oe),me.map.flipY=!1,me.map.colorSpace=ct}finally{URL.revokeObjectURL(Oe)}}return me.name=ce,rA(me,u),me}));function f({mesh:U,name:X,pos:q,q:oe,scale:pe,children:K}){let ce;if(U){let me=new lt;me.setIndex(new nt(l(Uint16Array,U.idx),1)),me.setAttribute("position",c(U.pos,3)),me.setAttribute("normal",new nt(l(Int8Array,U.normal),3,!0)),me.setAttribute("baked",new nt(U.shade?l(Uint8Array,U.shade):new Uint8Array(me.attributes.position.count*2).fill(255),2,!0)),U.uv&&me.setAttribute("uv",new nt(Float32Array.from(l(Int16Array,U.uv),Oe=>Oe/8192),2)),U.targets&&(me.morphTargetsRelative=!0,me.morphAttributes.position=U.targets.map(Oe=>c(Oe,3))),ce=new Qe(me,h[U.m])}else ce=new rt;return ce.name=X,ce.position.fromArray(q),ce.quaternion.fromArray(oe),ce.scale.fromArray(pe),K.forEach(me=>ce.add(f(me))),ce}let d=f(n),p=new as("Browse",o,r.map(([U,X,q])=>{let oe=U.endsWith("quaternion")?wi:U.endsWith("Influences")?Ti:Bi;return new oe(U,l(Float32Array,X),l(Float32Array,q))})),v=new na(d);v.clipAction(p).play();let g=[];d.getObjectByName("Traveler").traverse(U=>{U.name.startsWith("joint_")&&g.push(U)}),v.setTime(0);let m=g.map(U=>U.quaternion.clone()),y=m.map(U=>U.clone()),A=U=>d.getObjectByName("joint_"+U),M=A("waist"),T=A("chest"),w=A("head_turn"),x=A("head_nod"),b=A("left_shoulder"),L=A("left_elbow"),R=A("left_index_knuckle"),F=x.getObjectByName("eyes"),B=new _t({color:16774362,toneMapped:!1}),H=new Si(.0052,8,6);for(let U of[-1,1]){let X=new Qe(H,B);X.position.set(U*.053-.006,.111,.138),F.add(X)}let D=new Qe(new Si(1,16,10),new Mt({color:3740686,roughness:.72}));D.position.set(0,.039,.1425),x.add(D);function k(U,X,q){F.scale.y=1-.92*U+.24*X,F.position.y=.099*(1-F.scale.y),F.position.z=.002*X,D.visible=q>.02,D.scale.set(.012+.006*q,.002+.015*q,.0045)}k(0,0,0);let P=new N,O=!1;function _(U,X=0,q){if(O&&g.forEach((V,se)=>V.quaternion.copy(y[se])),v.setTime(U),O=!!q&&X>.24,!O){k(0,0,0);return}let oe=(V,se)=>dt.smoothstep(X,V,se),pe=oe(.24,.41);g.forEach((V,se)=>{y[se].copy(V.quaternion),V.quaternion.slerp(m[se],pe)});let K=oe(.33,.49)*(1-oe(.51,.647)),ce=oe(.49,.545)*(1-oe(.545,.599)),me=oe(.466,.558),Oe=oe(.505,.628),Ae=oe(.54,.656)*(1-oe(.674,.778)),xe=oe(.489,.504)*(1-oe(.504,.521)),Ke=oe(.506,.547)*(1-oe(.562,.703)),Ee=oe(.52,.565)*(1-oe(.583,.686));k(xe,Ke,Ee),b.rotateY(-.46*K),L.rotateX(.41*K+.28*ce+.17*Oe),R.rotateX(.38*oe(.532,.6)),A("right_collarbone").rotateZ(-.14*ce),A("right_shoulder").rotateX(.39*oe(.514,.602)),A("right_elbow").rotateX(.56*oe(.531,.612)-.19*oe(.625,.731)),A("right_wrist").rotateY(-.26*oe(.557,.641)),M.rotateY(.21*Oe),M.rotateZ(.086*ce-.129*Ae),T.rotateY(.39*Oe+.135*oe(.61,.742)),T.rotateZ(.091*ce-.17*Ae),T.worldToLocal(P.copy(q.position)).sub(w.position);let ue=Math.atan2(P.x,P.z),$=-Math.atan2(P.y-.17,Math.hypot(P.x,P.z));w.rotateY(dt.clamp(ue,-1.2,1.2)*me),x.rotateX($*me-.111*ce+.057*Ae),x.rotateZ(-.074*ce+.325*oe(.548,.635)-.26*oe(.647,.736))}return{model:d,mixer:v,pose:_}}function rA(s,e){let t=s.name==="Oxblood vinyl",n=s.metalness>.5;t&&(s.roughness=.32,s.color.setHex(10230035)),s.name==="Porcelain enamel"&&(s.roughness=.29,s.metalness=.09),s.name==="Nickel"&&(s.roughness=.16),s.name==="Cherry candy lacquer"&&(s.roughness=.19),s.name==="Canopy"&&(s.opacity=.15,s.roughness=.16),(s.name==="Warm neon"||s.name==="Ion light")&&(s.emissiveIntensity=1.3),s.customProgramCacheKey=()=>s.name,s.onBeforeCompile=i=>{i.uniforms.floorLight={value:e[0]},i.uniforms.counterLight={value:e[1]};let r=`varying vec3 stationP; varying vec2 stationLight;
`;i.vertexShader=r+`attribute vec2 baked;
`+i.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   stationP=position;stationLight=baked;
  `),i.fragmentShader=r+`
   uniform sampler2D floorLight,counterLight;
   float grain(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
   }
  `+i.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec3 p=stationP;
   vec2 lightPair=stationLight;
   vec2 st=p.xz+vec2(.37,.53)*p.y;
   float r=length(p.xz);
   float fleck=grain(floor(st*90.));
   ${s.name==="Orbital map"?`
    totalEmissiveRadiance+=diffuseColor.rgb*vec3(.22,.14,.055)*smoothstep(2.54,2.93,p.y);
   `:""}
   ${s.name==="Dark terrazzo"?`
    if(abs(p.y+.005)<.002){
     lightPair=texture2D(floorLight,p.xz/12.8+.5).rg;
     vec2 seam=abs(fract(st*1.25)-.5)/max(fwidth(st*1.25),vec2(.0001));
     diffuseColor.rgb*=.84+.34*fleck-.28*(1.-smoothstep(.0,.78,min(seam.x,seam.y)));
     diffuseColor.rgb+=.054*smoothstep(.90,1.,fleck);
    }`:""}
   ${s.name==="Porcelain enamel"?`
    if(abs(p.y-1.0875)<.002&&r<2.23){
     lightPair=texture2D(counterLight,p.xz/4.48+.5).rg;
     diffuseColor.rgb*=.85+.12*fleck;
    }
    if(p.y<-.1&&r>1.){
     vec2 panels=vec2(atan(p.x,p.z)*3.81972,asin(clamp((p.y-1.05)/6.44,-1.,1.))*5.1);
     vec2 gap=abs(fract(panels+.5)-.5)/max(fwidth(panels),vec2(.0001));
     diffuseColor.rgb*=.90+.096*grain(floor(panels))-.38*(1.-smoothstep(.0,.82,min(gap.x,gap.y)));
    }`:""}
   ${s.name==="Traveler mat_0f5257"?`
    float weave=sin(p.x*2200.)*sin((p.y+p.z)*2200.);
    diffuseColor.rgb*=1.24+.13*fleck+.08*weave*(1.-smoothstep(.001,.003,length(fwidth(p))));
   `:""}
   ${s.name==="Traveler mat_8fa286"?`
    diffuseColor.rgb*=.97+.1*fleck;
   `:""}
   ${t?"diffuseColor.rgb*=.85+.22*fleck;":""}
   ${n?"diffuseColor.rgb*=.9+.12*grain(floor(st*vec2(9.,220.)));":""}
   ${s.name==="Walnut"?"diffuseColor.rgb*=.69+.30*sin(p.y*75.+sin(st.x*19.))+.14*fleck;":""}
  `).replace("#include <opaque_fragment>",`
   float occlusion=lightPair.x;
   float keyVisibility=lightPair.y;
   vec3 baseLight=reflectedLight.directDiffuse+reflectedLight.directSpecular;
   outgoingLight=(outgoingLight-totalEmissiveRadiance-baseLight*(.76*(1.-keyVisibility)))*occlusion+totalEmissiveRadiance;
   ${["Nickel","Cherry candy lacquer"].includes(s.name)?`
    vec3 ray=reflect(-normalize(vViewPosition),normal);
    vec3 worldRay=transformDirectionByInverseViewMatrix(ray,viewMatrix);
    float band=abs(worldRay.y-.28);
    float glint=1.-smoothstep(.012,.036+fwidth(band),band);
    outgoingLight+=vec3(1.,.72,.4)*glint*occlusion*(.19+.78*pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.));
   `:""}
   // Filmic shoulder keeps the pale enamel and chrome from clipping.
   outgoingLight=max(outgoingLight,vec3(0.));
   outgoingLight=outgoingLight*(1.+.14*outgoingLight)/(1.+.78*outgoingLight);
   #include <opaque_fragment>
  `)}}async function Nm(s,e,t){let n=await fetch(iA,{priority:s,signal:e});if(!n.ok)throw Error("Station unavailable");let i=new TransformStream({transform(o,a){t(),a.enqueue(o)}}),r=await new Response(n.body.pipeThrough(i).pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return sA(r)}function Dm(s,e,t,n,posters){let i=!1,r,o=-1/0,a=0,l,c=new Ai,u=new jn(-8.63,8.63,8.63,-8.63,.1,60);c.environment=e;let h=new Qn(16771797),f=new Qn(10280190,2.1);h.position.set(-5,9,6),f.position.set(4,4,-6);let d=new us(16756066,6,7);d.position.set(0,3,0);let p=new cs(16774111,8733244,.69);c.add(h,f,d,p);let v=Lm.map((k,j)=>{if(posters?.[j])return ya(posters[j]);let P=new Wn().load(k,n);return P.colorSpace=ct,P}),g=v[0],m=new Qe(new tn(2,2),new _t({map:g,transparent:!0,depthWrite:!1,toneMapped:!1}));t.add(m);let y={value:g},A={value:0};m.material.onBeforeCompile=k=>{k.uniforms.stationLive=y,k.uniforms.stationBlend=A,k.fragmentShader=`uniform sampler2D stationLive;uniform float stationBlend;
`+k.fragmentShader.replace("#include <map_fragment>",`
   vec4 still=texture2D(map,vMapUv);
   vec4 video=texture2D(stationLive,vMapUv);
   diffuseColor*=mix(still,video,stationBlend);
   diffuseColor.a*=1.-smoothstep(.986,1.,length(vMapUv-.5)*2.);
  `)};let M,T,w=-1,x=!1;function b(k=()=>{}){if(i||r)return;let P=T=new AbortController;i=Nm("high",P.signal,k).catch(O=>{if(P.signal.aborted)throw O;return Nm("high",P.signal,k)}).then(O=>{T===P&&(r=O,c.add(r.model))}).catch(O=>{P.signal.aborted||console.warn("Using the station still",O)}).finally(()=>{T===P&&(i=!1)})}function L(k){l=k;let P=dt.clamp((k-.2)/.8,0,1);h.intensity=.19+3.06*P,h.position.set(-5,5+4*P,6),f.intensity=1.05+P,p.color.setRGB(.37+.63*P,.52+.37*P,1-.23*P),p.intensity=.31+.38*P,c.environmentIntensity=.18+.59*P,d.intensity=6.4-3.4*P}let R=new rt,F=new Map;R.matrixAutoUpdate=!1,R.matrix.copy(_c),c.add(R);function B(k){if(R.visible=!!k?.children.length,!!R.visible){for(let P of k.children){let O=F.get(P);O||(O=P.clone(),O.matrixAutoUpdate=!1,F.set(P,O),R.add(O)),P.updateWorldMatrix(!0,!1),O.matrix.copy(P.matrixWorld),O.matrixWorldNeedsUpdate=!0,O.visible=P.visible}for(let[P,O]of F)P.parent!==k&&(O.visible=!1)}}function H(k,P){L(P),r?.pose(k),B(t.parent?.getObjectByName("gallery"));let O=new N(0,1.2,0);u.position.setFromSphericalCoords(26,.87+.04*Math.sin(k*.37),.21+.2*Math.sin(k*.32)+(m.userData.launchTurn||0)).add(O),u.lookAt(O);m.userData.stationView=u.position.clone().sub(O).normalize().toArray();let _=s.getRenderTarget(),U=s.shadowMap.needsUpdate;s.shadowMap.needsUpdate=!1;try{s.setRenderTarget(M),s.render(c,u)}finally{s.setRenderTarget(_),s.shadowMap.needsUpdate=U}}// Resolve only the visible livery. Retain the embedded preview offline.
const detailed=new Set
function D(k,P,O){
 const index=O<.6?1:0
 if(k<55&&!navigator.connection?.saveData)window.OrbMotion?.warmStation?.(m,index===1)
 if(k<55&&!r&&!navigator.connection?.saveData&&!detailed.has(index)){
  detailed.add(index)
  new Wn().load('./study/station-side-'+index+'.webp?v=243',texture=>{
   texture.colorSpace=ct
   const old=v[index]
   v[index]=texture
   if(m.material.map===old)m.material.map=texture
   if(y.value===old)y.value=texture
   old.dispose();n()
  })
 }
 if(m.material.map=v[O<.6?1:0],k>=55)return !phoneGPU()&&M&&(M.dispose(),M=null,y.value=g,R.clear(),F.clear(),o=-1/0,A.value=0,w=-1,x=!1),m;let _=t.parent?.getObjectByName("gallery")?.children.length??0;if(!r)return m;if(!M){let U=dt.clamp(Math.ceil(s.domElement.height*.95/64)*64,640,1152);if(phoneGPU())U=448;M=new un(U,U,{samples:phoneGPU()?0:2})}return A.value=1,(l!==O||_!==w||r&&(!x||P-o>=60||P<o))&&(w=_,x=!!r,a=P&&r?a+Math.min(100,P-o)*.001*A.value:0,o=P,H(a,O),y.value!==M.texture&&(y.value=M.texture)),m}return D.warm=()=>{for(let k of v)k.image&&s.initTexture(k)},D.flight=(k=m.userData)=>{let P=t.parent?.getObjectByName("gallery");if(!P)return null;let O=0,_=0,U=0,X=0;b(()=>{O++});let q=x&&!!r,oe=q?u.position.clone().sub(new N(0,1.2,0)).normalize():new N().setFromSphericalCoords(1,.87,.21),pe=Rm(oe,k),K=Cm(s,k),ce=new Qe(m.geometry,new _t({map:M?.texture??m.material.map,depthTest:!1,transparent:!0,depthWrite:!1,toneMapped:!1}));ce.renderOrder=100,ce.position.set(0,1.2,0),ce.scale.setScalar(8.63),c.add(ce);let me=a,Oe=q?-300:1/0,Ae,xe,Ke=new Zt,Ee=new N(0,1.2,0),ue=8.63/(166*k.radius);function $(V,se,he,Ne){let{bank:fe,blend:ze,drift:Ie}=Ae,Fe=pe(V,se,fe),tt=.12*Math.sin(Ie*1.3)+.38*V;if(!q&&V<.235){ze===1&&(xe??=Mf(Oe+140,Oe).progress);let I=xe===void 0?0:dt.smoothstep(V,xe,.235),Be=Fe.position.distanceTo(Ee)*Math.tan(Fe.fov*Math.PI/360),ke=83*ue/Fe.userData.departure.zoom,ee=dt.lerp(ke/165,Math.tan(Fe.fov*Math.PI/360),I);Ke.position.copy(Ee).addScaledVector(oe,83),Ke.lookAt(Ee),Ke.rotateZ(-tt),Fe.quaternion.slerp(Ke.quaternion,1-I);let We=dt.lerp(ke,Be,I)/ee,Se=Fe.position.clone().sub(Ee).normalize().lerp(oe,1-I).normalize();Fe.position.copy(Ee).addScaledVector(Se,We),Fe.fov=360*Math.atan(ee)/Math.PI,Fe.updateProjectionMatrix()}if(V<.84&&(L(he),r?(r.model.visible=ze>0,r.pose(me+V*3.48,V,Fe),B(P),R.visible=ze>0):R.visible=!1,ce.visible=!r||ze<1,ce.visible&&(ce.quaternion.copy(Fe.quaternion),ce.rotateZ(tt),ce.material.opacity=r?1-ze:1)),V<.74){K(c,Fe,V);return}let Ve=Im(Fe,V,Ne);return V<.84&&r&&(Ve.overlay=K.overlay(c,Fe,1-dt.smoothstep(V,.74,.84))),Ve}return $.progress=(V,se=V)=>{if(!i&&Oe===1/0&&(Oe=V),Ae=Mf(V,Oe),O!==_&&(_=O,U=se,X=V),!r&&(!i||se-U>=5500&&V-X>=3500||se-U>=2e4||se>=6e4))return null;let he=Ae.progress;return he-.14*dt.smoothstep(he,.399,.89)},$.depart=K.depart,$.dispose=()=>{i&&(T.abort(),T=null,i=!1),r&&(r.model.visible=!0),o=-1/0,ce.removeFromParent(),ce.material.dispose(),K.dispose()},$},D.flight.pending=()=>i,D}var eo=class s extends Qe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,i=t.color!==void 0?new Ze(t.color):new Ze(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Un,h=new N,f=new N,d=new N,p=new it,v=new N(0,0,-1),g=new wt,m=new N,y=new N,A=new wt,M=new it,T=new un(r,o,{samples:c,type:ti}),w=new xn({name:l.name!==void 0?l.name:"unspecified",uniforms:bc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=T.texture,w.uniforms.color.value=i,w.uniforms.textureMatrix.value=M,this.material=w,this.onBeforeRender=function(x,b,L){let R=this.getReflectionCamera(L);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(L.matrixWorld),p.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),m.subVectors(f,d),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(f),p.extractRotation(L.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(d),y.subVectors(f,v),y.reflect(h).negate(),y.add(f),R.position.copy(m),R.up.set(0,1,0),R.up.applyMatrix4(p),R.up.reflect(h),R.lookAt(y),R.far=L.far,R.updateMatrixWorld(),R.projectionMatrix.copy(L.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(R.projectionMatrix),M.multiply(R.matrixWorldInverse),M.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(R.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let B=R.projectionMatrix;R.isOrthographicCamera?(A.x=(Math.sign(g.x)+B.elements[8])/B.elements[0],A.y=(Math.sign(g.y)+B.elements[9])/B.elements[5],A.z=-L.far,A.w=1):(A.x=(Math.sign(g.x)+B.elements[8])/B.elements[0],A.y=(Math.sign(g.y)+B.elements[9])/B.elements[5],A.z=-1,A.w=(1+B.elements[10])/B.elements[14]),g.multiplyScalar(2/g.dot(A)),B.elements[2]=g.x,B.elements[6]=g.y,R.isOrthographicCamera?(B.elements[10]=g.z-a,B.elements[14]=g.w-1):(B.elements[10]=g.z+1-a,B.elements[14]=g.w),n.visible=!1;let H=x.getRenderTarget(),D=x.xr.enabled,k=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(T),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(b,R),x.xr.enabled=D,x.shadowMap.autoUpdate=k,x.setRenderTarget(H);let P=L.viewport;P!==void 0&&x.state.viewport(P),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let b=this._reflectionCameras.get(x);return b===void 0&&(b=x.clone(),this._reflectionCameras.set(x,b)),b}}};eo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ci=s=>document.querySelector(s),Af=Math.PI/180;function ya(s){let e=new Ht(s);return e.colorSpace=ct,e.anisotropy=4,e.needsUpdate=!0,e}async function bf(s){
 // Keep a stable pixel source through delayed uploads and context restores.
 // The window's alpha cutout must survive both the main and reserve decode.
 for(const candidate of [s,s.dataset.reserve]){
  if(!candidate)continue
  const probe=document.createElement('canvas')
  try{
   const image=typeof candidate==='string'?new Image():candidate
   if(image!==candidate)image.src=candidate
   await image.decode()
   if(!image.naturalWidth)continue
   const mobile=phoneGPU()
   const limit=mobile?(s.classList.contains('plate')?1152:1536):24
   const width=probe.width=Math.min(image.naturalWidth,limit)
   const height=probe.height=Math.max(1,Math.round(width*image.naturalHeight/image.naturalWidth))
   const ctx=probe.getContext('2d',{willReadFrequently:true})
   ctx.translate(0,height);ctx.scale(1,-1)
   ctx.drawImage(image,0,0,width,height)
   const pixels=ctx.getImageData(0,0,width,height).data
   let lit=0,clear=0
   for(let y=0;y<16;y++)for(let x=0;x<24;x++){
    const i=4*(Math.floor((y+.5)*height/16)*width+Math.floor((x+.5)*width/24))
    if(pixels[i+3]<64)clear++
    else if(Math.max(pixels[i],pixels[i+1],pixels[i+2])>22)lit++
   }
   if(lit<12||(s.hasAttribute('data-window')&&clear<4))continue
   if(!mobile)return ya(image)
   const tex=new Ui(new Uint8Array(pixels.buffer),width,height)
   tex.colorSpace=ct
   tex.magFilter=Jt;tex.minFilter=An;tex.generateMipmaps=true
   tex.needsUpdate=true
   return tex
  }catch(error){console.warn('Retrying room texture',error)}
  finally{probe.width=probe.height=1}
 }
 return null
}
function Pi(s,e,t,n={}){return new Qe(new tn(s,e),new _t({map:t,...n}))}function oA(){let s=eo.ReflectorShader,e={...s,uniforms:{...s.uniforms,grain:{value:null},moon:{value:0}},vertexShader:`varying vec2 board;
`+s.vertexShader.replace("vUv =","board = uv; vUv ="),fragmentShader:`varying vec2 board; uniform sampler2D grain; uniform float moon;
${lightProfile}
`+s.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );",`
 vec2 p=vUv.xy/vUv.w;
 vec3 oak=texture2D(grain,board*vec2(2.,9.)).rgb;
 // Blur across the fibres. The base reflector already sampled the centre.
 vec2 d=vec2(.0018,.0068)*(1.5-oak.r);
 vec3 mirror=.40*base.rgb+.30*(texture2D(tDiffuse,p+d).rgb+texture2D(tDiffuse,p-d).rgb);
 vec2 m=(board-.5)*vec2(12.,10.);
 float depth=5.-m.y;
 // Project the two muntins and crossbars from the opening at +Z.
 float x=m.x-.27*depth;
 float pen=.035+.029*depth;
 float beam=(1.-smoothstep(1.54-pen,1.54+pen,abs(x)))*smoothstep(.42,.89,depth)*(1.-smoothstep(6.6,7.7,depth));
 beam*=(1.-band(abs(x)-.51,pen+.035))*(1.-band(abs(depth-4.13)-1.12,pen+.07));
 float pool=band(m.x,4.7)*band(depth,8.);
 float edge=min(6.-abs(m.x),5.-abs(m.y));
 float ao=1.-.52*band(edge,.52)-.21*band(edge,1.25);
 float varnish=clamp(.65-oak.r*.54+.12*pool,.22,.62);
 vec3 sun=oak*vec3(.57,.51,.47)*(.69+.72*pool)+beam*(oak+.08)*vec3(.96,.81,.56);
 vec3 dusk=oak*vec3(.044,.075,.153)+beam*vec3(.064,.12,.26)*(.24+oak.r);
 dusk+=oak*vec3(.28,.11,.031)*band(m.y+4.,3.2);
 gl_FragColor=vec4((mix(sun,dusk,moon)+mirror*varnish)*ao,1.);`)},t=new eo(new tn(12,10),{textureWidth:phoneGPU()?288:640,textureHeight:phoneGPU()?192:448,multisample:0,clipBias:.001,shader:e}),n=ya(Ci("#wood"));return n.wrapS=n.wrapT=yi,t.material.uniforms.grain.value=n,t.rotation.x=-Math.PI/2,t}function Wc(s){if(s instanceof ArrayBuffer)return s;return Uint8Array.from(atob(s),e=>e.charCodeAt(0)).buffer}function aA(s,e,t){let n=new rt;for(let[h,f,d,prepared]of e){let p=new lt;if(p.setAttribute("position",new nt(prepared?.pos||Float32Array.from(new Int16Array(Wc(f)),g=>g/32e4),3)),p.setIndex(new nt(new Uint16Array(Wc(d)),1)),prepared?(p.setAttribute("normal",new nt(prepared.normal,3)),p.userData.edge=prepared.edge):p.computeVertexNormals(),h===0){let g=p.attributes.position,m=new Float32Array(g.count*3);for(let y=0;y<g.count;y++){let A=dt.smoothstep(g.getZ(y),4e-4,.007);m[3*y]=.54+.46*A;m[3*y+1]=.43+.57*A;m[3*y+2]=.32+.68*A}p.setAttribute("color",new nt(m,3))}let v=new Qe(p,h?new Mt({roughness:.8}):new Mt({vertexColors:!0,metalness:.76,roughness:roomFinish.gilt,envMap:t,envMapIntensity:1.55}));v.userData.slot=h,n.add(v)}finishSupport(n.children.find(o=>o.userData.slot===1),n.children.find(o=>o.userData.slot===0));let i=s.entry==="bottom",r=Pi(i?.046:.062,i?.062:.046,null);// Lift print midtones while retaining a dark black point and clear ivory margins.
 const lift={value:0}
 r.material.onBeforeCompile=shader=>{
  shader.uniforms.portraitLift=lift
  shader.fragmentShader='uniform float portraitLift;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   float value=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
   float detail=smoothstep(.008,.065,value)*(1.-smoothstep(.12,.46,value));
   diffuseColor.rgb*=1.+portraitLift*detail;
   diffuseColor.rgb+=.55*diffuseColor.rgb*(1.-diffuseColor.rgb);`)
 }
 r.position[i?"y":"x"]=s.entry==="right"?-.006:.006,r.position.z=-15e-5;let o=Pi(i?.054:.086,i?.086:.054,null,{color:16774365});o.position.z=-2e-4,n.add(r,o);let a=new mn().setFromObject(n),l=a.getSize(new N),c=Math.max(l.x,l.y),u=Pi(c*1.3,c*1.3,ya(s.shade),{color:2100997,transparent:!0,opacity:.83,depthWrite:!1});return u.name="contact",u.position.set(.002,-.003,a.min.z-4e-4),n.add(u),{group:n,span:c,light(h){for(const part of n.children)if(part.userData.slot===0)part.material.envMapIntensity=1.31-.46*h;else if(part.userData.slot===1)part.material.emissiveIntensity=h;
 r.material.color.setHex(16777215).lerp(new Ze(0xfff5e7),h),o.material.color.setHex(16774365).lerp(new Ze(0xffefda),h)},update(h){for(let p of n.children)p.userData.slot!=null&&p.material.color.set(h[p.userData.slot]);// Black cat in pearls. Preserve detail in the dark fur on the stock exposure.
 lift.value=!s.custom&&s.key==='rococo-floral-corners'?.81:0
 let f=s.custom||printImage(s.source);if(r.material.map?.image===f)return;r.material.map?.dispose();let d=ya(f);if(!s.custom){let p=(i?.7419354838709677:1.3478260869565217)*f.height/f.width;d.repeat.set(Math.min(1,p),Math.min(1,1/p)),d.offset.set((1-d.repeat.x)/2,(1-d.repeat.y)/2)}r.material.map=d,r.material.needsUpdate=!0}}}var lA={island:[1.48,1.78,3.02,.405],station:[2.48,2.45,2.45,.4]};function cA(scene){
 const other=new rt
 other.position.set(1.75,.005,-4.3)
 scene.add(other)
 return {other}
}
function phoneGPU(){return matchMedia('(pointer:coarse)').matches||Math.min(innerWidth,innerHeight)<600}
function uA(s){let e=new rt;e.rotation.y=-Math.PI/2,e.position.set(4.58,0,0),e.scale.x=1.35,s.add(e);let t=ya(Ci("#wood"));t.wrapS=t.wrapT=yi,t.repeat.set(2,2);let n=new Mt({map:t,color:10185030,roughness:.36}),i=new Mt({color:12818515,metalness:.63,roughness:.34}),r=new Mt({color:4792860,roughness:.55});function o(h,f,d,p,v,g,m){let y=new Qe(new Rn(h,f,d),m);y.position.set(p,v,g),e.add(y)}o(6.6,.135,2.52,0,1.34,0,n),o(6.62,.03,2.54,0,1.411,0,i),o(6.52,.025,2.46,0,1.431,0,r),o(6.32,.32,2.24,0,1.12,0,n);for(let h of[-2.08,0,2.08]){o(2.02,.27,.055,h,1.12,1.143,r),o(1.94,.014,.025,h,1.22,1.175,i);let f=new Qe(new Vn(.081,.015,8,24),i);f.position.set(h,1.106,1.202),e.add(f),o(.125,.046,.054,h,1.186,1.19,i)}for(let h of[-2.94,2.94])for(let f of[-.95,.95]){let d=new Qe(new gn(.13,.065,1.1,12),n);d.position.set(h,.55,f),e.add(d);for(let p of[.055,.86]){let v=new Qe(new gn(p>.5?.14:.078,p>.5?.14:.078,.092,16),i);v.position.set(h,p,f),e.add(v)}}let a=document.createElement("canvas");a.width=a.height=128;let l=a.getContext("2d"),c=l.createRadialGradient(64,64,0,64,64,64);c.addColorStop(0,"#110802"),c.addColorStop(.64,"#110802d0"),c.addColorStop(1,"#11080200"),l.fillStyle=c,l.fillRect(0,0,128,128);let u=Pi(3.95,2.45,new Mn(a),{opacity:.55,transparent:!0,depthWrite:!1});return u.rotation.x=-Math.PI/2,u.position.y=1.446,e.add(u),
o(2.36,.025,2.37,1.83,1.457,0,i),o(2.335,.029,2.34,1.83,1.459,0,new Mt({color:0x123832,roughness:.9})),u}function hA(scene,renderer,environment,redraw,posters){
 const group=new rt,root=new rt
 scene.add(group);group.add(root)
 const preview=Dm(renderer,environment,root,redraw,posters),station=preview(90,0,1)
 const [x,y,z,r]=lA.station
 station.name="Space Age"
 station.position.set(x,y,z);station.scale.setScalar(r*1.22)
 const [u,v,w,radius]=lA.island
 const basin=Pi(2,2,null,{transparent:true,depthWrite:false,toneMapped:false})
 basin.name="Kumiko";basin.visible=false
 basin.position.set(u,v,w);basin.scale.setScalar(radius)
 group.add(basin)
 const maps=new Map()
 function reflectIsland(camera,night){
  basin.quaternion.copy(camera.quaternion)
  const image=window.kumikoImage?.(night)
  if(!image){basin.material.map=null;return}
  if(!maps.has(image)){
   maps.set(image,null)
   const ready=()=>{
    const texture=new Mn(image)
    texture.colorSpace='srgb';texture.needsUpdate=true
    maps.set(image,texture)
    redraw()
   }
   if(image.complete&&image.naturalWidth)ready()
   else image.addEventListener('load',ready,{once:true})
  }
  basin.material.map=maps.get(image)
 }
 return {station,preview,group,basin,reflectIsland}
}
function flightStage(){
 const renderer=new kr({canvas:Ci("#gallery"),antialias:!phoneGPU(),alpha:true})
 renderer.setPixelRatio(Math.min(phoneGPU()?.82:1.25,devicePixelRatio,Math.sqrt(9e5/(innerWidth*innerHeight))))
 renderer.setSize(innerWidth,innerHeight,false)
 const stage={renderer,landing:new Zt(48,innerWidth/innerHeight,.035,850),tn,xn,ss,un,Ai,Mn,Mt,_t,lt,nt,Qe,cs,Qn,Ze,rt}
 stage.lock=fn=>{stage.paint=fn}
 stage.prime=(frame,geometry,colors,night)=>{
  const hero=aA(frame,geometry,null)
  hero.update(colors);hero.light(Number(night))
  stage.hero=hero
 }
 return stage
}
async function fA(s,e,t,n,stage){let visitors,visitorTimer,visitorIdle
 const stopVisitors=new AbortController()
 function startVisitors(preview){
  const load=async()=>{
   if(closed)return
   try{
    const {visit}=await import('./visitors.js?v=222')
    if(!closed)visitors=visit({kc,na,rt,N,Un,MathUtils:dt,Quaternion:Ft,AnimationMixer:na,Group:rt,Vector3:N,Color:Ze,Vector4:wt,Vector2:ve,NoColorSpace:'',Pi,ya},a,o,phase,()=>O,()=>Ee(O),stopVisitors.signal,preview,quiet,T,l)
   }catch(error){console.warn('Hallway unavailable',error)}
  }
  visitorTimer=setTimeout(()=>{if(window.requestIdleCallback)visitorIdle=requestIdleCallback(load,{timeout:4000});else load()},preview?30:300)
 }
 const stationPosters=Promise.all(Lm.map(async src=>{
  const image=new Image()
  image.src=src
  try{await image.decode();return image}catch{return null}
 }))
 let outbound=false,flightSized=false,flyPaint=null,wallTop=0,wallBottom=0;let i=[...document.querySelectorAll(".plate")],r=[];for(let[ue,$]of i.entries())r.push(ue===2?r[0]:await bf($));let o=stage?.renderer||new kr({canvas:Ci("#gallery"),antialias:!phoneGPU(),alpha:!0}),a=new Ai,l=new Zt(60,1,.025,50),c=[];for(let ue=0;ue<4;ue++){let $=r[ue];$&&($.offset.y=.13,$.repeat.y=.98-$.offset.y,ue===1&&($.repeat.x=-1,$.offset.x=1));let V=Pi(ue%2?12:10,5,$,{alphaTest:ue===3?.45:0,color:$?16777215:10062182});V.rotation.y=(1-ue)*Math.PI/2,V.position.set([-6,0,6,0][ue],2.5,[0,-5,0,5][ue]),c.push(V),a.add(V)}let u=[];for(let ue of[-.54,.48]){let $=Pi(.035,3.52,null,{color:7558198});$.position.set(ue,2.16,4.994),$.rotation.y=Math.PI,a.add($),u.push($)}for(let ue of[1.73,2.96]){let $=Pi(3.14,.035,null,{color:7558198});$.position.set(.06,ue,4.994),$.rotation.y=Math.PI,a.add($),u.push($)}let h=Ci("#court"),f=await bf(h);if(!f)throw Error("Missing courtyard texture");let d=Pi(19.2,9.3,f);d.rotation.y=Math.PI,d.position.set(0,2.45,10);let p=Pi(12,10,ya(Ci("#ceiling")));p.rotation.x=Math.PI/2,p.position.y=5;let v=oA(),g=new cs(16775150,14135688,1.25),m=[];a.add(d,p,v,g);for(let[ue,$,V,se]of[[3,4,5,3.2],[-3,2,1,1.7],[0,2,-4,.64]]){let he=new Qn(16774625,se);he.position.set(ue,$,V),a.add(he),m.push([he,se])}let y=new rt;for(let ue of[...c,d,p])y.add(ue.clone());let A=new nr(phoneGPU()?128:256,{generateMipmaps:!0,minFilter:An}),M=new Ps(.05,30,A);M.position.set(3,2,3);const R=[]
 for(const [index,ue] of s.entries()){
  if(index&&stage?.paint){
   // A congested GPU can withhold animation frames. Let input and the
   // flight run between frames without tying decoding to rendering speed.
   if(globalThis.scheduler?.yield)await globalThis.scheduler.yield()
   else await new Promise(resolve=>setTimeout(resolve,0))
  }
  R.push(makeWallFrame(ue,index))
 }
 function makeWallFrame(ue,index){
 if(index||!stage?.hero)return aA(ue,e[ue.key],A.texture)
 for(const part of stage.hero.group.children)if(part.userData.slot===0){
  part.material.envMap=A.texture;part.material.needsUpdate=true
 }
 return stage.hero
}
let pendingPaint=0,T=cA(a),w=()=>{if(!pendingPaint)pendingPaint=requestAnimationFrame(()=>{pendingPaint=0;if(!closed)Ee(O)})},{station:x,preview:b,group:L,basin:basinMesh,reflectIsland}=hA(a,o,A.texture,w,await stationPosters);a.traverse(ue=>{ue.material?.isMeshPhysicalMaterial&&(ue.material.envMap=A.texture)});let F=[...document.querySelectorAll("#wall button")],B=new rt,H=new rt;a.add(B,H),B.position.set(-2.35,2.55,-4.76);let D=uA(a);o.localClippingEnabled=!0,H.position.set(4.58,1.445,0),H.rotation.y=-Math.PI/2;let k=Uc(H,w,wm(A.texture,w)),P=new Qn(16774888,.64);P.position.set(-2,3,2),a.add(P),k.machine.getObjectByName("printer-meter").position.set(.8,-1.257,1.01),k.root.scale.setScalar(.89),k.machine.traverse(ue=>{ue.isPointLight&&(ue.distance=1.45)});for(let ue of R)a.add(ue.group),ue.group.rotation.y=Math.PI/2;let O=0,_=0,U=0,X=-1,q=0,oe=0,pe=0,K=c.map((ue,$)=>{let V=ue.geometry,se=new tn($%2?12:10,5,40,20),he=[],Ne=[];for(let fe=0;fe<se.attributes.position.count;fe++){let ze=se.attributes.position.getX(fe),Ie=se.attributes.position.getY(fe),Fe=$===0?Math.exp(-((ze+2.3)**2+(Ie-.5)**2)/6):0,tt=$===0?.7+.57*Fe-.035*ze:1;// Evaluate wall light once on the grid. Window side is +Z.
 const vz=[-ze,-5,ze,5][$],half=$%2?6:5
 const joint=jointShade(half-Math.abs(ze),1.04,.47)*jointShade(2.5-Math.abs(Ie),.7,.53)
 const panel=jointShade(Math.abs(Ie+1.25),.34,.19)
 const mask=joint*panel
 const windowLight=$===3?Math.exp(-((Math.abs(ze)-1.6)**2)/3):Math.pow((vz+5)*.1,2)
 const pool=Math.exp(-((ze-($===1?2.45:0))**2*.32+(Ie-.1)**2*.56))
 const daylight=mask*(.60+.81*windowLight+.33*pool)*tt
 he.push(daylight*1.04,daylight*(.96+.042*windowLight),daylight*(.84+.18*windowLight))
 let Ve=vz,Pe=.038+.21*($===3?Math.exp(-((Math.abs(ze)-1.55)**2)/1.3):Math.pow((5+Ve)/10,2))+.038*Math.exp(-Ie*Ie),Be=$===1?.11*Math.exp(-((ze-2.6)**2+Ie*Ie)/4):0;const warm=.215*pool+.048*Math.exp(-((Ie-1.74)**2)*3)
 Ne.push(mask*(Pe*.42+Be+warm),mask*(Pe*.91+.55*Be+.43*warm),mask*(Pe*2.48+.25*Be+.11*warm))}return ue.geometry=y.children[$].geometry=se,V.dispose(),ue.material.vertexColors=!0,(amount,warmth)=>{
 const attr=se.getAttribute("color")||new ut(he,3)
 for(let idx=0;idx<he.length;idx++){
  const golden=[1.09,.73,.46][idx%3]
  attr.array[idx]=dt.lerp(he[idx]*(1+(golden-1)*warmth),Ne[idx],amount)
 }
 if(!se.getAttribute("color"))se.setAttribute("color",attr)
 attr.needsUpdate=true
}});// Both photographs share the same projection. Keep the sky in the reflective scene.
const phase={value:Number(document.body.classList.contains('night'))}
const daylight={value:f},moonlight={value:f}
const other=phase.value?daylight:moonlight
let pendingSky,skyFrame=0,skySerial=0,closed=false
function prepareSky(){
 if(other.value!==f)return Promise.resolve(true)
 if(!pendingSky){
  const image=new Image()
  image.fetchPriority='low'
  image.src=other===daylight?h.dataset.day:h.dataset.night
  pendingSky=bf(image).then(tex=>{
   if(closed||!tex){tex?.dispose();return false}
   o.initTexture(tex)
   other.value=tex
   return true
  }).finally(()=>pendingSky=null)
 }
 return pendingSky
}
d.material.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,{daylight,moonlight,phase})
 shader.fragmentShader='uniform sampler2D daylight, moonlight; uniform float phase;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 vec2 st=vMapUv;
 vec2 metric=vec2(1.5,1.);
 float fall=smoothstep(.0,.53,phase),rise=smoothstep(.47,1.,phase);
 float dusk=smoothstep(.05,.46,phase)*(1.-smoothstep(.46,.79,phase));
 float dark=smoothstep(.15,.83,phase);
 vec3 day=texture2D(daylight,st).rgb;
 vec3 night=texture2D(moonlight,st).rgb;
 // Reconstruct the small patch under the photographed moon from adjacent cloud.
 vec2 original=vec2(.289,.844);
 float moonMask=1.-smoothstep(.018,.075,length((st-original)*metric));
 night=mix(night,texture2D(moonlight,st+vec2(.077,0.)).rgb,moonMask);
 vec2 sun=vec2(.34-.026*fall,.699-.13*fall);
 vec2 moon=vec2(.31+.024*rise,.566+.133*rise);
 float ds=length((st-sun)*metric),dm=length((st-moon)*metric);
 float sky=smoothstep(.602,.621,st.y)*smoothstep(.27,.30,st.x)*(1.-smoothstep(.73,.76,st.x));
 float afterglow=exp(-abs(st.y-.61)*7.);
 vec3 evening=day*vec3(.58,.235,.18)+vec3(.32,.08,.008)*sky*afterglow;
 vec3 scene=mix(mix(day,evening,dusk),night,dark);
 scene+=sky*(1.-smoothstep(.46,.55,phase))*vec3(1.,.55,.19)*(.56*exp(-ds*23.)+1.4*exp(-ds*92.));
 scene=mix(scene,vec3(1.,1.-.25*fall,.89-.55*fall),sky*(1.-smoothstep(.015,.018,ds)));
 vec3 lunar=texture2D(moonlight,original+(st-moon)*.52).rgb;
 scene+=sky*vec3(.17,.21,.32)*exp(-dm*37.)*smoothstep(.5,.71,phase);
 scene=mix(scene,vec3(.55,.59,.63)+.53*lunar,sky*(1.-smoothstep(.015,.017,dm)));
 diffuseColor.rgb*=scene;
 `)
}
const tint=new Ze()
function blendColor(color,from,to,t){color.setHex(from).lerp(tint.setHex(to),t)}
function illuminate(time){
 phase.value=time
 const night=dt.smoothstep(time,.08,.94)
 const amber=dt.smoothstep(time,.02,.4)*(1-dt.smoothstep(time,.4,.73))
 K.forEach(apply=>apply(night,amber))
 R.forEach(frame=>frame.light(night))
 v.material.uniforms.moon.value=night
 blendColor(p.material.color,16777215,3489376,night)
 blendColor(g.color,16775150,11783935,night)
 blendColor(g.groundColor,14135688,5785399,night)
 g.intensity=1.14-.44*night
 m.forEach(([light,power],i)=>{
  blendColor(light.color,16774625,[11785983,13754111,16753008][i],night)
  light.color.lerp(tint.setHex(0xff9d53),amber*.68)
  light.intensity=dt.lerp(power,[1.69,.44,.76][i],night)
 })
 P.userData.strength=.64-.41*night
 for(const bar of u)blendColor(bar.material.color,7558198,1579815,night)
}
// Keep reflection directions stable. Bake the room once with a neutral
// window so that a cold night start and a sunset have the same finish.
function bakeRoom(){
 const t=phase.value
 illuminate(.18)
 const windowPane=y.children[c.length],original=windowPane.material
 windowPane.material=original.clone()
 windowPane.material.map=null
 windowPane.material.color.setRGB(1.8,1.94,2.1)
 try{M.update(o,y)}finally{
  windowPane.material.dispose()
  windowPane.material=original
  illuminate(t)
 }
}
bakeRoom()
async function Oe(night,onChange,covered=false){
 const serial=++skySerial
 cancelAnimationFrame(skyFrame)
 const target=Number(night),start=phase.value
 if(start===target){onChange(start);return}
 const ready=await prepareSky().catch(()=>false)
 if(closed||serial!==skySerial)return
 if(!ready){onChange(start);return false}
 if(covered){illuminate(target);onChange(target);Ee(O);return true}
 let last,elapsed=0
 function tick(now){
  if(closed||serial!==skySerial)return
  elapsed+=Math.min(50,Math.max(0,now-(last??now)))
  last=now
  const distance=quiet.matches?1:Math.min(1,elapsed/2800)
  const point=target?Math.min(1,start+distance):Math.max(0,start-distance)
  illuminate(point);onChange(point);Ee(O)
  if(point!==target)skyFrame=requestAnimationFrame(tick)
 }
 skyFrame=requestAnimationFrame(tick)
}
// The writing desk stays fixed while the camera tracks from the press to the felt.
let benchMix=0,benchTarget=0,benchRAF=0,benchDone,benchTravel
function workAtBench(enabled){
 const target=Number(enabled)
 if(target===benchTarget)return benchTravel
 benchTarget=target
 cancelAnimationFrame(benchRAF)
 benchDone?.()
 const from=benchMix
 let previous,elapsed=0
 const duration=Math.max(220,940*Math.abs(target-from))
 benchTravel=new Promise(resolve=>{benchDone=resolve})
 function pan(now){
  // Shader compilation must not skip the middle of the camera move.
  elapsed+=previous===undefined?0:Math.min(80,now-previous)
  previous=now
  const u=quiet.matches?1:dt.clamp(elapsed/duration,0,1)
  benchMix=dt.lerp(from,target,u*u*u*(10+u*(6*u-15)))
  Ee(O)
  if(u<1)benchRAF=requestAnimationFrame(pan)
  else{benchDone();benchDone=benchTravel=null}
 }
 benchRAF=requestAnimationFrame(pan)
 return benchTravel
}
const tableStage=new rt(),labelBody=new rt(),workPanel=Ci('#work')
a.add(tableStage,labelBody)
tableStage.position.set(4.58,1.48,2.47)
tableStage.rotation.set(-Math.PI/2,-Math.PI/2,0,'YXZ')
const taskLamp=new Qn(0xffefd4,1.8)
taskLamp.position.set(3.2,4.2,1.3);a.add(taskLamp)
const shadeCanvas=document.createElement('canvas')
shadeCanvas.width=shadeCanvas.height=128
const shadeCtx=shadeCanvas.getContext('2d')
shadeCtx.filter='blur(6px)';shadeCtx.fillRect(13,14,102,100)
const contactPad=Pi(1.23,1.23,ya(shadeCanvas),{transparent:true,opacity:.63,depthWrite:false,color:0x100904})
contactPad.rotation.x=-Math.PI/2;a.add(contactPad)
const bronze=new Mt({color:0x895732,metalness:.65,roughness:.39,envMap:A.texture})
const support=new Mt({color:0x392012,metalness:.38,roughness:.52,envMap:A.texture})
const slab=new Qe(new qr(1,1,.045,2,.014),bronze)
slab.position.z=-.046;labelBody.add(slab)
for(const side of [-1,1]){
 const foot=new Qe(new Rn(.055,.91,.06),support)
 foot.position.set(.366*side,0,-.088);labelBody.add(foot)
}
const woodShelf=new Qe(new qr(1,.11,1,2,.023),new Mt({map:ya(Ci('#wood')),color:0x815338,roughness:.48}))
a.add(woodShelf)
const legs=[-1,1].map(side=>{
 const leg=new Qe(new gn(.055,.078,1,16),bronze)
 a.add(leg);return {leg,side}
})
let faceMesh=null
async function museumLabel(){
 const img=new Image()
 img.src='./study/plate.webp'
 const [buffer]=await Promise.all([fetch('./study/label.bin').then(r=>r.arrayBuffer()),img.decode()])
 if(closed)return
 const count=new DataView(buffer).getUint32(0,true)
 const vertices=Float32Array.from(new Int16Array(buffer,4,count*3),x=>x/64000)
 const uv=new Float32Array(count*2)
 for(let j=0;j<count;j++){
  uv[j*2]=vertices[j*3]+.5;uv[j*2+1]=vertices[j*3+1]+.5
  vertices[j*3+2]*=.046
 }
 const geometry=new lt()
 geometry.setAttribute('position',new nt(vertices,3))
 geometry.setAttribute('uv',new nt(uv,2))
 geometry.setIndex(new nt(new Uint16Array(buffer,4+count*6),1))
 geometry.computeVertexNormals()
 const map=ya(img)
 const metal=new Mt({map,metalness:.28,roughness:.51,side:2,envMap:A.texture,envMapIntensity:.5,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.42})
 faceMesh=new Qe(geometry,metal)
 labelBody.add(faceMesh)
 Ee(O)
}
function arrangeDesk(active,slide,focal,width,height){
 const show=!!faceMesh&&active&&workPanel.offsetWidth>0
 labelBody.visible=contactPad.visible=woodShelf.visible=show
 for(const {leg} of legs)leg.visible=false
 taskLamp.intensity=active?slide*(.84-phase.value*.15):0
 workPanel.classList.toggle('mounted',show)
 if(!show){
  workPanel.style.transform=''
  if(faceMesh){
   labelBody.visible=true
   labelBody.position.set(4.39,1.63,2.52)
   labelBody.rotation.set(-1.51,-Math.PI/2,.055,'YXZ')
   labelBody.scale.set(1.74,1.04,1)
  }
  return
 }
 // The press has a sloped lectern. On the bench the same bracket folds down.
 // Transform live, selectable labels and their hit targets into the face plane.
 const w=workPanel.offsetWidth,h=workPanel.offsetHeight
 const left=workPanel.offsetLeft,top=workPanel.offsetTop
 const cx=left+w/2,cy=top+h/2
 const dx=(cx-width*(1-l.projectionMatrix.elements[8])/2)/focal
 const dy=(height*(1+l.projectionMatrix.elements[9])/2-cy)/focal
 const tilt=-.036
 const depth=dt.lerp(3.24-l.position.x,(4.81-1.76)/(.925-.381*dy),slide)
 const dist=Math.max(1.6,depth)
 const ratio=.965*dist/focal
 labelBody.position.set(dx*dist,dy*dist,-dist).applyQuaternion(l.quaternion).add(l.position)
 // The bracket dips below the sightline while it slides along the desk.
 const travel=4*slide*(1-slide)
 labelBody.position.y-=.26*travel
 labelBody.position.x-=.15*travel
 labelBody.quaternion.copy(l.quaternion)
 labelBody.rotateX(tilt)
 labelBody.scale.set(w*ratio,h*ratio,1)
 labelBody.updateMatrixWorld(true)
 const deckY=dt.lerp(labelBody.position.y-h*ratio*.5-.06,1.435,slide)
 woodShelf.position.set(labelBody.position.x-.045,deckY,labelBody.position.z)
 woodShelf.scale.set(dt.lerp(.76,h*ratio+.23,slide),1,w*ratio+.16)
 for(const {leg,side} of legs){
  leg.visible=deckY>1.55
  if(leg.visible){
   leg.scale.y=deckY-1.42
   leg.position.set(woodShelf.position.x+.22,(deckY+1.42)/2,woodShelf.position.z+side*woodShelf.scale.z*.36)
  }
 }
 contactPad.position.copy(woodShelf.position);contactPad.position.y+=.059
 contactPad.scale.set(woodShelf.scale.x,woodShelf.scale.z,1)
 const project=(x,y)=>new N(x,y,0).applyMatrix4(labelBody.matrixWorld).sub(l.position).applyQuaternion(l.quaternion.clone().invert())
 const origin=project(-.5,.5),across=project(.5,.5).sub(origin).divideScalar(w),down=project(-.5,-.5).sub(origin).divideScalar(h)
 const ox=width*(1-l.projectionMatrix.elements[8])/2-left,oy=height*(1+l.projectionMatrix.elements[9])/2-top
 const column=v=>[(focal*v.x-ox*v.z)/dist,(-focal*v.y-oy*v.z)/dist,0,-v.z/dist]
 workPanel.style.transform='matrix3d('+[...column(across),...column(down),0,0,1,0,...column(origin)].join(',')+')'
}
// Keep the room camera and the adjacent island fixed while the hull moves.
let approaching=null,stationAnchor
function trackStation(step){
 approaching=step
 Ee(O)
 return stationAnchor
}
const panel=document.createElement('canvas'),face=ya(panel)
const plate=Pi(1,1,face),rim=Pi(1,1,null,{color:0x43260d})
a.add(plate,rim)
const writeTitle=inscription(panel,()=>{face.needsUpdate=true;w()})
// Intersect the actual artwork and frame triangles. Exclude the contact shadow.
const pickRay=new qs(), hits=[]
function onArtwork(x,y){
 if(!B.children.length||!_||!U)return false
 pickRay.origin.copy(l.position)
 pickRay.direction.set(x*2/_-1,1-y*2/U,.5).unproject(l).sub(l.position).normalize()
 const probe={ray:pickRay,near:l.near,far:l.far,camera:l}
 hits.length=0
 for(const part of B.children[0].children){
  if(!part.visible||part.name==='contact'||!part.isMesh)continue
  part.raycast(probe,hits)
  if(hits.length)return true
 }
 return false
}
function Ae(ue,$,V=0){q=ue,oe=$,pe=V,Ee(O)}function xe(ue){k.machine.userData.setPair(t(ue));if(R.forEach(($,V)=>$.update(t(V))),X!==ue){writeTitle(s[ue].title,X>=0&&!matchMedia("(prefers-reduced-motion: reduce)").matches);X=ue;for(let $ of[B]){let V=R[ue].group.clone();V.rotation.set(0,0,0),V.position.set(0,0,0),V.scale.setScalar(1/R[ue].span),$.clear(),$.add(V)}}Ee(O)}function Ke(ue,$,V){let se=$.position.clone().applyMatrix4(l.matrixWorldInverse),he=V*U*l.projectionMatrix.elements[5]/(-2*se.z);se.applyMatrix4(l.projectionMatrix),Object.assign(ue.style,{left:((1+se.x)*_-he)/2+"px",top:((1-se.y)*U-he)/2+"px",width:he+"px",height:he+"px"})}
// Hold the last decoded frame in world space while the lens turns away.
let opening=null
const windowMaterial=c[3].material
function mountOpening(still){
 const texture=ya(still)
 texture.repeat.y=5*910/(12*512)
 texture.offset.y=1-208/512-texture.repeat.y/2
 opening=new _t({map:texture})
 d.visible=true
 c[3].material=opening
 for(const bar of u)bar.visible=false
}
function unmountOpening(){
 if(!opening)return
 c[3].material=windowMaterial
 for(const bar of u)bar.visible=true
 opening.map.dispose();opening.dispose();opening=null
 Ee(O)
}
let hung=0,hangRAF=0
 const mobile=phoneGPU()
 // Render a cheap architectural reflection while turning, then restore the
 // full live mirror at every stop. Keep the same projection throughout.
 const mirror=v.onBeforeRender
 // Use the real rectangle for the horizontal reflector. The default bounding
 // sphere reaches through the camera even when only the upper wall is visible.
 const clipFloor=l.projectionMatrix.clone()
 function floorInView(camera){
  camera.updateMatrixWorld()
  const e=clipFloor.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).elements
  // Maximum of clip.y + clip.w over x = +/-6, y = 0, z = +/-5.
  return e[13]+e[15]+6*Math.abs(e[1]+e[3])+5*Math.abs(e[9]+e[11])>=-.001
 }
 // A floor reflection reverses Y but preserves the horizontal frustum
 // of a level camera. Test the actual wall edges rather than huge spheres.
 const roomFaces=[...c,d,...u],priorVisibility=new Array(roomFaces.length)
 function restrictWalls(){
  const e=clipFloor.elements
  function outside(x,z,w,h){
   for(let sign=-1;sign<=1;sign+=2){
    const dx=e[3]+sign*e[0],dz=e[11]+sign*e[8]
    if(e[15]+sign*e[12]+dx*x+dz*z+Math.abs(dx*w)+Math.abs(dz*h)<-.001)return true
   }
   return false
  }
  for(let i=0;i<roomFaces.length;i++)priorVisibility[i]=roomFaces[i].visible
  if(outside(-6,0,0,5))c[0].visible=false
  if(outside(0,-5,6,0))c[1].visible=false
  if(outside(6,0,0,5))c[2].visible=false
  if(outside(0,5,6,0))c[3].visible=false
  if(outside(0,5,1.96,.02))for(let i=4;i<roomFaces.length;i++)roomFaces[i].visible=false
 }
 let cruising=false
 v.onBeforeRender=function(...args){
  if(mobile&&approaching!==null)return
  // The main view uses the interactive DOM image. Render its twin
  // only inside the existing parquet pass, never as an extra floor light.
  const skip=cruising||(mobile&&stage?.paint)?[H,B,labelBody,...R.map(item=>item.group)]:[]
  const prev=skip.map(m=>m.visible)
  for(const m of skip)m.visible=false
  basinMesh.visible=L.visible&&!!basinMesh.material.map
  try{return mirror.apply(this,args)}finally{
   basinMesh.visible=false
   skip.forEach((m,i)=>m.visible=prev[i])
  }
 }

 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 function hangFrames(){
  if(hung)return
  hung=performance.now()||.01
 }
 function Ee(ue){
 if(_!==innerWidth||U!==innerHeight){
  wallTop=Math.max(58,Ci("#light").getBoundingClientRect().bottom+4,Ci("#word").getBoundingClientRect().bottom+3)
  wallBottom=24
 }
 const travelAngle=(ue%360+360)%360
 cruising=mobile&&!stage?.paint&&!opening&&!flyPaint&&travelAngle%90!==0&&travelAngle!==130
 O=ue
 const flying=!!stage?.paint
 if(_!==innerWidth||U!==innerHeight||flightSized!==flying||outbound!==(approaching!==null)){
  outbound=approaching!==null
  _=innerWidth;U=innerHeight;flightSized=flying
  if(!flying)o.setPixelRatio(outbound&&mobile?.82:stage?.lowPower?Math.min(1,Math.sqrt(5e5/(_*U))):Math.min(phoneGPU()?1.45:2,devicePixelRatio,Math.sqrt((phoneGPU()?8.5e5:3e6)/(_*U))))
  if(!flying||o.domElement.width!==Math.floor(_*o.getPixelRatio())||o.domElement.height!==Math.floor(U*o.getPixelRatio()))o.setSize(_,U,false)
 }
 let $=(ue%360+360)%360,V=Math.round($/90)%4,se=te=>Math.max(0,1-Math.abs(($-90*te+540)%360-180)/90),he=te=>{let j=se(te);return j*j*(3-2*j)},Ne=($-90-39*he(3))*Af,fe=_/U<.79,usable=Math.max(U*.52,Math.min(U*.82,U-wallTop-wallBottom)),
 wallCenter=.5+(wallTop-wallBottom)/(2*U),
 ze=_/usable<.83?4:_/usable<1.46?3:2,
 cols=ze===2?4:ze===3?3:2,Ie=Math.min(6.6/cols,3.12/ze),
 Fe=Math.min(.955*_/(cols*Ie),usable/(ze*Ie));R.forEach(({group:te,span:j},ye)=>{let Me=ze===3?ye<3?0:ye<5?1:2:Math.floor(ye/(8/ze)),Ce=ze===3?ye-[1,3.5,6][Me]:ye%(8/ze)-(8/ze-1)/2;const elapsed=stage?.paint&&stage.hanging!=null?stage.hanging:hung?performance.now()-hung:0
 const delay=48*(Math.floor(ye/cols)+Math.abs(Ce))
 const progress=!hung||quiet.matches?1:dt.clamp((elapsed-delay)/620,0,1)
 const rest=1-progress
 const lift=rest*rest*(1-2.45*progress)
 const swing=(Ce>0?-1:1)*.056*Math.cos(8*progress)*rest*rest
 te.position.set(-5.84+.19*rest*rest,2.92+((ze-1)/2-Me)*Ie+.115*Ie*lift,-Ce*Ie)
 te.rotation.set(0,Math.PI/2,swing,'YXZ')
 te.scale.setScalar(Ie*.888/j)
 const contact=te.getObjectByName("contact")
 contact.position.z=(-.157-.19*rest*rest)/te.scale.x
 contact.material.opacity=.53-.34*rest*rest
 if(progress<1&&!hangRAF&&!stage?.paint)hangRAF=requestAnimationFrame(()=>{hangRAF=0;Ee(O)})
 });let tt=Math.min(_*(fe?1.18:.82),U*1.15),Ve=he(0),I=he(1),Pe=he(2),Be=he(3),ke=1-dt.smoothstep(Math.abs(Ne/Af-180),0,36);let ee=tt*(1-(fe?.41:.035)*I-.09*Pe+.08*Be),We=1.6,Se=new N(-Math.sin(Ne)*We,2.5,Math.cos(Ne)*We);Se.lerp(new N(-5.84+ee/Fe,2.92,0),Ve);let Xe=Math.min(.79*_,.61*U,Math.max(.38*U,.86*U-116));Se.lerp(new N(-2.35,2.53,-4.76+.22+ee*2.86/Xe),I);let C=_/U<1.2;H.position.z=C?-.6:-1.45,D.position.x=H.position.z/1.35;let S=C?Math.max(4.05,3.65*ee/_):Math.max(5.15,5.9*ee/_);Se.lerp(new N(4.58-S,3.32,C?-.6:0),Pe),Se.lerp(new N(-2.9,2.08,-1.7),Be),Se.lerp(new N(0,2.5,-1.6),ke);if(opening)ee+=(1.01*6.6*Math.max(_/12,U/5)-ee)*ke;let de=12+(7.55-12)*ke;d.scale.set(1.5*de/19.2,de/9.3,1),d.position.y=2.45+.05*ke,l.position.copy(Se),l.rotation.set(0,-Ne,0,"YXZ")
 // Track along the wall to see the enfilade, then turn toward the press.
 const hall=dt.smoothstep($,90,130)*(1-dt.smoothstep($,130,180))
 if(hall){
  l.position.lerp(new N(2.5,1.48,-.38),hall)
  l.rotation.y=$<130?-.085*Math.sin(Math.PI*($-90)/40):-Af*90*(1-hall)
  ee=dt.lerp(ee,Math.min(U*1.17,_*1.4),hall)
 }
 const slide=Pe*benchMix
 if(slide){
  const box=Ci('#display').getBoundingClientRect()
  const px=(box.left+box.width*.5)/_,py=(box.top+box.height*.5)/U
  l.position.lerp(new N(3.21,4.81,2.47),slide)
  l.rotation.x=-1.18*slide
  ee=dt.lerp(ee,Math.min(_*.96,U*1.12)*1.33,slide)
  l.userData.labelCenter=[px,py]
 }
 l.aspect=_/U,l.fov=2*Math.atan(U/(2*ee))/Af,l.updateProjectionMatrix(),l.projectionMatrix.elements[9]=2*(.49+(wallCenter-.49)*Ve-.12*Be-Pe*(C?.22:.125))*(1-ke)+ke-1;if(hall)l.projectionMatrix.elements[9]=dt.lerp(l.projectionMatrix.elements[9],-.10,hall);if(slide){
  const [px,py]=l.userData.labelCenter
  l.projectionMatrix.elements[8]=(1-2*px)*slide
  l.projectionMatrix.elements[9]=dt.lerp(l.projectionMatrix.elements[9],2*py-1,slide)
 }

 l.projectionMatrixInverse.copy(l.projectionMatrix).invert();let ie=q*I,be=oe*I,Te=Math.abs(Math.sin(ie))+Math.abs(Math.sin(be)),re=Se.z+4.76,ae=I*(1.59*Te+.13*Math.abs(1-Math.cos(be))),we=re>.2?1/(1+ae/re):1;(() => {
 const width=Math.min(3.2,Math.max(2.15,245*2.86/Xe))
 plate.position.set(-2.35,2.55-1.54-width/15,-4.94)
 plate.scale.set(width,width/7.5,1)
 rim.position.copy(plate.position);rim.position.y-=.016;rim.position.z-=.015
 rim.scale.set(width+.025,width/7.5+.03,1)
 blendColor(plate.material.color,0xffffff,0x79777a,phase.value)
 blendColor(rim.material.color,0x43260d,0x211c1a,phase.value)
})(),B.rotation.set(ie,be,pe*I,"YXZ"),B.position.z=-4.76+ae*we,B.position.x=Se.x+(-2.35-Se.x)*we,B.scale.setScalar(2.86*we),P.intensity=P.userData.strength*Pe,H.visible=D.visible=true;arrangeDesk(Pe>.95&&!!Ci("#detail.making[open]"),slide,ee,_,U);let z=dt.smoothstep(Be,.025,.27);L.visible=z>0&&!opening;if(L.visible)reflectIsland(l,phase.value>.5);for(let te of L.children)te.isMesh&&(te.material.transparent=!0,te.material.opacity=z);x.userData.launchTurn=window.OrbMotion.stationTurn(Ci('#space'),approaching),x.material.opacity=z,x.quaternion.copy(l.quaternion),(!cruising&&b(Math.abs($-270),performance.now(),1-.8*phase.value));for(let te of[B]){if(!te.children.length)continue;let j=te.children[0],ye=j.getObjectByName("contact");ye.position.z=-.237/(te.scale.x*j.scale.x),ye.visible=ae<.025}if(stage?.paint){
  // The lens faces the portrait, then the gallery. The workbench is
  // behind the camera and outside the mobile reflection on this path.
  if(mobile)H.visible=false
  stage.paint();return
 }if(flyPaint){flyPaint();return}
 // Skip whole subtrees, including the reflected pass, at fixed camera positions.
 const stationary=!opening&&!stage?.paint&&!flyPaint
 if(stationary&&$>117&&$<247)k.machine.userData.loadHousing?.()
 const grid=stationary&&($<18||$>343),single=stationary&&$>=82&&$<101,hallway=stationary&&$>=121&&$<=139
 for(const item of R)item.group.visible=!stationary||$<82||$>282
 T.other.visible=!grid
 B.visible=!grid&&!hallway
 if(grid||single){H.visible=D.visible=false;labelBody.visible=false}
 if(stationary&&($<126||$>246))H.visible=false
 // The press and gallery are entirely behind the lens at the orb stop.
 if(stationary&&$===270){
  H.visible=false
  for(const item of R)item.group.visible=false
  T.other.visible=B.visible=false
 }
 const activeCamera=window.kumikoCamera?.(l)??l
 const showFloor=v.visible
 if(mobile&&stationary&&showFloor)v.visible=floorInView(activeCamera)
 const clipWalls=mobile&&stationary&&showFloor&&activeCamera===l&&
   Math.abs(clipFloor.elements[7])+Math.abs(clipFloor.elements[4])<1e-6
 if(clipWalls)restrictWalls()
 x.userData.station=true
 const portalButton=Ci('#space')
 window.OrbMotion.watch(portalButton,w)
 const restoreHover=!approaching&&V===3&&window.OrbMotion.accent(portalButton,x)
 const launchPose=approaching&&window.OrbMotion.place(x,activeCamera,approaching)
 if(launchPose)stationAnchor=launchPose.anchor
 try{o.render(a,activeCamera)}finally{
  launchPose?.restore()
  if(restoreHover)restoreHover()
  v.visible=showFloor
  if(clipWalls)for(let i=0;i<roomFaces.length;i++)roomFaces[i].visible=priorVisibility[i]
 }
 if(cruising)return
 V===1&&Ke(Ci("#white"),T.other,.86),V===0&&R.forEach(({group:te},j)=>Ke(F[j],te,Ie*.966)),V===1&&Ke(Ci("#easel"),B,B.scale.x),V===2&&Ke(Ci("#bench"),H,2.5),V===3&&Ke(Ci("#space"),x,x.scale.x*2)
 if(window.kumikoSlot){
  if(L.visible&&basinMesh&&z>0){
   const globe=basinMesh,slot={style:{opacity:z,pointerEvents:z>.8?"auto":"none"}}
   Ke(slot,globe,globe.scale.x*2)
   window.kumikoSlot(parseFloat(slot.style.width)>0?slot.style:null,phase.value>.5,false)
  }else window.kumikoSlot(null)
 }
 }return o.domElement.addEventListener("webglcontextrestored",()=>{bakeRoom(),Ee(O)}),addEventListener("pageshow",ue=>{ue.persisted&&Ee(O)}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!Ci("#gallery").closest("[hidden]")&&w()}),{arrival:{renderer:o,room:a,landing:l,photo:d,bars:u,orb:L,lock:fn=>{flyPaint=fn},tn,xn,ss,un,Ai,Mn,Mt,_t,lt,nt,Qe,cs,Qn,Ze,rt},trackStation,hangFrames,mountOpening,unmountOpening,onArtwork,sync:xe,render:Ee,orient:Ae,startVisitors,relight:Oe,tableStage,environment:A.texture,prepareSky,workAtBench,museumLabel,windowPlate(){let ue=new N(6,5.117647058823529,5).project(l),$=new N(-6,-5*.13/.85,5).project(l);return{x:(1+ue.x)/2,y:(1-ue.y)/2,w:($.x-ue.x)/2,h:(ue.y-$.y)/2}},capture(ue){x.visible=!ue;try{o.render(a,l)}finally{x.visible=!0}},dispose(){closed=true;cancelAnimationFrame(pendingPaint);clearTimeout(visitorTimer);window.cancelIdleCallback?.(visitorIdle);stopVisitors.abort();visitors?.();cancelAnimationFrame(benchRAF);cancelAnimationFrame(skyFrame);other.value!==f&&other.value.dispose();o.dispose(),o.forceContextLoss()},press:k,redraw:()=>Ee(O),exterior:ue=>{d.visible=!ue;for(let $ of u)$.visible=!ue;Ee(O)}}}var dA=new Vc().setDecoderPath("./atlas/").setWorkerLimit(1),pA=new kc().setDRACOLoader(dA),Bn=dt.smoothstep,Ds,Xc,Um=s=>new mn().setFromObject(s);function Fm(s){s?.traverse(e=>{e.geometry?.dispose(),e.material?.map?.dispose(),e.material?.dispose()})}function mA(){Xc?.stop(),Xc=null}// Coordinates in metres, local to the selected front. Follow the actual high
// Keep the entire paper inside the canvas, then track the opening as it seats.
function fitInsert(group,print,frame,portrait,aspect){
 const axis=portrait?'y':'x'
 const travel=print.position[axis]
 const edge=travel<0?frame.min[axis]:frame.max[axis]
 const excess=Math.max(0,Math.abs(travel)+.043-Math.abs(edge))
 const shift=-Math.sign(travel)*excess*.5
 const width=frame.max.x-frame.min.x+(portrait?0:excess)
 const height=frame.max.y-frame.min.y+(portrait?excess:0)
 const scale=Math.min(1,.168*Math.max(1,aspect)/width,.168*Math.max(1,1/aspect)/height)
 group.scale.setScalar(scale)
 group.position.set(0,0,0)
 group.position[axis]=shift*scale
}
// The printable ivory layer includes a thin support under every scroll.
// Tint only the part beyond the relief's inner contour, keeping the mat intact.
function finishSupport(base,relief){
 const edge=relief.geometry.userData?.edge||tapeBoundary(relief.geometry),n=edge.length
 const data=new Uint8Array(4*n)
 for(let i=0;i<n;i++){
  const r=Math.round(Math.min(.099,edge[i])*640000)
  data.set([r>>8,r&255,0,255],4*i)
 }
 const map=new Ui(data,n,1)
 map.needsUpdate=true
 const tint=new Ze()
 const bounce=new Ze(.26,.163,.058)
 base.onBeforeRender=()=>{
  tint.copy(relief.material.color).multiplyScalar(.78)
  base.material.emissive.copy(base.material.color).multiply(bounce)
 }
 base.material.emissiveIntensity=0
 const material=base.material
 material.addEventListener('dispose',()=>map.dispose())
 material.onBeforeCompile=shader=>{
  shader.uniforms.supportColor={value:tint}
  shader.uniforms.supportEdge={value:map}
  shader.vertexShader='varying vec2 supportXY;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsupportXY=position.xy;')
  shader.fragmentShader=`varying vec2 supportXY;
   uniform sampler2D supportEdge;
   uniform vec3 supportColor;
   float rim(float bin){
    vec2 bytes=texture2D(supportEdge,vec2(fract((bin+.5)/384.),.5)).rg;
    return dot(bytes,vec2(256.,1.))*255./640000.;
   }
  `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float bin=atan(supportXY.y,supportXY.x)*61.115498;
   float edgeR=mix(rim(floor(bin)),rim(floor(bin)+1.),fract(bin));
   diffuseColor.rgb=mix(diffuseColor.rgb,supportColor,smoothstep(edgeR,edgeR+.00016,length(supportXY)));
  `)
 }
}
// points of the carved mesh, including asymmetrical cartouches and oval frames.
function leafPath(position){
 const bins=360,tau=Math.PI*2
 const ridge=Array.from({length:bins},()=>({z:-1,r:0}))
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
  const b=ridge[Math.round((Math.atan2(x,y)/tau+1)*bins)%bins]
  if(z>b.z){b.z=z;b.r=Math.hypot(x,y)}
 }
 const path=ridge.map((b,i)=>{
  let w=0,r=0,z=.001
  for(let j=-10;j<=10;j++){
   const h=ridge[(i+j+bins)%bins],weight=11-Math.abs(j)
   if(h.z<0)continue
   r+=weight*h.r;w+=weight;z=Math.max(z,h.z)
  }
  return {r:w?r/w:.045,z}
 })
 return fraction=>{
  const angle=tau*fraction,x=(fraction%1+1)%1*bins,i=Math.floor(x)%bins
  const p=path[i],q=path[(i+1)%bins],t=x-Math.floor(x)
  const r=p.r+(q.r-p.r)*t
  return new N(r*Math.sin(angle),r*Math.cos(angle),p.z+(q.z-p.z)*t)
 }
}
// Bake contact times once per selected carving. Each texel records when
// the tool reaches it, including overlap across the first and last dab.
function leafContact(position,path){
 const {max,min,sin,cos,abs,round}=Math
 const n=176,unit=.176/n,center=n/2,turn=2*Math.PI
 const data=new Uint8Array(n*n*4),height=new Float32Array(n*n)
 const at=x=>Math.max(0,Math.min(n-1,Math.floor(center+x/unit)))
 for(let i=0;i<position.count;i++){
  const u=at(position.getX(i)),v=at(position.getY(i)),z=position.getZ(i)
  for(let y=v-2;y<=v+2;y++)for(let x=u-2;x<=u+2;x++){
   const k=y*n+x
   height[k]=Math.max(height[k],z-.00042*((x-u)**2+(y-v)**2))
  }
 }
 const top=(x,y)=>height[at(y)*n+at(x)]
 const count=10
 function stroke(step,s){
  const k=[.14,.58,0,.365,.14][step]+(step===1?-s:s)
  const p=path(k),a=k*turn,beat=s*turn*(step===3?23:17)
  const dab=(step===3?.005:.003)*Math.sin(beat)+.0016*Math.sin(beat*1.7)
  p.x+=dab*Math.sin(a);p.y+=dab*Math.cos(a)
  p.z=Math.max(top(p.x,p.y),p.z-.002)
  return p
 }
 const sheets=Array.from({length:count},(_,j)=>{
  const k=.074+(j+.5)/count,angle=-turn*k+.17*Math.sin(j*3.7)
  const p=path(k)
  return {p,angle,c:Math.cos(angle),s:Math.sin(angle)}
 })
 const best=new Float32Array(n*n)
 for(let channel=0;channel<4;channel++){
  best.fill(Infinity)
  const lay=channel===2,total=lay?count:160
  for(let j=0;j<total;j++){
   const t=j/total,{p,c,s}=lay?sheets[j]:{p:stroke(channel,t)}
   const range=lay?.041:.029
   const lastX=at(p.x+range),lastY=at(p.y+range),bias=min(t*18,1)*.86
   for(let y=at(p.y-range);y<=lastY;y++)for(let x=at(p.x-range);x<=lastX;x++){
    const i=y*n+x,dx=(x+.5-center)*unit-p.x,dy=(y+.5-center)*unit-p.y
    if(!height[i]&&!lay)continue
    let score,when
    if(lay){
     const u=(dx*c+dy*s)/.048,v=(dy*c-dx*s)/.044
     const rag=.055*sin(x*.53+y*.41+j*4)+.037*cos(y*1.9+x*1.7)+.043*sin(y*.27-x*.39)
     const edge=max(abs(u),abs(v))+.10*min(abs(u),abs(v))+rag-.04*min(1,height[i]*100)
     score=8*Math.max(0,edge-.47)+j*.014
     when=(j+.16+.39*Math.max(0,Math.min(1,u+.5))+.09*v*v)/count
    }else{
     const d=(dx*dx+dy*dy)/.0001
     score=d+bias
     when=.023+t*.94+.005*min(d,2)
    }
    if(score>=best[i])continue
    best[i]=score
    data[i*4+channel]=round(255*when)
   }
  }
  for(let i=0;i<best.length;i++)if(!Number.isFinite(best[i]))data[i*4+channel]=254
 }
 const map=new Ui(data,n,n)
 map.needsUpdate=true
 return {map,top,stroke,sheets,when:(p,ch)=>data[(at(p.y)*n+at(p.x))*4+ch]/255}
}
// Intersect the actual triangle edges with spokes through the photo opening.
// The bases and their ornaments have different inside contours.
function tapeBoundary(geo){
 const bins=384,tau=Math.PI*2,radii=new Float32Array(bins).fill(Infinity)
 const p=geo.attributes.position,idx=geo.index?.array
 const phase=new Float32Array(p.count)
 for(let i=0;i<p.count;i++)phase[i]=Math.atan2(p.getY(i),p.getX(i))*bins/tau
 const cos=Array.from(radii,(_,i)=>Math.cos(i*tau/bins)),sin=Array.from(radii,(_,i)=>Math.sin(i*tau/bins))
 const count=idx?idx.length:p.count
 for(let k=0;k<count;k++){
  const h=k%3===2?k-2:k+1
  const i=idx?idx[k]:k,j=idx?idx[h]:h
  const x=p.getX(i),y=p.getY(i),dx=p.getX(j)-x,dy=p.getY(j)-y
  const a=phase[i],b=a+((phase[j]-a+bins*1.5)%bins-bins*.5)
  const end=Math.floor(Math.max(a,b))
  for(let m=Math.ceil(Math.min(a,b));m<=end;m++){
   const q=(m+bins)%bins,den=cos[q]*dy-sin[q]*dx
   if(Math.abs(den)<1e-10)continue
   const r=(x*dy-y*dx)/den
   if(r>.009&&r<radii[q])radii[q]=r
  }
 }
 return radii
}
function matTape(base,relief,tools,mat){
 const inner=tapeBoundary(base),outer=tapeBoundary(relief)
 const strips=[],n=inner.length
 const tape=mat(0x6399b7,0,.91)
 tape.vertexColors=true
 base.computeBoundingBox()
 const level=base.boundingBox.max.z+.00014
 // Cut a little past each corner, leaving a small overlap to pick up.
 const corner=Math.round(Math.atan2(inner[n/4],inner[0])*n/(2*Math.PI))
 const edges=[corner,n/2-corner,n/2+corner,n-corner,n+corner]
 for(let j=0;j<4;j++){
  const from=edges[j]-3,to=edges[j+1]+3
  const geometry=new tn(1,1,to-from,5),pos=geometry.attributes.position
  const colors=new nt(new Float32Array(pos.count*3),3)
  const mesh=new Qe(geometry,tape)
  mesh.name='Mat tape '+(j+1)
  mesh.frustumCulled=false
  const start=from*2*Math.PI/n,end=to*2*Math.PI/n
  const axis=(start+end)/2+Math.PI/2
  for(let i=0;i<pos.count;i++){
   const u=geometry.attributes.uv.getX(i),v=geometry.attributes.uv.getY(i)
   const k=Math.round(from+(to-from)*u)%n,a=k*2*Math.PI/n
   const lip=Number.isFinite(inner[k])?inner[k]:.024
   const edge=Number.isFinite(outer[k])?outer[k]:lip+.007
   const r=lip-.0018+v*(Math.max(0,edge-lip)+.00205)
   const tear=(u===0||u===1)?.00041*Math.sin(32*v+j):0
   pos.setXYZ(i,r*Math.cos(a)-tear*Math.sin(a),r*Math.sin(a)+tear*Math.cos(a),
    level+.000075*j+.00003*Math.sin(i*37))
   const shade=(v===0||v===1?.71:1)*(.94+.06*Math.sin(i*357.2))
   colors.setXYZ(i,shade,shade,shade)
  }
  geometry.setAttribute('color',colors)
  const rest=pos.array.slice()
  tools.add(mesh)
  strips.push({mesh,rest,pos,axis,last:-1})
 }
 return (stage,t)=>{
  for(let j=0;j<4;j++){
   const strip=strips[j],{mesh,rest,pos,axis}=strip
   const remove=stage===6
   const u=stage===5?dt.clamp(4*t-j,0,1):remove?dt.clamp(4*(1-t)-j,0,1):1
   mesh.visible=u>0
   const state=remove?-u:u
   if(!mesh.visible||strip.last===state)continue
   strip.last=state
   const dx=Math.cos(axis),dy=Math.sin(axis),run=dt.smoothstep(u,0,1)
   const away=1-dt.smoothstep(u,0,.21),lift=.029*away
   for(let i=0;i<pos.count;i++){
    const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2]
    const uv=mesh.geometry.attributes.uv
    const v=uv.getY(i)-.5
    const free=Math.max(0,uv.getX(i)-run+.052*v*Math.sin(run*Math.PI))
    const fold=dt.smoothstep(free,0,.14)
    const pull=remove?free*.116+.21*away:free*.013-.21*away
    const height=lift+fold*(remove?.004:.001)+free*(remove?.041:.048)
    pos.setXYZ(i,x-pull*dx-v*free*.004*dy,y-pull*dy+v*free*.004*dx,z+height+fold*.0014*v)
   }
   pos.needsUpdate=true
   mesh.geometry.computeVertexNormals()
  }
 }
}
function makeGilding(g,front,room,basePart){
 const tools=new rt(),path=leafPath(g.geometry.attributes.position)
 front.add(tools)
 const original=g.material,finish=new Mt({envMap:room.environment,envMapIntensity:.74,roughness:.36,metalness:.18})
 const progress={value:0},contact=leafContact(g.geometry.attributes.position,path)
 finish.onBeforeCompile=shader=>{
  shader.uniforms.leafTime=progress
  shader.uniforms.contacts={value:contact.map}
  shader.vertexShader='varying vec3 carving;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncarving=position;')
  shader.fragmentShader='uniform sampler2D contacts; uniform float leafTime; varying vec3 carving;\n'+shader.fragmentShader
   .replace('#include <color_fragment>',`#include <color_fragment>
    vec4 hit=texture2D(contacts,carving.xy/.176+.5);
    float fleck=fract(sin(dot(floor(carving.xy*3300.),vec2(23.13,61.91)))*2173.17);
    float grain=sin(1200.*carving.x+sin(905.*carving.y))*sin(1526.*carving.y);
    float ridge=clamp(carving.z*110.,0.,1.);
    float fold=sin(dot(carving.xy,vec2(486.,738.))+grain*1.7);
    float torn=.007*grain+.004*fold+.012*(fleck-.5)+.011*(.5-ridge);
    hit=clamp(hit+torn,.014,.986);
    float primed=smoothstep(hit.r-.014,hit.r+.014,leafTime);
    float wet=smoothstep(hit.g-.014,hit.g+.014,leafTime-1.);
    float leaf=smoothstep(hit.b-.004,hit.b+.004,leafTime-2.);
    float buff=smoothstep(hit.a-.012,hit.a+.012,leafTime-3.);
    float seal=smoothstep(hit.r-.014,hit.r+.014,leafTime-4.);
    vec3 bole=mix(diffuseColor.rgb*.61,vec3(.20,.044,.014),primed);
    bole=mix(bole,vec3(.285,.091,.03),wet);
    float crinkle=(.105*grain+.075*fold+.12*(fleck-.5))*(1.-.81*buff);
    vec3 gold=vec3(.79,.414,.084)*(.76+.23*ridge+crinkle);
    diffuseColor.rgb=mix(bole,gold*(1.-.055*buff+.08*seal),leaf);
   `)
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=.06+.85*leaf;')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=.61-.30*wet+.08*leaf-.067*buff-.042*seal+.23*crinkle*leaf;')
 }
 const mat=(color,metalness=.1,roughness=.38)=>new Mt({color,metalness,roughness,envMap:room.environment,side:2})
 const brass=mat(0xc89345,.75),wood=mat(0x581c10),bristle=mat(0xf0c387),dark=mat(0x633924)
 const brush=new rt();tools.add(brush)
 function rod(material,a,b,h,y){
  const piece=new Qe(new gn(a,b,h,20),material)
  piece.position.y=y;brush.add(piece);return piece
 }
 const tuft=rod(bristle,.0038,.006,.012,.006)
 const fibres=tuft.geometry.attributes.position
 const tuftRest=fibres.array.slice()
 const sable=mat(0xb5804c,0,.68)
 bristle.roughness=.81
 rod(brass,.0036,.0042,.016,.02)
 for(const y of [.013,.015,.025,.027])rod(dark,.0043,.0043,.0006,y)
 rod(wood,.002,.0037,.082,.069)
 rod(brass,.002,.002,.003,.111)
 const strands=[]
 for(let j=0;j<12;j++){
  const strand=rod(j%3?bristle:sable,.00046,.00028,.012,.006)
  const a=j*Math.PI/6;strands.push({strand,a})
  strand.position.x=.0052*Math.sin(a);strand.position.z=.0052*Math.cos(a)
  strand.rotation.z=.24*Math.sin(a);strand.rotation.x=-.24*Math.cos(a)
 }
 // Each square rolls down onto the relief, then its tissue curls back.
 const foil=new rt(),sheet=new tn(.048,.044,32,24),pos=sheet.attributes.position
 const base=pos.array.slice(),backing=sheet.clone(),paperPos=backing.attributes.position
 const metal=mat(0xe4a743,.91,.38),paper=mat(0xd0b285,0,.83)
 const film=new Qe(sheet,metal),tissue=new Qe(backing,paper)
 metal.transparent=true;metal.depthWrite=false;paper.transparent=true;paper.opacity=.39;paper.depthWrite=false
 film.renderOrder=2;tissue.renderOrder=3;tissue.position.z=.00035;foil.add(film,tissue);tools.add(foil)
 // Footprint uses the underside of this frame, including its real opening.
 const footprint=new Qe(basePart.geometry,
  new _t({color:0x100900,transparent:true,opacity:.49,side:2,depthWrite:true}))
 footprint.position.set(.0016,-.00165,-.00248);footprint.scale.z=.001
 tools.add(footprint)
 const spot=document.createElement('canvas');spot.width=spot.height=64
 const ctx=spot.getContext('2d'),fade=ctx.createRadialGradient(32,32,1,32,32,32)
 fade.addColorStop(0,'#000b');fade.addColorStop(1,'#0000')
 ctx.fillStyle=fade;ctx.fillRect(0,0,64,64)
 const shadowMap=ya(spot)
 const shade=Pi(.025,.025,shadowMap,{transparent:true,depthWrite:false,opacity:.67})
 tools.add(shade)
 const crumbs=[]
 const scrap=new lt()
 scrap.setAttribute('position',new nt(new Float32Array([-.0016,0,0,.0008,-.00095,0,.0003,.0009,.00032,.0003,.0009,.00032,.0008,-.00095,0,.0014,.00032,-.0003]),3))
 scrap.computeVertexNormals()
 const flecks=mat(0xffcb58,.82,.39)
 for(let j=0;j<76;j++){
  const k=(j*.61803398875)%1,chip=new Qe(scrap,flecks)
  const start=path(k);start.multiplyScalar(1+.16*Math.sin(j*42));start.z=contact.top(start.x,start.y)+.0011
  chip.rotation.set(j*.11,j*.67,j*1.7)
  chip.scale.setScalar(.44+(j%8)*.16)
  tools.add(chip);crumbs.push({chip,k,start,lay:contact.when(start,2),sweep:contact.when(start,3)})
 }
 const tape=matTape(basePart.geometry,g.geometry,tools,mat)
 function pose(step,t){
  g.material=finish;finish.color.copy(original.color)
  tools.visible=true;brush.visible=step<5&&step!==2;foil.visible=step===2
  tape(step,t)
  shade.visible=step<5
  if(step>=5){
   progress.value=step===5?0:5
   for(const {chip} of crumbs)chip.visible=false
   return
  }
  const sweep=dt.clamp((t-.023)/.94,0,1),beat=sweep*Math.PI*(step===3?46:34)
  const tip=contact.stroke(step,sweep)
  const down=dt.smoothstep(t,0,.026)*(1-dt.smoothstep(t,.963,1))
  const pressure=down*(.68+.26*Math.cos(beat+.4))
  tip.z+=.021*(1-down)-.0018*pressure
  brush.position.copy(tip)
  brush.rotation.set(1.02+.14*Math.sin(beat)-.19*pressure,0,-.8+.21*Math.sin(sweep*13)+.085*Math.cos(beat),'ZXY')
  const spread=(step===3?1.26:1)*(.87+.43*pressure)
  tuft.scale.set(spread,1-.21*pressure,spread*.83)
  tuft.position.y=.012-.006*tuft.scale.y
  tuft.rotation.z=.24*pressure*Math.cos(beat)
  // The cut ends drag behind the ferrule and spread as the mop loads.
  for(let i=0;i<fibres.count;i++){
   const x=tuftRest[3*i],y=tuftRest[3*i+1],z=tuftRest[3*i+2]
   const end=(.006-y)/.012
   const comb=Math.sin(x*2057+z*1670)
   fibres.setXYZ(i,x+end*(.0028*pressure*Math.cos(beat)+.00031*comb),y+end*.00064*comb,z*(1+.19*pressure*end))
  }
  fibres.needsUpdate=true
  tuft.geometry.computeVertexNormals()
  for(const {strand,a} of strands){
   strand.position.x=.0052*spread*Math.sin(a)
   strand.position.z=.0047*spread*Math.cos(a)
   strand.rotation.z=(.19+.45*pressure)*Math.sin(a)+.32*pressure*Math.cos(beat+a*.2)
   strand.rotation.x=-(.22+.25*pressure)*Math.cos(a)
   strand.scale.y=1+.08*Math.sin(a*4)-.17*pressure
  }
  bristle.color.set(step===0?0xc47847:step===3?0xd3a570:0xeac88e)
  if(step===2){
   const count=contact.sheets.length,j=Math.min(count-1,Math.floor(t*count)),u=t*count-j
   const {p,angle,c,s}=contact.sheets[j]
   foil.position.copy(p);foil.rotation.z=angle
   const press=dt.smoothstep(u,.07,.63),lift=dt.smoothstep(u,.56,.98)
   const appear=dt.smoothstep(u,0,.15),exit=dt.smoothstep(u,.86,1)
   metal.opacity=appear*(1-dt.smoothstep(u,.44,.67))
   film.visible=metal.opacity>0
   paper.opacity=appear*(.47+.31*lift)*(1-exit)
   for(let i=0;i<pos.count;i++){
    const x=base[3*i],y=base[3*i+1],v=x/.048+.5
    const wrinkle=Math.sin(x*232+y*119+j+Math.sin(y*237+j)*2.1)
      +.38*Math.sin(x*639-y*257+j*7)+.42*Math.cos(i*17.53+j)
    const curl=Math.max(0,v-press+.034*wrinkle)
    const fold=Math.max(0,lift*1.28-v+.04*Math.sin(y*214)+.13*y/.044)
    const z=contact.top(p.x+x*c-y*s,p.y+x*s+y*c)-p.z
    const flat=.00055+Math.max(z,-.003)*dt.smoothstep(press-v,-.23,.1)
    const drape=flat+.022*curl*curl+.014*(1-appear)+.00016*wrinkle
    const X=x-.012*curl*curl-.02*(1-appear)+.00028*wrinkle,Y=y+.00038*wrinkle
    pos.setXYZ(i,X,Y,drape)
    paperPos.setXYZ(i,X+.044*fold*fold,Y+.001*fold*Math.sin(165*y),drape+.019*Math.sin(Math.min(1,fold)*2.1)+.012*exit)
   }
   pos.needsUpdate=paperPos.needsUpdate=true
   sheet.computeVertexNormals();backing.computeVertexNormals()
   shade.scale.setScalar(2.6*appear*(1-exit))
  }else shade.scale.setScalar(.68+.48*pressure)
  shade.position.copy(step===2?foil.position:tip);shade.position.z=-.00245
  progress.value=step+t
  for(const {chip,k,start,lay,sweep:hit} of crumbs){
   const push=dt.smoothstep(t,hit,Math.min(1,hit+.05+.05*k))
   const move=step===3?push:0
   chip.visible=step===2&&t>=lay||step===3&&move<1
   if(!chip.visible)continue
   const air=Math.sin(move*Math.PI)
   chip.position.copy(start).multiplyScalar(1+(.22+.39*k)*move)
   chip.position.x+=.006*air*Math.sin(k*214+move*4)
   chip.position.z+=(.005+.012*k)*air-(start.z+.0024)*move
   chip.rotation.set(k*7+move*11,k*3+air*6,k*18+move*8)
   chip.scale.setScalar((.47+(k*13%1)*1.3)*(1-dt.smoothstep(move,.78,1)))
  }
 }
 const completed=new Mt({metalness:.73,roughness:.27,color:0xe9aa49,envMap:room.environment,envMapIntensity:.74})
 return {pose,reset(mode){tools.visible=false;g.material=mode==='join'||mode==='insert'?completed:original},
 tint(color){original.color.set(color);finish.color.copy(original.color)},dispose(){
  tools.removeFromParent();g.material=original
  const assets=new Set([finish,completed,shadowMap,contact.map])
  tools.traverse(part=>{if(part.isMesh){if(part!==footprint)assets.add(part.geometry);assets.add(part.material)}})
  for(const item of assets)item.dispose()
 }}
}
async function Zw(s,e,t,n,i){mA();let r=new AbortController,o=Xc={stop:()=>r.abort()},a=await fetch("./atlas/"+e.key+".glb",{signal:r.signal});if(!a.ok)throw Error("Missing model");let{scene:l}=await pA.parseAsync(await a.arrayBuffer(),"");if(o!==Xc){Fm(l);return}Ds||(Ds=new kr({canvas:s,alpha:!0,antialias:!0}),Ds.localClippingEnabled=!0);let c=new Ai,u=new jn(-1,1,1,-1,.01,3);u.position.z=1;let h=new rt,f=new cs(16775404,12034184,1.52),d=[];c.add(h,f);for(let[I,Pe,Be,ke]of[[-2,4,3,2.4],[2,1,-3,2.6],[2,-1,1,.65]]){let ee=new Qn(16774623,ke);ee.position.set(I,Pe,Be),c.add(ee),d.push([ee,ke])}h.add(l);let p=l.getObjectByName("Back"),v=l.getObjectByName("Front"),g,m;if(v.traverse(I=>{I.isMesh&&(I.material.name.includes("ivory")?m=I:g=I)}),!g||!m||!p)throw Error("Unrecognized pair");finishSupport(m,g);let y=e.entry==="bottom",A=e.entry==="right"?1:-1,M=new rt,T=(I,Pe)=>new Qe(I,new Mt({color:Pe,roughness:.48})),w=T(new tn(y?.046:.062,y?.062:.046),16777215),x=T(new Rn(y?.054:.086,y?.086:.054,27e-5),16774623);x.position.z=-32e-5;let b=new Ht(e.custom||printImage(e.source));if(!e.custom){let I=(y?.7419354838709677:1.3478260869565217)*e.source.naturalHeight/e.source.naturalWidth;b.repeat.set(Math.min(1,I),Math.min(1,1/I)),b.offset.set((1-b.repeat.x)/2,(1-b.repeat.y)/2)}b.colorSpace=ct,b.needsUpdate=!0,w.material.map=b,w.position[y?"y":"x"]=-A*.006,w.position.z=-15e-5,M.add(x,w),l.add(M);let L=[g,m,p],R=L.map(Um),F=Um(l).getSize(new N).length()*.84,B=new rt;B.visible=!1,c.add(B);let H,D,k,P=new rt;P.visible=!1,c.add(P);async function O(){return k||(k=mm(new rt).then(I=>{se||(D=I,P.add(D.stage),P.scale.setScalar(.05))}).catch(I=>{throw k=null,I})),k}let _=new N,U=[[36,0],[-36,18],[-36,-18]].map(([I,Pe])=>{let Be=T(new gn(.003,.003,.003,32),12108489),ke=e.key.endsWith("portrait-oval")?1:-1;return Be.rotation.x=Math.PI/2,Be.position.set((y?-ke*Pe:I)/1e3,(y?ke*I:Pe)/1e3,-.0072),l.add(Be),Be}),X=R[0].clone().union(R[1]),q=X.getSize(new N).max(R[2].getSize(new N)),oe=Math.min(1.76/q.x,1.18/q.y),pe=new rt;l.add(pe),pe.scale.setScalar(.001),pe.rotation.z=y?(e.key.endsWith("portrait-oval")?1:-1)*Math.PI/2:0;let K=Bh(pe,true),ce=new Un,follow=SharedBench.contourDriver(N);let xe,Ke,Ee,ue=1,$="view",V=0,se=!1;function he(){if(se)return;let I=document.body.classList.contains("night");if(xe!==I&&(xe=I,f.color.setHex(I?13360383:16775404),f.groundColor.setHex(I?6902079:12034184),f.intensity=I?.87:1.52,d.forEach(([We,Se],Xe)=>{We.color.setHex(I?[11916031,14543871,16764824][Xe]:16774623),We.intensity=I?Se*.74:Se})),(B.visible||h.parent===i?.tableStage||P.visible&&P.parent===i?.tableStage)&&i){i.redraw();return}let Pe=s.clientWidth,Be=s.clientHeight;if(!Pe||!Be)return;if($==="insert")fitInsert(h,M,X,y,Pe/Be);let ke=Math.min(devicePixelRatio,2,1600/Math.max(Pe,Be));(Ds.domElement.width!==Math.floor(Pe*ke)||Ds.domElement.height!==Math.floor(Be*ke))&&Ds.setSize(Math.floor(Pe*ke),Math.floor(Be*ke),!1);let ee=($==="view"?F*.94:P.visible?.193:B.visible?.208:["glue","magnets","join","gild"].includes($)?.151:.19)/2/ue;u.top=ee*Math.max(1,Be/Pe),u.right=ee*Math.max(1,Pe/Be),u.left=-u.right,u.bottom=-u.top,u.updateProjectionMatrix(),Ds.render(c,u)}function Ne(I){gilding?gilding.tint(I[0]):g.material.color.set(I[0]),m.material.color.set(I[1]),p.material.color.set(I[2]),he()}let gilding
function ze(I,Pe=0,Be=Pe){
 const finish=["prep","size","lay","sweep","seal","mask","unmask"].indexOf(I)
 if(i&&(I==="insert"||I==="join"))gilding??=makeGilding(g,l,i,m)
 if(gilding)gilding.reset(I)
 if(typeof I==='number'&&D&&i){
  cancelAnimationFrame(Ke);Ke=0;Ee=null;$=I;V=Pe
  h.visible=B.visible=false
  if(P.parent!==i.tableStage)i.tableStage.add(P)
  P.visible=true
  D.update(I,Pe)
  // The casting tools were tilted for an orthographic overlay. The room
  // camera supplies the viewing angle and the table supplies the ground.
  const tools=D.stage
  tools.rotation.x=0
  const area=Ci('#display').getBoundingClientRect()
  const focal=Math.min(innerWidth*.96,innerHeight*1.12)*1.33
  const scale=Math.min(.87,area.width*1.18/focal,area.height*1.14/focal)
  P.scale.setScalar(scale)
  let bottom=0
  for(const piece of tools.children){
   if(!piece.visible||!piece.geometry)continue
   const geo=piece.geometry
   if(!geo.boundingBox)geo.computeBoundingBox()
   piece.updateMatrix()
   bottom=Math.min(bottom,geo.boundingBox.clone().applyMatrix4(piece.matrix).min.z)
  }
  P.position.z=.004-bottom*tools.scale.z*scale
  s.dataset.stage=String(I)
  i.redraw();return
 }
 if(finish>=0&&i){
  cancelAnimationFrame(Ke);Ke=0;Ee=null;$=I;V=Pe
  B.visible=P.visible=pe.visible=M.visible=p.visible=false
  for(const magnet of U)magnet.visible=false
  h.visible=g.visible=m.visible=true
  for(const part of L){part.position.z=0;part.material.clippingPlanes=null}
  i.tableStage.add(h)
  const size=X.getSize(new N),center=X.getCenter(new N)
  const display=Ci('#display').getBoundingClientRect()
  const focal=Math.min(innerWidth*.96,innerHeight*1.12)*1.33
  const factor=Math.min(2.07/size.x,1.81/size.y,display.width*2.85/focal/size.x,display.height*2.96/focal/size.y)
  h.rotation.set(0,0,0);h.scale.setScalar(factor)
  h.position.set(-center.x*factor,-center.y*factor,-X.min.z*factor+.002)
  gilding??=makeGilding(g,l,i,m)
  gilding.pose(finish,Pe)
  s.dataset.stage=I;s.dataset.pieces='base relief'
  i.redraw();return
 }
 Ee=null,cancelAnimationFrame(Ke),Ke=0,$=I,V=Pe;let ke=["relief","base","back","clear"].indexOf($);if(pe.visible=$==="glue"||$==="join",pe.visible&&K($==="glue"?4.12+.43*Bn(Pe,.16,.88):4.55+.45*Pe),s.dataset.stage=String($),h.parent!==c&&c.add(h),h.rotation.set(0,0,0),M.visible=["view","insert"].includes($),M.position.set(0,0,0),U.forEach((ee,We)=>{ee.visible=["magnets","glue","join","insert","view","layers","gild"].includes($),ee.position.z=-.0072-($==="magnets"?.031*(1-Bn(Pe,We/3,(We+1)/3)):0)}),B.visible=ke>=0,P.visible=typeof I=="number",h.visible=!P.visible,h.position.set(0,0,0),h.scale.setScalar(1),P.visible){D?.update(I,Pe),he();return}for(let[ee,We]of L.entries())We.visible=ke<0||ke===ee||ee===1&&ke===0||ke===3&&ee<2,We.position.z=0,We.material.clippingPlanes=null;if(ke>=0){let ee=ke===2?R[2]:X,We=L[ke],Se=R[ke]||X,pass=We?follow(We.geometry,Se.min.z,Se.max.z,Pe):null,Xe=pass?.z??Se.max.z;H??=i?.press||Uc(B,he);let C=ee.getCenter(new N),S=oe;B.rotation.set(.28,-.16,0,"YXZ"),B.scale.setScalar(.052);let W=new N(0,-1.45,0);if(B.position.copy(W).multiplyScalar(.052).applyQuaternion(B.quaternion),h.rotation.set(-Math.PI/2,0,0),H.machine.add(h),h.scale.setScalar(S),h.position.set(-C.x*S,H.bedY+.003-ee.min.z*S,H.bedCenter+C.y*S),$==="clear"){let de=Bn(Pe,.1,.76);h.position.y+=.46*de,h.scale.multiplyScalar(1-Bn(Pe,.58,.97))}h.updateWorldMatrix(!0,!1),ce.set(new N(0,0,-1),Xe).applyMatrix4(h.matrixWorld),We&&Pe<1&&(We.material.clippingPlanes=[ce]),pass?.tip?H.move((pass.tip.x-C.x)*S,H.bedY+.003+(Xe-ee.min.z)*S,H.bedCenter-(pass.tip.y-C.y)*S,Be):H.move(-.88,-.02,-.4,Be)}else if($==="join"||$==="layers"){h.rotation.y=$==="join"?2.18:1.04;let ee=$==="join"?1-Bn(Pe,.24,.93):1;p.position.z=-.042*ee,g.position.z=m.position.z=.042*ee+($==="join"?.25*(1-Bn(Pe,0,.24)):0),pe.position.z=p.position.z;for(let We of U)We.position.z+=p.position.z}else if($==="glue"){let ee=Bn(Pe,0,.16),We=Bn(Pe,.88,1);h.rotation.set(-.34*(ee-We),Math.PI+(.32-Math.PI)*ee+1.86*We,0),pe.position.z=p.position.z=-.042*We;for(let Se of U)Se.position.z+=p.position.z;m.visible=g.visible=!1}else $==="magnets"?(h.rotation.y=Math.PI-.33*(1-Pe),m.visible=g.visible=!1):$==="insert"&&(h.rotation.y=.12*(1-Pe),M.position[y?"y":"x"]=A*.122*(1-Bn(Pe,.05,.95)));ke<0&&$!=="insert"&&h.scale.setScalar(1),s.dataset.pieces=[m.visible&&"base",g.visible&&"relief",p.visible&&"back"].filter(Boolean).join(" "),he()}function Ie(I,Pe){ze("view"),h.rotation.set(Pe?.[0]??0,Pe?.[1]??I*Math.PI/2,Pe?.[2]??0,"YXZ"),he()}s.onpointerdown=I=>{$!=="view"&&$!=="layers"||Ee||!I.isPrimary||I.button!==0||(s.setPointerCapture(I.pointerId),Ee={touch:I.pointerType==='touch',id:I.pointerId,x:I.clientX,y:I.clientY,pitch:h.rotation.x,yaw:h.rotation.y,roll:h.rotation.z})};function Fe(I,Pe){if(!Ee||Ee.id!==I.pointerId)return;let Be=I.clientX-Ee.x,ke=I.clientY-Ee.y;if(!Ee.moved&&Math.hypot(Be,ke)<3)return;Ee.moved=!0;let[ee,We,Se]=Wp(Ee.pitch,Ee.yaw,Be,ke,innerWidth,innerHeight,Pe,Ee.roll,Ee.touch);h.rotation.set(ee,We,Se,"YXZ"),Ke||(Ke=requestAnimationFrame(()=>{Ke=0,he()}))}s.onpointermove=I=>Fe(I,!1),s.onpointerup=s.onpointercancel=s.onlostpointercapture=I=>{Ee?.id===I.pointerId&&(I.type==="pointerup"&&Fe(I,!0),Ee=null)};function tt(){Ie(0),editFilm({photo:b,owner:e,frame:{loading:y?"bottom":"left",wideRight:A===1},refresh:custom=>{e.custom=custom;n()},render:he,exchange:Pe=>{let Be=new Mn(Pe);return Be.colorSpace=ct,{duration:3.3,pose(ke){let ee=Bn(ke,0,.72)-Bn(ke,2.6,3.3);h.rotation.y=ee*2.88,h.scale.setScalar(1-.55*ee);let We=Bn(ke,.7,1.62)-Bn(ke,1.68,2.62),Se=y?"y":"x";M.position[Se]=A*.125*We,h.position[Se]=(y?-1:1)*A*.025*ee,M.visible=We<.995,w.material.map=ke<1.65?b:Be},dispose(){w.material.map=b,Be.dispose(),h.position.set(0,0,0),Ie(0)}}}})}let Ve=new ResizeObserver(he);return Ve.observe(s),o.stop=()=>{se=!0,r.abort(),Ve.disconnect(),cancelAnimationFrame(Ke),s.onpointerdown=s.onpointermove=s.onpointerup=s.onpointercancel=s.onlostpointercapture=null,gilding?.dispose(),P.parent!==c&&c.add(P),h.parent!==c&&c.add(h),i&&H?H.move(-.88,-.02,-.4,0):H?.machine.getObjectByName("enclosure")?.removeFromParent(),Fm(c),Ds.clear()},Ne(t),{stage:ze,snap:Ie,rotateBy(dx,dy){
 if(Ee)return
 h.rotation.set(Math.max(-Math.PI/2,Math.min(Math.PI/2,h.rotation.x+dy)),h.rotation.y+dx,h.rotation.z,"YXZ")
 he()
},edit:tt,tint:Ne,prepareCast:O,relight:he,zoom:I=>{ue=I,he()}}}export{pm as castSteps,flightStage,mA as clear,fA as createGallery,JM as cruiseAt,Wp as framePose,KM as glide,Zw as inspect,ZM as landing};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

import {printImage} from './film.mjs'
import {editFilm} from './instant.mjs?v=254'
