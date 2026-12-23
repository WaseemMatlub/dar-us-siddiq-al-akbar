var K3=(()=>{var Ku=Object.defineProperty;var E1=Object.getOwnPropertyDescriptor;var w1=Object.getOwnPropertyNames;var T1=Object.prototype.hasOwnProperty;var A1=(i,t)=>{for(var e in t)Ku(i,e,{get:t[e],enumerable:!0})},R1=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of w1(t))!T1.call(i,s)&&s!==e&&Ku(i,s,{get:()=>t[s],enumerable:!(n=E1(t,s))||n.enumerable});return i};var C1=i=>R1(Ku({},"__esModule",{value:!0}),i);var aS={};A1(aS,{PR:()=>vs,current:()=>X2,has:()=>G2,live:()=>q2,mode:()=>$2,move:()=>x1,moves:()=>k2,note:()=>H2,open:()=>W2,photo:()=>K2,show:()=>Z2,steps:()=>j2,tabs:()=>iS,talk:()=>J2,tap:()=>rS,ui:()=>sS,wear:()=>Y2,wearing:()=>V2});var j0=0,Hd=1,K0=2;var Zl=1,Oh=2,Po=3,oa=0,ki=1,hn=2,Ca=0,Io=1,Gd=2,Vd=3,Wd=4,Q0=5;var Pa=100,tp=101,ep=102,np=103,ip=104,sp=200,rp=201,ap=202,op=203,qd=204,Xd=205,lp=206,cp=207,hp=208,up=209,dp=210,fp=211,pp=212,mp=213,gp=214,nh=0,ih=1,sh=2,fo=3,rh=4,ah=5,oh=6,lh=7,zh=0,xp=1,_p=2,cr=0,Yd=1,Zd=2,Jd=3,$d=4,jd=5,Kd=6,Jl=7,Cd="attached",Mp="detached",Qd=300,Ur=301,la=302,$l=303,jl=304,mi=1e3,nr=1001,ch=1002,ui=1003,kh=1004;var tf=1005;var ts=1006,yp=1007;var Ia=1008;var ls=1009,ef=1010,nf=1011,Fo=1012,Hh=1013,Ys=1014,cs=1015,Zs=1016,Gh=1017,Vh=1018,Fa=1020,sf=35902,rf=35899,af=1021,of=1022,Ns=1023,sr=1026,hr=1027,Wh=1028,qh=1029,ca=1030,Xh=1031;var Yh=1033,Kl=33776,Ql=33777,tc=33778,ec=33779,Zh=35840,Jh=35841,$h=35842,jh=35843,Kh=36196,Qh=37492,tu=37496,eu=37488,nu=37489,nc=37490,iu=37491,su=37808,ru=37809,au=37810,ou=37811,lu=37812,cu=37813,hu=37814,uu=37815,du=37816,fu=37817,pu=37818,mu=37819,gu=37820,xu=37821,_u=36492,Mu=36494,yu=36495,vu=36283,Su=36284,ic=36285,bu=36286;var fl=2300,hh=2301,th=2302,Pd=2303,Id=2400,Fd=2401,Ld=2402;var vp=3200;var sc=0,Sp=1,Ai="",Qi="srgb",pl="srgb-linear",ml="linear",qn="srgb";var eh=7680;var bp=519,Ep=512,wp=513,Tp=514,lf=515,Ap=516,Rp=517,cf=518,hf=519,uf=35044;var df="300 es",Is=2e3,po=2001;function P1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var I1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(I1.Float16Array=Float16Array);function F1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cp(){let i=gl("canvas");return i.style.display="block",i}var c0={},mo=null;function xl(...i){let t="THREE."+i.shift();mo?mo("log",t,...i):console.log(t,...i)}function Pp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=Pp(i);let t="THREE."+i.shift();if(mo)mo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function tn(...i){i=Pp(i);let t="THREE."+i.shift();if(mo)mo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fs(...i){let t=i.join(" ");t in c0||(c0[t]=!0,$e(...i))}function Ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fp={[nh]:nh,[sh]:oh,[rh]:rh,[fo]:ah,[ih]:ih,[oh]:sh,[lh]:lh,[ah]:fo},rr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Wi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qu=Math.PI/180,uh=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wi[i&255]+Wi[i>>8&255]+Wi[i>>16&255]+Wi[i>>24&255]+"-"+Wi[t&255]+Wi[t>>8&255]+"-"+Wi[t>>16&15|64]+Wi[t>>24&255]+"-"+Wi[e&63|128]+Wi[e>>8&255]+"-"+Wi[e>>16&255]+Wi[e>>24&255]+Wi[n&255]+Wi[n>>8&255]+Wi[n>>16&255]+Wi[n>>24&255]).toLowerCase()}function En(i,t,e){return Math.max(t,Math.min(e,i))}function L1(i,t){return(i%t+t)%t}function td(i,t,e){return(1-e)*i+e*t}function Eu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Dp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=En(this.x,t.x,e.x),this.y=En(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=En(this.x,t,e),this.y=En(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(En(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(En(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],p=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==p||c!==m||h!==g){let f=l*p+c*m+h*g+d*_;f<0&&(p=-p,m=-m,g=-g,_=-_,f=-f);let u=1-o;if(f<.9995){let x=Math.acos(f),y=Math.sin(x);u=Math.sin(u*x)/y,o=Math.sin(o*x)/y,l=l*u+p*o,c=c*u+m*o,h=h*u+g*o,d=d*u+_*o}else{l=l*u+p*o,c=c*u+m*o,h=h*u+g*o,d=d*u+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*m-c*p,t[e+1]=l*g+h*p+c*d-o*m,t[e+2]=c*g+h*m+o*p-l*d,t[e+3]=h*g-o*d-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),p=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*d+c*m*g,this._y=c*m*d-p*h*g,this._z=c*h*g+p*m*d,this._w=c*h*d-p*m*g;break;case"YXZ":this._x=p*h*d+c*m*g,this._y=c*m*d-p*h*g,this._z=c*h*g-p*m*d,this._w=c*h*d+p*m*g;break;case"ZXY":this._x=p*h*d-c*m*g,this._y=c*m*d+p*h*g,this._z=c*h*g+p*m*d,this._w=c*h*d-p*m*g;break;case"ZYX":this._x=p*h*d-c*m*g,this._y=c*m*d+p*h*g,this._z=c*h*g-p*m*d,this._w=c*h*d+p*m*g;break;case"YZX":this._x=p*h*d+c*m*g,this._y=c*m*d+p*h*g,this._z=c*h*g-p*m*d,this._w=c*h*d-p*m*g;break;case"XZY":this._x=p*h*d-c*m*g,this._y=c*m*d-p*h*g,this._z=c*h*g+p*m*d,this._w=c*h*d+p*m*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(En(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(h0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(h0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=En(this.x,t.x,e.x),this.y=En(this.y,t.y,e.y),this.z=En(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=En(this.x,t,e),this.y=En(this.y,t,e),this.z=En(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(En(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ed.copy(this).projectOnVector(t),this.sub(ed)}reflect(t){return this.sub(ed.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(En(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ed=new z,h0=new Ei,cn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],m=n[5],g=n[8],_=s[0],f=s[3],u=s[6],x=s[1],y=s[4],v=s[7],b=s[2],w=s[5],M=s[8];return r[0]=a*_+o*x+l*b,r[3]=a*f+o*y+l*w,r[6]=a*u+o*v+l*M,r[1]=c*_+h*x+d*b,r[4]=c*f+h*y+d*w,r[7]=c*u+h*v+d*M,r[2]=p*_+m*x+g*b,r[5]=p*f+m*y+g*w,r[8]=p*u+m*v+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,p=o*l-h*r,m=c*r-a*l,g=e*d+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nd.makeScale(t,e)),this}rotate(t){return Fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nd.makeRotation(-t)),this}translate(t,e){return Fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nd=new cn,u0=new cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),d0=new cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D1(){let i={enabled:!0,workingColorSpace:pl,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qn&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qn&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?ml:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pl]:{primaries:t,whitePoint:n,transfer:ml,toXYZ:u0,fromXYZ:d0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qi},outputColorSpaceConfig:{drawingBufferColorSpace:Qi}},[Qi]:{primaries:t,whitePoint:n,transfer:qn,toXYZ:u0,fromXYZ:d0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qi}}}),i}var Dn=D1();function Lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ya,dh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ya===void 0&&(Ya=gl("canvas")),Ya.width=t.width,Ya.height=t.height;let s=Ya.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ya}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Lr(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Lr(e[n]/255)*255):e[n]=Lr(e[n]);return{data:e,width:t.width,height:t.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},N1=0,go=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(id(s[a].image)):r.push(id(s[a]))}else r=id(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function id(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var U1=0,sd=new z,es=class i extends rr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=nr,s=nr,r=ts,a=Ia,o=Ns,l=ls,c=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Br(),this.name="",this.source=new go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sd).x}get height(){return this.source.getSize(sd).y}get depth(){return this.source.getSize(sd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case ch:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case ch:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};es.DEFAULT_IMAGE=null;es.DEFAULT_MAPPING=Qd;es.DEFAULT_ANISOTROPY=1;var Nn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=En(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],g=l[9],_=l[2],f=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(m+1)/2,b=(u+1)/2,w=(h+p)/4,M=(d+_)/4,E=(g+f)/4;return y>v&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=M/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=M/r,s=E/r),this.set(n,s,r,e),this}let x=Math.sqrt((f-g)*(f-g)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(d-_)/x,this.z=(p-h)/x,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=En(this.x,t.x,e.x),this.y=En(this.y,t.y,e.y),this.z=En(this.z,t.z,e.z),this.w=En(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=En(this.x,t,e),this.y=En(this.y,t,e),this.z=En(this.z,t,e),this.w=En(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(En(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fh=class extends rr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ts,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Nn(0,0,t,e),this.scissorTest=!1,this.viewport=new Nn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new es({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ts,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new go(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gs=class extends fh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_l=class extends es{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ph=class extends es{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sn=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,p,m,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,p,m,g,_,f)}set(t,e,n,s,r,a,o,l,c,h,d,p,m,g,_,f){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=p,u[3]=m,u[7]=g,u[11]=_,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Za.setFromMatrixColumn(t,0).length(),r=1/Za.setFromMatrixColumn(t,1).length(),a=1/Za.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,m=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=p-_*c,e[9]=-o*l,e[2]=_-p*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,m=l*d,g=c*h,_=c*d;e[0]=p+_*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,m=l*d,g=c*h,_=c*d;e[0]=p-_*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,m=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-m,e[8]=p*c+_,e[1]=l*d,e[5]=_*c+p,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-p*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+g,e[10]=p-_*d}else if(t.order==="XZY"){let p=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+_,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(B1,t,O1)}lookAt(t,e,n){let s=this.elements;return ps.subVectors(t,e),ps.lengthSq()===0&&(ps.z=1),ps.normalize(),Jr.crossVectors(n,ps),Jr.lengthSq()===0&&(Math.abs(n.z)===1?ps.x+=1e-4:ps.z+=1e-4,ps.normalize(),Jr.crossVectors(n,ps)),Jr.normalize(),Sc.crossVectors(ps,Jr),s[0]=Jr.x,s[4]=Sc.x,s[8]=ps.x,s[1]=Jr.y,s[5]=Sc.y,s[9]=ps.y,s[2]=Jr.z,s[6]=Sc.z,s[10]=ps.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],m=n[13],g=n[2],_=n[6],f=n[10],u=n[14],x=n[3],y=n[7],v=n[11],b=n[15],w=s[0],M=s[4],E=s[8],C=s[12],T=s[1],I=s[5],N=s[9],D=s[13],k=s[2],nt=s[6],ht=s[10],$=s[14],yt=s[3],mt=s[7],Ct=s[11],Wt=s[15];return r[0]=a*w+o*T+l*k+c*yt,r[4]=a*M+o*I+l*nt+c*mt,r[8]=a*E+o*N+l*ht+c*Ct,r[12]=a*C+o*D+l*$+c*Wt,r[1]=h*w+d*T+p*k+m*yt,r[5]=h*M+d*I+p*nt+m*mt,r[9]=h*E+d*N+p*ht+m*Ct,r[13]=h*C+d*D+p*$+m*Wt,r[2]=g*w+_*T+f*k+u*yt,r[6]=g*M+_*I+f*nt+u*mt,r[10]=g*E+_*N+f*ht+u*Ct,r[14]=g*C+_*D+f*$+u*Wt,r[3]=x*w+y*T+v*k+b*yt,r[7]=x*M+y*I+v*nt+b*mt,r[11]=x*E+y*N+v*ht+b*Ct,r[15]=x*C+y*D+v*$+b*Wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],m=t[14],g=t[3],_=t[7],f=t[11],u=t[15],x=l*m-c*p,y=o*m-c*d,v=o*p-l*d,b=a*m-c*h,w=a*p-l*h,M=a*d-o*h;return e*(_*x-f*y+u*v)-n*(g*x-f*b+u*w)+s*(g*y-_*b+u*M)-r*(g*v-_*w+f*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],m=t[11],g=t[12],_=t[13],f=t[14],u=t[15],x=e*o-n*a,y=e*l-s*a,v=e*c-r*a,b=n*l-s*o,w=n*c-r*o,M=s*c-r*l,E=h*_-d*g,C=h*f-p*g,T=h*u-m*g,I=d*f-p*_,N=d*u-m*_,D=p*u-m*f,k=x*D-y*N+v*I+b*T-w*C+M*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/k;return t[0]=(o*D-l*N+c*I)*nt,t[1]=(s*N-n*D-r*I)*nt,t[2]=(_*M-f*w+u*b)*nt,t[3]=(p*w-d*M-m*b)*nt,t[4]=(l*T-a*D-c*C)*nt,t[5]=(e*D-s*T+r*C)*nt,t[6]=(f*v-g*M-u*y)*nt,t[7]=(h*M-p*v+m*y)*nt,t[8]=(a*N-o*T+c*E)*nt,t[9]=(n*T-e*N-r*E)*nt,t[10]=(g*w-_*v+u*x)*nt,t[11]=(d*v-h*w-m*x)*nt,t[12]=(o*C-a*I-l*E)*nt,t[13]=(e*I-n*C+s*E)*nt,t[14]=(_*y-g*b-f*x)*nt,t[15]=(h*b-d*y+p*x)*nt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,p=r*c,m=r*h,g=r*d,_=a*h,f=a*d,u=o*d,x=l*c,y=l*h,v=l*d,b=n.x,w=n.y,M=n.z;return s[0]=(1-(_+u))*b,s[1]=(m+v)*b,s[2]=(g-y)*b,s[3]=0,s[4]=(m-v)*w,s[5]=(1-(p+u))*w,s[6]=(f+x)*w,s[7]=0,s[8]=(g+y)*M,s[9]=(f-x)*M,s[10]=(1-(p+_))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Za.set(s[0],s[1],s[2]).length(),o=Za.set(s[4],s[5],s[6]).length(),l=Za.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ks.copy(this);let c=1/a,h=1/o,d=1/l;return ks.elements[0]*=c,ks.elements[1]*=c,ks.elements[2]*=c,ks.elements[4]*=h,ks.elements[5]*=h,ks.elements[6]*=h,ks.elements[8]*=d,ks.elements[9]*=d,ks.elements[10]*=d,e.setFromRotationMatrix(ks),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Is,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Is)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===po)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Is,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Is)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===po)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Za=new z,ks=new sn,B1=new z(0,0,0),O1=new z(1,1,1),Jr=new z,Sc=new z,ps=new z,f0=new sn,p0=new Ei,Ls=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(En(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-En(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(En(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return f0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(f0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return p0.setFromEuler(this),this.setFromQuaternion(p0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ls.DEFAULT_ORDER="XYZ";var Ml=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},z1=0,m0=new z,Ja=new Ei,Rr=new sn,bc=new z,Qo=new z,k1=new z,H1=new Ei,g0=new z(1,0,0),x0=new z(0,1,0),_0=new z(0,0,1),M0={type:"added"},G1={type:"removed"},$a={type:"childadded",child:null},rd={type:"childremoved",child:null},ad=!0,od=!0,Li=class i extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Ls,n=new Ei,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new sn},normalMatrix:{value:new cn}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=ad,this.matrixWorldAutoUpdate=od,this.matrixWorldNeedsUpdate=!1,this.layers=new Ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ja.setFromAxisAngle(t,e),this.quaternion.multiply(Ja),this}rotateOnWorldAxis(t,e){return Ja.setFromAxisAngle(t,e),this.quaternion.premultiply(Ja),this}rotateX(t){return this.rotateOnAxis(g0,t)}rotateY(t){return this.rotateOnAxis(x0,t)}rotateZ(t){return this.rotateOnAxis(_0,t)}translateOnAxis(t,e){return m0.copy(t).applyQuaternion(this.quaternion),this.position.add(m0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(g0,t)}translateY(t){return this.translateOnAxis(x0,t)}translateZ(t){return this.translateOnAxis(_0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bc.copy(t):bc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(Qo,bc,this.up):Rr.lookAt(bc,Qo,this.up),this.quaternion.setFromRotationMatrix(Rr),s&&(Rr.extractRotation(s.matrixWorld),Ja.setFromRotationMatrix(Rr),this.quaternion.premultiply(Ja.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(tn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(M0),$a.child=t,this.dispatchEvent($a),$a.child=null):tn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(G1),rd.child=t,this.dispatchEvent(rd),rd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(M0),$a.child=t,this.dispatchEvent($a),$a.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,t,k1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,H1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ad}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ad=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),od}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),od=t}};Li.DEFAULT_UP=new z(0,1,0);var ln=class extends Li{constructor(){super(),this.isGroup=!0,this.type="Group"}},V1={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,n),u=this._getHandJoint(c,_);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hs={h:0,s:0,l:0},_a={h:0,s:0,l:0};function ld(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Dn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Dn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Dn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Dn.workingColorSpace){if(t=L1(t,1),e=En(e,0,1),n=En(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ld(a,r,t+1/3),this.g=ld(a,r,t),this.b=ld(a,r,t-1/3)}return Dn.colorSpaceToWorking(this,s),this}setStyle(t,e=Qi){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qi){let n=Np[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qi){return Dn.workingToColorSpace(qi.copy(this),t),Math.round(En(qi.r*255,0,255))*65536+Math.round(En(qi.g*255,0,255))*256+Math.round(En(qi.b*255,0,255))}getHexString(t=Qi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Dn.workingColorSpace){Dn.workingToColorSpace(qi.copy(this),e);let n=qi.r,s=qi.g,r=qi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Dn.workingColorSpace){return Dn.workingToColorSpace(qi.copy(this),e),t.r=qi.r,t.g=qi.g,t.b=qi.b,t}getStyle(t=Qi){Dn.workingToColorSpace(qi.copy(this),t);let e=qi.r,n=qi.g,s=qi.b;return t!==Qi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hs),this.setHSL(Hs.h+t,Hs.s+e,Hs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hs),t.getHSL(_a),Hs.s===0&&(Hs.h=_a.h),_a.s===0&&(_a.h=Hs.h);let n=td(Hs.h,_a.h,e),s=td(Hs.s,_a.s,e),r=td(Hs.l,_a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qi=new _e;_e.NAMES=Np;var yl=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new _e(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ba=class extends Li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ls,this.environmentIntensity=1,this.environmentRotation=new Ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gs=new z,Cr=new z,cd=new z,Pr=new z,ja=new z,Ka=new z,y0=new z,hd=new z,ud=new z,dd=new z,fd=new Nn,pd=new Nn,md=new Nn,_o=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gs.subVectors(t,e),s.cross(Gs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gs.subVectors(s,e),Cr.subVectors(n,e),cd.subVectors(t,e);let a=Gs.dot(Gs),o=Gs.dot(Cr),l=Gs.dot(cd),c=Cr.dot(Cr),h=Cr.dot(cd),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pr)===null?!1:Pr.x>=0&&Pr.y>=0&&Pr.x+Pr.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pr.x),l.addScaledVector(a,Pr.y),l.addScaledVector(o,Pr.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fd.setScalar(0),pd.setScalar(0),md.setScalar(0),fd.fromBufferAttribute(t,e),pd.fromBufferAttribute(t,n),md.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fd,r.x),a.addScaledVector(pd,r.y),a.addScaledVector(md,r.z),a}static isFrontFacing(t,e,n,s){return Gs.subVectors(n,e),Cr.subVectors(t,e),Gs.cross(Cr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gs.subVectors(this.c,this.b),Cr.subVectors(this.a,this.b),Gs.cross(Cr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ja.subVectors(s,n),Ka.subVectors(r,n),hd.subVectors(t,n);let l=ja.dot(hd),c=Ka.dot(hd);if(l<=0&&c<=0)return e.copy(n);ud.subVectors(t,s);let h=ja.dot(ud),d=Ka.dot(ud);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ja,a);dd.subVectors(t,r);let m=ja.dot(dd),g=Ka.dot(dd);if(g>=0&&m<=g)return e.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ka,o);let f=h*g-m*d;if(f<=0&&d-h>=0&&m-g>=0)return y0.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(y0,o);let u=1/(f+_+p);return a=_*u,o=p*u,e.copy(n).addScaledVector(ja,a).addScaledVector(Ka,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qs=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vs):Vs.fromBufferAttribute(r,a),Vs.applyMatrix4(t.matrixWorld),this.expandByPoint(Vs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ec.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ec.copy(n.boundingBox)),Ec.applyMatrix4(t.matrixWorld),this.union(Ec)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vs),Vs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(tl),wc.subVectors(this.max,tl),Qa.subVectors(t.a,tl),to.subVectors(t.b,tl),eo.subVectors(t.c,tl),!gd(W1,Qa,to,eo,wc)))return!1;$r.subVectors(to,Qa),jr.subVectors(eo,to),Ma.subVectors(Qa,eo);let e=[0,-$r.z,$r.y,0,-jr.z,jr.y,0,-Ma.z,Ma.y,$r.z,0,-$r.x,jr.z,0,-jr.x,Ma.z,0,-Ma.x,-$r.y,$r.x,0,-jr.y,jr.x,0,-Ma.y,Ma.x,0];return gd(e,Qa,to,eo,wc)?(Tc.crossVectors($r,jr),e=[Tc.x,Tc.y,Tc.z],gd(e,Qa,to,eo,wc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ir),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ir=[new z,new z,new z,new z,new z,new z,new z,new z],Vs=new z,Ec=new qs,Qa=new z,to=new z,eo=new z,$r=new z,jr=new z,Ma=new z,tl=new z,wc=new z,Tc=new z,ya=new z,W1=[1,0,0,0,1,0,0,0,1];function gd(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ya.fromArray(i,r);let o=s.x*Math.abs(ya.x)+s.y*Math.abs(ya.y)+s.z*Math.abs(ya.z),l=t.dot(ya),c=e.dot(ya),h=n.dot(ya);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bi=new z,Ac=new kt,q1=0,Qn=class extends rr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uf,this.updateRanges=[],this.gpuType=cs,this.version=0,this._normalizationScale=t!==void 0?wu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ac.fromBufferAttribute(this,e),Ac.applyMatrix3(t),this.setXY(e,Ac.x,Ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix3(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix4(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bi.fromBufferAttribute(this,e),bi.applyNormalMatrix(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bi.fromBufferAttribute(this,e),bi.transformDirection(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.array)}};var vl=class extends Qn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sl=class extends Qn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ye=class extends Qn{constructor(t,e,n){super(new Float32Array(t),e,n)}},X1=new qs,el=new z,xd=new z,ar=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):X1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;el.subVectors(t,this.center);let e=el.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(el,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(el.copy(t.center).add(xd)),this.expandByPoint(el.copy(t.center).sub(xd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Y1=0,Ps=new sn,_d=new Li,no=new z,ms=new qs,nl=new qs,tr=new z,Rc=new z,Cc=new z,Hn=class i extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(P1(t)?Sl:vl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new cn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ps.makeRotationFromQuaternion(t),this.applyMatrix4(Ps),this}rotateX(t){return Ps.makeRotationX(t),this.applyMatrix4(Ps),this}rotateY(t){return Ps.makeRotationY(t),this.applyMatrix4(Ps),this}rotateZ(t){return Ps.makeRotationZ(t),this.applyMatrix4(Ps),this}translate(t,e,n){return Ps.makeTranslation(t,e,n),this.applyMatrix4(Ps),this}scale(t,e,n){return Ps.makeScale(t,e,n),this.applyMatrix4(Ps),this}lookAt(t){return _d.lookAt(t),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){tn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ms.setFromBufferAttribute(r),this.morphTargetsRelative?(Rc.addVectors(this.boundingBox.min,ms.min),Cc.addVectors(this.boundingBox.max,ms.max),this.boundingBox.expandByPoint(Rc),this.boundingBox.expandByPoint(Cc)):(this.boundingBox.expandByPoint(ms.min),this.boundingBox.expandByPoint(ms.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){tn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(ms.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nl.setFromBufferAttribute(o),this.morphTargetsRelative?(Rc.addVectors(ms.min,nl.min),Cc.addVectors(ms.max,nl.max),ms.expandByPoint(Rc),ms.expandByPoint(Cc)):(ms.expandByPoint(nl.min),ms.expandByPoint(nl.max))}ms.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)tr.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tr));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tr.fromBufferAttribute(o,c),l&&(no.fromBufferAttribute(t,c),tr.add(no)),s=Math.max(s,n.distanceToSquared(tr))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){tn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new z,l[C]=new z;let h=new z,d=new z,p=new z,m=new kt,g=new kt,_=new kt,f=new z,u=new z;function x(C,T,I){c[C]=c[T]=c[I]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),p.fromBufferAttribute(n,I),m.fromBufferAttribute(r,C),g.fromBufferAttribute(r,T),_.fromBufferAttribute(r,I),d.sub(h),p.sub(h),g.sub(m),_.sub(m);let N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(f.copy(d).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(N),u.copy(p).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(N),o[C].add(f),o[T].add(f),o[I].add(f),l[C].add(u),l[T].add(u),l[I].add(u))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,T=y.length;C<T;++C){let I=y[C],N=I.start,D=I.count;for(let k=N,nt=Math.min(t.count,N+D);k<nt;k+=3)x(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new z,b=new z,w=new z,M=new z;function E(C){w.fromBufferAttribute(s,C),M.copy(w);let T=o[C];v.copy(T),v.sub(w.multiplyScalar(w.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(M.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(M,v).normalize()),b.crossVectors(M,T);let N=b.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,N)}for(let C=0,T=n.count;C<T;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(t)for(let p=0,m=t.count;p<m;p+=3){let g=t.getX(p+0),_=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tr.fromBufferAttribute(t,e),tr.normalize(),t.setXYZ(e,tr.x,tr.y,tr.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),m=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let u=0;u<h;u++)p[g++]=c[m++]}return new Qn(p,h,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},mh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uf,this.updateRanges=[],this.version=0,this.uuid=Br()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=v0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=v0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function v0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Br()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ki=new z,bl=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?wu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ki.fromBufferAttribute(this,e),Ki.applyMatrix4(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ki.fromBufferAttribute(this,e),Ki.applyNormalMatrix(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ki.fromBufferAttribute(this,e),Ki.transformDirection(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){xl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.data.array)}},Md=new z,Z1=new z,J1=new cn,Ws=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Md.subVectors(n,e).cross(Z1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Md),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||J1.getNormalMatrix(t),s=this.coplanarPoint(Md).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$1=0,or=class extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Io,this.side=oa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qd,this.blendDst=Xd,this.blendEquation=Pa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eh,this.stencilZFail=eh,this.stencilZPass=eh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ws().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mo=class extends or{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},io,il=new z,so=new z,ro=new z,ao=new kt,sl=new kt,Up=new sn,Pc=new z,rl=new z,Ic=new z,S0=new kt,yd=new kt,b0=new kt,El=class extends Li{constructor(t=new Mo){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new Hn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mh(e,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new bl(n,3,0,!1)),io.setAttribute("uv",new bl(n,2,3,!1))}this.geometry=io,this.material=t,this.center=new kt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&tn('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),Up.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-ro.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Fc(Pc.set(-.5,-.5,0),ro,a,so,s,r),Fc(rl.set(.5,-.5,0),ro,a,so,s,r),Fc(Ic.set(.5,.5,0),ro,a,so,s,r),S0.set(0,0),yd.set(1,0),b0.set(1,1);let o=t.ray.intersectTriangle(Pc,rl,Ic,!1,il);if(o===null&&(Fc(rl.set(-.5,.5,0),ro,a,so,s,r),yd.set(0,1),o=t.ray.intersectTriangle(Pc,Ic,rl,!1,il),o===null))return;let l=t.ray.origin.distanceTo(il);l<t.near||l>t.far||e.push({distance:l,point:il.clone(),uv:_o.getInterpolation(il,Pc,rl,Ic,S0,yd,b0,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Fc(i,t,e,n,s,r){ao.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(sl.x=r*ao.x-s*ao.y,sl.y=s*ao.x+r*ao.y):sl.copy(ao),i.copy(t),i.x+=sl.x,i.y+=sl.y,i.applyMatrix4(Up)}var Fr=new z,vd=new z,Lc=new z,Dc=new z,wl=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fr.copy(this.origin).addScaledVector(this.direction,e),Fr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vd.copy(t).add(e).multiplyScalar(.5),Lc.copy(e).sub(t).normalize(),Dc.copy(this.origin).sub(vd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Lc),o=Dc.dot(this.direction),l=-Dc.dot(Lc),c=Dc.lengthSq(),h=Math.abs(1-a*a),d,p,m,g;if(h>0)if(d=a*l-o,p=a*o-l,g=r*h,d>=0)if(p>=-g)if(p<=g){let _=1/h;d*=_,p*=_,m=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vd).addScaledVector(Lc,p),m}intersectSphere(t,e){if(t.radius<0)return null;Fr.subVectors(t.center,this.origin);let n=Fr.dot(this.direction),s=Fr.dot(Fr)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fr)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,p=t.y-a.y,m=t.z-a.z,g=e.x-a.x,_=e.y-a.y,f=e.z-a.z,u=n.x-a.x,x=n.y-a.y,y=n.z-a.z,v=Math.abs(l),b=Math.abs(c),w=Math.abs(h),M,E,C,T,I,N,D,k,nt,ht,$,yt;if(v>=b&&v>=w?(C=l,N=d,nt=g,yt=u,l>=0?(M=c,E=h,T=p,I=m,D=_,k=f,ht=x,$=y):(M=h,E=c,T=m,I=p,D=f,k=_,ht=y,$=x)):b>=w?(C=c,N=p,nt=_,yt=x,c>=0?(M=h,E=l,T=m,I=d,D=f,k=g,ht=y,$=u):(M=l,E=h,T=d,I=m,D=g,k=f,ht=u,$=y)):(C=h,N=m,nt=f,yt=y,h>=0?(M=l,E=c,T=d,I=p,D=g,k=_,ht=u,$=x):(M=c,E=l,T=p,I=d,D=_,k=g,ht=x,$=u)),C===0)return null;let mt=M/C,Ct=E/C,Wt=1/C,ge=T-mt*N,qe=I-Ct*N,vt=D-mt*nt,de=k-Ct*nt,ye=ht-mt*yt,Ge=$-Ct*yt,oe=ye*de-Ge*vt,He=ge*Ge-qe*ye,Ie=vt*qe-de*ge;if(s){if(oe<0||He<0||Ie<0)return null}else if((oe<0||He<0||Ie<0)&&(oe>0||He>0||Ie>0))return null;let fe=oe+He+Ie;if(fe===0)return null;let un=Wt*(oe*N+He*nt+Ie*yt);return(fe>0?un<0:un>0)?null:this.at(un/fe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gh=class extends or{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},E0=new sn,va=new wl,Nc=new ar,w0=new z,Uc=new z,Bc=new z,Oc=new z,T0=new z,A0=new z,R0=new z,zc=new kt,kc=new kt,Hc=new kt,Sd=new Nn,Gc=new Nn,C0=new z,Vc=new z,we=class extends Li{constructor(t=new Hn,e=new gh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Gc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Sd.fromBufferAttribute(a[c],e),o?Gc.addScaledVector(Sd,d):Gc.addScaledVector(Sd.sub(n),d))}n.add(Gc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(r),va.copy(t.ray).recast(t.near),!(Nc.containsPoint(va.origin)===!1&&(va.intersectSphere(Nc,w0)===null||va.origin.distanceToSquared(w0)>(t.far-t.near)**2))&&(E0.copy(r).invert(),va.copy(t.ray).applyMatrix4(E0),!(n.boundingBox!==null&&va.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,va)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let f=p[g],u=a[f.materialIndex],x=Math.max(f.start,m.start),y=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let v=x,b=y;v<b;v+=3){let w=o.getX(v),M=o.getX(v+1),E=o.getX(v+2);s=Wc(this,u,t,n,c,h,d,w,M,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,u=_;f<u;f+=3){let x=o.getX(f),y=o.getX(f+1),v=o.getX(f+2);s=Wc(this,a,t,n,c,h,d,x,y,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let f=p[g],u=a[f.materialIndex],x=Math.max(f.start,m.start),y=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let v=x,b=y;v<b;v+=3){let w=v,M=v+1,E=v+2;s=Wc(this,u,t,n,c,h,d,w,M,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,u=_;f<u;f+=3){let x=f,y=f+1,v=f+2;s=Wc(this,a,t,n,c,h,d,x,y,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function j1(i,t,e,n,s,r,a,o){let l;if(t.side===ki?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===oa,o),l===null)return null;Vc.copy(o),Vc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vc);return c<e.near||c>e.far?null:{distance:c,point:Vc.clone(),object:i}}function Wc(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Uc),i.getVertexAttribute("position",l,Bc),i.getVertexAttribute("position",c,Oc);let h=j1(i,t,e,n,Uc,Bc,Oc,C0);if(h){let d=new z;_o.getBarycoord(C0,Uc,Bc,Oc,d),s&&(i.getVertexAttribute("uv",o,zc),i.getVertexAttribute("uv",l,kc),i.getVertexAttribute("uv",c,Hc),h.uv=new kt().addScaledVector(zc,d.x).addScaledVector(kc,d.y).addScaledVector(Hc,d.z)),r&&(i.getVertexAttribute("uv1",o,zc),i.getVertexAttribute("uv1",l,kc),i.getVertexAttribute("uv1",c,Hc),h.uv1=new kt().addScaledVector(zc,d.x).addScaledVector(kc,d.y).addScaledVector(Hc,d.z)),a&&(i.getVertexAttribute("normal",o,T0),i.getVertexAttribute("normal",l,A0),i.getVertexAttribute("normal",c,R0),h.normal=new z().addScaledVector(T0,d.x).addScaledVector(A0,d.y).addScaledVector(R0,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new z,materialIndex:0};_o.getNormal(Uc,Bc,Oc,p.normal),h.face=p,h.barycoord=d}return h}var al=new Nn,P0=new Nn,I0=new Nn,F0=new Nn,ol=new Nn,qc=new z,bd=new ar,L0=new sn,Ed=new wl,yo=class extends we{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cd,this.bindMatrix=new sn,this.bindMatrixInverse=new sn,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new qs),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qc),this.boundingBox.expandByPoint(qc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ar),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qc),this.boundingSphere.expandByPoint(qc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bd.copy(this.boundingSphere),bd.applyMatrix4(s),t.ray.intersectsSphere(bd)!==!1&&(L0.copy(s).invert(),Ed.copy(t.ray).applyMatrix4(L0),!(this.boundingBox!==null&&Ed.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ed)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ol.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ol),n.x=ol.x,n.y=ol.y,n.z=ol.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Nn,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Cd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mp?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;P0.fromBufferAttribute(s.attributes.skinIndex,t),I0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(al.copy(e),e.set(0,0,0,0)):(al.set(e.x,e.y,e.z,1),e.set(0,0,0)),al.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=I0.getComponent(r);if(a!==0){let o=P0.getComponent(r);F0.copy(al).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(F0,a)}}return e.isVector4&&(e.w=al.w),e.applyMatrix4(this.bindMatrixInverse)}},xs=class extends Li{constructor(){super(),this.isBone=!0,this.type="Bone"}},vo=class extends es{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ui,h=ui,d,p){super(null,a,o,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},D0=new sn,K1=new sn,So=class i{constructor(t=[],e=[]){this.uuid=Br(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new sn)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new sn;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:K1;D0.multiplyMatrices(o,e[r]),D0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vo(e,t,t,Ns,cs);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&($e("Skeleton: No bone found with UUID:",r),a=new xs),this.bones.push(a),this.boneInverses.push(new sn().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Tl=class extends Qn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oo=new sn,N0=new sn,Xc=[],U0=new qs,Q1=new sn,ll=new we,cl=new ar,Xs=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),U0.copy(t.boundingBox).applyMatrix4(oo),this.boundingBox.union(U0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),cl.copy(t.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(cl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ll.geometry=this.geometry,ll.material=this.material,ll.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(n),t.ray.intersectsSphere(cl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),N0.multiplyMatrices(n,oo),ll.matrixWorld=N0,ll.raycast(t,Xc);for(let a=0,o=Xc.length;a<o;a++){let l=Xc[a];l.instanceId=r,l.object=this,e.push(l)}Xc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vo(new Float32Array(s*this.count),s,this.count,Wh,cs));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sa=new ar,tg=new kt(.5,.5),Yc=new z,Qr=class{constructor(t=new Ws,e=new Ws,n=new Ws,s=new Ws,r=new Ws,a=new Ws){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Is,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],m=r[7],g=r[8],_=r[9],f=r[10],u=r[11],x=r[12],y=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,m-h,u-g,b-x).normalize(),s[1].setComponents(c+a,m+h,u+g,b+x).normalize(),s[2].setComponents(c+o,m+d,u+_,b+y).normalize(),s[3].setComponents(c-o,m-d,u-_,b-y).normalize(),n)s[4].setComponents(l,p,f,v).normalize(),s[5].setComponents(c-l,m-p,u-f,b-v).normalize();else if(s[4].setComponents(c-l,m-p,u-f,b-v).normalize(),e===Is)s[5].setComponents(c+l,m+p,u+f,b+v).normalize();else if(e===po)s[5].setComponents(l,p,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sa.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sa.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sa)}intersectsSprite(t){Sa.center.set(0,0,0);let e=tg.distanceTo(t.center);return Sa.radius=.7071067811865476+e,Sa.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sa)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Yc.x=s.normal.x>0?t.max.x:t.min.x,Yc.y=s.normal.y>0?t.max.y:t.min.y,Yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},B0=new sn,xh=class i{constructor(){this.coordinateSystem=Is,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];B0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qr),n[s].setFromProjectionMatrix(B0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Al=class extends es{constructor(t=[],e=Ur,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rl=class extends es{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dr=class extends es{constructor(t,e,n=Ys,s,r,a,o=ui,l=ui,c,h=sr,d=1){if(h!==sr&&h!==hr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Cl=class extends Dr{constructor(t,e=Ys,n=Ur,s,r,a=ui,o=ui,l,c=sr){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pl=class extends es{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class i extends Hn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],p=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function g(_,f,u,x,y,v,b,w,M,E,C){let T=v/M,I=b/E,N=v/2,D=b/2,k=w/2,nt=M+1,ht=E+1,$=0,yt=0,mt=new z;for(let Ct=0;Ct<ht;Ct++){let Wt=Ct*I-D;for(let ge=0;ge<nt;ge++){let qe=ge*T-N;mt[_]=qe*x,mt[f]=Wt*y,mt[u]=k,c.push(mt.x,mt.y,mt.z),mt[_]=0,mt[f]=0,mt[u]=w>0?1:-1,h.push(mt.x,mt.y,mt.z),d.push(ge/M),d.push(1-Ct/E),$+=1}}for(let Ct=0;Ct<E;Ct++)for(let Wt=0;Wt<M;Wt++){let ge=p+Wt+nt*Ct,qe=p+Wt+nt*(Ct+1),vt=p+(Wt+1)+nt*(Ct+1),de=p+(Wt+1)+nt*Ct;l.push(ge,qe,de),l.push(qe,vt,de),yt+=6}o.addGroup(m,yt,C),m+=yt,p+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bo=class i extends Hn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,p=e,m=2*d+p,g=n*2+r,_=s+1,f=new z,u=new z;for(let x=0;x<=g;x++){let y=0,v=0,b=0,w=0;if(x<=n){let C=x/n,T=C*Math.PI/2;v=-h-t*Math.cos(T),b=t*Math.sin(T),w=-t*Math.cos(T),y=C*d}else if(x<=n+r){let C=(x-n)/r;v=-h+C*e,b=t,w=0,y=d+C*p}else{let C=(x-n-r)/n,T=C*Math.PI/2;v=h+t*Math.sin(T),b=t*Math.cos(T),w=t*Math.sin(T),y=d+p+C*d}let M=Math.max(0,Math.min(1,y/m)),E=0;x===0?E=-.5/s:x===g&&(E=.5/s);for(let C=0;C<=s;C++){let T=C/s,I=T*Math.PI*2,N=Math.sin(I),D=Math.cos(I);u.x=-b*D,u.y=v,u.z=b*N,o.push(u.x,u.y,u.z),f.set(-b*D,w,b*N),f.normalize(),l.push(f.x,f.y,f.z),c.push(T+E,M)}if(x>0){let C=(x-1)*_;for(let T=0;T<s;T++){let I=C+T,N=C+T+1,D=x*_+T,k=x*_+T+1;a.push(I,N,D),a.push(N,k,D)}}}this.setIndex(a),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ea=class i extends Hn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ds=class i extends Hn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],m=[],g=0,_=[],f=n/2,u=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(p,3)),this.setAttribute("uv",new Ye(m,2));function x(){let v=new z,b=new z,w=0,M=(e-t)/n;for(let E=0;E<=r;E++){let C=[],T=E/r,I=T*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,k=D*l+o,nt=Math.sin(k),ht=Math.cos(k);b.x=I*nt,b.y=-T*n+f,b.z=I*ht,d.push(b.x,b.y,b.z),v.set(nt,M,ht).normalize(),p.push(v.x,v.y,v.z),m.push(D,1-T),C.push(g++)}_.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let T=_[C][E],I=_[C+1][E],N=_[C+1][E+1],D=_[C][E+1];(t>0||C!==0)&&(h.push(T,I,D),w+=3),(e>0||C!==r-1)&&(h.push(I,N,D),w+=3)}c.addGroup(u,w,0),u+=w}function y(v){let b=g,w=new kt,M=new z,E=0,C=v===!0?t:e,T=v===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,f*T,0),p.push(0,T,0),m.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let k=N/s*l+o,nt=Math.cos(k),ht=Math.sin(k);M.x=C*ht,M.y=f*T,M.z=C*nt,d.push(M.x,M.y,M.z),p.push(0,T,0),w.x=nt*.5+.5,w.y=ht*.5*T+.5,m.push(w.x,w.y),g++}for(let N=0;N<s;N++){let D=b+N,k=I+N;v===!0?h.push(k,k+1,D):h.push(k+1,k,D),E+=3}c.addGroup(u,E,v===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class i extends Ds{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_h=class i extends Hn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new z,v=new z,b=new z;for(let w=0;w<e.length;w+=3)m(e[w+0],y),m(e[w+1],v),m(e[w+2],b),l(y,v,b,x)}function l(x,y,v,b){let w=b+1,M=[];for(let E=0;E<=w;E++){M[E]=[];let C=x.clone().lerp(v,E/w),T=y.clone().lerp(v,E/w),I=w-E;for(let N=0;N<=I;N++)N===0&&E===w?M[E][N]=C:M[E][N]=C.clone().lerp(T,N/I)}for(let E=0;E<w;E++)for(let C=0;C<2*(w-E)-1;C++){let T=Math.floor(C/2);C%2===0?(p(M[E][T+1]),p(M[E+1][T]),p(M[E][T])):(p(M[E][T+1]),p(M[E+1][T+1]),p(M[E+1][T]))}}function c(x){let y=new z;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let x=new z;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=f(x)/2/Math.PI+.5,b=u(x)/Math.PI+.5;a.push(v,1-b)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){let y=a[x+0],v=a[x+2],b=a[x+4],w=Math.max(y,v,b),M=Math.min(y,v,b);w>.9&&M<.1&&(y<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),b<.2&&(a[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function m(x,y){let v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let x=new z,y=new z,v=new z,b=new z,w=new kt,M=new kt,E=new kt;for(let C=0,T=0;C<r.length;C+=9,T+=6){x.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),w.set(a[T+0],a[T+1]),M.set(a[T+2],a[T+3]),E.set(a[T+4],a[T+5]),b.copy(x).add(y).add(v).divideScalar(3);let I=f(b);_(w,T+0,x,I),_(M,T+2,y,I),_(E,T+4,v,I)}}function _(x,y,v,b){b<0&&x.x===1&&(a[y]=x.x-1),v.x===0&&v.z===0&&(a[y]=b/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function u(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Eo=class i extends _h{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var _s=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,m=(a-h)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new kt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new sn;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(En(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(En(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},wo=class extends _s{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*d+this.aX,c=p*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mh=class extends wo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ff(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;p*=h,m*=h,s(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var O0=new z,z0=new z,wd=new ff,Td=new ff,Ad=new ff,Yi=class extends _s{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(z0.subVectors(s[0],s[1]).add(s[0]),c=z0);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(O0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=O0),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),wd.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,g,_,f),Td.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,g,_,f),Ad.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,g,_,f)}else this.curveType==="catmullrom"&&(wd.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Td.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Ad.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(wd.calc(l),Td.calc(l),Ad.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function k0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function eg(i,t){let e=1-i;return e*e*t}function ng(i,t){return 2*(1-i)*i*t}function ig(i,t){return i*i*t}function ul(i,t,e,n){return eg(i,t)+ng(i,e)+ig(i,n)}function sg(i,t){let e=1-i;return e*e*e*t}function rg(i,t){let e=1-i;return 3*e*e*i*t}function ag(i,t){return 3*(1-i)*i*i*t}function og(i,t){return i*i*i*t}function dl(i,t,e,n,s){return sg(i,t)+rg(i,e)+ag(i,n)+og(i,s)}var Il=class extends _s{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dl(t,s.x,r.x,a.x,o.x),dl(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yh=class extends _s{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dl(t,s.x,r.x,a.x,o.x),dl(t,s.y,r.y,a.y,o.y),dl(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends _s{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vh=class extends _s{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends _s{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ul(t,s.x,r.x,a.x),ul(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends _s{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ul(t,s.x,r.x,a.x),ul(t,s.y,r.y,a.y),ul(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends _s{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(k0(o,l.x,c.x,h.x,d.x),k0(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},Sh=Object.freeze({__proto__:null,ArcCurve:Mh,CatmullRomCurve3:Yi,CubicBezierCurve:Il,CubicBezierCurve3:yh,EllipseCurve:wo,LineCurve:Fl,LineCurve3:vh,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:Dl,SplineCurve:Nl}),bh=class extends _s{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Sh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wa=class extends bh{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fl(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ll(this.currentPoint.clone(),new kt(t,e),new kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Il(this.currentPoint.clone(),new kt(t,e),new kt(n,s),new kt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Nl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new wo(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Nr=class extends wa{constructor(t){super(t),this.uuid=Br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wa().fromJSON(s))}return this}};function lg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Bp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=fg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let p=e;p<s;p+=e){let m=i[p],g=i[p+1];m<o&&(o=m),g<l&&(l=g),m>h&&(h=m),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ul(r,a,e,o,l,c,0),a}function Bp(i,t,e,n,s){let r;if(s===Eg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=H0(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=H0(a/n|0,i[a],i[a+1],r);return r&&To(r,r.next)&&(Ol(r),r=r.next),r}function Ta(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(To(e,e.next)||hi(e.prev,e,e.next)===0)){if(Ol(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ul(i,t,e,n,s,r,a){if(!i)return;!a&&r&&_g(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hg(i,n,s,r):cg(i)){t.push(l.i,i.i,c.i),Ol(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ug(Ta(i),t),Ul(i,t,e,n,s,r,2)):a===2&&dg(i,t,e,n,s,r):Ul(Ta(i),t,e,n,s,r,1);break}}}function cg(i){let t=i.prev,e=i,n=i.next;if(hi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),p=Math.max(s,r,a),m=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=d&&g.y<=m&&hl(s,o,r,l,a,c,g.x,g.y)&&hi(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(hi(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,p=a.y,m=Math.min(o,l,c),g=Math.min(h,d,p),_=Math.max(o,l,c),f=Math.max(h,d,p),u=Dd(m,g,t,e,n),x=Dd(_,f,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=u&&v&&v.z<=x;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&hl(o,h,l,d,c,p,y.x,y.y)&&hi(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=m&&v.x<=_&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&hl(o,h,l,d,c,p,v.x,v.y)&&hi(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=u;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&hl(o,h,l,d,c,p,y.x,y.y)&&hi(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&hl(o,h,l,d,c,p,v.x,v.y)&&hi(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ug(i,t){let e=i;do{let n=e.prev,s=e.next.next;!To(n,s)&&zp(n,e,e.next,s)&&Bl(n,s)&&Bl(s,n)&&(t.push(n.i,e.i,s.i),Ol(e),Ol(e.next),e=i=s),e=e.next}while(e!==i);return Ta(e)}function dg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vg(a,o)){let l=kp(a,o);a=Ta(a,a.next),l=Ta(l,l.next),Ul(a,t,e,n,s,r,0),Ul(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function fg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Bp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yg(c))}s.sort(pg);for(let r=0;r<s.length;r++)e=mg(s[r],e);return e}function pg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mg(i,t){let e=gg(i,t);if(!e)return t;let n=kp(e,i);return Ta(n,n.next),Ta(e,e.next)}function gg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(To(i,e))return e;do{if(To(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Op(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Bl(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&xg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function xg(i,t){return hi(i.prev,i,t.prev)<0&&hi(t.next,i,i.next)<0}function _g(i,t,e,n){let s=i;do s.z===0&&(s.z=Dd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mg(s)}function Mg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Dd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function yg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Op(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function hl(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Op(i,t,e,n,s,r,a,o)}function vg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sg(i,t)&&(Bl(i,t)&&Bl(t,i)&&bg(i,t)&&(hi(i.prev,i,t.prev)||hi(i,t.prev,t))||To(i,t)&&hi(i.prev,i,i.next)>0&&hi(t.prev,t,t.next)>0)}function hi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function To(i,t){return i.x===t.x&&i.y===t.y}function zp(i,t,e,n){let s=Jc(hi(i,t,e)),r=Jc(hi(i,t,n)),a=Jc(hi(e,n,i)),o=Jc(hi(e,n,t));return!!(s!==r&&a!==o||s===0&&Zc(i,e,t)||r===0&&Zc(i,n,t)||a===0&&Zc(e,i,n)||o===0&&Zc(e,t,n))}function Zc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jc(i){return i>0?1:i<0?-1:0}function Sg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bl(i,t){return hi(i.prev,i,i.next)<0?hi(i,t,i.next)>=0&&hi(i,i.prev,t)>=0:hi(i,t,i.prev)<0||hi(i,i.next,t)<0}function bg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kp(i,t){let e=Nd(i.i,i.x,i.y),n=Nd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function H0(i,t,e,n){let s=Nd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ol(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ud=class{static triangulate(t,e,n=2){return lg(t,e,n)}},ir=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];G0(t),V0(n,t);let a=t.length;e.forEach(G0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,V0(n,e[l]);let o=Ud.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function G0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function V0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ea=class i extends Hn{constructor(t=new Nr([new kt(.5,.5),new kt(-.5,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:wg,y,v=!1,b,w,M,E;if(u){y=u.getSpacedPoints(h),v=!0,p=!1;let Pt=u.isCatmullRomCurve3?u.closed:!1;b=u.computeFrenetFrames(h,Pt),w=new z,M=new z,E=new z}p||(f=0,m=0,g=0,_=0);let C=o.extractPoints(c),T=C.shape,I=C.holes;!ir.isClockWise(T)&&(T=T.reverse());for(let Pt=0,Jt=I.length;Pt<Jt;Pt++){let $t=I[Pt];ir.isClockWise($t)&&(I[Pt]=$t.reverse())}function D(Pt){let $t=10000000000000001e-36,Se=Pt[0];for(let pe=1;pe<=Pt.length;pe++){let Je=pe%Pt.length,Ue=Pt[Je],pn=Ue.x-Se.x,_n=Ue.y-Se.y,An=pn*pn+_n*_n,G=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Se.x),Math.abs(Se.y)),ni=$t*G*G;if(An<=ni){Pt.splice(Je,1),pe--;continue}Se=Ue}}D(T),I.forEach(D);let k=I.length,nt=T;for(let Pt=0;Pt<k;Pt++){let Jt=I[Pt];T=T.concat(Jt)}function ht(Pt,Jt,$t){return Jt||tn("ExtrudeGeometry: vec does not exist"),Pt.clone().addScaledVector(Jt,$t)}let $=T.length;function yt(Pt,Jt,$t){let Se,pe,Je,Ue=Pt.x-Jt.x,pn=Pt.y-Jt.y,_n=$t.x-Pt.x,An=$t.y-Pt.y,G=Ue*Ue+pn*pn,ni=Ue*An-pn*_n;if(Math.abs(ni)>Number.EPSILON){let dn=Math.sqrt(G),zn=Math.sqrt(_n*_n+An*An),se=Jt.x-pn/dn,Xn=Jt.y+Ue/dn,ze=$t.x-An/zn,Xe=$t.y+_n/zn,F=((ze-se)*An-(Xe-Xn)*_n)/(Ue*An-pn*_n);Se=se+Ue*F-Pt.x,pe=Xn+pn*F-Pt.y;let A=Se*Se+pe*pe;if(A<=2)return new kt(Se,pe);Je=Math.sqrt(A/2)}else{let dn=!1;Ue>Number.EPSILON?_n>Number.EPSILON&&(dn=!0):Ue<-Number.EPSILON?_n<-Number.EPSILON&&(dn=!0):Math.sign(pn)===Math.sign(An)&&(dn=!0),dn?(Se=-pn,pe=Ue,Je=Math.sqrt(G)):(Se=Ue,pe=pn,Je=Math.sqrt(G/2))}return new kt(Se/Je,pe/Je)}let mt=[];for(let Pt=0,Jt=nt.length,$t=Jt-1,Se=Pt+1;Pt<Jt;Pt++,$t++,Se++)$t===Jt&&($t=0),Se===Jt&&(Se=0),mt[Pt]=yt(nt[Pt],nt[$t],nt[Se]);let Ct=[],Wt,ge=mt.concat();for(let Pt=0,Jt=k;Pt<Jt;Pt++){let $t=I[Pt];Wt=[];for(let Se=0,pe=$t.length,Je=pe-1,Ue=Se+1;Se<pe;Se++,Je++,Ue++)Je===pe&&(Je=0),Ue===pe&&(Ue=0),Wt[Se]=yt($t[Se],$t[Je],$t[Ue]);Ct.push(Wt),ge=ge.concat(Wt)}let qe;if(f===0)qe=ir.triangulateShape(nt,I);else{let Pt=[],Jt=[];for(let $t=0;$t<f;$t++){let Se=$t/f,pe=m*Math.cos(Se*Math.PI/2),Je=g*Math.sin(Se*Math.PI/2)+_;for(let Ue=0,pn=nt.length;Ue<pn;Ue++){let _n=ht(nt[Ue],mt[Ue],Je);He(_n.x,_n.y,-pe),Se===0&&Pt.push(_n)}for(let Ue=0,pn=k;Ue<pn;Ue++){let _n=I[Ue];Wt=Ct[Ue];let An=[];for(let G=0,ni=_n.length;G<ni;G++){let dn=ht(_n[G],Wt[G],Je);He(dn.x,dn.y,-pe),Se===0&&An.push(dn)}Se===0&&Jt.push(An)}}qe=ir.triangulateShape(Pt,Jt)}let vt=qe.length,de=g+_;for(let Pt=0;Pt<$;Pt++){let Jt=p?ht(T[Pt],ge[Pt],de):T[Pt];v?(M.copy(b.normals[0]).multiplyScalar(Jt.x),w.copy(b.binormals[0]).multiplyScalar(Jt.y),E.copy(y[0]).add(M).add(w),He(E.x,E.y,E.z)):He(Jt.x,Jt.y,0)}for(let Pt=1;Pt<=h;Pt++)for(let Jt=0;Jt<$;Jt++){let $t=p?ht(T[Jt],ge[Jt],de):T[Jt];v?(M.copy(b.normals[Pt]).multiplyScalar($t.x),w.copy(b.binormals[Pt]).multiplyScalar($t.y),E.copy(y[Pt]).add(M).add(w),He(E.x,E.y,E.z)):He($t.x,$t.y,d/h*Pt)}for(let Pt=f-1;Pt>=0;Pt--){let Jt=Pt/f,$t=m*Math.cos(Jt*Math.PI/2),Se=g*Math.sin(Jt*Math.PI/2)+_;for(let pe=0,Je=nt.length;pe<Je;pe++){let Ue=ht(nt[pe],mt[pe],Se);He(Ue.x,Ue.y,d+$t)}for(let pe=0,Je=I.length;pe<Je;pe++){let Ue=I[pe];Wt=Ct[pe];for(let pn=0,_n=Ue.length;pn<_n;pn++){let An=ht(Ue[pn],Wt[pn],Se);v?He(An.x,An.y+y[h-1].y,y[h-1].x+$t):He(An.x,An.y,d+$t)}}}ye(),Ge();function ye(){let Pt=s.length/3;if(p){let Jt=0,$t=$*Jt;for(let Se=0;Se<vt;Se++){let pe=qe[Se];Ie(pe[2]+$t,pe[1]+$t,pe[0]+$t)}Jt=h+f*2,$t=$*Jt;for(let Se=0;Se<vt;Se++){let pe=qe[Se];Ie(pe[0]+$t,pe[1]+$t,pe[2]+$t)}}else{for(let Jt=0;Jt<vt;Jt++){let $t=qe[Jt];Ie($t[2],$t[1],$t[0])}for(let Jt=0;Jt<vt;Jt++){let $t=qe[Jt];Ie($t[0]+$*h,$t[1]+$*h,$t[2]+$*h)}}n.addGroup(Pt,s.length/3-Pt,0)}function Ge(){let Pt=s.length/3,Jt=0;oe(nt,Jt),Jt+=nt.length;for(let $t=0,Se=I.length;$t<Se;$t++){let pe=I[$t];oe(pe,Jt),Jt+=pe.length}n.addGroup(Pt,s.length/3-Pt,1)}function oe(Pt,Jt){let $t=Pt.length;for(;--$t>=0;){let Se=$t,pe=$t-1;pe<0&&(pe=Pt.length-1);for(let Je=0,Ue=h+f*2;Je<Ue;Je++){let pn=$*Je,_n=$*(Je+1),An=Jt+Se+pn,G=Jt+pe+pn,ni=Jt+pe+_n,dn=Jt+Se+_n;fe(An,G,ni,dn)}}}function He(Pt,Jt,$t){l.push(Pt),l.push(Jt),l.push($t)}function Ie(Pt,Jt,$t){un(Pt),un(Jt),un($t);let Se=s.length/3,pe=x.generateTopUV(n,s,Se-3,Se-2,Se-1);bn(pe[0]),bn(pe[1]),bn(pe[2])}function fe(Pt,Jt,$t,Se){un(Pt),un(Jt),un(Se),un(Jt),un($t),un(Se);let pe=s.length/3,Je=x.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);bn(Je[0]),bn(Je[1]),bn(Je[3]),bn(Je[1]),bn(Je[2]),bn(Je[3])}function un(Pt){s.push(l[Pt*3+0]),s.push(l[Pt*3+1]),s.push(l[Pt*3+2])}function bn(Pt){r.push(Pt.x),r.push(Pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sh[s.type]().fromJSON(s)),new i(n,t.options)}},wg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new kt(r,a),new kt(o,l),new kt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[s*3],m=t[s*3+1],g=t[s*3+2],_=t[r*3],f=t[r*3+1],u=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new kt(a,1-l),new kt(c,1-d),new kt(p,1-g),new kt(_,1-u)]:[new kt(o,1-l),new kt(h,1-d),new kt(m,1-g),new kt(f,1-u)]}};function Tg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zl=class i extends Hn{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=En(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new z,p=new kt,m=new z,g=new z,_=new z,f=0,u=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:f=t[x+1].x-t[x].x,u=t[x+1].y-t[x].y,m.x=u*1,m.y=-f,m.z=u*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:f=t[x+1].x-t[x].x,u=t[x+1].y-t[x].y,m.x=u*1,m.y=-f,m.z=u*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(g)}for(let x=0;x<=e;x++){let y=n+x*h*s,v=Math.sin(y),b=Math.cos(y);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*v,d.y=t[w].y,d.z=t[w].x*b,a.push(d.x,d.y,d.z),p.x=x/e,p.y=w/(t.length-1),o.push(p.x,p.y);let M=l[3*w+0]*v,E=l[3*w+1],C=l[3*w+0]*b;c.push(M,E,C)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let v=y+x*t.length,b=v,w=v+t.length,M=v+t.length+1,E=v+1;r.push(b,w,E),r.push(M,E,w)}this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("uv",new Ye(o,2)),this.setAttribute("normal",new Ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var na=class i extends Hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,p=e/l,m=[],g=[],_=[],f=[];for(let u=0;u<h;u++){let x=u*p-a;for(let y=0;y<c;y++){let v=y*d-r;g.push(v,-x,0),_.push(0,0,1),f.push(y/o),f.push(1-u/l)}}for(let u=0;u<l;u++)for(let x=0;x<o;x++){let y=x+c*u,v=x+c*(u+1),b=x+1+c*(u+1),w=x+1+c*u;m.push(y,v,w),m.push(v,b,w)}this.setIndex(m),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var kl=class i extends Hn{constructor(t=new Nr([new kt(0,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(r,3)),this.setAttribute("uv",new Ye(a,2));function c(h){let d=s.length/3,p=h.extractPoints(e),m=p.shape,g=p.holes;ir.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,u=g.length;f<u;f++){let x=g[f];ir.isClockWise(x)===!0&&(g[f]=x.reverse())}let _=ir.triangulateShape(m,g);for(let f=0,u=g.length;f<u;f++){let x=g[f];m=m.concat(x)}for(let f=0,u=m.length;f<u;f++){let x=m[f];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let f=0,u=_.length;f<u;f++){let x=_[f],y=x[0]+d,v=x[1]+d,b=x[2]+d;n.push(y,v,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ag(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Ag(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Di=class i extends Hn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new z,p=new z,m=[],g=[],_=[],f=[];for(let u=0;u<=n;u++){let x=[],y=u/n,v=a+y*o,b=t*Math.cos(v),w=Math.sqrt(t*t-b*b),M=0;u===0&&a===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let C=E/e,T=s+C*r;d.x=-w*Math.cos(T),d.y=b,d.z=w*Math.sin(T),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),f.push(C+M,1-y),x.push(c++)}h.push(x)}for(let u=0;u<n;u++)for(let x=0;x<e;x++){let y=h[u][x+1],v=h[u][x],b=h[u+1][x],w=h[u+1][x+1];(u!==0||a>0)&&m.push(y,v,w),(u!==n-1||l<Math.PI)&&m.push(v,b,w)}this.setIndex(m),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Aa=class i extends Hn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],p=new z,m=new z,g=new z;for(let _=0;_<=n;_++){let f=a+_/n*o;for(let u=0;u<=s;u++){let x=u/s*r;m.x=(t+e*Math.cos(f))*Math.cos(x),m.y=(t+e*Math.cos(f))*Math.sin(x),m.z=e*Math.sin(f),c.push(m.x,m.y,m.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),g.subVectors(m,p).normalize(),h.push(g.x,g.y,g.z),d.push(u/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let f=1;f<=s;f++){let u=(s+1)*_+f-1,x=(s+1)*(_-1)+f-1,y=(s+1)*(_-1)+f,v=(s+1)*_+f;l.push(u,x,v),l.push(x,y,v)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ia=class i extends Hn{constructor(t=new Dl(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new kt,h=new z,d=[],p=[],m=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(p,3)),this.setAttribute("uv",new Ye(m,2));function _(){for(let y=0;y<e;y++)f(y);f(r===!1?e:0),x(),u()}function f(y){h=t.getPointAt(y/e,h);let v=a.normals[y],b=a.binormals[y];for(let w=0;w<=s;w++){let M=w/s*Math.PI*2,E=Math.sin(M),C=-Math.cos(M);l.x=C*v.x+E*b.x,l.y=C*v.y+E*b.y,l.z=C*v.z+E*b.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function u(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let b=(s+1)*(y-1)+(v-1),w=(s+1)*y+(v-1),M=(s+1)*y+v,E=(s+1)*(y-1)+v;g.push(b,w,E),g.push(w,M,E)}}function x(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Sh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function La(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(W0(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(W0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Zi(i){let t={};for(let e=0;e<i.length;e++){let n=La(i[e]);for(let s in n)t[s]=n[s]}return t}function W0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Dn.workingColorSpace}var Hp={clone:La,merge:Zi},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lr=class extends or{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=La(t.uniforms),this.uniformsGroups=Rg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new cn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new sn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Eh=class extends lr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ni=class extends or{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ao=class extends Ni{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return En(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Hl=class extends or{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=zh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wh=class extends or{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Th=class extends or{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $c(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var sa=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ah=class extends sa{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Id,endingEnd:Id}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fd:r=t,o=2*e-n;break;case Ld:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fd:a=t,l=2*n-e;break;case Ld:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),_=g*g,f=_*g,u=-p*f+2*p*_-p*g,x=(1+p)*f+(-1.5-2*p)*_+(-.5+p)*g+1,y=(-1-m)*f+(1.5+m)*_+.5*g,v=m*f-m*_;for(let b=0;b!==o;++b)r[b]=u*a[h+b]+x*a[c+b]+y*a[l+b]+v*a[d+b];return r}},Rh=class extends sa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*h;return r}},Ch=class extends sa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ph=class extends sa{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),_=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*g;return r}let p=o*2,m=t-1;for(let g=0;g!==o;++g){let _=a[c+g],f=a[l+g],u=m*p+g*2,x=d[u],y=d[u+1],v=t*p+g*2,b=h[v],w=h[v+1],M=Fg(n,e,x,b,s);r[g]=Gp(M,_,y,w,f)}return r}};function Gp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ig(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Gp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ig(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ms=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lo(e,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lo(t.times,Array),values:lo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$c(t.settings)&&(n.settings={inTangents:lo(t.settings.inTangents,Array),outTangents:lo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ph(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fl:e=this.InterpolantFactoryMethodDiscrete;break;case hh:e=this.InterpolantFactoryMethodLinear;break;case th:e=this.InterpolantFactoryMethodSmooth;break;case Pd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fl;case this.InterpolantFactoryMethodLinear:return hh;case this.InterpolantFactoryMethodSmooth:return th;case this.InterpolantFactoryMethodBezier:return Pd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$c(this.settings)&&(q0(this.settings.inTangents,t),q0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$c(this.settings)&&(X0(this.settings.inTangents,t),X0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(tn("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tn("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tn("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){tn("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&F1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){tn("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===th,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,p=d-n,m=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[p+g]||_!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$c(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function q0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function X0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ms.prototype.ValueTypeName="";Ms.prototype.TimeBufferType=Float32Array;Ms.prototype.ValueBufferType=Float32Array;Ms.prototype.DefaultInterpolation=hh;var ra=class extends Ms{constructor(t,e,n){super(t,e,n)}};ra.prototype.ValueTypeName="bool";ra.prototype.ValueBufferType=Array;ra.prototype.DefaultInterpolation=fl;ra.prototype.InterpolantFactoryMethodLinear=void 0;ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}};Ih.prototype.ValueTypeName="color";var Fh=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}};Fh.prototype.ValueTypeName="number";var Lh=class extends sa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Lh(this.times,this.values,this.getValueSize(),t)}};Gl.prototype.ValueTypeName="quaternion";Gl.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Ms{constructor(t,e,n){super(t,e,n)}};aa.prototype.ValueTypeName="string";aa.prototype.ValueBufferType=Array;aa.prototype.DefaultInterpolation=fl;aa.prototype.InterpolantFactoryMethodLinear=void 0;aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}};Dh.prototype.ValueTypeName="vector";var Nh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vp=new Nh,Uh=class{constructor(t){this.manager=t!==void 0?t:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Uh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=class extends Li{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vl=class extends Ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rd=new sn,Y0=new z,Z0=new z,Wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=ls,this.map=null,this.mapPass=null,this.matrix=new sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Y0.setFromMatrixPosition(t.matrixWorld),e.position.copy(Y0),Z0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Z0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Rd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===po||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Rd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jc=new z,Kc=new Ei,er=new z,ql=class extends Li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=Is,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jc,Kc,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jc,Kc,er.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(jc,Kc,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jc,Kc,er.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Kr=new z,J0=new kt,$0=new kt,Xi=class extends ql{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uh*2*Math.atan(Math.tan(Qu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kr.x,Kr.y).multiplyScalar(-t/Kr.z),Kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kr.x,Kr.y).multiplyScalar(-t/Kr.z)}getViewSize(t,e){return this.getViewBounds(t,J0,$0),e.subVectors($0,J0)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bd=class extends Wl{constructor(){super(new Xi(90,1,.5,500)),this.isPointLightShadow=!0}},Xl=class extends Ro{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Yl=class extends ql{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Od=class extends Wl{constructor(){super(new Yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends Ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Li.DEFAULT_UP),this.updateMatrix(),this.target=new Li,this.shadow=new Od}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var co=-90,ho=1,Co=class extends Li{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xi(co,ho,t,e);s.layers=this.layers,this.add(s);let r=new Xi(co,ho,t,e);r.layers=this.layers,this.add(r);let a=new Xi(co,ho,t,e);a.layers=this.layers,this.add(a);let o=new Xi(co,ho,t,e);o.layers=this.layers,this.add(o);let l=new Xi(co,ho,t,e);l.layers=this.layers,this.add(l);let c=new Xi(co,ho,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Is)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bh=class extends Xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mf="\\[\\]\\.:\\/",Lg=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",Dg="[^"+mf.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",gf),Ug=/(WCOD+)?/.source.replace("WCOD",Dg),Bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),zg=new RegExp("^"+Ng+Ug+Bg+Og+"$"),kg=["material","materials","bones","map"],Qc=["__proto__","constructor","prototype"],zd=class{constructor(t,e,n){let s=n||ai.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ai=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(t){let e=zg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qc.includes(n)||Qc.includes(e.objectIndex)||Qc.includes(s)||Qc.includes(r)){tn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){tn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){tn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){tn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){tn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){tn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){tn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){tn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;tn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){tn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){tn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){tn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ai.Composite=zd;ai.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ai.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ai.prototype.GetterByBindingType=[ai.prototype._getValue_direct,ai.prototype._getValue_array,ai.prototype._getValue_arrayElement,ai.prototype._getValue_toArray];ai.prototype.SetterByBindingTypeAndVersioning=[[ai.prototype._setValue_direct,ai.prototype._setValue_direct_setNeedsUpdate,ai.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ai.prototype._setValue_array,ai.prototype._setValue_array_setNeedsUpdate,ai.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ai.prototype._setValue_arrayElement,ai.prototype._setValue_arrayElement_setNeedsUpdate,ai.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ai.prototype._setValue_fromArray,ai.prototype._setValue_fromArray_setNeedsUpdate,ai.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cS=new Float32Array(1);var kd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function xf(i,t,e,n){let s=Hg(n);switch(e){case af:return i*t;case Wh:return i*t/s.components*s.byteLength;case qh:return i*t/s.components*s.byteLength;case ca:return i*t*2/s.components*s.byteLength;case Xh:return i*t*2/s.components*s.byteLength;case of:return i*t*3/s.components*s.byteLength;case Ns:return i*t*4/s.components*s.byteLength;case Yh:return i*t*4/s.components*s.byteLength;case Kl:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jh:case jh:return Math.max(i,16)*Math.max(t,8)/4;case Zh:case $h:return Math.max(i,8)*Math.max(t,8)/2;case Kh:case Qh:case eu:case nu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tu:case nc:case iu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case su:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ru:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case au:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ou:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case du:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _u:case Mu:case yu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vu:case Su:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ic:case bu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hg(i){switch(i){case ls:case ef:return{byteLength:1,components:1};case Fo:case nf:case Zs:return{byteLength:2,components:1};case Gh:case Vh:return{byteLength:2,components:4};case Ys:case Hh:case cs:return{byteLength:4,components:1};case sf:case rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function um(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vg(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,p=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let d=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,d);else{p.sort(s);let m=0;for(let g=1;g<p.length;g++){let _=p[m],f=p[g];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++m,p[m]=f)}p.length=m+1;for(let g=0,_=p.length;g<_;g++){let f=p[g];i.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qg=`#ifdef USE_ALPHAHASH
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
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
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
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ix=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,px=`vec3 transformedNormal = objectNormal;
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
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Nx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,Hx=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Gx=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qx=`#if defined( USE_POINTS_UV )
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
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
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
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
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
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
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
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`#include <common>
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
}`,$_=`#if DEPTH_PACKING == 3200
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
}`,j_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`uniform float scale;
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#include <common>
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
}`,sM=`uniform vec3 diffuse;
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
}`,rM=`#define LAMBERT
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
}`,aM=`#define LAMBERT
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
}`,oM=`#define MATCAP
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
}`,lM=`#define MATCAP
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
}`,cM=`#define NORMAL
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
}`,hM=`#define NORMAL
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
}`,uM=`#define PHONG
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
}`,dM=`#define PHONG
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
}`,fM=`#define STANDARD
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
}`,pM=`#define STANDARD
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
}`,mM=`#define TOON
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
}`,gM=`#define TOON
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
}`,xM=`uniform float size;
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
}`,_M=`uniform vec3 diffuse;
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
}`,MM=`#include <common>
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
}`,yM=`uniform vec3 color;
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
}`,vM=`uniform float rotation;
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
}`,SM=`uniform vec3 diffuse;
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
}`,wn={alphahash_fragment:Wg,alphahash_pars_fragment:qg,alphamap_fragment:Xg,alphamap_pars_fragment:Yg,alphatest_fragment:Zg,alphatest_pars_fragment:Jg,aomap_fragment:$g,aomap_pars_fragment:jg,batching_pars_vertex:Kg,batching_vertex:Qg,begin_vertex:tx,beginnormal_vertex:ex,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:ox,clipping_planes_vertex:lx,color_fragment:cx,color_pars_fragment:hx,color_pars_vertex:ux,color_vertex:dx,common:fx,defaultnormal_vertex:px,displacementmap_pars_vertex:mx,displacementmap_vertex:gx,emissivemap_fragment:xx,emissivemap_pars_fragment:_x,colorspace_fragment:Mx,colorspace_pars_fragment:yx,envmap_fragment:vx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:bx,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:Nx,envmap_vertex:wx,fog_vertex:Tx,fog_pars_vertex:Ax,fog_fragment:Rx,fog_pars_fragment:Cx,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Ix,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Lx,lights_pars_begin:Dx,lights_toon_fragment:Ux,lights_toon_pars_fragment:Bx,lights_phong_fragment:Ox,lights_phong_pars_fragment:zx,lights_physical_fragment:kx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Gx,lights_fragment_maps:Vx,lights_fragment_end:Wx,lightprobes_pars_fragment:qx,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:Jx,map_fragment:$x,map_pars_fragment:jx,map_particle_fragment:Kx,map_particle_pars_fragment:Qx,metalnessmap_fragment:t_,metalnessmap_pars_fragment:e_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:a_,normal_fragment_begin:o_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:h_,normal_vertex:u_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:x_,packing:__,premultiplied_alpha_fragment:M_,project_vertex:y_,dithering_fragment:v_,dithering_pars_fragment:S_,roughnessmap_fragment:b_,roughnessmap_pars_fragment:E_,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:T_,shadowmap_vertex:A_,shadowmask_pars_fragment:R_,skinbase_vertex:C_,skinning_pars_vertex:P_,skinning_vertex:I_,skinnormal_vertex:F_,specularmap_fragment:L_,specularmap_pars_fragment:D_,tonemapping_fragment:N_,tonemapping_pars_fragment:U_,transmission_fragment:B_,transmission_pars_fragment:O_,uv_pars_fragment:z_,uv_pars_vertex:k_,uv_vertex:H_,worldpos_vertex:G_,background_vert:V_,background_frag:W_,backgroundCube_vert:q_,backgroundCube_frag:X_,cube_vert:Y_,cube_frag:Z_,depth_vert:J_,depth_frag:$_,distance_vert:j_,distance_frag:K_,equirect_vert:Q_,equirect_frag:tM,linedashed_vert:eM,linedashed_frag:nM,meshbasic_vert:iM,meshbasic_frag:sM,meshlambert_vert:rM,meshlambert_frag:aM,meshmatcap_vert:oM,meshmatcap_frag:lM,meshnormal_vert:cM,meshnormal_frag:hM,meshphong_vert:uM,meshphong_frag:dM,meshphysical_vert:fM,meshphysical_frag:pM,meshtoon_vert:mM,meshtoon_frag:gM,points_vert:xM,points_frag:_M,shadow_vert:MM,shadow_frag:yM,sprite_vert:vM,sprite_frag:SM},oc=class extends gs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Al(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new lr({name:"CubemapFromEquirect",uniforms:La(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ki,blending:Ca});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Ia&&(e.minFilter=ts),new Co(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ru=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Co(1,10,null),this._boxMesh=new we(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ur||t.mapping===la?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cu(i,t,e){return new oc(i,{minFilter:Ia,generateMipmaps:t,type:Zs,colorSpace:pl,depthBuffer:e})}function No(i,t,e){return new lr({name:i,uniforms:t,vertexShader:wn.cube_vert,fragmentShader:e,side:ki,blending:Ca,depthTest:!1,depthWrite:!1})}function Wp(i){return No(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qp(i){return No(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bM=256,Xp=256,EM=512,yf=class{constructor(t){this._cubeMapGenerator=new Ru(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Eu(6/r),16),bM),o=Math.min(2*a,Xp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cu(a,!1,!1),n.texture.minFilter=ts);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=wM());let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(d.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ur||t.mapping===la?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Eu(s),Xp),EM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function wM(){return No("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ve={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cn}},envmap:{envMap:{value:null},envMapRotation:{value:new cn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cn},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0},uvTransform:{value:new cn}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}}},dr={basic:{uniforms:Zi([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:wn.meshbasic_vert,fragmentShader:wn.meshbasic_frag},lambert:{uniforms:Zi([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:wn.meshlambert_vert,fragmentShader:wn.meshlambert_frag},phong:{uniforms:Zi([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wn.meshphong_vert,fragmentShader:wn.meshphong_frag},standard:{uniforms:Zi([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wn.meshphysical_vert,fragmentShader:wn.meshphysical_frag},toon:{uniforms:Zi([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new _e(0)}}]),vertexShader:wn.meshtoon_vert,fragmentShader:wn.meshtoon_frag},matcap:{uniforms:Zi([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:wn.meshmatcap_vert,fragmentShader:wn.meshmatcap_frag},points:{uniforms:Zi([ve.points,ve.fog]),vertexShader:wn.points_vert,fragmentShader:wn.points_frag},dashed:{uniforms:Zi([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wn.linedashed_vert,fragmentShader:wn.linedashed_frag},depth:{uniforms:Zi([ve.common,ve.displacementmap]),vertexShader:wn.depth_vert,fragmentShader:wn.depth_frag},normal:{uniforms:Zi([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:wn.meshnormal_vert,fragmentShader:wn.meshnormal_frag},sprite:{uniforms:Zi([ve.sprite,ve.fog]),vertexShader:wn.sprite_vert,fragmentShader:wn.sprite_frag},background:{uniforms:{uvTransform:{value:new cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wn.background_vert,fragmentShader:wn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cn}},vertexShader:wn.backgroundCube_vert,fragmentShader:wn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wn.cube_vert,fragmentShader:wn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wn.equirect_vert,fragmentShader:wn.equirect_frag},distance:{uniforms:Zi([ve.common,ve.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wn.distance_vert,fragmentShader:wn.distance_frag},shadow:{uniforms:Zi([ve.lights,ve.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:wn.shadow_vert,fragmentShader:wn.shadow_frag}};dr.physical={uniforms:Zi([dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cn},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new cn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cn},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cn},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cn},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cn},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cn}}]),vertexShader:wn.meshphysical_vert,fragmentShader:wn.meshphysical_frag};var Tu={r:0,b:0,g:0},TM=new sn,dm=new cn;dm.set(-1,0,0,0,1,0,0,0,1);function AM(i,t,e,n,s,r){let a=new _e(0),o=s===!0?0:1,l,c,h=null,d=0,p=null,m=new WeakMap,g=null;function _(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let M=w.mapping;(M===Ur||M===la||M===$l||M===jl)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(b):w=t.get(w)}return w}function f(b){let w=b.background,M=m.get(b);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},m.set(b,M));let E=b.backgroundBlurriness;if(M.texture!==w||M.version!==w.pmremVersion||M.blurriness!==E){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new yf(i)),M.renderTarget=g.fromTexture(w,E,M.renderTarget),M.texture!==w&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),w.addEventListener("dispose",M.onTextureDispose),M.texture=w),M.version=w.pmremVersion,M.blurriness=E}return M.renderTarget.texture}function u(b){let w=!1,M=_(b);M===null?y(a,o):M&&M.isColor&&(y(M,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,w){let M=_(w);M&&M.isCubeTexture?(c===void 0&&(c=new we(new os(1,1,1),new lr({name:"BackgroundCubeMaterial",uniforms:La(dr.backgroundCube.uniforms),vertexShader:dr.backgroundCube.vertexShader,fragmentShader:dr.backgroundCube.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(TM.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dm),c.material.toneMapped=Dn.getTransfer(M.colorSpace)!==qn,(h!==M||d!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new we(new na(2,2),new lr({name:"BackgroundMaterial",uniforms:La(dr.background.uniforms),vertexShader:dr.background.vertexShader,fragmentShader:dr.background.fragmentShader,side:oa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Dn.getTransfer(M.colorSpace)!==qn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function y(b,w){b.getRGB(Tu,pf(i)),e.buffers.color.setClear(Tu.r,Tu.g,Tu.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,y(a,o)},render:u,addToRenderList:x,dispose:v}}function RM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(I,N,D,k,nt){let ht=!1,$=d(I,k,D,N);r!==$&&(r=$,c(r.object)),ht=m(I,k,D,nt),ht&&g(I,k,D,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ht||a)&&(a=!1,v(I,N,D,k),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,N,D,k){let nt=k.wireframe===!0,ht=n[N.id];ht===void 0&&(ht={},n[N.id]=ht);let $=I.isInstancedMesh===!0?I.id:0,yt=ht[$];yt===void 0&&(yt={},ht[$]=yt);let mt=yt[D.id];mt===void 0&&(mt={},yt[D.id]=mt);let Ct=mt[nt];return Ct===void 0&&(Ct=p(l()),mt[nt]=Ct),Ct}function p(I){let N=[],D=[],k=[];for(let nt=0;nt<e;nt++)N[nt]=0,D[nt]=0,k[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:k,object:I,attributes:{},index:null}}function m(I,N,D,k){let nt=r.attributes,ht=N.attributes,$=0,yt=D.getAttributes();for(let mt in yt)if(yt[mt].location>=0){let Wt=nt[mt],ge=ht[mt];if(ge===void 0&&(mt==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),mt==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),Wt===void 0||Wt.attribute!==ge||ge&&Wt.data!==ge.data)return!0;$++}return r.attributesNum!==$||r.index!==k}function g(I,N,D,k){let nt={},ht=N.attributes,$=0,yt=D.getAttributes();for(let mt in yt)if(yt[mt].location>=0){let Wt=ht[mt];Wt===void 0&&(mt==="instanceMatrix"&&I.instanceMatrix&&(Wt=I.instanceMatrix),mt==="instanceColor"&&I.instanceColor&&(Wt=I.instanceColor));let ge={};ge.attribute=Wt,Wt&&Wt.data&&(ge.data=Wt.data),nt[mt]=ge,$++}r.attributes=nt,r.attributesNum=$,r.index=k}function _(){let I=r.newAttributes;for(let N=0,D=I.length;N<D;N++)I[N]=0}function f(I){u(I,0)}function u(I,N){let D=r.newAttributes,k=r.enabledAttributes,nt=r.attributeDivisors;D[I]=1,k[I]===0&&(i.enableVertexAttribArray(I),k[I]=1),nt[I]!==N&&(i.vertexAttribDivisor(I,N),nt[I]=N)}function x(){let I=r.newAttributes,N=r.enabledAttributes;for(let D=0,k=N.length;D<k;D++)N[D]!==I[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function y(I,N,D,k,nt,ht,$){$===!0?i.vertexAttribIPointer(I,N,D,nt,ht):i.vertexAttribPointer(I,N,D,k,nt,ht)}function v(I,N,D,k){_();let nt=k.attributes,ht=D.getAttributes(),$=N.defaultAttributeValues;for(let yt in ht){let mt=ht[yt];if(mt.location>=0){let Ct=nt[yt];if(Ct===void 0&&(yt==="instanceMatrix"&&I.instanceMatrix&&(Ct=I.instanceMatrix),yt==="instanceColor"&&I.instanceColor&&(Ct=I.instanceColor)),Ct!==void 0){let Wt=Ct.normalized,ge=Ct.itemSize,qe=t.get(Ct);if(qe===void 0)continue;let vt=qe.buffer,de=qe.type,ye=qe.bytesPerElement,Ge=de===i.INT||de===i.UNSIGNED_INT||Ct.gpuType===Hh;if(Ct.isInterleavedBufferAttribute){let oe=Ct.data,He=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Ie=Ct.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let fe=0;fe<mt.locationSize;fe++)u(mt.location+fe,oe.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let fe=0;fe<mt.locationSize;fe++)f(mt.location+fe);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let fe=0;fe<mt.locationSize;fe++)y(mt.location+fe,ge/mt.locationSize,de,Wt,He*ye,(Ie+ge/mt.locationSize*fe)*ye,Ge)}else{if(Ct.isInstancedBufferAttribute){for(let oe=0;oe<mt.locationSize;oe++)u(mt.location+oe,Ct.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let oe=0;oe<mt.locationSize;oe++)f(mt.location+oe);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let oe=0;oe<mt.locationSize;oe++)y(mt.location+oe,ge/mt.locationSize,de,Wt,ge*ye,ge/mt.locationSize*oe*ye,Ge)}}else if($!==void 0){let Wt=$[yt];if(Wt!==void 0)switch(Wt.length){case 2:i.vertexAttrib2fv(mt.location,Wt);break;case 3:i.vertexAttrib3fv(mt.location,Wt);break;case 4:i.vertexAttrib4fv(mt.location,Wt);break;default:i.vertexAttrib1fv(mt.location,Wt)}}}}x()}function b(){C();for(let I in n){let N=n[I];for(let D in N){let k=N[D];for(let nt in k){let ht=k[nt];for(let $ in ht)h(ht[$].object),delete ht[$];delete k[nt]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let D in N){let k=N[D];for(let nt in k){let ht=k[nt];for(let $ in ht)h(ht[$].object),delete ht[$];delete k[nt]}}delete n[I.id]}function M(I){for(let N in n){let D=n[N];for(let k in D){let nt=D[k];if(nt[I.id]===void 0)continue;let ht=nt[I.id];for(let $ in ht)h(ht[$].object),delete ht[$];delete nt[I.id]}}}function E(I){for(let N in n){let D=n[N],k=I.isInstancedMesh===!0?I.id:0,nt=D[k];if(nt!==void 0){for(let ht in nt){let $=nt[ht];for(let yt in $)h($[yt].object),delete $[yt];delete nt[ht]}delete D[k],Object.keys(D).length===0&&delete n[N]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:f,disableUnusedAttributes:x}}function CM(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let m=0;m<h;m++)p+=c[m];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function PM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Ns&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let E=M===Zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==ls&&M!==cs&&!E&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,maxSamples:b,samples:w}}function IM(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ws,o=new cn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,m){let g=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let x=r?0:n,y=x*4,v=u.clippingState||null;l.value=v,v=h(g,p,y,m);for(let b=0;b!==y;++b)v[b]=e[b];u.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,m,g){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let u=m+_*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<u)&&(f=new Float32Array(u));for(let y=0,v=m;y!==_;++y,v+=4)a.copy(d[y]).applyMatrix4(x,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var Yp=256,FM=3,LM=20,fm=256,pm=16,DM=3,NM=new z,UM=new _e,Do=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ru(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=NM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(UM));let f=new Co(n,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yp,Eu(t))}_fromTexture(t,e){t.mapping===Ur||t.mapping===la?this._setSize(t.image.length===0?Yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cu(t,!1,!1),n=Math.log2(t)-FM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=BM(),this._integrationMaterial=OM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-DM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function BM(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fm}u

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
	`)}function OM(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function zM(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${LM}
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
	`)}function kM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?a(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===$l||m===jl)if(t.has(p)){let g=t.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let _=new oc(g.height);return _.fromEquirectangularTexture(i,p),t.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,g=m===$l||m===jl,_=m===Ur||m===la;if(g||_){let f=e.get(p),u=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==u)return n===null&&(n=new Do(i)),f=g?n.fromEquirectangular(p,f):n.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),f.texture;if(f!==void 0)return f.texture;{let x=p.image;return g&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Do(i)),f=g?n.fromEquirectangular(p):n.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),p.addEventListener("dispose",h),f.texture):null}}}return p}function o(p,m){return m===$l?p.mapping=Ur:m===jl&&(p.mapping=la),p}function l(p){let m=0,g=6;for(let _=0;_<g;_++)p[_]!==void 0&&m++;return m===g}function c(p){let m=p.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(p){let m=p.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function HM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fs("WebGLRenderer: "+n+" extension not supported."),s}}}function GM(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let f in _)t.update(_[f],i.ARRAY_BUFFER)}function d(g){let _=g.index,f=g.attributes.position,u=0;if(f===void 0)return;let x=_!==null?_.count:f.count-1,y=f.count>=65535?Sl:vl,v=new y(Math.ceil(x/3)*6,1),b=v.array;if(_!==null){let M=_.array;u=_.version;for(let E=0,C=0;E<x;E+=3){let T=M[E+0],I=M[E+1],N=M[E+2];b[C++]=T,b[C++]=I,b[C++]=I,b[C++]=N,b[C++]=N,b[C++]=T}}else{u=f.version;for(let M=0,E=0;M<x;M+=3){let C=M+0,T=M+1,I=M+2;b[E++]=C,b[E++]=T,b[E++]=T,b[E++]=I,b[E++]=I,b[E++]=C}}v.version=u;let w=r.get(g);w&&t.remove(w),r.set(g,v)}function p(g){let _=r.get(g);if(_){let f=g.index;f!==null&&_.version<f.version&&d(g)}else d(g);return r.get(g)}function m(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:m}}function VM(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,d*a,m),e.update(p,n,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,m);let _=0;for(let f=0;f<m;f++)_+=p[f];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function WM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:tn("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qM(i,t,e){let n=new WeakMap,s=new Nn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==d){let C=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let v=o.attributes.position.count*y,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*b*4*d),M=new _l(w,v,b,d);M.type=cs,M.needsUpdate=!0;let E=y*4;for(let T=0;T<d;T++){let I=f[T],N=u[T],D=x[T],k=v*b*4*T;for(let nt=0;nt<I.count;nt++){let ht=nt*E;m===!0&&(s.fromBufferAttribute(I,nt),w[k+ht+0]=s.x,w[k+ht+1]=s.y,w[k+ht+2]=s.z,w[k+ht+3]=0),g===!0&&(s.fromBufferAttribute(N,nt),w[k+ht+4]=s.x,w[k+ht+5]=s.y,w[k+ht+6]=s.z,w[k+ht+7]=0),_===!0&&(s.fromBufferAttribute(D,nt),w[k+ht+8]=s.x,w[k+ht+9]=s.y,w[k+ht+10]=s.z,w[k+ht+11]=D.itemSize===4?s.w:1)}}p={count:d,texture:M,size:new kt(v,b)},n.set(o,p),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function XM(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var YM={[Yd]:"LINEAR_TONE_MAPPING",[Zd]:"REINHARD_TONE_MAPPING",[Jd]:"CINEON_TONE_MAPPING",[$d]:"ACES_FILMIC_TONE_MAPPING",[Kd]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[jd]:"CUSTOM_TONE_MAPPING"};function ZM(i,t,e,n,s,r){let a=new gs(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Hn;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let d=new Eh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new we(h,d),m=new Yl(-1,1,1,-1,0,1),g=null,_=null,f=!1,u,x=null,y=[],v=!1,b=performance.now();this.setSize=function(w,M){a.setSize(w,M),o!==null&&o.setSize(w,M),l!==null&&l.setSize(w,M);for(let E=0;E<y.length;E++){let C=y[E];C.setSize&&C.setSize(w,M)}},this.setEffects=function(w){y=w,v=y.length>0&&y[0].isRenderPass===!0;let M=a.width,E=a.height;y.length>0&&o===null&&(o=new gs(M,E,{type:Zs,depthBuffer:!1,stencilBuffer:!1}),l=new gs(M,E,{type:Zs,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Dr(M,E),r===!0&&(c.format=hr,c.type=Fa)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<y.length;T++){let I=y[T];I.setSize&&I.setSize(M,E),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,M){if(f||w.toneMapping===cr&&y.length===0)return!1;if(x=M,M!==null){let E=M.width,C=M.height;(a.width!==E||a.height!==C)&&this.setSize(E,C)}return v===!1&&w.setRenderTarget(a),u=w.toneMapping,w.toneMapping=cr,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=u,f=!0;let M=performance.now(),E=(M-b)/1e3;b=M;let C=a,T=o;for(let I=0;I<y.length;I++){let N=y[I];N.enabled!==!1&&(N.render(w,T,C,E),N.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(g!==w.outputColorSpace||_!==w.toneMapping){g=w.outputColorSpace,_=w.toneMapping,d.defines={},Dn.getTransfer(g)===qn&&(d.defines.SRGB_TRANSFER="");let I=YM[_];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(x),w.render(p,m),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var mm=new es,gm=new Dr(1,1),xm=new Cl(1),_m=new _l,Mm=new ph,ym=new Al,Zp=[],Jp=[],$p=new Float32Array(16),jp=new Float32Array(9),Kp=new Float32Array(4);function Uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zp[s];if(r===void 0&&(r=new Float32Array(s),Zp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ri(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ci(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Iu(i,t){let e=Jp[t];e===void 0&&(e=new Int32Array(t),Jp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function JM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $M(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ri(e,t))return;i.uniform2fv(this.addr,t),Ci(e,t)}}function jM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ri(e,t))return;i.uniform3fv(this.addr,t),Ci(e,t)}}function KM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ri(e,t))return;i.uniform4fv(this.addr,t),Ci(e,t)}}function QM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ri(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ci(e,t)}else{if(Ri(e,n))return;Kp.set(n),i.uniformMatrix2fv(this.addr,!1,Kp),Ci(e,n)}}function ty(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ri(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ci(e,t)}else{if(Ri(e,n))return;jp.set(n),i.uniformMatrix3fv(this.addr,!1,jp),Ci(e,n)}}function ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ri(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ci(e,t)}else{if(Ri(e,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),Ci(e,n)}}function ny(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ri(e,t))return;i.uniform2iv(this.addr,t),Ci(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ri(e,t))return;i.uniform3iv(this.addr,t),Ci(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ri(e,t))return;i.uniform4iv(this.addr,t),Ci(e,t)}}function ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ri(e,t))return;i.uniform2uiv(this.addr,t),Ci(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ri(e,t))return;i.uniform3uiv(this.addr,t),Ci(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ri(e,t))return;i.uniform4uiv(this.addr,t),Ci(e,t)}}function Fu(i){return i.version===0&&(i.compareFunction=hf,i.needsUpdate=!0),i}function hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fu(gm):r=mm,e.setTexture2D(t||r,s)}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mm,s)}function dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fu(xm):r=ym,e.setTextureCube(t||r,s)}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_m,s)}function py(i){switch(i){case 5126:return JM;case 35664:return $M;case 35665:return jM;case 35666:return KM;case 35674:return QM;case 35675:return ty;case 35676:return ey;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return ay;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}function my(i,t){i.uniform1fv(this.addr,t)}function gy(i,t){let e=Uo(t,this.size,2);i.uniform2fv(this.addr,e)}function xy(i,t){let e=Uo(t,this.size,3);i.uniform3fv(this.addr,e)}function _y(i,t){let e=Uo(t,this.size,4);i.uniform4fv(this.addr,e)}function My(i,t){let e=Uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yy(i,t){let e=Uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vy(i,t){let e=Uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sy(i,t){i.uniform1iv(this.addr,t)}function by(i,t){i.uniform2iv(this.addr,t)}function Ey(i,t){i.uniform3iv(this.addr,t)}function wy(i,t){i.uniform4iv(this.addr,t)}function Ty(i,t){i.uniform1uiv(this.addr,t)}function Ay(i,t){i.uniform2uiv(this.addr,t)}function Ry(i,t){i.uniform3uiv(this.addr,t)}function Cy(i,t){i.uniform4uiv(this.addr,t)}function Py(i,t,e){let n=this.cache,s=t.length,r=Iu(e,s);Ri(n,r)||(i.uniform1iv(this.addr,r),Ci(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fu(gm):a=mm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Iy(i,t,e){let n=this.cache,s=t.length,r=Iu(e,s);Ri(n,r)||(i.uniform1iv(this.addr,r),Ci(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mm,r[a])}function Fy(i,t,e){let n=this.cache,s=t.length,r=Iu(e,s);Ri(n,r)||(i.uniform1iv(this.addr,r),Ci(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fu(xm):a=ym;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ly(i,t,e){let n=this.cache,s=t.length,r=Iu(e,s);Ri(n,r)||(i.uniform1iv(this.addr,r),Ci(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_m,r[a])}function Dy(i){switch(i){case 5126:return my;case 35664:return gy;case 35665:return xy;case 35666:return _y;case 35674:return My;case 35675:return yy;case 35676:return vy;case 5124:case 35670:return Sy;case 35667:case 35671:return by;case 35668:case 35672:return Ey;case 35669:case 35673:return wy;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Ly}}var vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=py(e.type)}},Sf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dy(e.type)}},bf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_f=/(\w+)(\])?(\[|\.)?/g;function Qp(i,t){i.seq.push(t),i.map[t.id]=t}function Ny(i,t,e){let n=i.name,s=n.length;for(_f.lastIndex=0;;){let r=_f.exec(n),a=_f.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Qp(e,c===void 0?new vf(o,i,t):new Sf(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new bf(o),Qp(e,d)),e=d}}}var Lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ny(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Uy=37297,By=0;function Oy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var em=new cn;function zy(i){Dn._getMatrix(em,Dn.workingColorSpace,i);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(Dn.getTransfer(i)){case ml:return[t,"LinearTransferOETF"];case qn:return[t,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Oy(i.getShaderSource(t),o)}else return r}function ky(i,t){let e=zy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hy={[Yd]:"Linear",[Zd]:"Reinhard",[Jd]:"Cineon",[$d]:"ACESFilmic",[Kd]:"AgX",[Jl]:"Neutral",[jd]:"Custom"};function Gy(i,t){let e=Hy[t];return e===void 0?($e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Au=new z;function Vy(){Dn.getLuminanceCoefficients(Au);let i=Au.x.toFixed(4),t=Au.y.toFixed(4),e=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ac).join(`
`)}function qy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ac(i){return i!==""}function im(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(i){return i.replace(Yy,Zy)}function Zy(i,t){let e=wn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ef(e)}var Jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(i){return i.replace(Jy,$y)}function $y(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var jy={[Zl]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function Ky(i){return jy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qy={[la]:"ENVMAP_MODE_REFRACTION"};function tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[zh]:"ENVMAP_BLENDING_MULTIPLY",[xp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function iv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ky(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tv(e),d=nv(e),p=Wy(e),m=qy(r),g=s.createProgram(),_,f,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ac).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ac).join(`
`),f.length>0&&(f+=`
`)):(_=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ac).join(`
`),f=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cr?"#define TONE_MAPPING":"",e.toneMapping!==cr?wn.tonemapping_pars_fragment:"",e.toneMapping!==cr?Gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",wn.colorspace_pars_fragment,ky("linearToOutputTexel",e.outputColorSpace),Vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ac).join(`
`)),a=Ef(a),a=im(a,e),a=sm(a,e),o=Ef(o),o=im(o,e),o=sm(o,e),a=rm(a),o=rm(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=u+_+a,y=u+f+o,v=tm(s,s.VERTEX_SHADER,x),b=tm(s,s.FRAGMENT_SHADER,y);s.attachShader(g,v),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(b)||"",k=I.trim(),nt=N.trim(),ht=D.trim(),$=!0,yt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,b);else{let mt=nm(s,v,"vertex"),Ct=nm(s,b,"fragment");tn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+mt+`
`+Ct)}else k!==""?$e("WebGLProgram: Program Info Log:",k):(nt===""||ht==="")&&(yt=!1);yt&&(T.diagnostics={runnable:$,programLog:k,vertexShader:{log:nt,prefix:_},fragmentShader:{log:ht,prefix:f}})}s.deleteShader(v),s.deleteShader(b),M=new Lo(s,g),E=Xy(s,g)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,Uy)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=By++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=b,this}var sv=0,wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tf(t),e.set(t,n)),n}},Tf=class{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}};function rv(i){return i===ca||i===nc||i===ic}function av(i,t,e,n,s,r){let a=new Ml,o=new wf,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,E,C,T,I,N){let D=T.fog,k=I.geometry,nt=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,ht=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,$=t.get(M.envMap||nt,ht),yt=p[M.type],mt=n.precision;M.precision!==null&&(mt=n.getMaxPrecision(M.precision),mt!==M.precision&&$e("WebGLProgram.getParameters:",M.precision,"not supported, using",mt,"instead."));let Ct=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Wt=Ct!==void 0?Ct.length:0,ge=0;k.morphAttributes.position!==void 0&&(ge=1),k.morphAttributes.normal!==void 0&&(ge=2),k.morphAttributes.color!==void 0&&(ge=3);let qe,vt,de,ye;if(yt){let me=dr[yt];qe=me.vertexShader,vt=me.fragmentShader}else{qe=M.vertexShader,vt=M.fragmentShader;let me=o.getVertexShaderStage(M),mn=o.getFragmentShaderStage(M);o.update(M,me,mn),de=me.id,ye=mn.id}let Ge=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),He=I.isInstancedMesh===!0,Ie=I.isBatchedMesh===!0,fe=!!M.map,un=!!M.matcap,bn=!!$,Pt=bn&&$.isPMREMTexture===!0,Jt=!!M.aoMap,$t=!!M.lightMap,Se=!!M.bumpMap&&M.wireframe===!1,pe=!!M.normalMap,Je=!!M.displacementMap,Ue=!!M.emissiveMap,pn=!!M.metalnessMap,_n=!!M.roughnessMap,An=M.anisotropy>0,G=M.clearcoat>0,ni=M.diffuseRoughness>0,dn=M.dispersion>0,zn=M.retroreflectivity>0,se=M.iridescence>0,Xn=M.sheen>0,ze=M.transmission>0,Xe=An&&!!M.anisotropyMap,F=G&&!!M.clearcoatMap,A=G&&!!M.clearcoatNormalMap,ot=G&&!!M.clearcoatRoughnessMap,Bt=ni&&!!M.diffuseRoughnessMap,Et=se&&!!M.iridescenceMap,qt=se&&!!M.iridescenceThicknessMap,re=Xn&&!!M.sheenColorMap,St=Xn&&!!M.sheenRoughnessMap,bt=!!M.specularMap,ae=!!M.specularColorMap,be=!!M.specularIntensityMap,B=ze&&!!M.transmissionMap,_t=ze&&!!M.thicknessMap,Lt=!!M.gradientMap,Kt=!!M.alphaMap,he=M.alphaTest>0,ue=!!M.alphaHash,je=!!M.extensions,zt=cr;M.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(zt=i.toneMapping);let fn=Pt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Be={shaderID:yt,shaderType:M.type,shaderName:M.name,vertexShader:qe,fragmentShader:vt,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:mt,batching:Ie,batchingColor:Ie&&I._colorsTexture!==null,instancing:He,instancingColor:He&&I.instanceColor!==null,instancingMorph:He&&I.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:Dn.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:fe,matcap:un,envMap:bn,envMapMode:bn&&$.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?fn.length-1:null,envMapSize:Pt?fn[0].width:null,aoMap:Jt,lightMap:$t,bumpMap:Se,normalMap:pe,displacementMap:Je,emissiveMap:Ue,normalMapObjectSpace:pe&&M.normalMapType===Sp,normalMapTangentSpace:pe&&M.normalMapType===sc,packedNormalMap:pe&&M.normalMapType===sc&&rv(M.normalMap.format),metalnessMap:pn,roughnessMap:_n,anisotropy:An,anisotropyMap:Xe,clearcoat:G,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:ot,diffuseRoughness:ni,diffuseRoughnessMap:Bt,dispersion:dn,retroreflection:zn,iridescence:se,iridescenceMap:Et,iridescenceThicknessMap:qt,sheen:Xn,sheenColorMap:re,sheenRoughnessMap:St,specularMap:bt,specularColorMap:ae,specularIntensityMap:be,transmission:ze,transmissionMap:B,thicknessMap:_t,gradientMap:Lt,opaque:M.transparent===!1&&M.blending===Io&&M.alphaToCoverage===!1,alphaMap:Kt,alphaTest:he,alphaHash:ue,combine:M.combine,mapUv:fe&&m(M.map.channel),aoMapUv:Jt&&m(M.aoMap.channel),lightMapUv:$t&&m(M.lightMap.channel),bumpMapUv:Se&&m(M.bumpMap.channel),normalMapUv:pe&&m(M.normalMap.channel),displacementMapUv:Je&&m(M.displacementMap.channel),emissiveMapUv:Ue&&m(M.emissiveMap.channel),metalnessMapUv:pn&&m(M.metalnessMap.channel),roughnessMapUv:_n&&m(M.roughnessMap.channel),anisotropyMapUv:Xe&&m(M.anisotropyMap.channel),clearcoatMapUv:F&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Bt&&m(M.diffuseRoughnessMap.channel),iridescenceMapUv:Et&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:re&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:St&&m(M.sheenRoughnessMap.channel),specularMapUv:bt&&m(M.specularMap.channel),specularColorMapUv:ae&&m(M.specularColorMap.channel),specularIntensityMapUv:be&&m(M.specularIntensityMap.channel),transmissionMapUv:B&&m(M.transmissionMap.channel),thicknessMapUv:_t&&m(M.thicknessMap.channel),alphaMapUv:Kt&&m(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(pe||An),vertexNormals:!!k.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(fe||Kt),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||k.attributes.normal===void 0&&pe===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:oe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Wt,morphTextureStride:ge,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:fe&&M.map.isVideoTexture===!0&&Dn.getTransfer(M.map.colorSpace)===qn,decodeVideoTextureEmissive:Ue&&M.emissiveMap.isVideoTexture===!0&&Dn.getTransfer(M.emissiveMap.colorSpace)===qn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===hn,flipSided:M.side===ki,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:je&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&M.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function _(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)E.push(C),E.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(f(E,M),u(E,M)),E.push(M.customProgramCacheKey),E.join()}function f(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function u(M,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function x(M){let E=p[M.type],C;if(E){let T=dr[E];C=Hp.clone(T.uniforms)}else C=M.uniforms;return C}function y(M,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new iv(i,E,M,s),c.push(C),h.set(E,C)),C}function v(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function b(M){o.remove(M)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:w}}function ov(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function om(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function o(p,m,g,_,f,u){let x=i[t];return x===void 0?(x={id:p.id,object:p,geometry:m,material:g,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:f,group:u},i[t]=x):(x.id=p.id,x.object=p,x.geometry=m,x.material=g,x.materialVariant=a(p),x.groupOrder=_,x.renderOrder=p.renderOrder,x.z=f,x.group=u),t++,x}function l(p,m,g,_,f,u,x){x.reversedDepth===!0&&(f=-f);let y=o(p,m,g,_,f,u);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(p,m,g,_,f,u){let x=o(p,m,g,_,f,u);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(p,m){e.length>1&&e.sort(p||lv),n.length>1&&n.sort(m||om),s.length>1&&s.sort(m||om)}function d(){for(let p=t,m=i.length;p<m;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function cv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new lm,i.set(n,[a])):s>=r.length?(a=new lm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new _e};break;case"SpotLight":e={position:new z,direction:new z,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dv=0;function fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pv(i){let t=new hv,e=uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new sn,a=new sn;function o(c){let h=0,d=0,p=0,m=0,g=0,_=0,f=0,u=0,x=0,y=0,v=0,b=0,w=0,M=0,E=0,C=0;c.sort(fv);for(let I=0,N=c.length;I<N;I++){let D=c[I],k=D.color,nt=D.intensity,ht=D.distance,$=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ca?$=D.shadow.map.texture:$=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*nt,d+=k.g*nt,p+=k.b*nt;else if(D.isSunLight){let yt=t.get(D);if(yt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let mt=D.shadow,Ct=e.get(D);Ct.shadowIntensity=mt.intensity,Ct.shadowBias=mt.bias,Ct.shadowNormalBias=mt.normalBias,Ct.shadowRadius=mt.radius,Ct.shadowMapSize.copy(mt.mapSize).multiply(mt.getFrameExtents()),n.sunShadow[g]=Ct,n.sunShadowMap[g]=$;let Wt=mt.getViewportCount();for(let ge=0;ge<Wt;ge++)n.sunShadowMatrix[_+ge]=mt.getMatrix(ge),n.sunShadowCascade[_+ge]=mt._cascadeData[ge];_+=Wt,g++}n.sun[m]=yt,m++}else if(D.isDirectionalLight){let yt=t.get(D);if(yt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let mt=D.shadow,Ct=e.get(D);Ct.shadowIntensity=mt.intensity,Ct.shadowBias=mt.bias,Ct.shadowNormalBias=mt.normalBias,Ct.shadowRadius=mt.radius,Ct.shadowMapSize=mt.mapSize,n.directionalShadow[f]=Ct,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=D.shadow.matrix,b++}n.directional[f]=yt,f++}else if(D.isSpotLight){let yt=t.get(D);yt.position.setFromMatrixPosition(D.matrixWorld),yt.color.copy(k).multiplyScalar(nt),yt.distance=ht,yt.coneCos=Math.cos(D.angle),yt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),yt.decay=D.decay,n.spot[x]=yt;let mt=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,mt.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[x]=mt.matrix,D.castShadow){let Ct=e.get(D);Ct.shadowIntensity=mt.intensity,Ct.shadowBias=mt.bias,Ct.shadowNormalBias=mt.normalBias,Ct.shadowRadius=mt.radius,Ct.shadowMapSize=mt.mapSize,n.spotShadow[x]=Ct,n.spotShadowMap[x]=$,M++}x++}else if(D.isRectAreaLight){let yt=t.get(D);yt.color.copy(k).multiplyScalar(nt),yt.halfWidth.set(D.width*.5,0,0),yt.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=yt,y++}else if(D.isPointLight){let yt=t.get(D);if(yt.color.copy(D.color).multiplyScalar(D.intensity),yt.distance=D.distance,yt.decay=D.decay,D.castShadow){let mt=D.shadow,Ct=e.get(D);Ct.shadowIntensity=mt.intensity,Ct.shadowBias=mt.bias,Ct.shadowNormalBias=mt.normalBias,Ct.shadowRadius=mt.radius,Ct.shadowMapSize=mt.mapSize,Ct.shadowCameraNear=mt.camera.near,Ct.shadowCameraFar=mt.camera.far,n.pointShadow[u]=Ct,n.pointShadowMap[u]=$,n.pointShadowMatrix[u]=D.shadow.matrix,w++}n.point[u]=yt,u++}else if(D.isHemisphereLight){let yt=t.get(D);yt.skyColor.copy(D.color).multiplyScalar(nt),yt.groundColor.copy(D.groundColor).multiplyScalar(nt),n.hemi[v]=yt,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let T=n.hash;(T.sunLength!==m||T.directionalLength!==f||T.pointLength!==u||T.spotLength!==x||T.rectAreaLength!==y||T.hemiLength!==v||T.numSunShadows!==g||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==M||T.numSpotMaps!==E)&&(n.sun.length=m,n.directional.length=f,n.spot.length=x,n.rectArea.length=y,n.point.length=u,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,T.sunLength=m,T.directionalLength=f,T.pointLength=u,T.spotLength=x,T.rectAreaLength=y,T.hemiLength=v,T.numSunShadows=g,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=M,T.numSpotMaps=E,n.version=dv++)}function l(c,h){let d=0,p=0,m=0,g=0,_=0,f=0,u=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let v=c[x];if(v.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(u),d++}else if(v.isDirectionalLight){let b=n.directional[p];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),p++}else if(v.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(u),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),g++}else if(v.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(u),a.identity(),r.copy(v.matrixWorld),r.premultiply(u),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let b=n.point[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(u),m++}else if(v.isHemisphereLight){let b=n.hemi[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(u),f++}}}return{setup:o,setupView:l,state:n}}function cm(i){let t=new pv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cm(i),t.set(s,[o])):r>=a.length?(o=new cm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_v=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Mv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],hm=new sn,rc=new z,Mf=new z;function yv(i,t,e){let n=new Qr,s=new kt,r=new kt,a=new Nn,o=new wh,l=new Th,c={},h=e.maxTextureSize,d={[oa]:ki,[ki]:oa,[hn]:hn},p=new lr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:gv,fragmentShader:xv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Hn;g.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new we(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zl;let u=this.type;this.render=function(w,M,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Oh&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zl);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ca),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=u!==this.type;D&&M.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(nt=>nt.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,nt=w.length;k<nt;k++){let ht=w[k],$=ht.shadow;if($===void 0){$e("WebGLShadowMap:",ht,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let yt=$.getFrameExtents();s.multiply(yt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/yt.x),s.x=r.x*yt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/yt.y),s.y=r.y*yt.y,$.mapSize.y=r.y));let mt=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=mt,$.map===null||D===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Po){if(ht.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new gs(s.x,s.y,{format:ca,type:Zs,minFilter:ts,magFilter:ts,generateMipmaps:!1}),$.map.texture.name=ht.name+".shadowMap",$.map.depthTexture=new Dr(s.x,s.y,cs),$.map.depthTexture.name=ht.name+".shadowMapDepth",$.map.depthTexture.format=sr,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=ui,$.map.depthTexture.magFilter=ui}else ht.isPointLight?($.map=new oc(s.x),$.map.depthTexture=new Cl(s.x,Ys)):($.map=new gs(s.x,s.y),$.map.depthTexture=new Dr(s.x,s.y,Ys)),$.map.depthTexture.name=ht.name+".shadowMap",$.map.depthTexture.format=sr,this.type===Zl?($.map.depthTexture.compareFunction=mt?cf:lf,$.map.depthTexture.minFilter=ts,$.map.depthTexture.magFilter=ts):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=ui,$.map.depthTexture.magFilter=ui);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let Ct=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ht.isPointLight!==!0&&$.updateMatrices(ht,E);let Wt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:E.layers;for(let ge=0;ge<Ct;ge++){let qe=$.getCamera(ge);if(ht.isPointLight){let vt=$.camera,de=$.matrix,ye=ht.distance||vt.far;ye!==vt.far&&(vt.far=ye,vt.updateProjectionMatrix()),rc.setFromMatrixPosition(ht.matrixWorld),vt.position.copy(rc),Mf.copy(vt.position),Mf.add(_v[ge]),vt.up.copy(Mv[ge]),vt.lookAt(Mf),vt.updateMatrixWorld(),de.makeTranslation(-rc.x,-rc.y,-rc.z),hm.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(hm,vt.coordinateSystem,vt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,ge),i.clear();else{ge===0&&(i.setRenderTarget($.map),i.clear());let vt=$.getViewport(ge);a.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),N.viewport(a)}n=$.getFrustum(ge),v(M,E,qe,ht,Wt,this.type)}$.isPointLightShadow!==!0&&this.type===Po&&x($,E),$.needsUpdate=!1}u=this.type,f.needsUpdate=!1,i.setRenderTarget(C,T,I)};function x(w,M){let E=t.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new gs(s.x,s.y,{format:ca,type:Zs}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(M,null,E,p,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(M,null,E,m,_,null)}function y(w,M,E,C){let T=null,I=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)T=I;else if(T=E.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let N=T.uuid,D=M.uuid,k=c[N];k===void 0&&(k={},c[N]=k);let nt=k[D];nt===void 0&&(nt=T.clone(),k[D]=nt,M.addEventListener("dispose",b)),T=nt}if(T.visible=M.visible,T.wireframe=M.wireframe,C===Po?T.side=M.shadowSide!==null?M.shadowSide:M.side:T.side=M.shadowSide!==null?M.shadowSide:d[M.side],T.alphaMap=M.alphaMap,T.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,T.map=M.map,T.clipShadows=M.clipShadows,T.clippingPlanes=M.clippingPlanes,T.clipIntersection=M.clipIntersection,T.displacementMap=M.displacementMap,T.displacementScale=M.displacementScale,T.displacementBias=M.displacementBias,T.wireframeLinewidth=M.wireframeLinewidth,T.linewidth=M.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=E}return T}function v(w,M,E,C,T,I){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Po)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let k=t.update(w),nt=w.material;if(Array.isArray(nt)){let ht=k.groups;for(let $=0,yt=ht.length;$<yt;$++){let mt=ht[$],Ct=nt[mt.materialIndex];if(Ct&&Ct.visible){let Wt=y(w,Ct,C,I);w.onBeforeShadow(i,w,M,E,k,Wt,mt),i.renderBufferDirect(E,null,k,Wt,w,mt),w.onAfterShadow(i,w,M,E,k,Wt,mt)}}}else if(nt.visible){let ht=y(w,nt,C,I);w.onBeforeShadow(i,w,M,E,k,ht,null),i.renderBufferDirect(E,null,k,ht,w,null),w.onAfterShadow(i,w,M,E,k,ht,null)}}let D=w.children;for(let k=0,nt=D.length;k<nt;k++)v(D[k],M,E,C,T,I)}function b(w){w.target.removeEventListener("dispose",b);for(let E in c){let C=c[E],T=w.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function vv(i,t){function e(){let B=!1,_t=new Nn,Lt=null,Kt=new Nn(0,0,0,0);return{setMask:function(he){Lt!==he&&!B&&(i.colorMask(he,he,he,he),Lt=he)},setLocked:function(he){B=he},setClear:function(he,ue,je,zt,fn){fn===!0&&(he*=zt,ue*=zt,je*=zt),_t.set(he,ue,je,zt),Kt.equals(_t)===!1&&(i.clearColor(he,ue,je,zt),Kt.copy(_t))},reset:function(){B=!1,Lt=null,Kt.set(-1,0,0,0)}}}function n(){let B=!1,_t=!1,Lt=null,Kt=null,he=null;return{setReversed:function(ue){if(_t!==ue){let je=t.get("EXT_clip_control");ue?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),_t=ue;let zt=he;he=null,this.setClear(zt)}},getReversed:function(){return _t},setTest:function(ue){ue?oe(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(ue){Lt!==ue&&!B&&(i.depthMask(ue),Lt=ue)},setFunc:function(ue){if(_t&&(ue=Fp[ue]),Kt!==ue){switch(ue){case nh:i.depthFunc(i.NEVER);break;case ih:i.depthFunc(i.ALWAYS);break;case sh:i.depthFunc(i.LESS);break;case fo:i.depthFunc(i.LEQUAL);break;case rh:i.depthFunc(i.EQUAL);break;case ah:i.depthFunc(i.GEQUAL);break;case oh:i.depthFunc(i.GREATER);break;case lh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Kt=ue}},setLocked:function(ue){B=ue},setClear:function(ue){he!==ue&&(he=ue,_t&&(ue=1-ue),i.clearDepth(ue))},reset:function(){B=!1,Lt=null,Kt=null,he=null,_t=!1}}}function s(){let B=!1,_t=null,Lt=null,Kt=null,he=null,ue=null,je=null,zt=null,fn=null;return{setTest:function(Be){B||(Be?oe(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Be){_t!==Be&&!B&&(i.stencilMask(Be),_t=Be)},setFunc:function(Be,me,mn){(Lt!==Be||Kt!==me||he!==mn)&&(i.stencilFunc(Be,me,mn),Lt=Be,Kt=me,he=mn)},setOp:function(Be,me,mn){(ue!==Be||je!==me||zt!==mn)&&(i.stencilOp(Be,me,mn),ue=Be,je=me,zt=mn)},setLocked:function(Be){B=Be},setClear:function(Be){fn!==Be&&(i.clearStencil(Be),fn=Be)},reset:function(){B=!1,_t=null,Lt=null,Kt=null,he=null,ue=null,je=null,zt=null,fn=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},p={},m=new WeakMap,g=[],_=null,f=!1,u=null,x=null,y=null,v=null,b=null,w=null,M=null,E=new _e(0,0,0),C=0,T=!1,I=null,N=null,D=null,k=null,nt=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,yt=0,mt=i.getParameter(i.VERSION);mt.indexOf("WebGL")!==-1?(yt=parseFloat(/^WebGL (\d)/.exec(mt)[1]),$=yt>=1):mt.indexOf("OpenGL ES")!==-1&&(yt=parseFloat(/^OpenGL ES (\d)/.exec(mt)[1]),$=yt>=2);let Ct=null,Wt={},ge=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),vt=new Nn().fromArray(ge),de=new Nn().fromArray(qe);function ye(B,_t,Lt,Kt){let he=new Uint8Array(4),ue=i.createTexture();i.bindTexture(B,ue),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<Lt;je++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Kt,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(_t+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return ue}let Ge={};Ge[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(fo),pe(!1),Je(Hd),oe(i.CULL_FACE),$t(Ca);function oe(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function He(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ie(B,_t){return B===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===_t&&p[i.READ_FRAMEBUFFER]===_t?!1:(i.bindFramebuffer(i.FRAMEBUFFER,_t),p[i.DRAW_FRAMEBUFFER]=_t,p[i.READ_FRAMEBUFFER]=_t,!0):p[B]===_t?!1:(i.bindFramebuffer(B,_t),p[B]=_t,!0)}function fe(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),p[B]||null}function un(B,_t){let Lt=g,Kt=!1;if(B){Lt=m.get(_t),Lt===void 0&&(Lt=[],m.set(_t,Lt));let he=B.textures;if(Lt.length!==he.length||Lt[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,je=he.length;ue<je;ue++)Lt[ue]=i.COLOR_ATTACHMENT0+ue;Lt.length=he.length,Kt=!0}}else Lt[0]!==i.BACK&&(Lt[0]=i.BACK,Kt=!0);Kt&&i.drawBuffers(Lt)}function bn(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let Pt={[Pa]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};Pt[np]=i.MIN,Pt[ip]=i.MAX;let Jt={[sp]:i.ZERO,[rp]:i.ONE,[ap]:i.SRC_COLOR,[qd]:i.SRC_ALPHA,[dp]:i.SRC_ALPHA_SATURATE,[hp]:i.DST_COLOR,[lp]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[Xd]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[fp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(B,_t,Lt,Kt,he,ue,je,zt,fn,Be){if(B===Ca){f===!0&&(He(i.BLEND),f=!1);return}if(f===!1&&(oe(i.BLEND),f=!0),B!==Q0){if(B!==u||Be!==T){if((x!==Pa||b!==Pa)&&(i.blendEquation(i.FUNC_ADD),x=Pa,b=Pa),Be)switch(B){case Io:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gd:i.blendFunc(i.ONE,i.ONE);break;case Vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tn("WebGLState: Invalid blending: ",B);break}else switch(B){case Io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vd:tn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wd:tn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tn("WebGLState: Invalid blending: ",B);break}y=null,v=null,w=null,M=null,E.set(0,0,0),C=0,u=B,T=Be}return}he=he||_t,ue=ue||Lt,je=je||Kt,(_t!==x||he!==b)&&(i.blendEquationSeparate(Pt[_t],Pt[he]),x=_t,b=he),(Lt!==y||Kt!==v||ue!==w||je!==M)&&(i.blendFuncSeparate(Jt[Lt],Jt[Kt],Jt[ue],Jt[je]),y=Lt,v=Kt,w=ue,M=je),(zt.equals(E)===!1||fn!==C)&&(i.blendColor(zt.r,zt.g,zt.b,fn),E.copy(zt),C=fn),u=B,T=!1}function Se(B,_t){B.side===hn?He(i.CULL_FACE):oe(i.CULL_FACE);let Lt=B.side===ki;_t&&(Lt=!Lt),pe(Lt),B.blending===Io&&B.transparent===!1?$t(Ca):$t(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Kt=B.stencilWrite;o.setTest(Kt),Kt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),pn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function Je(B){B!==j0?(oe(i.CULL_FACE),B!==N&&(B===Hd?i.cullFace(i.BACK):B===K0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),N=B}function Ue(B){B!==D&&($&&i.lineWidth(B),D=B)}function pn(B,_t,Lt){B?(oe(i.POLYGON_OFFSET_FILL),(k!==_t||nt!==Lt)&&(k=_t,nt=Lt,a.getReversed()&&(_t=-_t,Lt=-Lt),i.polygonOffset(_t,Lt))):He(i.POLYGON_OFFSET_FILL)}function _n(B){B?oe(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function An(B){B===void 0&&(B=i.TEXTURE0+ht-1),Ct!==B&&(i.activeTexture(B),Ct=B)}function G(B,_t,Lt){Lt===void 0&&(Ct===null?Lt=i.TEXTURE0+ht-1:Lt=Ct);let Kt=Wt[Lt];Kt===void 0&&(Kt={type:void 0,texture:void 0},Wt[Lt]=Kt),(Kt.type!==B||Kt.texture!==_t)&&(Ct!==Lt&&(i.activeTexture(Lt),Ct=Lt),i.bindTexture(B,_t||Ge[B]),Kt.type=B,Kt.texture=_t)}function ni(){let B=Wt[Ct];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function dn(){try{i.compressedTexImage2D(...arguments)}catch(B){tn("WebGLState:",B)}}function zn(){try{i.compressedTexImage3D(...arguments)}catch(B){tn("WebGLState:",B)}}function se(){try{i.texSubImage2D(...arguments)}catch(B){tn("WebGLState:",B)}}function Xn(){try{i.texSubImage3D(...arguments)}catch(B){tn("WebGLState:",B)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(B){tn("WebGLState:",B)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(B){tn("WebGLState:",B)}}function F(){try{i.texStorage2D(...arguments)}catch(B){tn("WebGLState:",B)}}function A(){try{i.texStorage3D(...arguments)}catch(B){tn("WebGLState:",B)}}function ot(){try{i.texImage2D(...arguments)}catch(B){tn("WebGLState:",B)}}function Bt(){try{i.texImage3D(...arguments)}catch(B){tn("WebGLState:",B)}}function Et(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function qt(B,_t){d[B]!==_t&&(i.pixelStorei(B,_t),d[B]=_t)}function re(B){vt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),vt.copy(B))}function St(B){de.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),de.copy(B))}function bt(B,_t){let Lt=c.get(_t);Lt===void 0&&(Lt=new WeakMap,c.set(_t,Lt));let Kt=Lt.get(B);Kt===void 0&&(Kt=i.getUniformBlockIndex(_t,B.name),i.uniformBlockBinding(_t,Kt,Kt),Lt.set(B,Kt))}function ae(B,_t,Lt){let he=c.get(_t).get(B);l[he]!==Lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,Lt),l[he]=Lt)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Ct=null,Wt={},p={},l={},m=new WeakMap,g=[],_=null,f=!1,u=null,x=null,y=null,v=null,b=null,w=null,M=null,E=new _e(0,0,0),C=0,T=!1,I=null,N=null,D=null,k=null,nt=null,vt.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:He,bindFramebuffer:Ie,getBoundFramebuffer:fe,drawBuffers:un,useProgram:bn,setBlending:$t,setMaterial:Se,setFlipSided:pe,setCullFace:Je,setLineWidth:Ue,setPolygonOffset:pn,setScissorTest:_n,activeTexture:An,bindTexture:G,unbindTexture:ni,compressedTexImage2D:dn,compressedTexImage3D:zn,texImage2D:ot,texImage3D:Bt,pixelStorei:qt,getParameter:Et,updateUBOMapping:bt,uniformBlockBinding:ae,texStorage2D:F,texStorage3D:A,texSubImage2D:se,texSubImage3D:Xn,compressedTexSubImage2D:ze,compressedTexSubImage3D:Xe,scissor:re,viewport:St,reset:be}}function Sv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,d=new Set,p,m=new WeakMap,g=new Set,_=new FinalizationRegistry(F=>g.delete(F)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(F,A){return f?new OffscreenCanvas(F,A):gl("canvas")}function x(F,A,ot){let Bt=1,Et=Xe(F);if((Et.width>ot||Et.height>ot)&&(Bt=ot/Math.max(Et.width,Et.height)),Bt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let qt=Math.floor(Bt*Et.width),re=Math.floor(Bt*Et.height);p===void 0&&(p=u(qt,re));let St=A?u(qt,re):p;return St.width=qt,St.height=re,St.getContext("2d").drawImage(F,0,0,qt,re),$e("WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+qt+"x"+re+")."),St}else return"data"in F&&$e("WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),F;return F}function y(F){return F.type===cs&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function v(F){i.generateMipmap(F)}function b(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(F,A,ot,Bt,Et,qt=!1){if(F!==null){if(i[F]!==void 0)return i[F];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let re;Bt&&(re=t.get("EXT_texture_norm16"),re||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let St=A;if(A===i.RED&&(ot===i.FLOAT&&(St=i.R32F),ot===i.HALF_FLOAT&&(St=i.R16F),ot===i.UNSIGNED_BYTE&&(St=i.R8),ot===i.UNSIGNED_SHORT&&re&&(St=re.R16_EXT),ot===i.SHORT&&re&&(St=re.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(St=i.R8UI),ot===i.UNSIGNED_SHORT&&(St=i.R16UI),ot===i.UNSIGNED_INT&&(St=i.R32UI),ot===i.BYTE&&(St=i.R8I),ot===i.SHORT&&(St=i.R16I),ot===i.INT&&(St=i.R32I)),A===i.RG&&(ot===i.FLOAT&&(St=i.RG32F),ot===i.HALF_FLOAT&&(St=i.RG16F),ot===i.UNSIGNED_BYTE&&(St=i.RG8),ot===i.UNSIGNED_SHORT&&re&&(St=re.RG16_EXT),ot===i.SHORT&&re&&(St=re.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(St=i.RG8UI),ot===i.UNSIGNED_SHORT&&(St=i.RG16UI),ot===i.UNSIGNED_INT&&(St=i.RG32UI),ot===i.BYTE&&(St=i.RG8I),ot===i.SHORT&&(St=i.RG16I),ot===i.INT&&(St=i.RG32I)),A===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(St=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(St=i.RGB16UI),ot===i.UNSIGNED_INT&&(St=i.RGB32UI),ot===i.BYTE&&(St=i.RGB8I),ot===i.SHORT&&(St=i.RGB16I),ot===i.INT&&(St=i.RGB32I)),A===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(St=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(St=i.RGBA16UI),ot===i.UNSIGNED_INT&&(St=i.RGBA32UI),ot===i.BYTE&&(St=i.RGBA8I),ot===i.SHORT&&(St=i.RGBA16I),ot===i.INT&&(St=i.RGBA32I)),A===i.RGB&&(ot===i.UNSIGNED_SHORT&&re&&(St=re.RGB16_EXT),ot===i.SHORT&&re&&(St=re.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(St=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(St=i.R11F_G11F_B10F)),A===i.RGBA){let bt=qt?ml:Dn.getTransfer(Et);ot===i.FLOAT&&(St=i.RGBA32F),ot===i.HALF_FLOAT&&(St=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(St=bt===qn?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&re&&(St=re.RGBA16_EXT),ot===i.SHORT&&re&&(St=re.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(St=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(St=i.RGB5_A1)}return(St===i.R16F||St===i.R32F||St===i.RG16F||St===i.RG32F||St===i.RGBA16F||St===i.RGBA32F)&&t.get("EXT_color_buffer_float"),St}function M(F,A){let ot;return F?A===null||A===Ys||A===Fa?ot=i.DEPTH24_STENCIL8:A===cs?ot=i.DEPTH32F_STENCIL8:A===Fo&&(ot=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ys||A===Fa?ot=i.DEPTH_COMPONENT24:A===cs?ot=i.DEPTH_COMPONENT32F:A===Fo&&(ot=i.DEPTH_COMPONENT16),ot}function E(F,A){return y(F)===!0||F.isFramebufferTexture&&F.minFilter!==ui&&F.minFilter!==ts?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function C(F){let A=new WeakRef(F);n.get(F).__ref=A,g.add(A),_.register(F,A,A)}function T(F){let A=n.get(F).__ref;A!==void 0&&(g.delete(A),_.unregister(A))}function I(F){D(F.target)}function N(F){k(F.target)}function D(F){F.removeEventListener("dispose",I),T(F),ht(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&d.delete(F)}function k(F){F.removeEventListener("dispose",N),T(F),yt(F)}function nt(){for(let F of g){let A=F.deref();A!==void 0&&(A.isRenderTarget===!0?k(A):D(A))}g.clear(),d.clear()}function ht(F){let A=n.get(F);if(A.__webglInit===void 0)return;let ot=F.source,Bt=m.get(ot);if(Bt){let Et=Bt[A.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&$(F),Object.keys(Bt).length===0&&m.delete(ot)}n.remove(F)}function $(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let ot=F.source,Bt=m.get(ot);delete Bt[A.__cacheKey],a.memory.textures--}function yt(F){let A=n.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ot=F.depthTexture;if(ot&&ot.renderTarget===F&&D(ot),F.isWebGLCubeRenderTarget)for(let Et=0;Et<6;Et++){if(Array.isArray(A.__webglFramebuffer[Et]))for(let qt=0;qt<A.__webglFramebuffer[Et].length;qt++)i.deleteFramebuffer(A.__webglFramebuffer[Et][qt]);else i.deleteFramebuffer(A.__webglFramebuffer[Et]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Et])}else{if(Array.isArray(A.__webglFramebuffer))for(let Et=0;Et<A.__webglFramebuffer.length;Et++)i.deleteFramebuffer(A.__webglFramebuffer[Et]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Et=0;Et<A.__webglColorRenderbuffer.length;Et++)A.__webglColorRenderbuffer[Et]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Et]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Bt=F.textures;for(let Et=0,qt=Bt.length;Et<qt;Et++){let re=n.get(Bt[Et]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(Bt[Et])}n.remove(F)}let mt=0;function Ct(){mt=0}function Wt(){return mt}function ge(F){mt=F}function qe(){let F=mt;return F>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),mt+=1,F}function vt(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function de(F,A){let ot=n.get(F);if(F.isVideoTexture&&Xn(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ot.__version!==F.version){let Bt=F.image;if(Bt===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(Bt.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(ot,F,A);return}}else F.isExternalTexture&&(ot.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+A)}function ye(F,A){let ot=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ot.__version!==F.version){$t(ot,F,A);return}else F.isExternalTexture&&(ot.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+A)}function Ge(F,A){let ot=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ot.__version!==F.version){$t(ot,F,A);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+A)}function oe(F,A){let ot=n.get(F);if(F.version>0&&ot.__version!==F.version){Se(ot,F,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+A)}let He={[mi]:i.REPEAT,[nr]:i.CLAMP_TO_EDGE,[ch]:i.MIRRORED_REPEAT},Ie={[ui]:i.NEAREST,[kh]:i.NEAREST_MIPMAP_NEAREST,[tf]:i.NEAREST_MIPMAP_LINEAR,[ts]:i.LINEAR,[yp]:i.LINEAR_MIPMAP_NEAREST,[Ia]:i.LINEAR_MIPMAP_LINEAR},fe={[Ep]:i.NEVER,[hf]:i.ALWAYS,[wp]:i.LESS,[lf]:i.LEQUAL,[Tp]:i.EQUAL,[cf]:i.GEQUAL,[Ap]:i.GREATER,[Rp]:i.NOTEQUAL};function un(F,A){let ot=A.magFilter,Bt=A.minFilter;if(A.type===cs&&A.format!==sr&&A.format!==hr&&t.has("OES_texture_float_linear")===!1&&((ot!==ui||Bt!==ui&&Bt!==kh)&&Fs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=ui,Bt=Bt!==ui&&Bt!==ts&&A.mipmaps.length>0?kh:ui),i.texParameteri(F,i.TEXTURE_WRAP_S,He[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,He[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,He[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Ie[ot]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Ie[Bt]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,fe[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ui||A.minFilter!==tf&&A.minFilter!==Ia||A.type===cs&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function bn(F,A){let ot=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",I),C(A));let Bt=A.source,Et=m.get(Bt);Et===void 0&&(Et={},m.set(Bt,Et));let qt=vt(A);if(qt!==F.__cacheKey){Et[qt]===void 0&&(Et[qt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ot=!0),Et[qt].usedTimes++;let re=Et[F.__cacheKey];re!==void 0&&(Et[F.__cacheKey].usedTimes--,re.usedTimes===0&&$(A)),F.__cacheKey=qt,F.__webglTexture=Et[qt].texture}return ot}function Pt(F,A,ot){return Math.floor(Math.floor(F/ot)/A)}function Jt(F,A,ot,Bt){let qt=F.updateRanges;if(qt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ot,Bt,A.data);else{qt.sort((be,B)=>be.start-B.start);let re=0;for(let be=1;be<qt.length;be++){let B=qt[re],_t=qt[be],Lt=B.start+B.count,Kt=Pt(_t.start,A.width,4),he=Pt(B.start,A.width,4);_t.start<=Lt+1&&Kt===he&&Pt(_t.start+_t.count-1,A.width,4)===Kt?B.count=Math.max(B.count,_t.start+_t.count-B.start):(++re,qt[re]=_t)}qt.length=re+1;let St=e.getParameter(i.UNPACK_ROW_LENGTH),bt=e.getParameter(i.UNPACK_SKIP_PIXELS),ae=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let be=0,B=qt.length;be<B;be++){let _t=qt[be],Lt=Math.floor(_t.start/4),Kt=Math.ceil(_t.count/4),he=Lt%A.width,ue=Math.floor(Lt/A.width),je=Kt,zt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,he),e.pixelStorei(i.UNPACK_SKIP_ROWS,ue),e.texSubImage2D(i.TEXTURE_2D,0,he,ue,je,zt,ot,Bt,A.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,St),e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function $t(F,A,ot){let Bt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Bt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Bt=i.TEXTURE_3D);let Et=bn(F,A),qt=A.source;e.bindTexture(Bt,F.__webglTexture,i.TEXTURE0+ot);let re=n.get(qt);if(qt.version!==re.__version||Et===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let zt=Dn.getPrimaries(Dn.workingColorSpace),fn=A.colorSpace===Ai?null:Dn.getPrimaries(A.colorSpace),Be=A.colorSpace===Ai||zt===fn?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let bt=x(A.image,!1,s.maxTextureSize);bt=ze(A,bt);let ae=r.convert(A.format,A.colorSpace),be=r.convert(A.type),B=w(A.internalFormat,ae,be,A.normalized,A.colorSpace,A.isVideoTexture);un(Bt,A);let _t,Lt=A.mipmaps,Kt=A.isVideoTexture!==!0,he=re.__version===void 0||Et===!0,ue=qt.dataReady,je=E(A,bt);if(A.isDepthTexture)B=M(A.format===hr,A.type),he&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,B,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,B,bt.width,bt.height,0,ae,be,null));else if(A.isDataTexture)if(Lt.length>0){Kt&&he&&e.texStorage2D(i.TEXTURE_2D,je,B,Lt[0].width,Lt[0].height);for(let zt=0,fn=Lt.length;zt<fn;zt++)_t=Lt[zt],Kt?ue&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,_t.width,_t.height,ae,be,_t.data):e.texImage2D(i.TEXTURE_2D,zt,B,_t.width,_t.height,0,ae,be,_t.data);A.generateMipmaps=!1}else Kt?(he&&e.texStorage2D(i.TEXTURE_2D,je,B,bt.width,bt.height),ue&&Jt(A,bt,ae,be)):e.texImage2D(i.TEXTURE_2D,0,B,bt.width,bt.height,0,ae,be,bt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Kt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,je,B,Lt[0].width,Lt[0].height,bt.depth);for(let zt=0,fn=Lt.length;zt<fn;zt++)if(_t=Lt[zt],A.format!==Ns)if(ae!==null)if(Kt){if(ue)if(A.layerUpdates.size>0){let Be=xf(_t.width,_t.height,A.format,A.type);for(let me of A.layerUpdates){let mn=_t.data.subarray(me*Be/_t.data.BYTES_PER_ELEMENT,(me+1)*Be/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,me,_t.width,_t.height,1,ae,mn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,_t.width,_t.height,bt.depth,ae,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,zt,B,_t.width,_t.height,bt.depth,0,_t.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?ue&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,_t.width,_t.height,bt.depth,ae,be,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,zt,B,_t.width,_t.height,bt.depth,0,ae,be,_t.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Kt&&he&&e.texStorage2D(i.TEXTURE_2D,je,B,Lt[0].width,Lt[0].height);for(let zt=0,fn=Lt.length;zt<fn;zt++)_t=Lt[zt],A.format!==Ns?ae!==null?Kt?ue&&e.compressedTexSubImage2D(i.TEXTURE_2D,zt,0,0,_t.width,_t.height,ae,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,zt,B,_t.width,_t.height,0,_t.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?ue&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,_t.width,_t.height,ae,be,_t.data):e.texImage2D(i.TEXTURE_2D,zt,B,_t.width,_t.height,0,ae,be,_t.data)}else if(A.isDataArrayTexture)if(Kt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,je,B,bt.width,bt.height,bt.depth),ue)if(A.layerUpdates.size>0){let zt=xf(bt.width,bt.height,A.format,A.type);for(let fn of A.layerUpdates){let Be=bt.data.subarray(fn*zt/bt.data.BYTES_PER_ELEMENT,(fn+1)*zt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fn,bt.width,bt.height,1,ae,be,Be)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,ae,be,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,bt.width,bt.height,bt.depth,0,ae,be,bt.data);else if(A.isData3DTexture)Kt?(he&&e.texStorage3D(i.TEXTURE_3D,je,B,bt.width,bt.height,bt.depth),ue&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,ae,be,bt.data)):e.texImage3D(i.TEXTURE_3D,0,B,bt.width,bt.height,bt.depth,0,ae,be,bt.data);else if(A.isFramebufferTexture){if(he)if(Kt)e.texStorage2D(i.TEXTURE_2D,je,B,bt.width,bt.height);else{let zt=bt.width,fn=bt.height;for(let Be=0;Be<je;Be++)e.texImage2D(i.TEXTURE_2D,Be,B,zt,fn,0,ae,be,null),zt>>=1,fn>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let zt=i.canvas;if(zt.getAttribute("content")!=="drawable"&&zt.setAttribute("content","drawable"),bt.hasAttribute("drawable")||bt.setAttribute("drawable",""),bt.parentNode!==zt){zt.appendChild(bt),d.add(A),zt.onpaint=mn=>{let di=mn.changedElements;for(let ds of d)di.includes(ds.image)&&(ds.needsUpdate=!0)},zt.requestPaint();return}let fn;try{fn=zt.getElementImageDefaultSize(bt)}catch(mn){if(mn.name!=="InvalidStateError")throw mn;zt.requestPaint();return}let Be=Math.ceil(fn.width),me=Math.ceil(fn.height);if(Be===0||me===0)return;(he||F.__width!==Be||F.__height!==me)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,me,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Be,F.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,bt,{width:Be,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Kt&&he){let zt=Xe(Lt[0]);e.texStorage2D(i.TEXTURE_2D,je,B,zt.width,zt.height)}for(let zt=0,fn=Lt.length;zt<fn;zt++)_t=Lt[zt],Kt?ue&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,ae,be,_t):e.texImage2D(i.TEXTURE_2D,zt,B,ae,be,_t);A.generateMipmaps=!1}else if(Kt){if(he){let zt=Xe(bt);e.texStorage2D(i.TEXTURE_2D,je,B,zt.width,zt.height)}ue&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,be,bt)}else e.texImage2D(i.TEXTURE_2D,0,B,ae,be,bt);y(A)&&A.mipmapsAutoUpdate===!0&&v(Bt),re.__version=qt.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Se(F,A,ot){if(A.image.length!==6)return;let Bt=bn(F,A),Et=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ot);let qt=n.get(Et);if(Et.version!==qt.__version||Bt===!0){e.activeTexture(i.TEXTURE0+ot);let re=Dn.getPrimaries(Dn.workingColorSpace),St=A.colorSpace===Ai?null:Dn.getPrimaries(A.colorSpace),bt=A.colorSpace===Ai||re===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let ae=A.isCompressedTexture||A.image[0].isCompressedTexture,be=A.image[0]&&A.image[0].isDataTexture,B=[];for(let me=0;me<6;me++)!ae&&!be?B[me]=x(A.image[me],!0,s.maxCubemapSize):B[me]=be?A.image[me].image:A.image[me],B[me]=ze(A,B[me]);let _t=B[0],Lt=r.convert(A.format,A.colorSpace),Kt=r.convert(A.type),he=w(A.internalFormat,Lt,Kt,A.normalized,A.colorSpace),ue=A.isVideoTexture!==!0,je=qt.__version===void 0||Bt===!0,zt=Et.dataReady,fn=E(A,_t);un(i.TEXTURE_CUBE_MAP,A);let Be;if(A.isDepthTexture){if(he=M(A.format===hr,A.type),je)if(ue)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,_t.width,_t.height);else for(let me=0;me<6;me++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,he,_t.width,_t.height,0,Lt,Kt,null)}else if(ae){ue&&je&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fn,he,_t.width,_t.height);for(let me=0;me<6;me++){Be=B[me].mipmaps;for(let mn=0;mn<Be.length;mn++){let di=Be[mn];A.format!==Ns?Lt!==null?ue?zt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,mn,0,0,di.width,di.height,Lt,di.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,mn,he,di.width,di.height,0,di.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,mn,0,0,di.width,di.height,Lt,Kt,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,mn,he,di.width,di.height,0,Lt,Kt,di.data)}}}else{if(Be=A.mipmaps,ue&&je){Be.length>0&&fn++;let me=Xe(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fn,he,me.width,me.height)}for(let me=0;me<6;me++)if(be){ue?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,B[me].width,B[me].height,Lt,Kt,B[me].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,he,B[me].width,B[me].height,0,Lt,Kt,B[me].data);for(let mn=0;mn<Be.length;mn++){let ds=Be[mn].image[me].image;ue?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,mn+1,0,0,ds.width,ds.height,Lt,Kt,ds.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,mn+1,he,ds.width,ds.height,0,Lt,Kt,ds.data)}}else{ue?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Lt,Kt,B[me]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,he,Lt,Kt,B[me]);for(let mn=0;mn<Be.length;mn++){let di=Be[mn];ue?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,mn+1,0,0,Lt,Kt,di.image[me]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,mn+1,he,Lt,Kt,di.image[me])}}}y(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),qt.__version=Et.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function pe(F,A,ot,Bt,Et,qt){let re=r.convert(ot.format,ot.colorSpace),St=r.convert(ot.type),bt=w(ot.internalFormat,re,St,ot.normalized,ot.colorSpace),ae=n.get(A),be=n.get(ot);if(be.__renderTarget=A,!ae.__hasExternalTextures){let B=Math.max(1,A.width>>qt),_t=Math.max(1,A.height>>qt);Et===i.TEXTURE_3D||Et===i.TEXTURE_2D_ARRAY?e.texImage3D(Et,qt,bt,B,_t,A.depth,0,re,St,null):e.texImage2D(Et,qt,bt,B,_t,0,re,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Bt,Et,be.__webglTexture,0,zn(A)):(Et===i.TEXTURE_2D||Et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Bt,Et,be.__webglTexture,qt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(F,A,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let Bt=A.depthTexture,Et=Bt&&Bt.isDepthTexture?Bt.type:null,qt=M(A.stencilBuffer,Et),re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zn(A),qt,A.width,A.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,zn(A),qt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,qt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,F)}else{let Bt=A.textures;for(let Et=0;Et<Bt.length;Et++){let qt=Bt[Et],re=r.convert(qt.format,qt.colorSpace),St=r.convert(qt.type),bt=w(qt.internalFormat,re,St,qt.normalized,qt.colorSpace);se(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zn(A),bt,A.width,A.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,zn(A),bt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,bt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(F,A,ot){let Bt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Et=n.get(A.depthTexture);Et.__renderTarget=A;let qt=Bt?A.depthTexture.image[0]:A.depthTexture.image;(!Et.__webglTexture||qt.width!==A.width||qt.height!==A.height)&&(qt.width=A.width,qt.height=A.height,A.depthTexture.needsUpdate=!0),Bt?oe(A.depthTexture,0):de(A.depthTexture,0);let re=Et.__webglTexture,St=zn(A),bt=Bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,ae=A.depthTexture.format===hr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===sr)se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,bt,re,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,ae,bt,re,0);else if(A.depthTexture.format===hr)se(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,bt,re,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,ae,bt,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(F){let A=n.get(F),ot=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let Bt=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Bt){let Et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Bt.removeEventListener("dispose",Et)};Bt.addEventListener("dispose",Et),A.__depthDisposeCallback=Et}A.__boundDepthTexture=Bt}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(ot)for(let Bt=0;Bt<6;Bt++)Ue(A.__webglFramebuffer[Bt],F,Bt);else F.texture.mipmaps.length>0?Ue(A.__webglFramebuffer[0],F,0):Ue(A.__webglFramebuffer,F,0);else if(ot){A.__webglDepthbuffer=[];for(let Bt=0;Bt<6;Bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Bt]),A.__webglDepthbuffer[Bt]===void 0)A.__webglDepthbuffer[Bt]=i.createRenderbuffer(),Je(A.__webglDepthbuffer[Bt],F,!1);else{let Et=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qt=A.__webglDepthbuffer[Bt];i.bindRenderbuffer(i.RENDERBUFFER,qt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,qt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Je(A.__webglDepthbuffer,F,!1);else{let Et=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,qt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,qt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(F,A,ot){let Bt=n.get(F);A!==void 0&&pe(Bt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&pn(F)}function An(F){let A=F.texture,ot=n.get(F),Bt=n.get(A);F.addEventListener("dispose",N),C(F);let Et=F.textures,qt=F.isWebGLCubeRenderTarget===!0,re=Et.length>1;if(re||(Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture()),Bt.__version=A.version,a.memory.textures++),qt){ot.__webglFramebuffer=[];for(let St=0;St<6;St++)if(A.mipmaps.length>0){ot.__webglFramebuffer[St]=[];for(let bt=0;bt<A.mipmaps.length;bt++)ot.__webglFramebuffer[St][bt]=i.createFramebuffer()}else ot.__webglFramebuffer[St]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ot.__webglFramebuffer=[];for(let St=0;St<A.mipmaps.length;St++)ot.__webglFramebuffer[St]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(re)for(let St=0,bt=Et.length;St<bt;St++){let ae=n.get(Et[St]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&se(F)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let St=0;St<Et.length;St++){let bt=Et[St];ot.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[St]);let ae=r.convert(bt.format,bt.colorSpace),be=r.convert(bt.type),B=w(bt.internalFormat,ae,be,bt.normalized,bt.colorSpace,F.isXRRenderTarget===!0),_t=zn(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,B,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,ot.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(ot.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(qt){e.bindTexture(i.TEXTURE_CUBE_MAP,Bt.__webglTexture),un(i.TEXTURE_CUBE_MAP,A);for(let St=0;St<6;St++)if(A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)pe(ot.__webglFramebuffer[St][bt],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,bt);else pe(ot.__webglFramebuffer[St],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);y(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(re){for(let St=0,bt=Et.length;St<bt;St++){let ae=Et[St],be=n.get(ae),B=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(B=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,be.__webglTexture),un(B,ae),pe(ot.__webglFramebuffer,F,ae,i.COLOR_ATTACHMENT0+St,B,0),y(ae)&&v(B)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(St=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,Bt.__webglTexture),un(St,A),A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)pe(ot.__webglFramebuffer[bt],F,A,i.COLOR_ATTACHMENT0,St,bt);else pe(ot.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,St,0);y(A)?v(St):A.mipmaps.length>0&&i.texParameteri(St,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&pn(F)}function G(F){let A=F.textures;for(let ot=0,Bt=A.length;ot<Bt;ot++){let Et=A[ot];if(y(Et)&&Et.mipmapsAutoUpdate===!0){let qt=b(F),re=n.get(Et).__webglTexture;e.bindTexture(qt,re),v(qt),e.unbindTexture()}}}let ni=[];function dn(F){if(F.samples>0){if(se(F)===!1){let A=F.textures,ot=F.width,Bt=F.height,Et=i.COLOR_BUFFER_BIT,qt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(F),St=A.length>1;if(St)for(let ae=0;ae<A.length;ae++)e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ae=0;ae<A.length;ae++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Et|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Et|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[ae]);let be=n.get(A[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,ot,Bt,0,0,ot,Bt,Et,i.NEAREST),l===!0&&(ni.length=0,ni.push(i.COLOR_ATTACHMENT0+ae),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ni.push(qt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ni))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let ae=0;ae<A.length;ae++){e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,re.__webglColorRenderbuffer[ae]);let be=n.get(A[ae]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,be,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function zn(F){return Math.min(s.maxSamples,F.samples)}function se(F){let A=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xn(F){let A=a.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function ze(F,A){let ot=F.colorSpace,Bt=F.format,Et=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ot!==pl&&ot!==Ai&&(Dn.getTransfer(ot)===qn?(Bt!==Ns||Et!==ls)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tn("WebGLTextures: Unsupported texture color space:",ot)),A}function Xe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=Ct,this.getTextureUnits=Wt,this.setTextureUnits=ge,this.setTexture2D=de,this.setTexture2DArray=ye,this.setTexture3D=Ge,this.setTextureCube=oe,this.rebindTextures=_n,this.setupRenderTarget=An,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=se,this.dispose=nt}function bv(i,t){function e(n,s=Ai){let r,a=Dn.getTransfer(s);if(n===ls)return i.UNSIGNED_BYTE;if(n===Gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ef)return i.BYTE;if(n===nf)return i.SHORT;if(n===Fo)return i.UNSIGNED_SHORT;if(n===Hh)return i.INT;if(n===Ys)return i.UNSIGNED_INT;if(n===cs)return i.FLOAT;if(n===Zs)return i.HALF_FLOAT;if(n===af)return i.ALPHA;if(n===of)return i.RGB;if(n===Ns)return i.RGBA;if(n===sr)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Wh)return i.RED;if(n===qh)return i.RED_INTEGER;if(n===ca)return i.RG;if(n===Xh)return i.RG_INTEGER;if(n===Yh)return i.RGBA_INTEGER;if(n===Kl||n===Ql||n===tc||n===ec)if(a===qn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zh||n===Jh||n===$h||n===jh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kh||n===Qh||n===tu||n===eu||n===nu||n===nc||n===iu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kh||n===Qh)return a===qn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tu)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===eu)return r.COMPRESSED_R11_EAC;if(n===nu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nc)return r.COMPRESSED_RG11_EAC;if(n===iu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===su||n===ru||n===au||n===ou||n===lu||n===cu||n===hu||n===uu||n===du||n===fu||n===pu||n===mu||n===gu||n===xu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===su)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ru)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===au)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ou)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lu)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cu)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hu)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uu)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===du)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fu)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pu)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mu)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gu)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xu)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_u||n===Mu||n===yu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_u)return a===qn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vu||n===Su||n===ic||n===bu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,Af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new lr({vertexShader:Ev,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rf=class extends rr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,m=null,g=null,_=typeof XRWebGLBinding<"u",f=new Af,u={},x=e.getContextAttributes(),y=null,v=null,b=[],w=[],M=new kt,E=null,C=null,T=new Xi;T.viewport=new Nn;let I=new Xi;I.viewport=new Nn;let N=[T,I],D=new Bh,k=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(vt){let de=b[vt];return de===void 0&&(de=new xo,b[vt]=de),de.getTargetRaySpace()},this.getControllerGrip=function(vt){let de=b[vt];return de===void 0&&(de=new xo,b[vt]=de),de.getGripSpace()},this.getHand=function(vt){let de=b[vt];return de===void 0&&(de=new xo,b[vt]=de),de.getHandSpace()};function ht(vt){let de=w.indexOf(vt.inputSource);if(de===-1)return;let ye=b[de];ye!==void 0&&(ye.update(vt.inputSource,vt.frame,c||a),ye.dispatchEvent({type:vt.type,data:vt.inputSource}))}function $(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",yt);for(let vt=0;vt<b.length;vt++){let de=w[vt];de!==null&&(w[vt]=null,b[vt].disconnect(de))}k=null,nt=null,f.reset();for(let vt in u)delete u[vt];if(t.setRenderTarget(y),m=null,p=null,d=null,s=null,v=null,qe.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),C!==null){let vt=C.camera;vt.fov=C.fov,vt.zoom=C.zoom,vt.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(vt){r=vt,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(vt){o=vt,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(vt){c=vt},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(vt){if(s=vt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",$),s.addEventListener("inputsourceschange",yt),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ge=null,oe=null;x.depth&&(oe=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ye=x.stencil?hr:sr,Ge=x.stencil?Fa:Ys);let He={colorFormat:e.RGBA8,depthFormat:oe,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(He),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new gs(p.textureWidth,p.textureHeight,{format:Ns,type:ls,depthTexture:new Dr(p.textureWidth,p.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ye={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ye),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new gs(m.framebufferWidth,m.framebufferHeight,{format:Ns,type:ls,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function yt(vt){for(let de=0;de<vt.removed.length;de++){let ye=vt.removed[de],Ge=w.indexOf(ye);Ge>=0&&(w[Ge]=null,b[Ge].disconnect(ye))}for(let de=0;de<vt.added.length;de++){let ye=vt.added[de],Ge=w.indexOf(ye);if(Ge===-1){for(let He=0;He<b.length;He++)if(He>=w.length){w.push(ye),Ge=He;break}else if(w[He]===null){w[He]=ye,Ge=He;break}if(Ge===-1)break}let oe=b[Ge];oe&&oe.connect(ye)}}function mt(vt,de){de===null?vt.matrixWorld.copy(vt.matrix):vt.matrixWorld.multiplyMatrices(de.matrixWorld,vt.matrix),vt.matrixWorldInverse.copy(vt.matrixWorld).invert()}this.updateCamera=function(vt){if(s===null)return;let de=vt.near,ye=vt.far;f.texture!==null&&(f.depthNear>0&&(de=f.depthNear),f.depthFar>0&&(ye=f.depthFar)),D.near=I.near=T.near=de,D.far=I.far=T.far=ye,(k!==D.near||nt!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,nt=D.far),D.layers.mask=vt.layers.mask|6,T.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Ge=vt.parent,oe=D.cameras;mt(D,Ge);for(let He=0;He<oe.length;He++)mt(oe[He],Ge);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&vt.isPerspectiveCamera&&(C={camera:vt,fov:vt.fov,zoom:vt.zoom}),Ct(vt,D,Ge)};function Ct(vt,de,ye){ye===null?vt.matrix.copy(de.matrixWorld):(vt.matrix.copy(ye.matrixWorld),vt.matrix.invert(),vt.matrix.multiply(de.matrixWorld)),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.updateMatrixWorld(!0),vt.projectionMatrix.copy(de.projectionMatrix),vt.projectionMatrixInverse.copy(de.projectionMatrixInverse),vt.isPerspectiveCamera&&(vt.fov=uh*2*Math.atan(1/vt.projectionMatrix.elements[5]),vt.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(vt){l=vt,p!==null&&(p.fixedFoveation=vt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=vt)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(vt){return u[vt]};let Wt=null;function ge(vt,de){if(h=de.getViewerPose(c||a),g=de,h!==null){let ye=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let Ge=!1;ye.length!==D.cameras.length&&(D.cameras.length=0,Ge=!0);for(let fe=0;fe<ye.length;fe++){let un=ye[fe],bn=null;if(m!==null)bn=m.getViewport(un);else{let Jt=d.getViewSubImage(p,un);bn=Jt.viewport,fe===0&&(t.setRenderTargetTextures(v,Jt.colorTexture,Jt.depthStencilTexture),t.setRenderTarget(v))}let Pt=N[fe];Pt===void 0&&(Pt=new Xi,Pt.layers.enable(fe),Pt.viewport=new Nn,N[fe]=Pt),Pt.matrix.fromArray(un.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(un.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(bn.x,bn.y,bn.width,bn.height),fe===0&&(D.matrix.copy(Pt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ge===!0&&D.cameras.push(Pt)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let fe=d.getDepthInformation(ye[0]);fe&&fe.isValid&&fe.texture&&f.init(fe,s.renderState)}if(oe&&oe.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let fe=0;fe<ye.length;fe++){let un=ye[fe].camera;if(un){let bn=u[un];bn||(bn=new Pl,u[un]=bn);let Pt=d.getCameraImage(un);bn.sourceTexture=Pt}}}}for(let ye=0;ye<b.length;ye++){let Ge=w[ye],oe=b[ye];Ge!==null&&oe!==void 0&&oe.update(Ge,de,c||a)}Wt&&Wt(vt,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let qe=new um;qe.setAnimationLoop(ge),this.setAnimationLoop=function(vt){Wt=vt},this.dispose=function(){}}},Tv=new sn,vm=new cn;vm.set(-1,0,0,0,1,0,0,0,1);function Av(i,t){function e(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function n(f,u){u.color.getRGB(f.fogColor.value,pf(i)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function s(f,u,x,y,v){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(f,u):u.isMeshLambertMaterial?(r(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(f,u),d(f,u)):u.isMeshPhongMaterial?(r(f,u),h(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(f,u),p(f,u),u.isMeshPhysicalMaterial&&m(f,u,v)):u.isMeshMatcapMaterial?(r(f,u),g(f,u)):u.isMeshDepthMaterial?r(f,u):u.isMeshDistanceMaterial?(r(f,u),_(f,u)):u.isMeshNormalMaterial?r(f,u):u.isLineBasicMaterial?(a(f,u),u.isLineDashedMaterial&&o(f,u)):u.isPointsMaterial?l(f,u,x,y):u.isSpriteMaterial?c(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,e(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===ki&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,e(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===ki&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,e(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,e(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);let x=t.get(u),y=x.envMap,v=x.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(vm),f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,f.aoMapTransform))}function a(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform))}function o(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function l(f,u,x,y){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*x,f.scale.value=y*.5,u.map&&(f.map.value=u.map,e(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function c(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function h(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function d(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function p(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function m(f,u,x){f.ior.value=u.ior,u.diffuseRoughness>0&&(f.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ki&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.retroreflectivity>0&&(f.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,u){u.matcap&&(f.matcap.value=u.matcap)}function _(f,u){let x=t.get(u).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,t,e,n){let s={},r={};function a(x,y){let v=y.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,y){let v=s[x.id];v===void 0&&(g(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",f));let b=y.program;n.updateUBOMapping(x,b);let w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let y=i.createBuffer(),v=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){let y=s[x.id],v=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,M=v.length;w<M;w++){let E=v[w];if(Array.isArray(E))for(let C=0,T=E.length;C<T;C++)h(E[C],w,C,b);else h(E,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,v,b){if(p(x,y,v,b)===!0){let w=x.__offset,M=x.value;if(Array.isArray(M)){let E=0;for(let C=0;C<M.length;C++){let T=M[C],I=_(T,!0);d(T,x.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function d(x,y,v){typeof x=="number"||typeof x=="boolean"?y[v]=x:x.isMatrix3?(y[v]=x.elements[0],y[v+1]=x.elements[1],y[v+2]=x.elements[2],y[v+3]=0,y[v+4]=x.elements[3],y[v+5]=x.elements[4],y[v+6]=x.elements[5],y[v+7]=0,y[v+8]=x.elements[6],y[v+9]=x.elements[7],y[v+10]=x.elements[8],y[v+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-v),v):x.toArray(y,v)}function p(x,y,v,b){let w=x.value,M=y+"_"+v;if(Array.isArray(w)){b[M]===void 0&&(b[M]=[]);let E=b[M],C=!1;for(let T=0;T<w.length;T++)m(w[T],E,T)===!0&&(C=!0);return C}return m(w,b,M)}function m(x,y,v){if(y[v]===void 0)return typeof x=="number"||typeof x=="boolean"?y[v]=x:ArrayBuffer.isView(x)?y[v]=x.slice():y[v]=x.clone(),!0;{let b=y[v];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return y[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function g(x){let y=x.uniforms,v=0,b=16;for(let M=0,E=y.length;M<E;M++){let C=Array.isArray(y[M])?y[M]:[y[M]];for(let T=0,I=C.length;T<I;T++){let N=C[T],D=Array.isArray(N.value)?N.value:[N.value],k=Array.isArray(y[M])||Array.isArray(N.value),nt=v;for(let $=0,yt=D.length;$<yt;$++){let mt=D[$],Ct=_(mt,k),Wt=v%b,ge=Wt%Ct.boundary,qe=Wt+ge;v+=ge,qe!==0&&b-qe<Ct.storage&&(v+=b-qe),$===0&&(nt=v),v+=Ct.storage}let ht=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new ht((v-nt)/Float32Array.BYTES_PER_ELEMENT),N.__offset=nt}}let w=v%b;return w>0&&(v+=b-w),x.__size=v,x.__cache={},this}function _(x,y){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(x){let y=x.target;y.removeEventListener("dispose",f),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:u}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ur=null;function Pv(){return ur===null&&(ur=new vo(Cv,16,16,ca,Zs),ur.name="DFG_LUT",ur.minFilter=ts,ur.magFilter=ts,ur.wrapS=nr,ur.wrapT=nr,ur.generateMipmaps=!1,ur.needsUpdate=!0),ur}var Pu=class{constructor(t={}){let{canvas:e=Cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:m=ls}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=m,f=new Set([Yh,Xh,qh]),u=new Set([ls,Ys,Fo,Fa,Gh,Vh]),x=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,M=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,N=null,D=null,k=null,nt=null;this._outputColorSpace=Qi;let ht=0,$=0,yt=null,mt=-1,Ct=null,Wt=new Nn,ge=new Nn,qe=null,vt=new _e(0),de=0,ye=e.width,Ge=e.height,oe=1,He=null,Ie=null,fe=new Nn(0,0,ye,Ge),un=new Nn(0,0,ye,Ge),bn=!1,Pt=new Qr,Jt=new xh,$t=!1,Se=!1,pe=new sn,Je=new z,Ue=new Nn,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_n=!1;function An(){return yt===null?oe:1}let G=n;function ni(R,O){return e.getContext(R,O)}let dn,zn,se,Xn,ze,Xe,F,A,ot,Bt,Et,qt,re,St,bt,ae,be,B,_t,Lt,Kt,he,ue;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fn,!1),e.addEventListener("webglcontextrestored",Be,!1),e.addEventListener("webglcontextcreationerror",me,!1),G===null){let O="webgl2";if(G=ni(O,R),G===null)throw ni(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(R){throw e.removeEventListener("webglcontextlost",fn,!1),e.removeEventListener("webglcontextrestored",Be,!1),e.removeEventListener("webglcontextcreationerror",me,!1),tn("WebGLRenderer: "+R.message),R}function je(){dn=new HM(G),dn.init(),Kt=new bv(G,dn),zn=new PM(G,dn,t,Kt),se=new vv(G,dn),zn.reversedDepthBuffer&&p&&se.buffers.depth.setReversed(!0),D=G.createFramebuffer(),k=G.createFramebuffer(),nt=G.createFramebuffer(),Xn=new WM(G),ze=new ov,Xe=new Sv(G,dn,se,ze,zn,Kt,Xn),F=new kM(T),A=new Vg(G),he=new RM(G,A),ot=new GM(G,A,Xn,he),Bt=new XM(G,ot,A,he,Xn),B=new qM(G,zn,Xe),bt=new IM(ze),Et=new av(T,F,dn,zn,he,bt),qt=new Av(T,ze),re=new cv,St=new mv(dn),be=new AM(T,F,se,Bt,g,l),ae=new yv(T,Bt,zn),ue=new Rv(G,Xn,zn,se),_t=new CM(G,dn,Xn),Lt=new VM(G,dn,Xn),Xn.programs=Et.programs,T.capabilities=zn,T.extensions=dn,T.properties=ze,T.renderLists=re,T.shadowMap=ae,T.state=se,T.info=Xn}_!==ls&&(C=new ZM(_,e.width,e.height,o,s,r));let zt=new Rf(T,G);this.xr=zt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=dn.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=dn.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(R){R===void 0||R===oe||(oe=R,this.setSize(ye,Ge,!1))},this.getSize=function(R){return R.set(ye,Ge)},this.setSize=function(R,O,ut=!0){if(zt.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=R,Ge=O,e.width=Math.floor(R*oe),e.height=Math.floor(O*oe),ut===!0&&(e.style.width=R+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(ye*oe,Ge*oe).floor()},this.setDrawingBufferSize=function(R,O,ut){ye=R,Ge=O,oe=ut,e.width=Math.floor(R*ut),e.height=Math.floor(O*ut),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(_===ls){tn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Wt)},this.getViewport=function(R){return R.copy(fe)},this.setViewport=function(R,O,ut,rt){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,O,ut,rt),se.viewport(Wt.copy(fe).multiplyScalar(An()).round())},this.getScissor=function(R){return R.copy(un)},this.setScissor=function(R,O,ut,rt){R.isVector4?un.set(R.x,R.y,R.z,R.w):un.set(R,O,ut,rt),se.scissor(ge.copy(un).multiplyScalar(An()).round())},this.getScissorTest=function(){return bn},this.setScissorTest=function(R){se.setScissorTest(bn=R)},this.setOpaqueSort=function(R){He=R},this.setTransparentSort=function(R){Ie=R},this.getClearColor=function(R){return R.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,ut=!0){let rt=0;if(R){let et=!1;if(yt!==null){let ee=yt.texture.format;et=f.has(ee)}if(et){let ee=yt.texture.type,Te=u.has(ee),Qt=be.getClearColor(),xe=be.getClearAlpha(),Re=Qt.r,en=Qt.g,Rn=Qt.b;Te?(x[0]=Re,x[1]=en,x[2]=Rn,x[3]=xe,G.clearBufferuiv(G.COLOR,0,x)):(y[0]=Re,y[1]=en,y[2]=Rn,y[3]=xe,G.clearBufferiv(G.COLOR,0,y))}else rt|=G.COLOR_BUFFER_BIT}O&&(rt|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(rt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&G.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){e.removeEventListener("webglcontextlost",fn,!1),e.removeEventListener("webglcontextrestored",Be,!1),e.removeEventListener("webglcontextcreationerror",me,!1),C!==null&&C.dispose(),be.dispose(),re.dispose(),St.dispose(),Xe.dispose(),ze.dispose(),F.dispose(),Bt.dispose(),ot.dispose(),he.dispose(),ue.dispose(),Et.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",Zo),zt.removeEventListener("sessionend",ti),is.stop()};function fn(R){R.preventDefault(),xl("WebGLRenderer: Context Lost."),I=!0}function Be(){xl("WebGLRenderer: Context Restored."),I=!1;let R=Xn.autoReset,O=ae.enabled,ut=ae.autoUpdate,rt=ae.needsUpdate,et=ae.type;je(),Xn.autoReset=R,ae.enabled=O,ae.autoUpdate=ut,ae.needsUpdate=rt,ae.type=et}function me(R){tn("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function mn(R){let O=R.target;O.removeEventListener("dispose",mn),di(O)}function di(R){ds(R),ze.remove(R)}function ds(R){let O=ze.get(R).programs;O!==void 0&&(O.forEach(function(ut){Et.releaseProgram(ut)}),(R.isShaderMaterial||R.isNodeMaterial)&&Et.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,ut,rt,et,ee){O===null&&(O=pn);let Te=et.isMesh&&et.matrixWorld.determinantAffine()<0,Qt=pa(R,O,ut,rt,et);se.setMaterial(rt,Te);let xe=ut.index,Re=1;if(rt.wireframe===!0){if(xe=ot.getWireframeAttribute(ut),xe===void 0)return;Re=2}let en=ut.drawRange,Rn=ut.attributes.position,Le=en.start*Re,gn=(en.start+en.count)*Re;ee!==null&&(Le=Math.max(Le,ee.start*Re),gn=Math.min(gn,(ee.start+ee.count)*Re)),xe!==null?(Le=Math.max(Le,0),gn=Math.min(gn,xe.count)):Rn!=null&&(Le=Math.max(Le,0),gn=Math.min(gn,Rn.count));let In=gn-Le;if(In<0||In===1/0)return;he.setup(et,rt,Qt,ut,xe);let Yn,$n=_t;if(xe!==null&&(Yn=A.get(xe),$n=Lt,$n.setIndex(Yn)),et.isMesh)rt.wireframe===!0?(se.setLineWidth(rt.wireframeLinewidth*An()),$n.setMode(G.LINES)):$n.setMode(G.TRIANGLES);else if(et.isLine){let Ii=rt.linewidth;Ii===void 0&&(Ii=1),se.setLineWidth(Ii*An()),et.isLineSegments?$n.setMode(G.LINES):et.isLineLoop?$n.setMode(G.LINE_LOOP):$n.setMode(G.LINE_STRIP)}else et.isPoints?$n.setMode(G.POINTS):et.isSprite&&$n.setMode(G.TRIANGLES);if(et.isBatchedMesh)if(dn.get("WEBGL_multi_draw"))$n.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Ii=et._multiDrawStarts,Fe=et._multiDrawCounts,Bi=et._multiDrawCount,jt=xe?A.get(xe).bytesPerElement:1,vi=ze.get(rt).currentProgram.getUniforms();for(let an=0;an<Bi;an++)vi.setValue(G,"_gl_DrawID",an),$n.render(Ii[an]/jt,Fe[an])}else if(et.isInstancedMesh)$n.renderInstances(Le,In,et.count);else if(ut.isInstancedBufferGeometry){let Ii=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Fe=Math.min(ut.instanceCount,Ii);$n.renderInstances(Le,In,Fe)}else $n.render(Le,In)};function gc(R,O,ut,rt){N!==null&&R.isNodeMaterial&&N.setObject(rt,R),$t===!0&&bt.setState(R,ut,!1),R.transparent===!0&&R.side===hn&&R.forceSinglePass===!1?(R.side=ki,R.needsUpdate=!0,fs(R,O,rt),R.side=oa,R.needsUpdate=!0,fs(R,O,rt),R.side=hn):fs(R,O,rt)}this.compile=function(R,O,ut=null){ut===null&&(ut=R),N!==null&&N.renderStart(R,O,ut),w=St.get(ut),w.init(O),E.push(w),ut.traverseVisible(function(et){et.isLight&&et.layers.test(O.layers)&&(w.pushLight(et),et.castShadow&&w.pushShadow(et))}),R!==ut&&R.traverseVisible(function(et){et.isLight&&et.layers.test(O.layers)&&(w.pushLight(et),et.castShadow&&w.pushShadow(et))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Se=this.localClippingEnabled,$t=bt.init(this.clippingPlanes,Se),$t===!0&&bt.setGlobalState(this.clippingPlanes,O),N!==null&&ae.render(w.state.shadowsArray,ut,O);let rt=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let ee=et.material;if(ee)if(Array.isArray(ee))for(let Te=0;Te<ee.length;Te++){let Qt=ee[Te];gc(Qt,ut,O,et),rt.add(Qt)}else gc(ee,ut,O,et),rt.add(ee)}),w=E.pop(),N!==null&&N.renderEnd(),rt},this.compileAsync=function(R,O,ut=null){let rt=this.compile(R,O,ut);return new Promise(et=>{function ee(){if(rt.forEach(function(Te){let xe=ze.get(Te).currentProgram;(xe===void 0||xe.isReady())&&rt.delete(Te)}),rt.size===0){et(R);return}setTimeout(ee,10)}dn.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let yr=null;function Va(R){yr&&yr(R)}function Zo(){is.stop()}function ti(){is.start()}let is=new um;is.setAnimationLoop(Va),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(R){yr=R,zt.setAnimationLoop(R),R===null?is.stop():is.start()},zt.addEventListener("sessionstart",Zo),zt.addEventListener("sessionend",ti),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){tn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(R,O);let ut=zt.enabled===!0&&zt.isPresenting===!0,rt=C!==null&&(yt===null||ut)&&C.begin(T,yt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(O),O=zt.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,O,yt),w=St.get(R,E.length),w.init(O),w.state.textureUnits=Xe.getTextureUnits(),E.push(w),pe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Jt.setFromArrayCamera(O):Pt.setFromProjectionMatrix(pe,Is,O.reversedDepth),Se=this.localClippingEnabled,$t=bt.init(this.clippingPlanes,Se),b=re.get(R,M.length),b.init(),M.push(b),this.info.render.frame++,zt.enabled===!0&&zt.isPresenting===!0){let Te=T.xr.getDepthSensingMesh();Te!==null&&xc(Te,O,-1/0,T.sortObjects)}xc(R,O,0,T.sortObjects),b.finish(),N!==null&&N.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(He,Ie),_n=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,_n&&be.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),$t===!0&&bt.beginShadows();let et=w.state.shadowsArray;if(ae.render(et,R,O),$t===!0&&bt.endShadows(),(rt&&C.hasRenderPass())===!1){let Te=b.opaque,Qt=b.transmissive;if(w.setupLights(),O.isArrayCamera){let xe=O.cameras;if(Qt.length>0)for(let Re=0,en=xe.length;Re<en;Re++){let Rn=xe[Re];_c(Te,Qt,R,Rn)}_n&&be.render(R);for(let Re=0,en=xe.length;Re<en;Re++){let Rn=xe[Re];Es(b,R,Rn,Rn.viewport)}}else Qt.length>0&&_c(Te,Qt,R,O),_n&&be.render(R),Es(b,R,O)}yt!==null&&$===0&&(Xe.updateMultisampleRenderTarget(yt),Xe.updateRenderTargetMipmap(yt)),rt&&C.end(T),R.isScene===!0&&R.onAfterRender(T,R,O),he.resetDefaultState(),mt=-1,Ct=null,E.pop(),E.length>0?(w=E[E.length-1],Xe.setTextureUnits(w.state.textureUnits),$t===!0&&bt.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,N!==null&&N.renderEnd()};function xc(R,O,ut,rt){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)ut=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Te=O.isArrayCamera?Jt:Pt;if(!R.frustumCulled||R.intersectsFrustum(Te)){rt&&Ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pe);let Qt=Bt.update(R),xe=R.material;xe.visible&&b.push(R,Qt,xe,ut,Ue.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let Te=O.isArrayCamera?Jt:Pt;if(!R.frustumCulled||R.intersectsFrustum(Te)){let Qt=Bt.update(R),xe=R.material;if(rt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ue.copy(R.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),Ue.copy(Qt.boundingSphere.center)),Ue.applyMatrix4(R.matrixWorld).applyMatrix4(pe)),Array.isArray(xe)){let Re=Qt.groups;for(let en=0,Rn=Re.length;en<Rn;en++){let Le=Re[en],gn=xe[Le.materialIndex];gn&&gn.visible&&b.push(R,Qt,gn,ut,Ue.z,Le,O)}}else xe.visible&&b.push(R,Qt,xe,ut,Ue.z,null,O)}}}let ee=R.children;for(let Te=0,Qt=ee.length;Te<Qt;Te++)xc(ee[Te],O,ut,rt)}function Es(R,O,ut,rt){let{opaque:et,transmissive:ee,transparent:Te}=R;w.setupLightsView(ut),$t===!0&&bt.setGlobalState(T.clippingPlanes,ut),rt&&se.viewport(Wt.copy(rt)),et.length>0&&Wa(et,O,ut),ee.length>0&&Wa(ee,O,ut),Te.length>0&&Wa(Te,O,ut),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function _c(R,O,ut,rt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[rt.id]===void 0){let Le=dn.has("EXT_color_buffer_half_float")||dn.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[rt.id]=new gs(1,1,{generateMipmaps:!0,type:Le?Zs:ls,minFilter:Ia,samples:Math.max(4,zn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dn.workingColorSpace})}let ee=w.state.transmissionRenderTarget[rt.id],Te=rt.viewport||Wt;ee.setSize(Te.z*T.transmissionResolutionScale,Te.w*T.transmissionResolutionScale);let Qt=T.getRenderTarget(),xe=T.getActiveCubeFace(),Re=T.getActiveMipmapLevel();T.setRenderTarget(ee),T.getClearColor(vt),de=T.getClearAlpha(),de<1&&T.setClearColor(16777215,.5),T.clear(),_n&&be.render(ut);let en=T.toneMapping;T.toneMapping=cr;let Rn=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),w.setupLightsView(rt),$t===!0&&bt.setGlobalState(T.clippingPlanes,rt),Wa(R,ut,rt),Xe.updateMultisampleRenderTarget(ee),Xe.updateRenderTargetMipmap(ee),dn.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let gn=0,In=O.length;gn<In;gn++){let Yn=O[gn],{object:$n,geometry:Ii,material:Fe,group:Bi}=Yn;if(Fe.side===hn&&$n.layers.test(rt.layers)){let jt=Fe.side;Fe.side=ki,Fe.needsUpdate=!0,Jo($n,ut,rt,Ii,Fe,Bi),Fe.side=jt,Fe.needsUpdate=!0,Le=!0}}Le===!0&&(Xe.updateMultisampleRenderTarget(ee),Xe.updateRenderTargetMipmap(ee))}T.setRenderTarget(Qt,xe,Re),T.setClearColor(vt,de),Rn!==void 0&&(rt.viewport=Rn),T.toneMapping=en}function Wa(R,O,ut){let rt=O.isScene===!0?O.overrideMaterial:null;for(let et=0,ee=R.length;et<ee;et++){let Te=R[et],{object:Qt,geometry:xe,group:Re}=Te,en=Te.material;en.allowOverride===!0&&rt!==null&&(en=rt),Qt.layers.test(ut.layers)&&Jo(Qt,O,ut,xe,en,Re)}}function Jo(R,O,ut,rt,et,ee){N!==null&&et.isNodeMaterial&&N.setObject(R,et),R.onBeforeRender(T,O,ut,rt,et,ee),R.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(T,O,ut,rt,R,ee),et.transparent===!0&&et.side===hn&&et.forceSinglePass===!1?(et.side=ki,et.needsUpdate=!0,T.renderBufferDirect(ut,O,rt,et,R,ee),et.side=oa,et.needsUpdate=!0,T.renderBufferDirect(ut,O,rt,et,R,ee),et.side=hn):T.renderBufferDirect(ut,O,rt,et,R,ee),R.onAfterRender(T,O,ut,rt,et,ee)}function Ui(R){let O=0;for(let ut of R)ut.texture!==null&&O++;return O}function fs(R,O,ut){O.isScene!==!0&&(O=pn);let rt=ze.get(R),et=w.state.lights,ee=w.state.shadowsArray,Te=et.state.version,Qt=Et.getParameters(R,et.state,ee,O,ut,w.state.lightProbeGridArray),xe=Et.getProgramCacheKey(Qt),Re=rt.programs;rt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,rt.fog=O.fog;let en=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;rt.envMap=F.get(R.envMap||rt.environment,en),rt.envMapRotation=rt.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Re===void 0&&(R.addEventListener("dispose",mn),Re=new Map,rt.programs=Re,rt.programVariants=new Map);let Rn=Re.get(xe);if(Rn!==void 0){if(rt.currentProgram===Rn&&rt.lightsStateVersion===Te)return Js(R,Qt),Rn}else Qt.uniforms=Et.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,ut,Qt),R.onBeforeCompile(Qt,T),Rn=Et.acquireProgram(Qt,xe),Re.set(xe,Rn),rt.uniforms=Qt.uniforms;let Le=rt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Le.clippingPlanes=bt.uniform),Js(R,Qt),rt.needsLights=Gr(R),rt.lightsStateVersion=Te,rt.needsLights&&(Le.ambientLightColor.value=et.state.ambient,Le.sunLights.value=et.state.sun,Le.sunLightShadows.value=et.state.sunShadow,Le.directionalLights.value=et.state.directional,Le.directionalLightShadows.value=et.state.directionalShadow,Le.spotLights.value=et.state.spot,Le.spotLightShadows.value=et.state.spotShadow,Le.rectAreaLights.value=et.state.rectArea,Le.ltc_1.value=et.state.rectAreaLTC1,Le.ltc_2.value=et.state.rectAreaLTC2,Le.pointLights.value=et.state.point,Le.pointLightShadows.value=et.state.pointShadow,Le.hemisphereLights.value=et.state.hemi,Le.sunShadowMatrix.value=et.state.sunShadowMatrix,Le.sunShadowCascade.value=et.state.sunShadowCascade,Le.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Le.spotLightMatrix.value=et.state.spotLightMatrix,Le.spotLightMap.value=et.state.spotLightMap,Le.pointShadowMatrix.value=et.state.pointShadowMatrix),rt.numLightProbeGrids=Ui(w.state.lightProbeGridArray),rt.currentProgram=Rn,rt.uniformsList=null,Rn}function vr(R,O,ut,rt,et){let ee=ze.get(R),Te=ee.currentProgram.id+","+rt+","+et,Qt=ee.programVariants.get(Te);return Qt===void 0?(Qt=fs(R,O,ut),ee.programVariants.set(Te,Qt)):(ee.currentProgram=Qt,ee.uniformsList=null,ee.outputColorSpace=rt,ee.toneMapping=et),Qt}function Sr(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=Lo.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Js(R,O){let ut=ze.get(R);ut.outputColorSpace=O.outputColorSpace,ut.batching=O.batching,ut.batchingColor=O.batchingColor,ut.instancing=O.instancing,ut.instancingColor=O.instancingColor,ut.instancingMorph=O.instancingMorph,ut.skinning=O.skinning,ut.morphTargets=O.morphTargets,ut.morphNormals=O.morphNormals,ut.morphColors=O.morphColors,ut.morphTargetsCount=O.morphTargetsCount,ut.numClippingPlanes=O.numClippingPlanes,ut.numIntersection=O.numClipIntersection,ut.vertexAlphas=O.vertexAlphas,ut.vertexTangents=O.vertexTangents,ut.toneMapping=O.toneMapping}function pa(R,O,ut,rt,et){O.isScene!==!0&&(O=pn),Xe.resetTextureUnits();let ee=O.fog,Te=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?O.environment:null,Qt=yt===null?T.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Dn.workingColorSpace,xe=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Re=F.get(rt.envMap||Te,xe),en=rt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Rn=!!ut.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Le=!!ut.morphAttributes.position,gn=!!ut.morphAttributes.normal,In=!!ut.morphAttributes.color,Yn=cr;rt.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Yn=T.toneMapping);let $n=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Ii=$n!==void 0?$n.length:0,Fe=ze.get(rt),Bi=w.state.lights;if($t===!0&&(Se===!0||R!==Ct)){let ei=R===Ct&&rt.id===mt;bt.setState(rt,R,ei)}let jt=!1,vi=!1;rt.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Bi.state.version||et.isBatchedMesh&&Fe.batching===!1||!et.isBatchedMesh&&Fe.batching===!0||et.isBatchedMesh&&Fe.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Fe.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Fe.instancing===!1||!et.isInstancedMesh&&Fe.instancing===!0||et.isSkinnedMesh&&Fe.skinning===!1||!et.isSkinnedMesh&&Fe.skinning===!0||et.isInstancedMesh&&Fe.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Fe.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Fe.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Fe.instancingMorph===!1&&et.morphTexture!==null||Fe.envMap!==Re||rt.fog===!0&&Fe.fog!==ee||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==bt.numPlanes||Fe.numIntersection!==bt.numIntersection)||Fe.vertexAlphas!==en||Fe.vertexTangents!==Rn||Fe.morphTargets!==Le||Fe.morphNormals!==gn||Fe.morphColors!==In||Fe.morphTargetsCount!==Ii||Fe.numLightProbeGrids!==Ui(w.state.lightProbeGridArray)?jt=!0:(Fe.outputColorSpace!==Qt||Fe.toneMapping!==Yn)&&(vi=!0):(jt=!0,Fe.__version=rt.version);let an=Fe.currentProgram;(jt===!0||vi===!0)&&(an=vi===!0?vr(rt,O,et,Qt,Yn):fs(rt,O,et),N&&rt.isNodeMaterial&&N.onUpdateProgram(rt,an,Fe));let Vr=!1,$i=!1,$s=!1,Fn=an.getUniforms(),xi=Fe.uniforms;if(se.useProgram(an.program)&&(Vr=!0,$i=!0,$s=!0),rt.id!==mt&&(mt=rt.id,$i=!0),Vr||Ct!==R){se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Fn.setValue(G,"projectionMatrix",R.projectionMatrix),Fn.setValue(G,"viewMatrix",R.matrixWorldInverse);let _i=Fn.map.cameraPosition;_i!==void 0&&_i.setValue(G,Je.setFromMatrixPosition(R.matrixWorld)),zn.logarithmicDepthBuffer&&Fn.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Fn.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),Ct!==R&&(Ct=R,$i=!0,$s=!0)}if(Fe.needsLights&&(Bi.state.sunShadowMap.length>0&&Fn.setValue(G,"sunShadowMap",Bi.state.sunShadowMap,Xe),Bi.state.directionalShadowMap.length>0&&Fn.setValue(G,"directionalShadowMap",Bi.state.directionalShadowMap,Xe),Bi.state.spotShadowMap.length>0&&Fn.setValue(G,"spotShadowMap",Bi.state.spotShadowMap,Xe),Bi.state.pointShadowMap.length>0&&Fn.setValue(G,"pointShadowMap",Bi.state.pointShadowMap,Xe)),et.isSkinnedMesh){Fn.setOptional(G,et,"bindMatrix"),Fn.setOptional(G,et,"bindMatrixInverse");let ei=et.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),Fn.setValue(G,"boneTexture",ei.boneTexture,Xe))}et.isBatchedMesh&&(Fn.setOptional(G,et,"batchingTexture"),Fn.setValue(G,"batchingTexture",et._matricesTexture,Xe),Fn.setOptional(G,et,"batchingIdTexture"),Fn.setValue(G,"batchingIdTexture",et._indirectTexture,Xe),Fn.setOptional(G,et,"batchingColorTexture"),et._colorsTexture!==null&&Fn.setValue(G,"batchingColorTexture",et._colorsTexture,Xe));let Oi=ut.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&B.update(et,ut,an),($i||Fe.receiveShadow!==et.receiveShadow)&&(Fe.receiveShadow=et.receiveShadow,Fn.setValue(G,"receiveShadow",et.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&O.environment!==null&&(xi.envMapIntensity.value=O.environmentIntensity),xi.dfgLUT!==void 0&&(xi.dfgLUT.value=Pv()),$i){if(Fn.setValue(G,"toneMappingExposure",T.toneMappingExposure),Fe.needsLights&&br(xi,$s),ee&&rt.fog===!0&&qt.refreshFogUniforms(xi,ee),qt.refreshMaterialUniforms(xi,rt,oe,Ge,w.state.transmissionRenderTarget[R.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let ei=v,_i=0;for(let Ts of w.state.lightProbeGridArray)Ts.texture!==null&&(ei.textures[_i]=Ts.texture,ei.min[_i]=Ts.boundingBox.min,ei.max[_i]=Ts.boundingBox.max,ei.resolution[_i]=Ts.resolution,ei.intensity[_i]=Ts.intensity,_i++);for(let Ts in ei)ei[Ts].length=_i;xi.probesSH.value=ei.textures,xi.probesMin.value=ei.min,xi.probesMax.value=ei.max,xi.probesResolution.value=ei.resolution,xi.probesIntensity.value=ei.intensity}Lo.upload(G,Sr(Fe),xi,Xe)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Lo.upload(G,Sr(Fe),xi,Xe),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Fn.setValue(G,"center",et.center),Fn.setValue(G,"modelViewMatrix",et.modelViewMatrix),Fn.setValue(G,"normalMatrix",et.normalMatrix),Fn.setValue(G,"modelMatrix",et.matrixWorld),rt.uniformsGroups!==void 0){let ei=rt.uniformsGroups;for(let _i=0,Ts=ei.length;_i<Ts;_i++){let $o=ei[_i];ue.update($o,an),ue.bind($o,an)}}return an}function br(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Gr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return yt},this.setRenderTargetTextures=function(R,O,ut){let rt=ze.get(R);rt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ze.get(R.texture).__webglTexture=O,ze.get(R.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ut,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let ut=ze.get(R);ut.__webglFramebuffer=O,ut.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,ut=0){yt=R,ht=O,$=ut;let rt=null,et=!1,ee=!1;if(R){let Qt=ze.get(R);if(Qt.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(G.FRAMEBUFFER,Qt.__webglFramebuffer),Wt.copy(R.viewport),ge.copy(R.scissor),qe=R.scissorTest,se.viewport(Wt),se.scissor(ge),se.setScissorTest(qe),mt=-1;return}else if(Qt.__webglFramebuffer===void 0)Xe.setupRenderTarget(R);else if(Qt.__hasExternalTextures)Xe.rebindTextures(R,ze.get(R.texture).__webglTexture,ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let en=R.depthTexture;if(Qt.__boundDepthTexture!==en){if(en!==null&&ze.has(en)&&(R.width!==en.image.width||R.height!==en.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(R)}}let xe=R.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ee=!0);let Re=ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Re[O])?rt=Re[O][ut]:rt=Re[O],et=!0):R.samples>0&&Xe.useMultisampledRTT(R)===!1?rt=ze.get(R).__webglMultisampledFramebuffer:Array.isArray(Re)?rt=Re[ut]:rt=Re,Wt.copy(R.viewport),ge.copy(R.scissor),qe=R.scissorTest}else Wt.copy(fe).multiplyScalar(oe).round(),ge.copy(un).multiplyScalar(oe).round(),qe=bn;if(ut!==0&&(rt=D),se.bindFramebuffer(G.FRAMEBUFFER,rt)&&se.drawBuffers(R,rt),se.viewport(Wt),se.scissor(ge),se.setScissorTest(qe),et){let Qt=ze.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,Qt.__webglTexture,ut)}else if(ee){let Qt=O;for(let xe=0;xe<R.textures.length;xe++){let Re=ze.get(R.textures[xe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+xe,Re.__webglTexture,ut,Qt)}}else if(R!==null&&ut!==0){let Qt=ze.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Qt.__webglTexture,ut)}mt=-1};function ws(R){let O=ze.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=zn.textureFormatReadable(R.format),O.__typeReadable=zn.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,ut,rt,et,ee,Te,Qt=0){if(!(R&&R.isWebGLRenderTarget)){tn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te]),Array.isArray(xe)&&(xe=xe[0]),xe){let Re=se.getBoundFramebuffer(G.READ_FRAMEBUFFER);se.bindFramebuffer(G.READ_FRAMEBUFFER,xe);try{let en=R.textures[Qt],Rn=en.format,Le=en.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Qt);let gn=ws(en);if(gn.__formatReadable===!1){tn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gn.__typeReadable===!1){tn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-rt&&ut>=0&&ut<=R.height-et&&G.readPixels(O,ut,rt,et,Kt.convert(Rn),Kt.convert(Le),ee)}finally{se.bindFramebuffer(G.READ_FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(R,O,ut,rt,et,ee,Te,Qt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te]),Array.isArray(xe)&&(xe=xe[0]),xe)if(O>=0&&O<=R.width-rt&&ut>=0&&ut<=R.height-et){let Re=se.getBoundFramebuffer(G.READ_FRAMEBUFFER);se.bindFramebuffer(G.READ_FRAMEBUFFER,xe);let en=R.textures[Qt],Rn=en.format,Le=en.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Qt);let gn=ws(en);if(gn.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gn.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let In=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,In),G.bufferData(G.PIXEL_PACK_BUFFER,ee.byteLength,G.STREAM_READ),G.readPixels(O,ut,rt,et,Kt.convert(Rn),Kt.convert(Le),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(G.READ_FRAMEBUFFER,Re);let Yn=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ip(G,Yn,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,In),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ee),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(In),G.deleteSync(Yn),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,ut=0){let rt=Math.pow(2,-ut),et=Math.floor(R.image.width*rt),ee=Math.floor(R.image.height*rt),Te=O!==null?O.x:0,Qt=O!==null?O.y:0;Xe.setTexture2D(R,0),se.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,ut,0,0,Te,Qt,et,ee),se.unbindTexture()},this.copyTextureToTexture=function(R,O,ut=null,rt=null,et=0,ee=0){let Te,Qt,xe,Re,en,Rn,Le,gn,In,Yn=R.isCompressedTexture?R.mipmaps[ee]:R.image;if(ut!==null)Te=ut.max.x-ut.min.x,Qt=ut.max.y-ut.min.y,xe=ut.isBox3?ut.max.z-ut.min.z:1,Re=ut.min.x,en=ut.min.y,Rn=ut.isBox3?ut.min.z:0;else{let Fn=Math.pow(2,-et);Te=Math.floor(R.width*Fn),Qt=Math.floor(R.height*Fn),R.isDataArrayTexture?xe=Yn.depth:R.isData3DTexture?xe=Math.floor(Yn.depth*Fn):xe=1,Re=0,en=0,Rn=0}rt!==null?(Le=rt.x,gn=rt.y,In=rt.z):(Le=0,gn=0,In=0);let $n=Kt.convert(O.format),Ii=Kt.convert(O.type),Fe;O.isData3DTexture?(Xe.setTexture3D(O,0),Fe=G.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xe.setTexture2DArray(O,0),Fe=G.TEXTURE_2D_ARRAY):(Xe.setTexture2D(O,0),Fe=G.TEXTURE_2D),se.activeTexture(G.TEXTURE0),se.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,O.flipY),se.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),se.pixelStorei(G.UNPACK_ALIGNMENT,O.unpackAlignment);let Bi=se.getParameter(G.UNPACK_ROW_LENGTH),jt=se.getParameter(G.UNPACK_IMAGE_HEIGHT),vi=se.getParameter(G.UNPACK_SKIP_PIXELS),an=se.getParameter(G.UNPACK_SKIP_ROWS),Vr=se.getParameter(G.UNPACK_SKIP_IMAGES);se.pixelStorei(G.UNPACK_ROW_LENGTH,Yn.width),se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Yn.height),se.pixelStorei(G.UNPACK_SKIP_PIXELS,Re),se.pixelStorei(G.UNPACK_SKIP_ROWS,en),se.pixelStorei(G.UNPACK_SKIP_IMAGES,Rn);let $i=R.isDataArrayTexture||R.isData3DTexture,$s=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let Fn=ze.get(R),xi=ze.get(O),Oi=ze.get(Fn.__renderTarget),ei=ze.get(xi.__renderTarget);se.bindFramebuffer(G.READ_FRAMEBUFFER,Oi.__webglFramebuffer),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let _i=0;_i<xe;_i++)$i&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(R).__webglTexture,et,Rn+_i),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(O).__webglTexture,ee,In+_i)),G.blitFramebuffer(Re,en,Re+Te,en+Qt,Le,gn,Le+Te,gn+Qt,G.DEPTH_BUFFER_BIT,G.NEAREST);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||ze.has(R)){let Fn=ze.get(R),xi=ze.get(O);se.bindFramebuffer(G.READ_FRAMEBUFFER,k),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,nt);for(let Oi=0;Oi<xe;Oi++)$i?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Fn.__webglTexture,et,Rn+Oi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Fn.__webglTexture,et),$s?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xi.__webglTexture,ee,In+Oi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,xi.__webglTexture,ee),et!==0?G.blitFramebuffer(Re,en,Re+Te,en+Qt,Le,gn,Le+Te,gn+Qt,G.COLOR_BUFFER_BIT,G.NEAREST):$s?G.copyTexSubImage3D(Fe,ee,Le,gn,In+Oi,Re,en,Te,Qt):G.copyTexSubImage2D(Fe,ee,Le,gn,Re,en,Te,Qt);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else $s?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Fe,ee,Le,gn,In,Te,Qt,xe,$n,Ii,Yn.data):O.isCompressedArrayTexture?G.compressedTexSubImage3D(Fe,ee,Le,gn,In,Yn.width,Yn.height,xe,$n,Yn.data):G.texSubImage3D(Fe,ee,Le,gn,In,Te,Qt,xe,$n,Ii,Yn):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ee,Le,gn,Te,Qt,$n,Ii,Yn.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ee,Le,gn,Yn.width,Yn.height,$n,Yn.data):G.texSubImage2D(G.TEXTURE_2D,ee,Le,gn,Te,Qt,$n,Ii,Yn);se.pixelStorei(G.UNPACK_ROW_LENGTH,Bi),se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,jt),se.pixelStorei(G.UNPACK_SKIP_PIXELS,vi),se.pixelStorei(G.UNPACK_SKIP_ROWS,an),se.pixelStorei(G.UNPACK_SKIP_IMAGES,Vr),ee===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&G.generateMipmap(Fe),se.unbindTexture()},this.initRenderTarget=function(R){ze.get(R).__webglFramebuffer===void 0&&Xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Xe.setTextureCube(R,0):R.isData3DTexture?Xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Xe.setTexture2DArray(R,0):Xe.setTexture2D(R,0),se.unbindTexture()},this.resetState=function(){ht=0,$=0,yt=null,se.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Dn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Dn._getUnpackColorSpace()}};var Lu=class extends ba{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new os;t.deleteAttribute("uv");let e=new Ni({side:ki}),n=new Ni,s=new Xl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new we(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Xs(t,n,6),o=new Li;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new we(t,Bo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new we(t,Bo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new we(t,Bo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new we(t,Bo(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let p=new we(t,Bo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new we(t,Bo(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Bo(i){return new Hl({color:0,emissive:16777215,emissiveIntensity:i})}var gt=(i,t,e)=>new z(i,t,e),Tn=Math.PI/180,U=(i,t,e)=>i+(t-i)*e,L=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),K=i=>(i=L(i),i*i*i*(i*(6*i-15)+10)),oi=1.42,Sm=i=>i?1.42:1.385,fr=.3,lc=.3,Fv=.196,Lv=.186,Dv=.33,Ht=(i,t,e,n=.15,s=.1,r=[.6,-.6,-.5])=>[...i,...t,...e,n,s,...r],Ba=Ht([.185,.6,.03],[.05,-1,.1],[-1,0,.1],.28,.05,[.5,0,-1]),Of={gr:0,bd:0,tc:0,ls:0,hc:0,wk:0,sb:0,hd:0,cs:0,kb:0,ln:0,as:1,tb:0,cp:0,dt:0,gm:0,mg:0,bx:0,by2:0,bz:0,cap:0,sp:0,cw:0,jy:0,jx:0,fs:0,hy:.643,hz:0,le:0,nk:2,hp:4,yw:0,rl:0,ft:0,ftl:0,fx:0,kw:0,ix:0,sm:.76,op:0,bw:0,bt:0,sq:0,ew:0,pu:0,sk:0,pf:0,b1:0,tu:0,tl:0,gx:0,mw:0,bk:0,ey:1,gz:0,R:Ba,L:Ba,lz:0,ly:0,rz:0,ry:0,by:0,rot:0},Zt=(i,t=Of)=>({...t,...i});function Nv(i){let t={op:0,sm:.2,bt:.25,hp:24,nk:8,gz:.5,ey:.34},e=Zt(t),n=Zt({...t,hp:6,nk:3,R:i?Ht([.15,.925,.1],[0,1,.12],[0,0,1],.05,.02,[.7,-1,-.2]):Ht([.215,1.105,.04],[-.1,1,0],[0,0,1],.05,.12,[1,-.7,-.2]),get L(){return this.R}}),s=Zt(i?{...t,R:Ht([.014,.862,.176],[-1,.1,-.02],[0,0,-1],.1,0,[.7,-1,-.1]),L:Ht([.06,.85,.14],[-1,.1,.03],[0,0,-1],.12,0,[.7,-1,-.1])}:{...t,R:Ht([.012,.702,.176],[-1,-.06,-.02],[0,0,-1],.3,0,[.8,-.7,-.5]),L:Ht([.06,.69,.138],[-1,-.04,.03],[0,0,-1],.12,0,[.8,-.7,-.5])}),r=Zt(i?{...t,hy:.612,hz:-.055,le:52,nk:56,hp:60,R:Ht([.085,.425,.135],[0,-1,.15],[0,-.1,-1],.12,0,[.4,.2,-1]),get L(){return this.R}}:{...t,hy:.64,hz:-.085,le:87,nk:88,hp:84,R:Ht([.098,.388,.146],[.06,-1,-.06],[-.05,.06,-1],.26,.6,[1,0,-.1]),get L(){return this.R}}),a=Zt({...t,hy:.355,hz:.385,le:10,ft:80,ftl:80,hp:28,R:Ht([.095,.335,.5],[-.05,-.5,1],[0,-1,-.3],.15,.05,[.8,0,-1]),get L(){return this.R}}),o=Zt({...t,hy:.345,hz:.345,le:78,nk:80,hp:78,ft:80,ftl:80,R:Ht([.165,.035,.735],[-.04,0,1],[0,-1,0],0,0,[1,.3,-.6]),get L(){return this.R}}),l=Zt(i?{...t,ey:.35,hy:.222,hz:.185,le:93,nk:122,hp:98,ft:80,ftl:80,R:Ht([.15,.033,.555],[-.03,0,1],[0,-1,0],0,0,[.35,-1,-.6]),get L(){return this.R}}:{...t,ey:.35,hy:.35,hz:.375,le:102,nk:128,hp:99,ft:80,ftl:80,R:Ht([.178,.035,.8],[-.05,0,1],[0,-1,0],0,0,[1,.45,-.5]),get L(){return this.R}}),c=Ht([.075,.196,.345],[-.06,-.16,1],[0,-1,-.12],.14,.03,[.8,-.3,-.7]),h=Zt(i?{...t,hy:.15,hz:.215,le:3,hp:30,ft:80,ftl:80,fx:-.17,kw:.02,R:Ht([.075,.178,.345],[-.04,-.14,1],[0,-1,-.12],.14,0,[.5,-.5,-.7]),get L(){return this.R}}:{...t,hy:.178,hz:.215,le:3,hp:30,ft:80,ftl:172,kw:.02,R:c,L:c}),d={...h,ix:1},p={...h,yw:-72,hp:14,ey:.8},m={...h,yw:72,hp:14,ey:.8},g=Zt({...t,hy:.46,hz:.2,le:26,ft:62,ftl:62,hp:36,R:Ht([.1,.4,.36],[0,-.7,.7],[0,-.7,-.7],.2,.05,[.8,0,-1]),get L(){return this.R}});return{stand:e,takbir:n,fold:s,ruku:r,kneel:a,hands:o,sujud:l,sit:h,shah:d,right:p,left:m,mid:g}}var pc={takbir:["Takbir","\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u0643\u0652\u0628\u064E\u0631\u064F"],fold:["Standing","\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E\u0643\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0643\u064E"],fat:["Al-Fatihah and a Surah","\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650 \u0631\u064E\u0628\u0650\u0651 \u0627\u0644\u0652\u0639\u064E\u0627\u0644\u064E\u0645\u0650\u064A\u0646\u064E"],ruku:["Ruku'","\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0631\u064E\u0628\u0650\u0651\u064A\u064E \u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u0650"],rise:["Rising","\u0633\u064E\u0645\u0650\u0639\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0644\u0650\u0645\u064E\u0646\u0652 \u062D\u064E\u0645\u0650\u062F\u064E\u0647\u064F"],down:["Going Down","\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u0643\u0652\u0628\u064E\u0631\u064F"],sujud:["Sujud","\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0631\u064E\u0628\u0650\u0651\u064A\u064E \u0627\u0644\u0652\u0623\u064E\u0639\u0652\u0644\u064E\u0649"],sit:["Sitting Between the Two","\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u0643\u0652\u0628\u064E\u0631\u064F"],sujud2:["Second Sujud","\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0631\u064E\u0628\u0650\u0651\u064A\u064E \u0627\u0644\u0652\u0623\u064E\u0639\u0652\u0644\u064E\u0649"],up:["Second Rak'ah","\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u0643\u0652\u0628\u064E\u0631\u064F"],tash:["Final Sitting","\u0627\u0644\u062A\u064E\u0651\u062D\u0650\u064A\u064E\u0651\u0627\u062A\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650"],shah:["The Shahadah","\u0623\u064E\u0634\u0652\u0647\u064E\u062F\u064F \u0623\u064E\u0646\u0652 \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F"],salr:["Salam to the Right","\u0627\u0644\u0633\u064E\u0651\u0644\u064E\u0627\u0645\u064F \u0639\u064E\u0644\u064E\u064A\u0652\u0643\u064F\u0645\u0652 \u0648\u064E\u0631\u064E\u062D\u0652\u0645\u064E\u0629\u064F \u0627\u0644\u0644\u064E\u0651\u0647\u0650"],sall:["Salam to the Left","\u0627\u0644\u0633\u064E\u0651\u0644\u064E\u0627\u0645\u064F \u0639\u064E\u0644\u064E\u064A\u0652\u0643\u064F\u0645\u0652 \u0648\u064E\u0631\u064E\u062D\u0652\u0645\u064E\u0629\u064F \u0627\u0644\u0644\u064E\u0651\u0647\u0650"]};function Vf(i){let t=Nv(i),e=[["mid",.75,0,"down"],["kneel",.65,.05],["hands",.65,.05]],n=[["hands",.6,0],["kneel",.55,0],["mid",.6,0]],s=[["stand",.01,.8,"fold0"],["takbir",.9,.7,"takbir"],["fold",.9,1.6,"fold"],["fold",.01,1.8,"fat"],["ruku",1.3,2,"ruku"],["stand",1.2,1,"rise"],...e,["sujud",.6,2,"sujud"],["hands",.55,0,"sit"],["sit",.75,1.1],["hands",.7,0,"sujud2"],["sujud",.55,1.9],...n.map((l,c)=>c?l:[...l,"up"]),["stand",.7,.15],["fold",.7,1.8,"fat"],["ruku",1.3,1.9,"ruku"],["stand",1.2,.9,"rise"],...e,["sujud",.6,1.8,"sujud"],["hands",.55,0,"sit"],["sit",.75,1],["hands",.7,0,"sujud2"],["sujud",.55,1.8],["hands",.55,0,"tash"],["sit",.75,1.8],["shah",.4,1.1,"shah"],["sit",.4,.8,"tash"],["right",.9,1.1,"salr"],["left",1.4,1.1,"sall"],["sit",.9,.8]],r=0,a="",o=[];for(let[l,c,h,d]of s)d&&(a=d),o.push({a:r,b:r+c,e:r+c+h,p:t[l],s:pc[a]?a:""}),r+=c+h;return{K:o,T:r}}var Uv=Object.keys(Of).filter(i=>typeof Of[i]=="number"),Ze=(i,t,e)=>{let n={};for(let s of Uv)n[s]=U(i[s],t[s],e);n.gm=Math.max(i.gm||0,t.gm||0);for(let s of["R","L"])n[s]=i[s].map((r,a)=>U(r,t[s][a],e));return n};function zm(i,t){let e=i.K,n=e.findIndex(l=>t<l.e);n<0&&(n=e.length-1);let s=e[n],r=e[Math.max(0,n-1)].p,a=K((t-s.a)/Math.max(.001,s.b-s.a)),o=Ze(r,s.p,a);return o.s=s.s,o}var xr=(i,t)=>Math.sin(i*t*Math.PI*2),Ua=(i,t=0,e=9)=>i<t||i>e?0:L(.3+.34*Math.sin(i*13)*Math.sin(i*5.3+1)+.22*Math.sin(i*8.1),0,.62),Ou=(i,t,e,n,s,r,a=0)=>{i=i-Math.floor(i);let o,l,c;if(i<n){let h=i/n;o=t*(1-2*h),c=h<.2?U(-r,0,K(h/.2)):h>.56?s*Math.pow(K((h-.56)/.44),1.1):0,l=0}else{let h=(i-n)/(1-n),d=h*h*(3-2*h);o=U(-t,t,U(h,d,.75)),c=U(s+a*Math.sin(Math.PI*L(h*1.6)),-r,K(L(h*1.12))),l=e*Math.pow(Math.sin(Math.PI*L(h)),.9)*(1-.25*h)}return c<0&&(l+=.131*Math.sin(-c*Tn)),[o,l,c]},bm=(i,t=1)=>Ht([.18-.012*i,.608+.02*Math.max(0,i)*t+.012*Math.abs(i),.03+.15*i*t],[.02-.1*i,-1,.18+.55*i],[-1,.05,.1+.25*i],.3+.1*Math.max(0,i),.03,[.42,0,-1]),Em=i=>Ht([.168-.04*Math.max(0,i),.78+.095*i,.11+.165*i],[-.22,.5+.35*i,.85-.25*i],[-1,.12,.05],.8,0,[.38,-.25,-1]),Wf={think:{T:4.5,f:i=>{let t=K(i/.7)*(1-K((i-3.8)/.6));return Ze(Zt({}),Zt({R:Ht([.03,1.035,.185],[-.2,.95,.05],[0,.1,-1],.95,.05,[.6,-1,-.1]),L:Ht([.02,.835,.165],[-1,.05,0],[0,0,-1],.2,0,[.8,-.8,-.4]),ix:.9,sm:.28,bw:.55,bt:-.25,hp:-3,rl:9,yw:14,gx:.55+.2*Math.sin(i*1.3),gz:-.45}),t)}},proud:{T:3.6,f:i=>{let t=K(i/.5)*(1-K((i-3)/.5));return Ze(Zt({}),Zt({R:Ht([.215,.665,.02],[-.9,-.25,.35],[-.2,.2,-1],.75,0,[1,-.1,-.5]),L:Ht([.215,.665,.02],[-.9,-.25,.35],[-.2,.2,-1],.75,0,[1,-.1,-.5]),sm:1,sq:.7,bw:.35,hp:-3,rl:4*Math.sin(i*2)}),t)}},kind:{T:4,f:i=>{let t=K(i/.6)*(1-K((i-3.3)/.6)),e=Ht([.175,.79,.215],[.25,.25,1],[-.25,1,-.1],.22,.12,[.8,-1,-.5]);return Ze(Zt({}),Zt({R:e,L:e,sm:.45,bw:.35,bt:.9,rl:7,hp:5,op:Ua(i,.6,2.8)*.7}),t)}},wow:{T:3,f:i=>{let t=K(i/.3)*(1-K((i-2.4)/.5)),e=Ht([.215,.93,.13],[.15,1,.1],[-.3,0,1],.08,.3,[1,-1,-.2]);return Ze(Zt({}),Zt({R:e,L:e,sm:.15,op:.85,bw:1,hp:-4,ey:1}),t)}},idle:{T:6,f:i=>{let t=xr(i,.28),e=K((i-1.6)/.4)*(1-K((i-3.1)/.4)),n=K((i-4)/.4)*(1-K((i-5.2)/.4));return Zt({by:t,yw:12*e-7*n,gx:.45*e-.3*n,rl:1.5*Math.sin(i*.7)-3*n,hp:3+xr(i,.28)*.6,sm:.86+.14*n,sq:.14+.35*n,bw:.14+.32*e,bt:.14})}},wave:{T:3.4,f:i=>{let t=K(i/.5)*(1-K((i-2.8)/.6)),e=Math.sin(i*8.6),n=Math.sin(i*8.6-.55),s=Ht([.318+.022*e,1.015+.006*Math.abs(e),.1],[.12+.42*n,1,.06],[.06*e,0,1],.06+.05*(1+n)*.5,.26,[1,-1,-.1]);return Ze(Zt({}),Zt({R:s,sm:.95,sq:.35,bw:.4,op:Ua(i,.4,1.9),hp:2,rl:-5+1.5*e,yw:-4,le:1,sb:-2}),t)}},salam:{T:3.2,f:i=>{let t=K(i/.6)*(1-K((i-2.5)/.7)),e=K((i-.5)/.4)*(1-K((i-1.5)/.5));return Ze(Zt({}),Zt({R:Ht([.045,.865,.155],[-1,.3,0],[0,0,-1],.12,.02,[.8,-1,0]),sm:.75,sq:.3,op:Ua(i,1.5,2.4)*.6,hp:4+16*e,le:7*e,nk:4+9*e,ey:1-.94*e,bt:.35*e}),t)}},clap:{T:3,f:i=>{let t=K(i/.35)*(1-K((i-2.4)/.6)),e=Math.pow(.5+.5*Math.cos(i*15),1.6),n=.016+.085*(1-e),s=Ht([n,.865,.205],[-.12,.75,.8],[-1,0,.05],.06,.05,[1,-.8,-.2]);return Ze(Zt({}),Zt({R:s,L:s,sm:1,sq:.75,bw:.3,op:.3+.22*Math.max(0,Math.sin(i*3.1)),hp:2,rl:3*Math.sin(i*4)}),t)}},dua:{T:5,f:i=>{let t=K(i/.9)*(1-K((i-4.2)/.8)),e=xr(i,.25),n=Ht([.062,.835+.004*e,.205],[-.1,.55,.75],[-.1,.75,-.55],.2,0,[.8,-1,-.2]);return Ze(Zt({}),Zt({R:n,L:n,sm:.22,bt:.85,hp:14,nk:8,ey:.05,gz:.2,op:.16*Math.max(0,xr(i,1.7))}),t)}},read:{T:6,prop:"book",f:i=>{let t=K(i/.7)*(1-K((i-5.3)/.7)),e=Math.sin(i*1.6),n=Ht([.146,.811,.19],[-.5,.47,.72],[.16,.84,-.52],.1,0,[1,-.9,-.35]),s=Ze(Zt({}),Zt({R:n,L:n,sm:.45,hp:24,nk:9,gz:.55,ey:.82,yw:7*e,bw:.25+.25*Math.sin(i*.9),op:.8*Ua(i,.8,5)}),t);return s.pk=t,s}},walk:{T:4.2,f:i=>{let t=i/1.05,e=2*Math.PI*t,n=Ou(t,.118,.05,.61,40,17),s=Ou(t+.5,.118,.05,.61,40,17),r=K(L(i/.45)),a=Math.sin(e+.35),o=Zt({wd:.02,hy:.636-.0115*Math.cos(2*e+.35),le:3.5,lz:n[0],ly:n[1],ftl:n[2],rz:s[0],ry:s[1],ft:s[2],L:bm(-Math.cos(e+.25)),R:bm(Math.cos(e+.25)),sm:.8,sq:.22,hp:3+1.2*Math.cos(2*e),yw:2.2*Math.sin(e),rl:-1.6*Math.cos(e),jx:.0095*a,sb:1.5*a});return r<1?Ze(Zt({}),o,r):o}},jump:{T:2.4,f:i=>{let t=i%1.2/1.2,e=i<2.3?1:0,n=t<.22?K(t/.22):t<.32?1-K((t-.22)/.1):t>.72?Math.sin((t-.72)/.28*Math.PI):0,s=t>.28&&t<.74?Math.sin((t-.28)/.46*Math.PI):0,r=K(L(s*1.5)),a=Ba,o=Ht([.22,1.13,.06],[.18,1,0],[0,0,1],.05,.3,[1,-.6,-.1]),l=a.map((c,h)=>U(c,o[h],r));return Zt({hy:.643-.1*n,le:10*n,R:l,L:l,sm:1,sq:.5*r,bw:.6*r,op:.55*r,ay:.15*s,ft:28*r,ftl:28*r,hp:4-8*r})}}},Bv={calm:{sm:.84,sq:.12,bw:.12,bt:.12},happy:{sm:1,sq:.5,bw:.35,op:.42},laugh:{sm:1,ey:0,hc:1,sq:1,bw:.6,op:.95,hp:-6},content:{sm:1,ey:0,hc:1,sq:.6,bw:.3,rl:4},shy:{sm:.85,bt:.55,gz:.6,gx:.35,yw:12,rl:9,ey:.66,ls:.35,hp:7,sq:.3},playful:{sm:.95,sk:.55,wk:1,b1:.7,sq:.35,op:.22,rl:-6},wink:{sm:1,wk:1,sq:.4,bw:.3,op:.3,rl:-5},grateful:{sm:.9,ey:.72,ls:.45,bt:.45,bw:.35,sq:.45,rl:5},moved:{sm:.45,ey:.6,ls:.75,bt:.85,bw:.3,gz:.25,hp:5},thinking:{sm:.15,sk:.75,b1:.9,bw:.1,gx:.75,gz:-.75,rl:6,yw:8},worried:{sm:-.4,bt:1,bw:.55,ls:.55,op:.12},sad:{sm:-.95,bt:1.05,bw:.3,ey:.7,ls:1,gz:.55,hp:13,pu:.12},unsure:{sm:-.35,sk:-.85,bt:.25,b1:1,rl:9,gx:-.35},surprised:{sm:0,pu:.6,op:.8,bw:1.15,ew:1.2,hp:-3},amazed:{sm:.75,op:1,bw:1.1,ew:1.1,hp:-6},ooh:{pu:1,op:.42,sm:0,bw:.85,ew:.5},firm:{sm:-.1,bt:-.8,bw:-.45,sq:.35,ey:.8,ls:-.55},cross:{sm:-.95,bt:-1.05,bw:-.85,sq:.45,ey:.72,ls:-1,pf:.18,hp:4},sleepy:{sm:.2,ey:.3,bw:.45,ls:.35,rl:11,hp:11},puffed:{pf:1,sm:-.05,pu:.35,bw:.55,ew:.3,ls:-.1},nervous:{sm:.9,op:.52,bt:.95,bw:.8,ew:.3,ls:.2},hopeful:{sm:1,op:.4,bt:1.05,bw:.6,ls:.35,hp:3},bliss:{sm:1,ey:0,hc:1,sq:.9,op:.38,bw:.55,bt:.45,rl:4},joy:{sm:1,op:1.22,bw:.9,sq:.45,hp:-6},smirk:{sm:.8,sk:1,bt:-.25,b1:.75,bd:.45,sq:.35,ey:.84,rl:5},cheeky:{sm:1,op:.14,bt:-.75,bw:-.25,sq:.55,ls:-.35},smug:{pu:.75,ey:.4,bt:.35,bw:.25,sm:.12,rl:7,hp:-3},disgust:{gr:.95,op:.4,sm:-.3,sk:-.85,bt:-.55,bd:.55,b1:.25,sq:.5,ey:.8,rl:-6},angry:{gr:1,op:.46,sm:-.75,bt:-1.15,bw:-.9,sq:.4,ey:.8,ls:-.9,hp:4},shocked:{op:.9,sm:-.6,pu:.12,bw:1.15,ew:1.25,bt:.2,hp:-3},scared:{op:1.42,sm:-.8,pu:.22,bw:1.3,ew:1.35,bt:.6,hp:-4},confused:{sm:-.38,sk:-.55,bt:.85,b1:.55,op:.07,rl:9}},Da=i=>({R:i,L:i}),Ov={stand:{},crossed:{R:Ht([-.075,.815,.18],[-1,.18,-.12],[0,0,-1],.25,0,[1,-.6,.1]),L:Ht([-.06,.78,.15],[-1,.1,-.2],[0,0,-1],.2,0,[1,-.6,.1])},hips:Da(Ht([.215,.665,.02],[-.9,-.25,.35],[-.2,.2,-1],.75,0,[1,-.1,-.5])),chin:{R:Ht([.052,1.045,.19],[-.2,.95,.05],[0,.1,-1],.95,.05,[.6,-1,-.1]),L:Ht([.02,.835,.165],[-1,.05,0],[0,0,-1],.2,0,[.8,-.8,-.4]),ix:.9},scratch:{R:Ht([.225,1.235,-.02],[-.55,.75,-.2],[-1,-.2,.1],.55,.1,[1,.1,-.2]),rl:-7},point:{L:Ht([.345,.93,.14],[1,.1,.18],[0,-1,.1],.35,.02,[.3,-1,-.4]),yw:22},show:{R:Ht([.235,.8,.225],[.65,.12,.8],[-.2,1,-.1],.12,.12,[.7,-1,-.4])},idea:{R:Ht([.195,1.045,.15],[-.05,1,.05],[0,0,1],.95,.02,[1,-1,-.2]),ix:1},shrug:Da(Ht([.3,.835,.155],[.85,.18,.45],[-.1,1,0],.12,.16,[.35,-1,-.5])),listen:{R:Ht([.235,1.12,.035],[-.25,.95,-.15],[-.7,0,.7],.35,.02,[1,-.4,-.1]),rl:-8,yw:8},far:{R:Ht([.17,1.3,.165],[-.95,.12,.25],[0,-1,.1],.1,0,[1,-.1,.1]),hp:-3},thumb:{R:Ht([.19,.885,.215],[-.75,0,.55],[-.55,0,-.8],1,0,[1,-1,-.3]),tu:1},hands:{R:Ht([.012,.735,.186],[-1,-.05,0],[0,0,-1],.3,0,[.8,-.6,-.4]),L:Ht([.06,.722,.148],[-1,-.04,.03],[0,0,-1],.15,0,[.8,-.6,-.4])},open:Da(Ht([.355,.9,.115],[1,.22,.25],[0,.45,1],.08,.22,[.3,-1,-.5])),heart:{R:Ht([.045,.865,.17],[-1,.3,0],[0,0,-1],.12,.02,[.8,-1,0])},adhan:{...Da(Ht([.232,1.13,.02],[-.45,.85,0],[-.8,0,.55],.55,.05,[1,.05,-.1])),hp:-5},dua:Da(Ht([.062,.835,.205],[-.1,.55,.75],[-.1,.75,-.55],.2,0,[.8,-1,-.2])),sitdown:{hy:.178,hz:.215,le:3,ft:80,ftl:172,kw:.02,...Da(Ht([.085,.215,.285],[-.06,-.2,1],[0,-1,-.12],.14,.03,[.8,-.3,-.7]))},miswak:{R:Ht([.128,1.085,.215],[-.72,.62,-.1],[-.15,-.1,-1],.92,0,[1,-1,-.2]),mw:1,op:.22},lips:{R:Ht([.09,1.098,.192],[-.1,1,-.05],[.05,.05,1],1,0,[1,-1,-.1]),L:Ht([.09,1.098,.192],[-.1,1,-.05],[.05,.05,1],1,0,[1,-1,-.1]),tu:1,tl:1},eyes:{R:Ht([.118,1.196,.186],[-.1,1,-.05],[.05,.05,1],1,0,[1,-1,-.1]),L:Ht([.118,1.196,.186],[-.1,1,-.05],[.05,.05,1],1,0,[1,-1,-.1]),tu:1,tl:1},bukhoor:{L:Ht([.03,.83,.215],[-.55,.15,.55],[0,1,0],.15,.05,[.9,-1,-.3]),R:Ht([.115,.99,.235],[-.55,.75,-.25],[-.35,-.25,-1],.15,.03,[1,-1,-.2]),bk:1},crouch:{hy:.36,hz:-.06,le:20,...Da(Ht([.11,.45,.24],[-.1,-.6,.7],[0,-.7,-.6],.2,.05,[.8,0,-1]))}},Ho=(i="stand",t="calm")=>{let e=Bv[t]||{},n=Ov[i]||{},s={...Zt({}),...n};for(let r in e)s[r]=["hp","rl","yw"].includes(r)?(s[r]||0)+e[r]:e[r];return s},wm=Ht([.235,.17,.11],[.1,-.3,1],[0,-1,-.3],.2,.06,[.7,-.05,-.9]),zv={hy:.135,hz:-.1,le:3,cs:1,kb:1,fs:-.106,rz:.115,lz:.07,R:wm,L:wm},Oo=(i={})=>Zt({...zv,sm:.7,...i}),Na=(i,t,e=Zt({}))=>{let n=Zt({hy:.36,hz:-.1,le:26,kb:.55,cs:.15,fs:-.03,R:Ht([.2,.36,.13],[.1,-.6,.7],[0,-1,-.2],.2,.05,[.8,0,-1]),L:Ht([.2,.36,.13],[.1,-.6,.7],[0,-1,-.2],.2,.05,[.8,0,-1]),hp:14,sm:.6});return i<.55?Ze(e,n,K(i/.55)):Ze(n,t,K((i-.55)/.45))},kv=Ht([.105,.4,.225],[-.88,.1,.38],[-.22,.36,-.9],.34,0,[1,-.7,-.4]),km=1.18,Hm=i=>{let t=(e,n)=>Math.sin(Math.PI*L((i-e)/(n-e)));return .05+.17*t(.02,.22)+.2*t(.24,.46)+.15*t(.48,.64)+.19*t(.66,.9)},Hv=Zt({hy:.6,ln:1,le:4,nk:8,hp:10,rz:.1,lz:.02,ry:.03,ly:0,kb:0,ey:0,sm:.55,R:Ht([.15,1.055,.085],[-.15,1,.1],[-1,0,-.05],.1,0,[.25,-.6,1]),L:Ht([.16,.62,.1],[-.1,-1,.35],[-1,0,-.1],.22,.03,[.8,.2,-.7]),cap:1,gm:3}),qf={sit:{T:7,f:i=>{let t=Math.min(L(i/1.1),L((7-i)/1.1));return Na(t,Oo({yw:10*Math.sin(i*.8),rl:3*Math.sin(i*1.1),hp:4,sq:.25,by:xr(i,.28)}))}},dhikr:{T:12,f:i=>{let t=Math.min(L(i/1.1),L((12-i)/1.1)),e=Na(t,Oo({R:kv,hp:16,nk:5,ey:.42+0*i,gz:.45,sm:.6,bt:.25,by:xr(i,.25),op:0})),n=K(L((t-.75)/.25));return e.tb=n,e.tc=Math.max(0,(i-1.2)/km),n>.9&&(e.op=Hm(e.tc%1)),e}},sitread:{T:9,prop:"book",f:i=>{let t=Math.min(L(i/1.1),L((9-i)/1.1)),e=Math.sin(i*1.3),n=Ht([.146,.303,.09],[-.5,.47,.72],[.16,.84,-.52],.1,0,[1,-.9,-.35]),s=Na(t,Oo({R:n,L:n,hp:24,nk:9,gz:.55,ey:.8,yw:6*e,sm:.5,op:.7*Ua(i,1.4,7.4)}));return s.pk=K(L((t-.7)/.3)),s}},sleep:{T:9,f:i=>{let t=L(i/1),e=K(L((i-1)/1.1)),n=K(L((i-7)/.9)),s=L((9-i)/1.1),r=Oo({gm:3,cap:1}),a;if(i<1)a=Na(t,r);else if(i<7.9){let o=e*(1-n);a=Ze(r,Hv,o),a.cs=U(1,0,K(L(o*1.6))),a.kb=U(1,0,K(L(o*1.3))),a.ey=1-K(L((i-1.7)/.6))*(1-n),a.by=xr(i,.22)*1.4,o>.98&&(a.rl=.5*Math.sin(i*1.4))}else a=Na(s,r);return a.gm=3,a.cap=i>.6&&i<8.4?1:0,a}},quls:{T:11,f:i=>{let t=Math.min(L(i/1.1),L((11-i)/1.1)),e=Ht([.05,.52,.15],[-.1,.85,.5],[-.22,.35,-.9],.22,0,[1,-1,-.3]),n=Ht([.09,.905,.07],[-.35,.35,-.86],[-.2,-.95,-.2],.12,.05,[1,.2,.1]),s=Ht([.072,.61,.165],[-.15,1,-.12],[-.05,0,-1],.08,.03,[1,-.6,.1]),r=Ht([.07,.33,.15],[-.35,.2,.9],[-.1,-.2,-1],.1,.03,[1,-.5,-.3]),a=(i-1.4)%2.7,o=i>1.4&&i<9.5,l=(h,d={})=>Oo({R:h,L:h,ey:.45,hp:12,sm:.6,...d}),c;return o?c=Wm(a,[[0,l(e)],[.55,l(e)],[1.05,l(n,{ey:.2,hp:6})],[1.55,l(s,{ey:.1,hp:6})],[2.1,l(r)],[2.7,l(e)]]):c=l(e),c=Na(t,c),o&&a<.5&&(c.pu=.9*Math.sin(a/.5*Math.PI),c.op=.15*c.pu,c.pf=.35*c.pu),c}},drink:{T:8,f:i=>{let t=Math.min(L(i/1.1),L((8-i)/1.1)),e=Ht([.105,.39,.12],[-.15,.2,1],[-1,0,.05],.5,0,[.9,-.9,-.3]),n=Ht([.044,.628,.104],[-.05,.22,1],[-1,0,.03],.5,0,[1,-.5,-.2]),s=K(L((i-1.8)/.7))*(1-K(L((i-5.2)/.7))),r=i>2.5&&i<5.2?1:0,a=r*Math.max(0,Math.sin((i-2.5)/2.7*Math.PI*3)),o=Na(t,Oo({R:Ze(Zt({R:e}),Zt({R:n}),s).R,hp:U(6,-6,s)-5*a,sm:U(.8,.1,s),pu:.35*s,op:.12*s,ey:U(1,.6,s),by:xr(i,.28)}));return o.cp=K(L((t-.75)/.2))*(1+.75*s*(.55+.45*a)),o}}},Cf=(i={})=>Zt({hy:.235,hz:-.075,le:60,nk:44,hp:30,gz:.4,R:Ht([.075,.095,.4],[-.1,-.75,.65],[0,-.6,-.8],.3,.05,[.8,.3,-.5]),L:Ht([.15,.25,.25],[-.05,-.5,.85],[0,-1,-.2],.2,.05,[.9,.1,-.5]),sm:.6,...i}),Gm={smile:{T:3.4,f:i=>{let t=K(i/.5)*(1-K((i-2.8)/.5));return Ze(Zt({}),Zt({R:Ht([.045,.865,.17],[-1,.3,0],[0,0,-1],.12,.02,[.8,-1,0]),sm:1,op:.3,sq:.55,bw:.35,rl:6*Math.sin(i*1.6),hp:3}),t)}},yawn:{T:4,f:i=>{let t=K(L((i-.3)/.6))*(1-K(L((i-3.1)/.6))),e=Ze(Zt({}),Zt({L:Ht([.075,1.09,.232],[-.8,.55,-.05],[-.05,0,-1],.06,0,[1,-.8,-.1]),hp:-6,nk:0}),t),n=K(L((i-.7)/.7))*(1-K(L((i-2.6)/.5)));return e.op=.75*n,e.sm=U(.62,-.05,n),e.pu=.25*n,e.ey=1-.95*n,e.bw=.6*n,e}},sneeze:{T:4.4,f:i=>{let t=K(L((i-.1)/.7)),e=K(L((i-1.05)/.16)),n=K(L((i-1.7)/.6)),s=K(L((i-3.8)/.5)),r=Zt({L:Ht([.03,1.05,.205],[-.95,.2,-.1],[0,.1,-1],.55,0,[1,-.4,.35]),hp:26,nk:14,le:9,ey:0,sm:0,pu:.4}),a=Zt({hp:-13,ey:.25,bw:.8,op:.45,sm:.1,L:Ht([.06,.9,.24],[-.8,.5,0],[0,.1,-1],.4,0,[1,-.7,.1])}),o=Zt({R:Ht([.045,.865,.17],[-1,.3,0],[0,0,-1],.12,.02,[.8,-1,0]),sm:.95,sq:.4,hp:2}),l=Ze(Zt({}),a,t);return l=Ze(l,r,e),l=Ze(l,o,n),n>.9&&(l.op=Ua(i,2.4,3.6)),Ze(l,Zt({}),s)}},attar:{T:5,f:i=>{let t=K(L(i/.7))*(1-K(L((i-4.3)/.6))),e=K(L((i-2.1)/.7)),n=.012*Math.sin(i*8),s=Zt({L:Ht([.04,.8,.215],[-.55,.15,.8],[-.1,1,-.15],.12,.05,[1,-1,-.3]),R:Ht([.012+n,.838,.235],[-1,-.05,.25],[0,-1,-.05],.28,0,[1,-.6,-.2]),hp:17,gz:.4,sm:.8}),r=Zt({R:Ht([.128,1.005+.01*Math.sin(i*6),.1],[-.45,.88,-.1],[-.9,-.1,-.3],.25,.02,[1,-.8,-.1]),L:Ba,hp:-3,rl:-9,ey:.35,sm:.95}),a=Ze(Zt({}),Ze(s,r,e),t);return a.gm=6,a}},path:{T:5.6,f:i=>{let t=K(L(i/.9)),e=K(L((i-1.35)/.9)),n=K(L((i-2.4)/.7)),s=K(L((i-3.5)/.5)),r=K(L((i-4.9)/.6)),a=Zt({R:Ht([.16,.8,.22],[-.2,.35,.9],[-.1,.9,-.35],.5,0,[1,-1,-.3]),hp:10,sm:.7}),o=Zt({R:Ht([.375,.56,.1],[.7,-.65,.25],[.1,-.7,.6],.15,.12,[.5,.1,-1]),yw:-34,hp:10,rl:-4,sm:.8}),l=Ze(Zt({}),Cf(),t);l=Ze(l,a,e),l=Ze(l,o,n),l=Ze(l,Zt({R:Ht([.045,.865,.17],[-1,.3,0],[0,0,-1],.12,.02,[.8,-1,0]),sm:1,op:.3,sq:.4}),s),l=Ze(l,Zt({}),r),l.gm=4,l.hd=i>1.05&&i<3.12?1:0;let c=L((i-3.12)/.45);return i<=1.05?(l.bx=-.085,l.by2=0,l.bz=.455):(l.bx=-.47-.18*c,l.by2=.5*(1-c*c),l.bz=.13),l}},plant:{T:7.4,f:i=>{let t=K(L(i/.5)),e=K(L((i-.7)/1)),n=K(L((i-2.1)/.5)),s=K(L((i-4.3)/1)),r=K(L((i-6.7)/.6)),a=Zt({R:Ht([.05,.8,.225],[-.3,.45,.85],[-.25,.85,-.45],.45,0,[1,-1,-.3]),L:Ht([.055,.775,.215],[-.4,.4,.8],[-.2,.9,-.4],.35,0,[1,-1,-.3]),hp:18,gz:.4,sm:.8}),o=.018*Math.sin(i*9)*(i>2.7&&i<4.2?1:0),l=Cf({R:Ht([.03,.12,.385],[-.1,-.7,.7],[-.5,-.5,-.6],.35,0,[.9,.3,-.5]),L:Ht([.03,.12,.385],[-.1,-.7,.7],[-.5,-.5,-.6],.35,0,[.9,.3,-.5])}),c=Cf({R:Ht([.095,.085+o,.37],[-.35,-.25,.9],[0,-1,-.1],.12,.05,[.9,.3,-.5]),L:Ht([.095,.085-o,.37],[-.35,-.25,.9],[0,-1,-.1],.12,.05,[.9,.3,-.5]),sm:.85}),h=Zt({...Ho("dua","content"),gx:0}),d=Ze(Zt({}),a,t);return d=Ze(d,l,e),d=Ze(d,c,n),d=Ze(d,h,s),d=Ze(d,Zt({}),r),d.gm=5,d.hd=i<2?1:0,d.bx=0,d.by2=0,d.bz=.475,d.tb=0,d.kg=1+.35*K(L((i-4.5)/1.8)),d}}},Vm={miswak:{T:5,f:i=>{let t=K(i/.7)*(1-K((i-4.3)/.65)),e=Ze(Zt({}),Ho("miswak","calm"),t),n=t>.95?1:0;return e.sm=U(.62,.95,t),e.op=.2*t,e.mx=.016*Math.sin(i*9)*n,e.R=[...e.R],e.R[0]+=.016*Math.sin(i*9)*n,e.yw=3*Math.sin(i*1.2)*t,e}},thumbs:{T:6,f:i=>{let t=K(i/.7),e=K((i-1.9)/.6),n=1-K((i-5.1)/.7),s=Ho("lips","calm"),r=Ho("eyes","content"),a=Ze(Zt({}),Ze(s,r,e),Math.min(t,n)),o=i>.8&&i<1.8?Math.sin((i-.8)*Math.PI):0;if(a.pu=.85*Math.max(0,o)+0,a.ey=1-K((i-.5)/.4)*n,a.sm=.45,a.bt=.4*Math.min(t,n),a.hp=4+5*Math.min(t,n),e>0){let l=.016*K((i-2.7)/.9)*(1-K((i-3.7)/.5))+.016*K((i-4.1)/.7);for(let c of["R","L"])a[c]=[...a[c]],a[c][0]+=l*n}return a}},bukhoor:{T:6,f:i=>{let t=K(i/.8)*(1-K((i-5.2)/.7)),e=Ze(Zt({}),Ho("bukhoor","content"),t),n=Math.sin(i*3.2)*t;return e.R=[...e.R],e.R[1]+=.03*n,e.R[2]-=.035*n,e.R[4]+=.25*n,e.ey=1-t*(1-K((i-3.6)/.4)*.8),e.hp=3+5*t,e.sm=.8,e}}},uc=Ht([.185,1.29,.02],[.12,1,0],[0,0,1],.05,.25,[1,-.4,-.1]),Tm=Ht([.24,.66,-.2],[.15,-.8,-.5],[-.6,0,.6],.3,.1,[.5,-.3,-1]),Am=Ht([.115,.4,.285],[-.55,-.35,.55],[-.2,-.2,-1],.55,.05,[.9,-.2,-.5]),Rm=Zt({hy:.5,hz:-.035,le:20,hp:-6,R:Tm,L:Tm,sm:.5,sq:.3}),Cm=Zt({hy:.643,R:uc,L:uc,sm:.9,op:.3,ft:30,ftl:30,hp:-6}),Pm=Zt({hy:.52,hz:-.03,le:30,nk:22,hp:20,ry:.24,ly:.24,rz:.11,lz:.11,R:Am,L:Am,sm:.8,sq:.3}),Nu=Zt({R:uc,L:uc,sm:1,op:.75,sq:.7,bw:.5,hp:-3}),Wm=(i,t)=>{let e=0;for(;e<t.length-2&&i>=t[e+1][0];)e++;let[n,s]=t[e],[r,a]=t[e+1];return Ze(s,a,K(L((i-n)/(r-n))))},qm={tasbih:{T:11.5,f:i=>{let t=K(i/.7)*(1-K((i-10.6)/.7)),e=Ze(Zt({}),Zt({R:Ht([.11,.8,.215],[-.88,.12,.38],[-.22,.34,-.9],.34,0,[1,-1,-.35]),hp:14,nk:6,gz:.45,ey:.56,sm:.6,bt:.2,ls:.25}),t);return e.tb=t,e.tc=Math.max(0,(i-.9)/km),e.by=xr(i,.25),t>.95&&(e.op=Hm(e.tc%1)),e}},adhan:{T:6,f:i=>{let t=K(i/.8)*(1-K((i-5.2)/.7)),e=K(L((i-2.4)/.6))*(1-K(L((i-3.4)/.5))),n=K(L((i-3.9)/.5))*(1-K(L((i-4.8)/.5))),s=Ht([.232,1.13,.02],[-.45,.85,0],[-.8,0,.55],.55,.05,[1,.05,-.1]),r=Ze(Zt({}),Zt({R:s,L:s,hp:-7,sm:.35,bw:.35}),t);return r.yw=(-34*e+34*n)*t,r.op=t*(.34+.22*Math.sin(i*2.1)+.1*Math.sin(i*7)),r}},date:{T:4.2,f:i=>{let t=K(i/.6),e=K(L((i-1.1)/.6)),n=K(L((i-1.95)/.5)),s=1-K(L((i-3.6)/.5)),r=Ht([.11,.8,.25],[-.45,.55,.75],[-.3,.1,-1],.55,0,[1,-1,-.3]),a=Ht([.112,1.075,.205],[-.72,.62,-.15],[-.15,-.1,-1],.62,0,[1,-1,-.2]),o=Ze(Zt({R:r}),Zt({R:a}),e*(1-n)),l=Ze(Zt({}),Zt({R:o.R,sm:.8,hp:4}),t*s);return l.dt=i>.35&&i<1.95?1:0,l.op=i>1.35&&i<1.95?.55*Math.sin((i-1.35)/.6*Math.PI):0,i>2.05&&i<3.6&&(l.op=.1*Math.abs(Math.sin(i*8)),l.pf=.25,l.sm=.9,l.sq=.4,l.ey=.7),l}}},Xf={flip:{T:2.9,f:i=>{let t=Wm(i,[[0,Zt({})],[.45,Rm],[.62,Cm],[.86,Pm],[1.16,Pm],[1.42,Zt({...Cm,hy:.62,ft:10,ftl:10})],[1.62,Zt({...Rm,R:Ba,L:Ba})],[1.95,Nu],[2.55,Nu],[2.9,Zt({})]]),e=L((i-.6)/.84);return t.jy=i>.6&&i<1.44?4*.6*e*(1-e):0,t.sp=-360*(e<=0||e>=1?0:e*e*(3-2*e)*.55+e*.45),t}},cart:{T:3.95,f:i=>Wv(i)},kick:{T:3,f:i=>{let t=K(i/.45)*(1-K((i-.62)/.16)),e=K((i-.62)/.16)*(1-K((i-.95)/.45)),n=K((i-1.5)/.4)*(1-K((i-2.5)/.4)),s=(c,h)=>Ht([.215+.05*h,.62+.05*h,.03+.14*c],[.2,-1,.3*c],[-1,0,.1],.25,.05,[.5,0,-1]),r=Zt({le:-3*t-6*e,rz:-.2*t+.25*e,ry:.07*t+.13*e,ft:38*t-10*e,hy:.643-.012*(t+e),R:s(1.2*t-.8*e,1),L:s(-.8*t+1.2*e,1),sm:.8,hp:8*t,gz:.4*t,wd:.02*e}),a=Ze(r,Nu,n);a.gm=2;let o=L((i-.7)/1.5),l=K(L((i-.7)/.5));if(a.bx=-.06,i<.7)a.bz=.3,a.by2=0;else{let c=(i-.7)/1.45,h=K(L((i-1.55)/1));a.bz=.3+1.25*(1-Math.pow(1-L(c*1.5),2))*(1-h),a.by2=.34*Math.abs(Math.sin(L(c*1.05)*Math.PI*2))*(1-.55*L(c))}return a}},star:{T:3.2,f:i=>{let t=i<3?i/.75:4,e=t%1,n=i<3?Math.sin(e*Math.PI):0,s=K(n),r=Ba.map((a,o)=>U(a,uc[o],s));return r[0]+=.17*Math.sin(s*Math.PI),Zt({R:r,L:r,fs:.075*s,jy:.1*Math.abs(Math.sin(e*Math.PI*2)),hy:.643-.03*Math.cos(e*Math.PI*2)**4,sm:1,op:.4,sq:.4,ft:12*Math.abs(Math.sin(e*Math.PI*2)),ftl:12*Math.abs(Math.sin(e*Math.PI*2))})}},run:{T:4,f:i=>{let t=K(L(Math.min(1,i/.35,(4-i)/.45))),e=i/.62,n=2*Math.PI*e,s=Ou(e,.165,.115,.36,52,8,26),r=Ou(e+.5,.165,.115,.36,52,8,26),a=Math.abs(Math.sin(n+.9));return Ze(Zt({}),Zt({le:11,nk:6,wd:.055,hy:.618+.01*a,jy:.04*Math.pow(a,1.3),lz:s[0],ly:s[1],ftl:s[2],rz:r[0],ry:r[1],ft:r[2],L:Em(-Math.cos(n+.2)),R:Em(Math.cos(n+.2)),sm:.95,sq:.35,op:.22+.08*Math.sin(n*2),hp:1+2*Math.cos(2*n),rl:-2*Math.cos(n),yw:3*Math.sin(n),sb:2*Math.sin(n),jx:.007*Math.sin(n)}),t)}}},Gv=(i,t,e=0,n=1)=>Ht([i,t,e],[.3*n,1-n,1*n+.05],[-.2*(1-n),n,1-n],0,.22,[1,-.3,-.35]),Xm=(i=0)=>Ht([.375+.02*i,1.045,.045],[.86,.52,.08],[.1,.05,1],.06,.2,[.4,-1,-.4]),Or=null,Uu=i=>{let t=(c,h)=>K(L((i-c)/(h-c))),e=t(.02,.24)*(1-t(.66,.88)),n=t(.03,.3)*(1-t(.72,.99)),s=34*Math.sin(Math.PI*L(i/.42))*(i<.42?1:0)-30*Math.sin(Math.PI*L((i-.56)/.44))*(i>.56?1:0),r=1-t(0,.12)+t(.9,1),a=U(1,1.5,e),o=.085*n,l=c=>{let h=c?t(0,.2):t(.06,.28),d=c?t(.56,.78):t(.66,.9),p=Gv(U(.24,.185,h),U(1.2,1.478,h),0,h);return p[9]=.05,Ze(Zt({R:p}),Zt({R:Xm()}),d).R};return Zt({ry:o*1,ly:o*1,fs:U(.075,.3,n),hy:.643-.04*r,le:0,nk:U(2,22,e),hp:U(-2,8,e),as:a,sb:s,L:l(1),R:l(0),sm:.9,sq:.2,op:.25,ft:20*n,ftl:20*n,yw:14*(1-t(0,.3)),cap:1,gm:1})},Vv=()=>{let t=[],e=0,n=null,s=r=>{let a=Uu(r),o=-Math.PI*2*r,l=Math.cos(o),c=Math.sin(o),h=.056+a.fs,d=_r;_r={a:a.sb*Tn,y:a.hy+.02};let p=zu(a.L[0]+.02,a.L[1]+.02),m=zu(-a.R[0]-.02,a.R[1]+.02);return _r=d,[[h,a.ly],[-h,a.ry],p,m].map(([g,_])=>(_-=.6,[g*l-_*c,g*c+_*l]))};for(let r=0;r<=240;r++){let a=s(r/240),o=0;a.forEach((l,c)=>{l[1]<a[o][1]&&(o=c)}),n&&(e+=n.A[n.k][0]-a[n.k][0]),t.push([e,-a[o][1]-.6]),n={A:a,k:o}}for(let r=0;r<9;r++)for(let a=1;a<240;a++)t[a]=[(t[a-1][0]+t[a][0]*2+t[a+1][0])/4,Math.max(t[a][1],(t[a-1][1]+t[a][1]*2+t[a+1][1])/4)];return t};function Wv(i){Or=Or||Vv();let t=1.55,e=.95,n=L((i-e)/t),s=n<.5?.5*Math.pow(2*n,1.28):1-.5*Math.pow(2-2*n,1.28),r=f=>({...f,cap:1,gm:1}),a=r(Zt({R:Ht([.24,1.2,.03],[.15,1,.05],[0,0,1],.05,.2,[1,-.3,-.3]),L:Ht([.24,1.2,.03],[.15,1,.05],[0,0,1],.05,.2,[1,-.3,-.3]),hp:-3,sm:.95,op:.2,by:.6})),o=r(Zt({R:Xm(1),L:Ht([.3,1.12,.05],[.55,.85,.05],[0,0,1],.05,.2,[1,-.4,-.3]),fs:.05,sb:-9,hy:.632,sm:.9,yw:16})),l;if(i<.42)l=r(Ze(Zt({}),o,K(i/.42)));else if(i<.7)l=r(Ze(o,a,K((i-.42)/.28)));else if(i<e)l=r(Ze(a,Uu(0),K((i-.7)/(e-.7))));else if(n<1)l=Uu(s);else{let f=i-e-t;l=r(Ze(Ze(Uu(1),r(Zt({...Nu,hy:.625})),K(L(f/.38))),Zt({}),K(L((f-1)/.45))))}let c=s*240,h=Math.min(239,c|0),d=c-h;l.cw=n<=0||n>=1?0:-360*s;let p=Or[0][1],m=Or[240][1];l.jy=n<=0||n>=1?0:U(Or[h][1],Or[h+1][1],d)-U(p,m,s);let g=U(Or[h][0],Or[h+1][0],d),_=Or[240][0];return l.gm=1,l.cap=1,l.mg=_/2-g,l}var us=(i,t,{T:e=3.4,say:n=0}={})=>({T:e,f:s=>{let r=K(s/.55)*(1-K((s-e+.6)/.55)),a=Ho(i,t);a.rl=(a.rl||0)+1.4*Math.sin(s*1.9),n&&(a.op=Math.max(a.op||0,Ua(s,.5,e-.8)));let o=Ze(Zt({}),a,r);return o.by=xr(s,.28),o}}),ha=class{constructor(t){this.n=t;let e=()=>new Float32Array(t*3);this.d=e(),this.v=e(),this.p=e(),this.w=e(),this.a=e(),this.ok=0}rest(){this.ok=0,this.d.fill(0),this.v.fill(0),this.a.fill(0)}step(t,e,n,s,r,a,o,l,c){let{d:h,v:d,p,w:m,a:g,n:_}=this;if(e<=1e-4)return;let f=Math.min(e,.05);if(this.ok<2){for(let y=0;y<_*3;y++)this.ok&&(m[y]=(t[y]-p[y])/f),p[y]=t[y];this.ok++;return}for(let y=0;y<_*3;y++){let v=(t[y]-p[y])/f,b=L((v-m[y])/f,-16,16);g[y]+=(b-g[y])*.5,m[y]=v,p[y]=t[y]}let u=Math.max(1,Math.ceil(f/.0125)),x=f/u;for(let y=0;y<u;y++){for(let v=0;v<_;v++){let b=n[v],w=2*s*Math.sqrt(b),M=o?o[v]:null;for(let E=0;E<3;E++){let C=v*3+E,T=-b*h[C]-w*d[C]-r[v]*g[C];if(M){let I=0;for(let N of M)I+=h[N*3+E];T+=l*(I/M.length-h[C])}a&&(T+=a(v,E)),d[C]+=T*x}}for(let v=0;v<_*3;v++)h[v]+=d[v]*x;if(c)for(let v=0;v<_;v++)c(v,h,d)}}},ua=null,_r=null,zu=(i,t)=>{let e=K(L((t-_r.y+.06)/.24)),n=_r.a*e,s=Math.cos(n),r=Math.sin(n),a=t-_r.y;return[i*s+a*r,_r.y+a*s-i*r,n]},Oe=class{constructor(t,e,n,s=0,r=0){this.n=t,this.m=e,this.open=s;let a=this.g=new Hn;this.p=new Float32Array((t+1)*(e+1)*3),a.setAttribute("position",new Qn(this.p,3));let o=[],l=[];for(let c=0;c<=t;c++)for(let h=0;h<=e;h++)if(o.push(h/e,c/t),c<t&&h<e){let d=c*(e+1)+h,p=d+e+1;r?l.push(d,d+1,p,p,d+1,p+1):l.push(d,p,d+1,p,p+1,d+1)}a.setAttribute("uv",new Ye(o,2)),a.setIndex(l),this.mesh=new we(a,n),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}set(t,e,n,s,r){let a=(t*(this.m+1)+e)*3;this.p[a]=n,this.p[a+1]=s,this.p[a+2]=r}done(){let t=this.g;if(_r){let e=this.p;for(let n=0;n<e.length;n+=3){let s=zu(e[n],e[n+1]);e[n]=s[0],e[n+1]=s[1]}}if(ua){let e=this.p;for(let n=0;n<e.length;n+=3){let s=e[n]*ua.s+e[n+1]*ua.c+ua.p;if(s<.01){let r=.01-s;e[n]+=r*ua.s,e[n+1]+=r*ua.c}}}if(t.attributes.position.needsUpdate=!0,t.computeVertexNormals(),!this.open){let e=t.attributes.normal,n=this.m;for(let s=0;s<=this.n;s++){let r=s*(n+1),a=r+n,o=e.getX(r)+e.getX(a),l=e.getY(r)+e.getY(a),c=e.getZ(r)+e.getZ(a),h=Math.hypot(o,l,c)||1;e.setXYZ(r,o/h,l/h,c/h),e.setXYZ(a,o/h,l/h,c/h)}}}},Pi=(i,t,e,n,s)=>{let r=s*s,a=r*s;return .5*(2*t+(-i+e)*s+(2*i-5*t+4*e-n)*r+(-i+3*t-3*e+n)*a)},Bu=(i,t,e,n=24,s=8,r)=>{let a=new Yi(i),o=new ia(a,n,t,s,!1);if(r){let c=o.attributes.position;for(let h=0;h<=n;h++){let d=a.getPointAt(h/n),p=r(h/n);for(let m=0;m<=s;m++){let g=h*(s+1)+m;c.setXYZ(g,d.x+(c.getX(g)-d.x)*p,d.y+(c.getY(g)-d.y)*p,d.z+(c.getZ(g)-d.z)*p)}}o.computeVertexNormals()}let l=new we(o,e);return l.castShadow=!0,l},Ae=(i,t=.75,e={})=>new Ao({color:i,roughness:t,metalness:0,...e}),Us=(i,t,e=[1,1,1],n=[0,0,0],s=32)=>{let r=new we(new Di(i,s,s*3/4|0),t);return r.scale.set(...e),r.position.set(...n),r.castShadow=!0,r};function Zn(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Rl(n);return s.colorSpace=Qi,s.anisotropy=4,s}var qv=()=>{let i=Zn(128,128,(t,e,n)=>{t.fillStyle="#808080",t.fillRect(0,0,e,n);for(let s=0;s<e;s+=2)t.fillStyle=`rgba(${s%4?255:0},${s%4?255:0},${s%4?255:0},.16)`,t.fillRect(s,0,1,n),t.fillRect(0,s,e,1)});return i.wrapS=i.wrapT=mi,i.repeat.set(9,9),i.colorSpace=Ai,i},Go=[.12,.136,.122],pr=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Du=(i,t,e)=>-pr(-i,-t,e),Jn=(i,t,e,n,s,r,a,o,l)=>{i-=n,t-=s,e-=r;let c=Math.hypot(i/a,t/o,e/l),h=Math.hypot(i/a/a,t/o/o,e/l/l);return h<1e-9?-Math.min(a,o,l):c*(c-1)/h},wi=(i,t,e,n,s,r,a)=>{let o=s[0]-n[0],l=s[1]-n[1],c=s[2]-n[2],h=L(((i-n[0])*o+(t-n[1])*l+(e-n[2])*c)/(o*o+l*l+c*c));return Math.hypot(i-n[0]-o*h,t-n[1]-l*h,e-n[2]-c*h)-U(r,a,h)},Oa=1,rn=(i,t)=>i+(t-i)*Oa,Ym=(i,t,e=0,n=0)=>({w:rn(.0205,.0218)+rn(.0108,.0112)*Math.max(0,i)+.0014*Math.max(0,-i)-rn(.01,.011)*e,y:rn(-.0622,-.063)+.0035*Math.max(0,-i),c:(i>0?.0072:.006)*i*(1-.8*e),op:.0228*t,sk:.24*n}),Zm=(i,t)=>{let e=t/i.w,n=e*e;return i.y+i.c*(.45*n+.55*n*n*Math.abs(e))+(i.sk||0)*t-4e-4*Math.exp(-n*40)},Xv=(i,t)=>{let e=t/i.w;return Zm(i,t)-i.op*Math.pow(Math.max(0,1-Math.pow(Math.abs(e),2.2)),.72)},mr=0;var Yv=i=>rn(1,mr?.93:U(1,.947,K(L((i+.1)/.05)))*U(1,.982,K(L((i-.005)/.06))));function Zv(i,t,e,n,s,r,a,o){let l=e<0?e/(1-rn(0,.075)*K(L(-e/.075))):e,c=Math.max(0,n),h=Yv(t),d=i/h,p=Math.abs(d),m=Math.abs(i),g=.0085*s,_=Jn(d,t,l,0,.03,-.0135,rn(.109,.1075),.11,.1185);if(mr?_=pr(_,Jn(d,t,l,0,-.03-g*.4,.01,rn(.0965,.0978),.0815,.094),.062):_=pr(_,Jn(d,t,l,0,-.026-g*.4,.011,rn(.096,.0972),.08,.085),.056),_=pr(_,Jn(d,t,l,0,rn(-.064,-.0685)-g*.4,mr?rn(.074,.076):rn(.0628,.064),rn(.045,.043),.027,.033),mr?.056:.046),_=pr(_,Jn(d,t,l,0,rn(-.0885,-.097)-g,mr?rn(.067,.07):rn(.0635,.0665),rn(.0345,.041),rn(.0205,.0225),rn(.027,.03)),mr?rn(.06,.064):rn(.046,.05)),_=pr(_,Jn(p,t,l,rn(.05,.05)+.004*o,-.034+.008*c+.003*Math.min(0,n)-.01*o+(a?.005*a*Math.sign(d):0),.0575+.002*c+.003*o,.0325+.002*c+.012*o,.0285+.012*o,.0345+.0012*c+.009*o),.05),!mr){let f=rn(4,5),u=((t+rn(.1215,.1348)+g-f*i*i)*-.885+(l-.052)*-.466)/Math.sqrt(1+Math.pow(f*1.6*i,2));_=Du(_,u,rn(.034,.036)),_=Du(_,-Jn(i,t,l,0,.004,.1215,.019,.0135,rn(.009,.012)),.024),_=Du(_,-Jn(i,t,l,0,rn(-.0775,-.0818)-g*.8,.1235,.023,.0052,rn(.006,.0075)),.016)}return!mr&&Oa>.5&&(_=pr(_,wi(i,t,l,[0,-.045,-.0235],[0,-.15,-.0235],.0328,.0328),.034)),_=Du(_,-Jn(p,t,l,rn(.0425,.0432),-.006,.119,.0285,.02,.0165),.03),_=pr(_,wi(i,t,l,[0,.002,rn(.0985,.0975)],[0,-.0255,rn(.1132,.116)],rn(.004,.0044),rn(.0058,.0066)),.02),_=pr(_,Jn(i,t,l,0,-.0298,rn(.1186,.1214),rn(.009,.0096),rn(.0078,.0082),rn(.0082,.0086)),.012),_=pr(_,Jn(m,t,l,rn(.0086,.01),-.0335,rn(.111,.1128),rn(.0046,.005),rn(.0044,.0047),.0068),.0078),_}function Vo(i,t,e,n,s,r=0,a=0,o=0){let l=.21;for(let p=0;p<60;p++){let m=Zv(i*l,t*l,e*l,n,s,r,a,o);if(l-=m*.8,m<2e-5)break}let c=Ym(n,s,r,a),h=i*l,d=t*l;if(r&&e>0){let p=Math.exp(-(h*h)/256e-6-Math.pow((d-c.y)/.015,2));l+=.0065*r*p}if(e>0&&Math.abs(h)<c.w*1.5){let p=L(Math.abs(h)/c.w),m=Math.sqrt(Math.max(0,1-p*p)),g=Zm(c,L(h,-c.w,c.w)),_=Xv(c,L(h,-c.w,c.w)),f=(u,x)=>Math.exp(-u*u/x/x);{let u=m*m;l+=.0014*u*f(d-g-.0042,.004)+.0024*u*f(d-_+.0048,.0046)-.001*u*f(d-(g+_)/2,.0014)-.0012*f(d-_+.0125,.005)*f(h,.013)}c.op>.001&&d<g&&d>_&&(l-=.005*K(L((g-d)/.005))*K(L((d-_)/.005))*L(m*1.6))}return l}var Pf=(i,t,e=0,n=.6,s=0)=>{let r=.125;for(let a=0;a<14;a++){let o=Math.hypot(i,t,r),l=Vo(i/o,t/o,r/o,n,s);r=Math.sqrt(Math.max(1e-6,l*l-i*i-t*t))}return gt(i,t,r+e)},If={};function Jv(){if(If[Oa])return If[Oa];let i=150,t=208,e=(i+1)*(t+1),n=new Float32Array(e*3),s=[];for(let _=0;_<=i;_++){let f=_/i,u=(f+.055*Math.sin(f*Math.PI*2))*Math.PI;for(let x=0;x<=t;x++){let y=x/t*Math.PI*2,v=y-.55*Math.sin(y),b=_*(t+1)+x;n[b*3]=Math.sin(u)*Math.sin(v),n[b*3+1]=Math.cos(u),n[b*3+2]=Math.sin(u)*Math.cos(v),_<i&&x<t&&s.push(b,b+t+1,b+1,b+1,b+t+1,b+t+2)}}let r=(_,f,u=0,x=0,y=0)=>{let v=new Float32Array(e*3);for(let M=0;M<e;M++){let E=n[M*3],C=n[M*3+1],T=n[M*3+2],I=Vo(E,C,T,_,f,u,x,y);v[M*3]=E*I,v[M*3+1]=C*I,v[M*3+2]=T*I}let b=new Hn;b.setAttribute("position",new Qn(v,3)),b.setIndex(s),b.computeVertexNormals();let w=b.attributes.normal;for(let M=0;M<=i;M++){let E=M*(t+1),C=E+t;for(let T of["X","Y","Z"]){let I=(w["get"+T](E)+w["get"+T](C))/2;w["set"+T](E,I),w["set"+T](C,I)}}return b},a=r(0,0),o=r(1,0),l=r(.6,1),c=r(.6,0),h=r(-1,0),d=r(0,0,1),p=r(.6,0,0,1),m=r(0,0,0,0,1),g=(_,f)=>new Qn(_.array.map((u,x)=>u-f.array[x]),3);return a.morphTargetsRelative=!0,a.morphAttributes.position=[g(o.attributes.position,a.attributes.position),g(l.attributes.position,c.attributes.position),g(h.attributes.position,a.attributes.position),g(d.attributes.position,a.attributes.position),g(p.attributes.position,c.attributes.position),g(m.attributes.position,a.attributes.position)],a.morphAttributes.normal=[g(o.attributes.normal,a.attributes.normal),g(l.attributes.normal,c.attributes.normal),g(h.attributes.normal,a.attributes.normal),g(d.attributes.normal,a.attributes.normal),g(p.attributes.normal,c.attributes.normal),g(m.attributes.normal,a.attributes.normal)],If[Oa]=a}var Ff=null,$v=[[.0036,5e-4,.0068],[.006,.007,.0112],[.0078,.0155,.0118],[.0092,.0228,.0072],[.0102,.025,-.001],[.0108,.0222,-.0092],[.0106,.0135,-.0152],[.0096,.003,-.0162],[.008,-.0065,-.0132],[.006,-.014,-.0078],[.0044,-.019,-.002]],jv=()=>{if(Ff)return Ff;let i=new Yi($v.map(l=>new z(...l)),!1,"centripetal").getPoints(30).map(l=>[l.x,l.y,l.z]),t=l=>.0036*(.72+.5*Math.sin(Math.PI*Math.pow(l/30,.85))),e=[[.0072,.0148,-.001],[.0084,.0082,-.0072],[.0086,0,-.0092],[.0074,-.0078,-.0062],[.0056,-.0112,-6e-4]],s=dc((l,c,h)=>{let d=Jn(l,c,h,.0012,.004,-.002,.0058,.0225,.015);d=Gn(d,Jn(l,c,h,8e-4,-.01,.001,.0056,.013,.0098),.008),d=Gn(d,Jn(l,c,h,.0022,-.019,.003,.005,.0068,.0066),.006),d=Gn(d,Jn(l,c,h,-.008,-.001,.001,.011,.018,.011),.01);let p=1;for(let g=0;g<30;g++)p=Math.min(p,wi(l,c,h,i[g],i[g+1],t(g),t(g+1)));d=Gn(d,p,.0045);let m=1;for(let g=0;g<4;g++)m=Math.min(m,wi(l,c,h,e[g],e[g+1],.0026,.0024));return d=Gn(d,m,.005),d=-Gn(-d,Jn(l,c,h,.0098,-.0024,4e-4,.0082,.0088,.0066),.0045),d=-Gn(-d,Jn(l,c,h,.0098,.0085,.0045,.005,.0052,.0038),.0045),Gn(d,Jn(l,c,h,.005,-.0036,.0086,.0036,.005,.003),.004)},[-.02,-.029,-.0225],[.0175,.032,.019],.0013),r=new Hn,a=s.P.length/3,o=new Float32Array(a*3);for(let l=0;l<a;l++){let c=s.P[l*3],h=s.P[l*3+1],d=s.P[l*3+2],p=Math.exp(-(((h+.002)/.0088)**2+((d-2e-4)/.0072)**2))*L((.0082-c)/.006)*L((c+.004)/.004),m=.35*Math.exp(-(((h+.0195)/.007)**2)),g=L(p*1.05+m*.5);o[l*3]=1-.1*p,o[l*3+1]=1-.3*g,o[l*3+2]=1-.36*g}return r.setAttribute("position",new Qn(s.P,3)),r.setAttribute("normal",new Qn(s.N,3)),r.setAttribute("color",new Qn(o,3)),r.setIndex(s.I),Ff=r},Gn=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function dc(i,t,e,n){let s=[0,1,2].map(u=>Math.ceil((e[u]-t[u])/n)+1),[r,a,o]=s,l=new Float32Array(r*a*o),c=(u,x,y)=>u+r*(x+a*y);for(let u=0;u<o;u++)for(let x=0;x<a;x++)for(let y=0;y<r;y++)l[c(y,x,u)]=i(t[0]+y*n,t[1]+x*n,t[2]+u*n);let h=new Int32Array(r*a*o).fill(-1),d=[],p=[],m=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let u=0;u<o-1;u++)for(let x=0;x<a-1;x++)for(let y=0;y<r-1;y++){let v=[],b=0;for(let T=0;T<8;T++){let I=l[c(y+(T&1),x+(T>>1&1),u+(T>>2&1))];v.push(I),I<0&&(b|=1<<T)}if(b===0||b===255)continue;let w=0,M=0,E=0,C=0;for(let[T,I]of m){if(v[T]<0==v[I]<0)continue;let N=v[T]/(v[T]-v[I]);w+=(T&1)+((I&1)-(T&1))*N,M+=(T>>1&1)+((I>>1&1)-(T>>1&1))*N,E+=(T>>2&1)+((I>>2&1)-(T>>2&1))*N,C++}h[c(y,x,u)]=d.length/3,d.push(t[0]+(y+w/C)*n,t[1]+(x+M/C)*n,t[2]+(u+E/C)*n)}let g=(u,x,y,v,b)=>{u<0||x<0||y<0||v<0||(b?p.push(u,y,x,u,v,y):p.push(u,x,y,u,y,v))};for(let u=1;u<o-1;u++)for(let x=1;x<a-1;x++)for(let y=1;y<r-1;y++){let v=l[c(y,x,u)]<0;v!==l[c(y+1,x,u)]<0&&g(h[c(y,x-1,u-1)],h[c(y,x,u-1)],h[c(y,x,u)],h[c(y,x-1,u)],!v),v!==l[c(y,x+1,u)]<0&&g(h[c(y-1,x,u-1)],h[c(y-1,x,u)],h[c(y,x,u)],h[c(y,x,u-1)],!v),v!==l[c(y,x,u+1)]<0&&g(h[c(y-1,x-1,u)],h[c(y,x-1,u)],h[c(y,x,u)],h[c(y-1,x,u)],!v)}let _=new Float32Array(d.length),f=n*.25;for(let u=0;u<d.length;u+=3){let x=0,y=0,v=0;for(let b=0;b<4;b++){let w=d[u],M=d[u+1],E=d[u+2];x=i(w+f,M,E)-i(w-f,M,E),y=i(w,M+f,E)-i(w,M-f,E),v=i(w,M,E+f)-i(w,M,E-f);let C=Math.hypot(x,y,v)||1;if(x/=C,y/=C,v/=C,b<3){let T=L(i(w,M,E),-n*.6,n*.6);d[u]-=x*T,d[u+1]-=y*T,d[u+2]-=v*T}}_[u]=x,_[u+1]=y,_[u+2]=v}return{P:new Float32Array(d),N:_,I:p}}var Jm=(i,t,e)=>{let n=new Hn,s=i.P.length/3,r=new Uint16Array(s*4),a=new Float32Array(s*4),o=new Float32Array(s*3);for(let l=0;l<s;l++){let c=i.P[l*3],h=i.P[l*3+1],d=i.P[l*3+2],p=t(c,h,d).filter(_=>_[1]>1e-4).sort((_,f)=>f[1]-_[1]).slice(0,4),m=p.reduce((_,f)=>_+f[1],0)||1;p.forEach((_,f)=>{r[l*4+f]=_[0],a[l*4+f]=_[1]/m});let g=e?e(c,h,d,i.N[l*3],i.N[l*3+1],i.N[l*3+2]):[1,1,1];o[l*3]=g[0],o[l*3+1]=g[1],o[l*3+2]=g[2]}return n.setAttribute("position",new Qn(i.P,3)),n.setAttribute("normal",new Qn(i.N,3)),n.setAttribute("skinIndex",new Qn(r,4)),n.setAttribute("skinWeight",new Qn(a,4)),e&&n.setAttribute("color",new Qn(o,3)),n.setIndex(i.I),n},Bs=(i,t,e)=>{let n=L((e-i)/(t-i));return n*n*(3-2*n)},Wo=[[-.0204,.0492,2e-4,.15,[.0176,.0118,.0088],[.0079,.0072,.0065,.0058]],[-.0068,.0528,8e-4,.045,[.0196,.0133,.0092],[.0081,.0074,.0066,.0059]],[.0068,.0516,5e-4,-.055,[.0184,.0125,.009],[.0078,.0071,.0064,.0057]],[.0196,.0464,-8e-4,-.17,[.0142,.0096,.008],[.0068,.0062,.0056,.005]]],Hi={p:[-.0178,.018,.0042],a:.8,l:[.0203,.0128],r:[.0098,.0086,.0068]},$m=(i,t,e)=>{let n=[-Math.sin(t),Math.cos(t),0],s=[i];for(let r of e){let a=s[s.length-1];s.push([a[0]+n[0]*r,a[1]+n[1]*r,a[2]])}return{d:n,q:s}},zf=Wo.map(([i,t,e,n,s])=>$m([i,t,e],n,s)),kf=$m(Hi.p,Hi.a,Hi.l),Kv=(i,t,e)=>{let n=Jn(i,t,e,0,-.005,-4e-4,.0188,.017,.0156);return Wo.forEach(([s,r,a],o)=>{n=Gn(n,wi(i,t,e,[s*.6,.002,-.001],[s*.97,r-.0035,a],.0118,[.0086,.009,.0088,.0079][o]),.011)}),n=Gn(n,wi(i,t,e,[-.007,.0035,.0045],[-.016,.0175,.0044],.01,.0092),.01),n=Gn(n,wi(i,t,e,[.0115,.004,.0036],[.0172,.029,.0026],.009,.0076),.01),n=Gn(n,Jn(i,t,e,4e-4,.0425,.0036,.0225,.007,.007),.008),n},jm=(i,t,e,n)=>{let s=zf[n].q,r=Wo[n][5],a=wi(i,t,e,s[0],s[1],r[0],r[1]);a=Gn(a,wi(i,t,e,s[1],s[2],r[1]*1.015,r[2]),.003),a=Gn(a,wi(i,t,e,s[2],[s[3][0],s[3][1],s[3][2]+4e-4],r[2]*1.01,r[3]),.003);let o=[(s[2][0]+s[3][0])/2,(s[2][1]+s[3][1])/2];return Gn(a,Jn(i,t,e,o[0],o[1]+.001,.0016,r[3]*.98,r[3]*1.25,r[3]*.86),.004)},Km=(i,t,e)=>{let n=kf.q,s=Hi.r,r=wi(i,t,e,n[0],n[1],s[0],s[1]);return r=Gn(r,wi(i,t,e,n[1],n[2],s[1]*1.02,s[2]),.004),Gn(r,Jn(i,t,e,U(n[1][0],n[2][0],.62),U(n[1][1],n[2][1],.62),n[2][2]+.0016,.007,.0085,.006),.005)},Qv=(i,t,e)=>{let n=Kv(i,t,e),s=n;for(let r=0;r<4;r++)s=Math.min(s,Gn(n,jm(i,t,e,r),.0078));return Math.min(s,Gn(n,Km(i,t,e),.011))},Lf=null,t2=()=>{if(Lf)return Lf;let i=dc(Qv,[-.05,-.02,-.0215],[.0345,.101,.0225],.0021);return Lf=Jm(i,(n,s,r)=>{let a=0,o=1;for(let h=0;h<4;h++){let d=jm(n,s,r,h);d<o&&(o=d,a=h)}let l=Km(n,s,r),c=[[0,0]];if(l<o&&s<.05){let h=Hi.p,d=kf.d,p=(n-h[0])*d[0]+(s-h[1])*d[1],m=1-Bs(.0012,.0075,l),g=Bs(-.01,.0085,p)*m,_=Bs(Hi.l[0]-.0052,Hi.l[0]+.0052,p)*m;c.push([13,g-_],[14,_])}else{let h=Wo[a],d=zf[a].d,p=h[4],m=(n-h[0])*d[0]+(s-h[1])*d[1],g=1-Bs(.0012,.007,o),_=Bs(-.008,.006,m)*g,f=Bs(p[0]-.0046,p[0]+.0046,m)*g,u=Bs(p[0]+p[1]-.0038,p[0]+p[1]+.0038,m)*g;c.push([1+a*3,_-f],[2+a*3,f-u],[3+a*3,u])}return c[0][1]=Math.max(0,1-c.slice(1).reduce((h,d)=>h+d[1],0)),c},(n,s,r,a,o,l)=>{let c=0;for(let d=0;d<4;d++){let p=zf[d].q,m=(g,_)=>Math.exp(-((n-g[0])**2+(s-g[1])**2)/(_*_));c+=.85*m(p[3],.0085)+(l<0?.55*m(p[0],.006)+.42*m(p[1],.0045)+.26*m(p[2],.0036):0)}{let d=kf.q;c+=.85*Math.exp(-((n-d[2][0])**2+(s-d[2][1])**2)/.0085**2)+(l<0?.4*Math.exp(-((n-d[1][0])**2+(s-d[1][1])**2)/.0055**2):0)}let h=l>.35?.28*Bs(-.004,.02,s)*Bs(.052,.034,s):0;return c=L(c+h),[1+.015*c,1-.085*c,1-.105*c]})},Qm=()=>Ae("#F8DCCF",.3,{clearcoat:.4});function e2(i){let t=new ln,e=i.clone();e.vertexColors=!0;let n=new yo(t2(),e),s=new xs,r=[s],a=[],o=Qm(),l=(d,p,m)=>{let g=new we(new Di(1,16,12),o);g.scale.set(p*.66,p*.86,p*.3),g.position.set(0,m-p*.1,-p*.78),g.rotation.x=-.1,d.add(g)};Wo.forEach(([d,p,m,g,_,f],u)=>{let x=new xs,y=new xs,v=new xs;x.position.set(d,p,m),x.rotation.z=g,y.position.y=_[0],v.position.y=_[1],x.add(y),y.add(v),s.add(x),l(v,f[3],_[2]),r.push(x,y,v),a.push([x,y,d,u,v])});let c=new xs,h=new xs;return c.position.set(...Hi.p),c.rotation.z=Hi.a,h.position.y=Hi.l[0],c.add(h),s.add(c),l(h,Hi.r[2],Hi.l[1]),r.push(c,h),n.add(s),n.updateMatrixWorld(!0),n.bind(new So(r)),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,t.add(n),t.userData={F:a,t:c,t2:h},t}var Im=i=>i.userData.F.forEach(t=>{t[4].rotation.x=t[1].rotation.x>0?t[1].rotation.x*.6:t[1].rotation.x*.25}),Yf=[[-.0202,.0096,-.006,-.022,.009,.0128,.0096,.0093],[-.0072,.0086,-.003,-.0068,.0072,.016,.0071,.0066],[.0036,.008,-.0045,.005,.0068,.0122,.0067,.0061],[.0132,.0074,-.0075,.0152,.0061,.0072,.0062,.0057],[.0214,.0068,-.0115,.024,.0056,8e-4,.0058,.0053]],gr=(i,t,e)=>{let n=Jn(i,t,e,0,.045,-.1,.0222,.0222,.0222);n=Gn(n,Jn(i,t,e,8e-4,.0212,-.108,.0212,.0215,.0232),.016),n=Gn(n,wi(i,t,e,[0,.0395,-.093],[-.003,.0178,-.022],.0208,.0142),.014),n=Gn(n,wi(i,t,e,[-.007,.0135,-.098],[-.0128,.0205,-.058],.012,.0098),.012),n=Gn(n,wi(i,t,e,[-.0128,.0205,-.058],[-.0176,.0112,-.0155],.0098,.0114),.012),n=Gn(n,wi(i,t,e,[.0085,.0108,-.099],[.0176,.0098,-.052],.0112,.01),.012),n=Gn(n,wi(i,t,e,[.0176,.0098,-.052],[.0192,.009,-.019],.01,.0094),.012),n=Gn(n,Jn(i,t,e,-.012,.0088,-.013,.015,.0088,.013),.008),n=Gn(n,Jn(i,t,e,.0105,.008,-.016,.016,.008,.0118),.008);let s=n;for(let l of Yf){let c=wi(i,t,e,[l[0],l[1],l[2]],[l[3],l[4],l[5]],l[6],l[7]);c=Gn(c,Jn(i,t,e,l[3],l[4]-6e-4,l[5]+8e-4,l[7]*1.06,l[7]*.95,l[7]*1.1),.003),n=Math.min(n,Gn(s,c,.0062))}let r=.001-t,a=.003,o=Math.max(a-Math.abs(n-r),0)/a;return Math.max(n,r)+o*o*a*.25},t1=i=>Bs(-.0165,-.001,i),Df=null,n2=()=>{if(Df)return Df;let i=dc(gr,[-.04,-.003,-.1385],[.0375,.072,.03],.0024);return Df=Jm(i,(t,e,n)=>{let s=t1(n);return[[0,1-s],[1,s]]},(t,e,n,s,r,a)=>{let o=0;for(let l of Yf)o+=.8*Math.exp(-((t-l[3])**2+(n-l[5]-.004)**2)/.0065**2);return o+=.55*Math.exp(-((n+.128)**2)/.013**2-(e-.018)**2/.016**2),r<-.4&&(o+=.35),o=L(o),[1+.015*o,1-.08*o,1-.1*o]})},Fm=i=>{let t=i.attributes.position,e=t.count,n=new Uint16Array(e*4),s=new Float32Array(e*4);for(let r=0;r<e;r++){let a=t1(t.getZ(r));n[r*4]=0,n[r*4+1]=1,s[r*4]=1-a,s[r*4+1]=a}return i.setAttribute("skinIndex",new Qn(n,4)),i.setAttribute("skinWeight",new Qn(s,4)),i},Nf=(i,t,e,n,s=40,r=!1)=>{let a=new Yi(i,r,"centripetal"),o=14,l=[],c=[];for(let d=0;d<=s;d++){let p=d/s,m=a.getPoint(p),g=a.getTangent(p),_=t(p,m).clone().addScaledVector(g,-t(p,m).dot(g)).normalize(),f=gt().crossVectors(g,_),u=typeof e=="function"?e(p):e;for(let x=0;x<=o;x++){let y=x/o*Math.PI*2,v=Math.sign(Math.cos(y))*Math.pow(Math.abs(Math.cos(y)),.55)*u,b=Math.sign(Math.sin(y))*Math.pow(Math.abs(Math.sin(y)),.75)*n;if(l.push(m.x+f.x*v+_.x*b,m.y+f.y*v+_.y*b,m.z+f.z*v+_.z*b),d<s&&x<o){let w=d*(o+1)+x;c.push(w,w+1,w+o+1,w+1,w+o+2,w+o+1)}}}let h=new Hn;return h.setAttribute("position",new Ye(l,3)),h.setIndex(c),h.computeVertexNormals(),h},cc=(i,t)=>{let e=.075;for(let n=0;n<40;n++){let s=gr(i,e,t);if(s<15e-5||(e-=Math.max(2e-4,s*.8),e<.002))break}return e},zo=(i,t,e,n)=>{let s=i*.045;for(let r=0;r<40;r++){let a=gr(s,t,e)-n;if(a<2e-4)break;s-=i*a*.8}return s};function i2(){let i=[],t=Ae("#7A4A27",.62,{side:hn}),e=Ae("#A5713F",.72),n=Ae("#4A2A14",.7),s=.0078,r=[[.003,-.14],[.02,-.133],[.028,-.11],[.0258,-.078],[.0262,-.052],[.0352,-.024],[.0372,-.003],[.0318,.015],[.0175,.029],[-.006,.035],[-.025,.0305],[-.0345,.014],[-.0352,-.008],[-.027,-.04],[-.023,-.066],[-.0265,-.104],[-.018,-.133]].map(([x,y])=>gt(x,0,y)),a=new Yi(r,!0,"centripetal"),o=96,l=a.getSpacedPoints(o).slice(0,o),c=0,h=-.05,d=x=>{let y=[],v=[];x.forEach(([w,M],E)=>{for(let C=0;C<=o;C++){let T=l[C%o],I=T.x-c,N=T.z-h,D=Math.hypot(I,N)||1;if(y.push(T.x+I/D*w,M,T.z+N/D*w),E<x.length-1&&C<o){let k=E*(o+1)+C;v.push(k,k+1,k+o+1,k+1,k+o+2,k+o+1)}}});let b=new Hn;return b.setAttribute("position",new Ye(y,3)),b.setIndex(v),b.computeVertexNormals(),b},p=(x,y,v)=>{let b=[],w=[],C=[];for(let I=0;I<=30;I++){let N=U(-.1398,.0348,I/30),D=-1,k=1,nt=[];for(let ht=0;ht<o;ht++){let $=l[ht],yt=l[(ht+1)%o];$.z<=N!=yt.z<=N&&nt.push(U($.x,yt.x,(N-$.z)/(yt.z-$.z)))}D=Math.min(...nt),k=Math.max(...nt),(!nt.length||!isFinite(D))&&(D=k=0);for(let ht=0;ht<=8;ht++)if(b.push(U(D-x,k+x,ht/8),y,N),I<30&&ht<8){let $=I*9+ht;v?w.push($,$+8+1,$+1,$+1,$+8+1,$+8+2):w.push($,$+1,$+8+1,$+1,$+8+2,$+8+1)}}let T=new Hn;return T.setAttribute("position",new Ye(b,3)),T.setIndex(w),T.computeVertexNormals(),T};n.side=hn,e.side=hn,i.push([d([[-.0012,-s],[6e-4,-s+.0012],[.001,-s*.55],[8e-4,-.0012],[-.001,-2e-4],[-.0024,0]]),n],[p(-.0016,-1e-4,1),e],[p(-.001,-s,0),n]);{let x=a.getSpacedPoints(120).map(M=>{let E=M.x-c,C=M.z-h,T=Math.hypot(E,C)||1;return gt(M.x-E/T*.004,4e-4,M.z-C/T*.004)}),y=[],v=[],b=[];for(let M=0;M<120;M+=2){let E=x[M],C=x[M+1],T=C.clone().sub(E).normalize(),I=gt(-T.z,0,T.x).multiplyScalar(55e-5),N=v.length/3;for(let D of[E.clone().add(I),E.clone().sub(I),C.clone().add(I),C.clone().sub(I)])v.push(D.x,D.y,D.z);b.push(N,N+2,N+1,N+1,N+2,N+3)}let w=new Hn;w.setAttribute("position",new Ye(v,3)),w.setIndex(b),w.computeVertexNormals(),i.push([w,Ae("#E3C08A",.8,{side:hn})])}let m=(x,y)=>gt(gr(y.x+8e-4,y.y,y.z)-gr(y.x-8e-4,y.y,y.z),gr(y.x,y.y+8e-4,y.z)-gr(y.x,y.y-8e-4,y.z),gr(y.x,y.y,y.z+8e-4)-gr(y.x,y.y,y.z-8e-4)).normalize(),g=.0016,_=-.05,f=[gt(-.0262,-.003,_-.004)];for(let x of[.007,.017,.027])f.push(gt(zo(-1,x,_-.002,g),x,_-.002));for(let x of[-.015,-.006,.004,.013])f.push(gt(x,cc(x,_)+g,_));for(let x of[.02,.011])f.push(gt(zo(1,x,_-.002,g),x,_-.002));f.push(gt(.0268,-.003,_-.004)),i.push([Nf(f,m,.0074,.0013,64),t]);let u=[gt(zo(-1,.02,_-.004,g+.0012),.02,_-.004)];for(let[x,y]of[[.027,-.07],[.033,-.09],[.0365,-.108]])u.push(gt(zo(-1,x,y,g),x,y));{let x=-.15;for(let y=0;y<40;y++){let v=gr(0,.0372,x)-g;if(v<2e-4)break;x+=v*.8}u.push(gt(0,.0372,x))}for(let[x,y]of[[.0365,-.108],[.033,-.09],[.027,-.07]])u.push(gt(zo(1,x,y,g),x,y));u.push(gt(zo(1,.017,_-.004,g+.0012),.017,_-.004)),i.push([Nf(u,m,.0036,.0012,64),t]);for(let[x,y,v]of[[-.0045,-.0142,.003],[.004,.0094,.001]]){let b=[gt(x,cc(x,-.048)+g+.001,-.048)];for(let w of[.33,.62]){let M=U(x,y,w),E=U(-.048,v-.012,w*1.15);b.push(gt(M,cc(M,E)+g,E))}b.push(gt(y,cc(y,v-.0085)+g+6e-4,v-.0085),gt(y,.009,v+2e-4),gt(y,5e-4,v+.0012)),i.push([Nf(b,m,.0026,.0013,44),t])}{let x=new Di(1,16,12);x.scale(.0052,.002,.0052),x.translate(0,cc(0,-.049)+g+.0016,-.049),i.push([x,Ae("#5B3519",.6)])}return i}function s2(){let i=Ae("#A4476F",.52,{side:hn}),t=Ae("#F4E3EA",.8,{side:hn}),e=(h,d,p)=>{let m=Jn(h,d,p,0,.03,-.1015,.0272,.0275,.032);return m=Gn(m,wi(h,d,p,[0,.034,-.09],[-.001,.02,-.012],.0238,.0185),.02),m=Gn(m,wi(h,d,p,[0,.015,-.106],[0,.015,-.04],.0262,.0272),.016),m=Gn(m,Jn(h,d,p,-.001,.015,-.006,.034,.02,.04),.018),Math.max(m,.007-d)},s=dc((h,d,p)=>{let m=Math.hypot(h/.0205,(p+.1)/.0235)-1;return Math.max(e(h,d,p),-Math.max(m*.02,.044-d))},[-.042,.003,-.142],[.04,.066,.04],.0028),r=new Hn;r.setAttribute("position",new Qn(s.P,3)),r.setIndex(s.I),r.computeVertexNormals();let a=dc((h,d,p)=>Math.max(e(h,Math.max(d,.0085),p)-.0016,Math.abs(d-.0048)-.0046),[-.043,-.002,-.143],[.041,.012,.041],.0026),o=new Hn;o.setAttribute("position",new Qn(a.P,3)),o.setIndex(a.I),o.computeVertexNormals();let l=[];for(let h of[-1,1]){let d=new Di(1,18,12);d.scale(.0082,.003,.005),d.rotateY(h*.35),d.translate(h*.008,.0368,-.03),l.push([d,Ae("#F0C9D8",.6)])}let c=new Di(.0034,14,10);return c.translate(0,.0378,-.03),l.push([c,Ae("#F0C9D8",.6)]),[[r,i],[o,t],...l]}var Uf={};function r2(i,t,e){let n=new ln;n.scale.x=e;let s=new xs,r=new xs;r.position.set(0,.008,-.0085),s.add(r),n.add(s),n.updateMatrixWorld(!0);let a=new So([s,r]),o=(m,g)=>{let _=new yo(m,g);return _.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,n.add(_),_.updateMatrixWorld(!0),_.bind(a),_},l=i.clone();l.vertexColors=!0;let c=[o(n2(),l)],h=Qm();Yf.forEach((m,g)=>{let _=new Di(1,14,10);_.scale(m[7]*.62,m[7]*.24,m[7]*.66),_.rotateX(.3),_.translate(m[3],m[4]+m[7]*.8,m[5]+m[7]*.5),c.push(o(Fm(_),h))});let d=t?"f":"m";Uf[d]=Uf[d]||(t?s2():i2()).map(([m,g])=>[Fm(m),g]);let p=Uf[d].map(([m,g])=>o(m,g));return{mir:n,toe:r,foot:c,shoe:p}}function a2(i,t,e,n,s,r,a=0){let{F:o,t:l,t2:c}=i.userData;l.rotation.y=0,c.rotation.set(0,0,0),l.position.set(...Hi.p),o.forEach(([h,d,p,m])=>{let g=m===0,_=e<.02?e:L(e+(m-1.1)*.06*Bs(.05,.25,e)*(1-e)+.016*Math.sin(a*1.15+m*.75+t)*Bs(.05,.2,e));s&&(_=g?U(e,.02,s):U(e,1.05,s)),h.rotation.x=_*1.35,d.rotation.x=_*1.55,h.rotation.z=-p*(4+n*26)*(.35+n)}),l.rotation.z=.75+n*.35-e*.25+(s||0)*-.3,l.rotation.x=e*.7+(s||0)*.5,c.rotation.x=e*.6,r&&(l.rotation.z=U(l.rotation.z,1.45,r),l.rotation.x=U(l.rotation.x,-.15,r),c.rotation.x=U(c.rotation.x,0,r))}var o2=i=>gt(0,.215+(i.hy-.643)+.643,.262+(i.hz||0));function l2(i,t){let{F:e,t:n,t2:s}=i.userData;e.forEach(([r,a,o])=>{r.rotation.x=U(r.rotation.x,.1,t),a.rotation.x=U(a.rotation.x,.16,t),r.rotation.z=U(r.rotation.z,-o*5,t)}),n.rotation.x=U(n.rotation.x,1.02,t),n.rotation.z=U(n.rotation.z,.62,t),s.rotation.x=U(s.rotation.x,.3,t),s.rotation.z=U(s.rotation.z||0,-.8,t)}var c2=48;var Vn={R:.0062,gap:.0185,ds:.013,n:33};Vn.pull=i=>K(L((i-.14)/.42));Vn.L=Vn.n*Vn.ds+Vn.gap;var h2=(i,t,e,n)=>{let{t:s,t2:r}=i.userData,a=Hi.l[0],o=Hi.l[1],l=gt(...Hi.p),c=t.clone().sub(l),h=c.length(),d=(a+o)*.985,p=(a+o)*.945;h>d?l.addScaledVector(c,Math.min(.0105,h-d)/h):h<p&&l.addScaledVector(c,-Math.min(.007,p-h)/h),c.copy(t).sub(l);let m=Math.min(c.length(),d);c.normalize();let g=L((a*a+m*m-o*o)/(2*a*m),-1,1),_=e.clone().negate();_.addScaledVector(c,-_.dot(c)).normalize();let f=l.clone().addScaledVector(c,a*g).addScaledVector(_,a*Math.sqrt(1-g*g)),u=l.clone().addScaledVector(c,m),x=(b,w)=>{let M=w.clone().sub(b).normalize(),E=e.clone().addScaledVector(M,-e.dot(M)).normalize(),C=gt().crossVectors(M,E);return new Ei().setFromRotationMatrix(new sn().makeBasis(C,M,E))},y=x(l,f),v=y.clone().invert().multiply(x(f,u));s.position.lerp(l,n),s.quaternion.slerp(y,n),r.quaternion.slerp(v,n)},u2=(i,t,e)=>{let{F:n}=i.userData,[s,r]=n[0],a=e-Math.floor(e),o=Vn.pull(a),l=K(L(a/.12))*(1-K(L((a-.56)/.14)));n.forEach(([T,I,,N])=>{T.rotation.x=U(T.rotation.x,[.42,.5,.6,.72][N]+.035*l*(N?-.3:1),t),I.rotation.x=U(I.rotation.x,[.46,.62,.74,.86][N],t),T.rotation.z=U(T.rotation.z,Wo[N][3]*.35,t)}),s.updateMatrix();let c=s.position,h=gt(0,1,0).applyQuaternion(s.quaternion),d=gt(-1,0,0).applyQuaternion(s.quaternion),p=gt(0,0,1).applyQuaternion(s.quaternion),m=c.clone().addScaledVector(h,.01),g=Vn.R/1.24,_=.0074+g*.95,f=U(-.62,.78,o),u=d.clone().multiplyScalar(Math.cos(f)).addScaledVector(p,Math.sin(f)),x=m.clone().addScaledVector(u,_),y=1-l,v=a>.62?K(L((a-.66)/.3)):0,b=U(f,-.62,v),w=d.clone().multiplyScalar(Math.cos(b)).addScaledVector(p,Math.sin(b)),M=m.clone().addScaledVector(w,_),E=w.clone().multiplyScalar(.7).addScaledVector(h,-.72).normalize(),C=M.clone().addScaledVector(E,g+Hi.r[2]*.8).addScaledVector(d,.0085*y);return h2(i,C,M.clone().sub(C).normalize(),t),{Q:m,R:_,rd:d,pm:p,ax:h}};function d2(i,t){let{F:e,t:n,t2:s}=i.userData;e.forEach(([r,a,o,l])=>{let c=l===3;r.rotation.x=U(r.rotation.x,c?1.32:.36,t),a.rotation.x=U(a.rotation.x,c?-.3:1.02,t),r.rotation.z=U(r.rotation.z,c?-.1:-o*3,t)}),n.rotation.order="XYZ",n.rotation.x=U(n.rotation.x,.66,t),n.rotation.z=U(n.rotation.z,.3,t),s.rotation.x=U(s.rotation.x,-.05,t),s.rotation.z=U(s.rotation.z||0,-.25,t)}var f2=(i,t)=>{let e=Math.cos(i),n=Math.sin(i),s=(n1(e)-t*22)*Tn,r=Math.sin(s),a=Math.cos(s),o=n*a,l=e*a,c=Math.acos(L(l,-1,1)),h=Math.atan2(r,o),d=e1(h),p=L((c-d)/(Math.PI-d)),m=Hf(p,h,1),g=1.008+.007*Math.exp(-Math.pow((t-.06)/.07,2));return[m[0]*g,m[1]*g,m[2]*g]},e1=i=>{let t=Math.sin(i);return(t>0?U(55,45,t):U(55,63,-t))*Tn},n1=i=>U(-61,-30,K(L((1-i)/2*1.18))),Hf=(i,t,e)=>{let n=Math.cos(t),s=Math.sin(t),r=e1(t),a=U(r,Math.PI,i),o=Math.sin(a)*n,l=Math.sin(a)*s,c=Math.cos(a),h=K(L((.62-s)/1.35)),d=(g,_)=>Math.exp(-(g*g)/(_*_)),p=1.04+.078*Math.sin(Math.min(1,i*3)*Math.PI/2),m=0;if([[.105,.03,.02],[.2,.036,.024],[.315,.044,.024],[.45,.052,.018]].forEach(([g,_,f],u)=>{let x=g+.05*Math.sin(t*1+.6+u*.5)-.03*u*(s-.1)*.5;m+=f*(d(i-x,_)-.55*d(i-x-_*1.5,_*.9))}),p+=m*U(.14,1,h)*K(L(i*9)),p+=.055*d(Math.hypot(o*.9,l-.4,c+.86),.55),p-=.085*K(L((-l-.42)/.45))*K(L((.55-c)/.9)),!e){let g=Math.asin(L(l,-1,1))/Tn,_=c/(Math.hypot(o,c)||1);p*=1-.13*K(L((n1(_)+.6-g)/6))*K(L(i*12))}return[o*Go[0]*p,l*Go[1]*p*(l<0?1:1.02),c*Go[2]*p*(c<0?1.05:1)]};function i1(i="abu",t={}){let e=i==="amy";Oa=e?0:1,oi=Sm(e);let n=new ln,s=new ln;n.add(s);let r=qv(),a=(S,Y={})=>Ae(S,.86,{bumpMap:r,bumpScale:.08,sheen:.18,sheenRoughness:.6,sheenColor:new _e(S).lerp(new _e("#fff"),.5),side:hn,...Y}),o=e?"#F0BD98":"#EFBC99",l=Ae(o,.55,{sheen:.15,sheenRoughness:.5,sheenColor:new _e("#FFB79A")}),c=a("#FFFFFF"),h=Ae("#D9A43A",.35,{metalness:.55}),d=Ae("#17100E",.5),p=a(t.a||(e?"#E57CA6":"#1A6F4E")),m=a(t.b||(e?"#F7C6D8":"#FFFFFF")),g=(S,Y)=>{let X=Zn(Y?1024:2048,Y?1024:2048,(H,st,Q)=>{if(H.fillStyle=S,H.fillRect(0,0,st,Q),!Y){let ft=new _e(S).getHSL({}).l,Dt=Mi(S,ft>.55?-.045:.04);for(let ce=0,ie=0;ce<Q;ce+=76,ie++)for(let Vt=0;Vt<st;Vt+=92)Ji(H,Vt+ie%2*46,ce+38,19,Dt),H.fillStyle=S,H.beginPath(),H.arc(Vt+ie%2*46,ce+38,5,0,7),H.fill();let Ot=ft>.7?"#B98A2E":"#E2B557",Ee=(ce,ie,Vt)=>{H.fillStyle=Ot;let Ce=(pt,Ft,Gt,It)=>ie?H.fillRect(pt,Ft,It,Gt):H.fillRect(Ft,pt,Gt,It);Ce(ce-25,0,Vt,5),Ce(ce+21,0,Vt,5),H.lineWidth=5,H.strokeStyle=Ot,H.lineCap="round";for(let pt=24;pt<Vt;pt+=64){let Ft=ie?[ce,pt]:[pt,ce];Ji(H,Ft[0],Ft[1],13,Ot),H.fillStyle=S,H.beginPath(),H.arc(Ft[0],Ft[1],4,0,7),H.fill();let Gt=ie?[ce,pt+32]:[pt+32,ce];H.fillStyle=Ot,H.beginPath();for(let[It,ke]of[[0,-11],[6,0],[0,11],[-6,0]])ie?H.lineTo(Gt[0]+It,Gt[1]+ke):H.lineTo(Gt[0]+ke,Gt[1]+It);H.fill();for(let It of[-18,18])H.beginPath(),ie?H.arc(Gt[0],Gt[1]+It*.94,2.6,0,7):H.arc(Gt[0]+It*.94,Gt[1],2.6,0,7),H.fill()}};Ee(74,1,Q),Ee(st-74,1,Q),Ee(Q*.043,0,st)}let Mt=H.createLinearGradient(0,Q*.35,0,0);Mt.addColorStop(0,"rgba(0,0,0,0)"),Mt.addColorStop(1,"rgba(20,0,20,.13)"),H.fillStyle=Mt,H.fillRect(0,0,st,Q*.35),H.lineCap="round";for(let[ft,Dt,Ot]of[[.1,.13,.34],[.17,.1,.27],[.25,.12,.36],[.34,.1,.3],[.43,.12,.36],[.57,.12,.36],[.66,.1,.3],[.75,.12,.36],[.83,.1,.27],[.9,.13,.34]])for(let Ee=0;Ee<7;Ee++){{let ce=H.createLinearGradient(0,Q*.045,0,Q*(Ot+.12));ce.addColorStop(0,`rgba(25,0,25,${Dt/5})`),ce.addColorStop(.45,`rgba(25,0,25,${Dt/6.5})`),ce.addColorStop(1,"rgba(25,0,25,0)"),H.strokeStyle=ce}H.lineWidth=(4+Ee*3.4)*st/1024,H.beginPath(),H.moveTo(ft*st,Q*.045),H.quadraticCurveTo(ft*st+6,Q*.2,ft*st-(ft-.5)*26,Q*(Ot+.12)),H.stroke()}if(Y){H.fillStyle="#FBDDE8",H.fillRect(0,Q*.945,st,0),H.fillRect(0,0,st,Q*.075),H.fillRect(0,0,st*.013,Q),H.fillRect(st*.987,0,st*.013,Q),H.fillStyle="#DDA63A";for(let ft=0;ft<44;ft++)H.beginPath(),H.ellipse((ft+.5)*st/44,Q*.04,6,4,0,0,7),H.fill()}});return X.wrapS=mi,X},_=a("#FFFFFF",{map:g(t.a||(e?"#E57CA6":"#1A6F4E"),e),sheenColor:new _e(t.a||(e?"#F3B1CB":"#3E8F6E"))}),f=S=>(s.add(S),S),u=f(new ln),x={uM:{value:new Nn},uK:{value:0},uP:{value:0},uG:{value:0},uF:{value:0},uS:{value:0},uB:{value:0},uN:{value:new sn},uT:{value:e?.92:.66},uLip:{value:new _e(e?"#CE7275":"#C4785F")}},y=l.clone();y.onBeforeCompile=S=>{S.uniforms.uM=x.uM,S.uniforms.uK=x.uK,S.uniforms.uP=x.uP,S.uniforms.uG=x.uG,S.uniforms.uF=x.uF,S.uniforms.uS=x.uS,S.uniforms.uB=x.uB,S.uniforms.uN=x.uN,S.uniforms.uT=x.uT,S.uniforms.uLip=x.uLip,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; uniform float uB; uniform mat4 uN; float neckW(vec3 p){ return smoothstep(-.074,-.122,p.y)*(1.-smoothstep(.040,.060,length(p.xz-vec2(0.,-.0235)))); } const vec3 cC=vec3(0.,.0545,-.0140), cR=vec3(.1000,.0800,.1050); float crown(vec3 p){ float d=(length((p-cC)/cR)-1.)*.094; return .5*(sqrt(d*d+.00012)-d); }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 if(uB>.01){ float d0=(length((position-cC)/cR)-1.)*.094; objectNormal=normalize(mix(objectNormal,normalize((position-cC)/(cR*cR)),smoothstep(.006,-.006,d0)*uB)); }`).replace("#include <begin_vertex>",`#include <begin_vertex>
 if(uB>.01){ transformed+=normalize((position-cC)/(cR*cR))*crown(position)*uB; }`).replace("#include <project_vertex>","vP=transformed;"+(e?"":`
 transformed=mix(transformed,(uN*vec4(transformed,1.)).xyz,neckW(position));`)+`
#include <project_vertex>`).replace("#include <defaultnormal_vertex>",(e?"":`objectNormal=normalize(mix(objectNormal,mat3(uN)*objectNormal,neckW(position)));
`)+"#include <defaultnormal_vertex>"),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; uniform vec4 uM; uniform vec3 uLip; uniform float uK; uniform float uP; uniform float uG; uniform float uF; uniform float uS; uniform float uB; uniform float uT;`).replace("#include <color_fragment>",`#include <color_fragment>
   if(uB<-.5&&vP.y>.112) discard;
   if(uB>.01){ vec3 dd=normalize(vP); float az=degrees(atan(abs(dd.x),dd.z)), el=degrees(asin(clamp(dd.y,-1.,1.))); float hl=az<30.?mix(55.,49.,az/30.):az<62.?mix(49.,29.,(az-30.)/32.):az<84.?mix(29.,7.,(az-62.)/22.):az<112.?mix(7.,-7.,(az-84.)/28.):mix(-7.,-30.,clamp((az-112.)/34.,0.,1.)); float kk=smoothstep(-4.5,4.5,el-hl)*uB; vec3 gd=floor(vP*1350.); float nn=fract(sin(dot(gd,vec3(12.9898,78.233,37.719)))*43758.5453); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.80,.815,.85)*(1.-.16*step(.55,nn)),kk*.50); }
   { float w=uM.x,q=vP.x/w; float warm=exp(-pow((abs(vP.x)-.056)/.028,2.)-pow((vP.y+.036)/.024,2.))*step(0.,vP.z); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.03,.90,.86),warm*(uT>.8?1.25:.80)); float nz=exp(-pow(vP.x/.016,2.)-pow((vP.y+.034)/.012,2.))*step(.10,vP.z); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.02,.92,.89),nz*.5);
     { float ax=abs(vP.x); float fr=exp(-pow((ax-.0068-(vP.y-.030)*.22)/.0013,2.))*smoothstep(.0210,.0255,vP.y)*(1.-smoothstep(.0335,.0400,vP.y))*step(0.,vP.z); diffuseColor.rgb*=1.-.26*uF*fr; float t=clamp((-.0385-vP.y)/.0235,0.,1.), fx=mix(.0180,.0345,pow(t,.80)); float sl=exp(-pow((ax-fx)/.0030,2.))*smoothstep(-.0660,-.0600,vP.y)*(1.-smoothstep(-.0410,-.0375,vP.y))*step(0.,vP.z); diffuseColor.rgb*=1.-.085*uS*sl; } if(vP.z>.05&&abs(q)<1.06){ float qq=min(1.,q*q),tp=sqrt(1.-qq),tb=pow(1.-pow(min(1.,abs(q)),mix(2.2,6.5,uG)),mix(.72,.50,uG)); float l=uM.y+uM.z*(.45*q*q+.55*q*q*q*q*abs(q))+uK*vP.x-.0004*exp(-q*q*40.)-uM.w*tb*(1.-.25*uP), u=l+uM.w*tb*(1.-.25*uP)+.0060*uP*tp; float aa=.0006;
       float up=smoothstep(-aa,aa,vP.y-u)*(1.-smoothstep(.0052*uT*tp-.0010,.0052*uT*tp+.0018,vP.y-u-.0008*exp(-pow((abs(vP.x)-.0060)/.0045,2.)))); float lo=smoothstep(-aa,aa,l-vP.y)*(1.-smoothstep(.0074*uT*tp-.0012,.0074*uT*tp+.0028,l-vP.y)); diffuseColor.rgb=mix(diffuseColor.rgb,uLip,clamp(up+lo,0.,1.)*(uT>.8?.46:.15)*smoothstep(0.,.55,tp));
       float ins=smoothstep(-aa,aa,u-vP.y)*smoothstep(-aa,aa,vP.y-l)*step(.0008,uM.w); vec3 M=vec3(.17,.028,.035); float big=smoothstep(.009,.017,uM.w); float te=(1.-smoothstep(.15,.4,uP))*smoothstep(.0035,.0090,uM.w)*(1.-smoothstep(.0068*pow(tp,.35)*clamp(.45+abs(uM.z)/.0036,0.,1.)-aa,.0068*pow(tp,.35)*clamp(.45+abs(uM.z)/.0036,0.,1.)+aa,u-vP.y)); { float xx=vP.x*170.; float gap=smoothstep(.40,.50,abs(fract(xx+.5)-.5)); float sd=smoothstep(.0,.0030,u-vP.y)*(1.-.45*q*q)*(1.-.16*gap); M=mix(M,vec3(.96,.92,.86)*(.84+.24*sd),te*smoothstep(.10,.42,tp)); } { float md=(u+l)*.5; float gp=smoothstep(.42,.50,abs(fract(vP.x*170.+.5)-.5)); vec3 TT=vec3(.96,.92,.86)*(1.-.12*gp)*(1.-.42*(1.-smoothstep(.0003,.0011,abs(vP.y-md))))*(.86+.18*smoothstep(0.,.002,min(u-vP.y,vP.y-l))); M=mix(M,TT,uG*smoothstep(.02,.20,tb)); } float tg=(1.-uG)*big*smoothstep(.0,.0025,(l+.0085-.0040*qq)-vP.y); M=mix(M,vec3(.72,.25,.26),tg*(1.-te)); diffuseColor.rgb=mix(diffuseColor.rgb,M,ins);
       float ln=(1.-smoothstep(.0002,.0012,abs(vP.y-u)))*smoothstep(.0,.30,1.05-abs(q)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.15,.11),ln*mix(.72,.55,step(.0008,uM.w))); float cn=exp(-pow((abs(q)-1.0)/.05,2.)-pow((vP.y-u)/.0016,2.)); diffuseColor.rgb*=1.-.20*cn; float lr=(1.-smoothstep(.0002,.0012,abs(vP.y-l)))*step(.0008,uM.w)*smoothstep(.1,.5,tp); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.24,.18),lr*.45); } }`)};let v=new we(Jv(),y);v.castShadow=v.receiveShadow=!0,v.updateMorphTargets(),u.add(v);let b=Zn(512,512,(S,Y)=>{let X=Y/2,H=e?176:170,st=S.createLinearGradient(0,X-H*1.15,0,X+H);st.addColorStop(0,"#E9DAD2"),st.addColorStop(.34,"#FFFDFB"),st.addColorStop(1,"#FFFFFF"),S.fillStyle=st,S.fillRect(0,0,Y,Y),st=S.createRadialGradient(X,X,H*.98,X,X,H*1.1),st.addColorStop(0,"rgba(60,30,18,.55)"),st.addColorStop(1,"rgba(60,30,18,0)"),S.fillStyle=st,S.beginPath(),S.arc(X,X,H*1.1,0,7),S.fill(),st=S.createLinearGradient(0,X-H,0,X+H),st.addColorStop(0,"#2A1408"),st.addColorStop(.45,"#5C3015"),st.addColorStop(1,"#A9662F"),S.fillStyle=st,S.beginPath(),S.arc(X,X,H,0,7),S.fill(),S.save(),S.beginPath(),S.arc(X,X,H,0,7),S.clip();for(let Q=0;Q<120;Q++){let Mt=Q/120*Math.PI*2+Q*7%5*.01,ft=H*(.46+.05*(Q%3)),Dt=H*(.8+.12*(Q*13%7)/7);S.strokeStyle=Q%2?"rgba(214,150,84,.20)":"rgba(30,12,4,.20)",S.lineWidth=3,S.beginPath(),S.moveTo(X+Math.cos(Mt)*ft,X+Math.sin(Mt)*ft),S.lineTo(X+Math.cos(Mt)*Dt,X+Math.sin(Mt)*Dt),S.stroke()}st=S.createRadialGradient(X,X+H*.62,4,X,X+H*.62,H*.72),st.addColorStop(0,"rgba(236,172,100,.62)"),st.addColorStop(1,"rgba(236,172,100,0)"),S.fillStyle=st,S.fillRect(0,0,Y,Y),st=S.createRadialGradient(X,X,H*.8,X,X,H),st.addColorStop(0,"rgba(24,10,4,0)"),st.addColorStop(1,"rgba(24,10,4,.80)"),S.fillStyle=st,S.fillRect(0,0,Y,Y),S.restore(),S.fillStyle="#0B0504",S.beginPath(),S.arc(X,X,H*.5,0,7),S.fill(),S.fillStyle="#fff",S.beginPath(),S.ellipse(X-H*.33,X-H*.37,H*.225,H*.265,.35,0,7),S.fill(),S.globalAlpha=.85,S.beginPath(),S.arc(X+H*.34,X+H*.36,H*.095,0,7),S.fill(),S.globalAlpha=.5,S.beginPath(),S.arc(X+H*.1,X+H*.52,H*.05,0,7),S.fill()}),w=Ae("#fff",.3,{map:b,clearcoat:.55,clearcoatRoughness:.12,envMapIntensity:.55}),M=[];for(let S of[-1,1]){let Y=Pf(S*rn(.0432,.0446),rn(-.0062,-.0068),-.0136),X=new ln;X.position.copy(Y),X.rotation.y=S*.16,X.scale.set(e?1.31:1.155,e?1.42:1.25,e?.84:.82);let H=new Di(.0275,32,24),st=H.attributes.uv;for(let ce=0;ce<st.count;ce++){let ie=H.attributes.position.getX(ce),Vt=H.attributes.position.getY(ce);H.attributes.position.getZ(ce)>0?st.setXY(ce,.5+ie/.0275*.62,.5+Vt/.0275*.62):st.setXY(ce,.02,.02)}let Q=new we(H,w);Q.rotation.order="YXZ",X.add(Q);{let ce=new z,ie=new Ls(0,0,0,"YXZ"),Vt=new Ei;Q.onBeforeRender=(Ce,pt,Ft)=>{ce.setFromMatrixPosition(Ft.matrixWorld),u.worldToLocal(ce);let Gt=Math.atan2(ce.x,ce.z),It=Math.abs(Gt);if(It<.45||It>2.3)return;let ke=.42*K(L((It-.45)/1))*Math.sign(Gt);ie.set(Q.rotation.x,Q.rotation.y+ke,0,"YXZ"),Vt.setFromEuler(ie),Q.matrix.compose(Q.position,Vt,Q.scale),Q.matrixWorld.multiplyMatrices(Q.parent.matrixWorld,Q.matrix)}}let Mt=l.clone();Mt.color.set(e?"#E9AE88":"#E6AE8A"),Mt.sheen=0;let ft=new we(new Di(.029,28,16,0,Math.PI*2,0,Math.PI/2),Mt),Dt=new we(new Aa(.029,e?.0025:.0019,8,28,Math.PI),d);Dt.rotation.x=Math.PI/2;let Ot=new ln;Ot.add(ft,Dt),X.add(Ot);let Ee=new we(new Di(.0288,28,12,0,Math.PI*2,0,Math.PI/2),Mt);if(Ee.rotation.x=Math.PI+.66,X.add(Ee),e){let ce=Bu([gt(S*.019,2e-4,.0225),gt(S*.0252,6e-4,.0155),gt(S*.03,.003,.008),gt(S*.0338,.0078,.0045)],.0031,d,18,8,ie=>Math.pow(1-ie,.62)*.98+.03);Ot.add(ce)}u.add(X),M.push({e:Q,L:Ot,s:S,low:Ee,g:X,wing:e?Ot.children[Ot.children.length-1]:null})}let E=[-1,1].map(S=>[Y=>-.0128+.0088*Y*Y,Y=>.005-.0128*Y*Y].map((Y,X)=>{let H=rn(.0432,.0446),st=rn(-.0062,-.0068),Q=e?.0255:.0226,Mt=[],ft=e?1.2:1.02;for(let Ot=0;Ot<=10;Ot++){let Ee=U(-1,ft,Ot/10),ce=Ee>1?Y(1)+(X?-.003:.003)*(Ee-1)/.2:Y(Ee);Mt.push(Pf(S*(H+Ee*Q),st+ce,9e-4))}let Dt=Bu(Mt,e?.0029:.0027,d,34,10,Ot=>(e?.4+.85*Math.pow(Ot,.7):.55+.6*Math.sin(Math.PI*L(Ot)))*Math.sqrt(L(Ot*9+.05))*Math.sqrt(L((1-Ot)*(e?4:9)+.02)));return Dt.castShadow=!1,Dt.visible=!1,u.add(Dt),Dt})),C=Ae("#1E1512",.95),T=[-1,1].map(S=>{let Y=Bu([0,1,2,3].map(X=>{let H=(e?.0215:.0205)+X*(e?.015:.016);return Pf(S*H,(e?[.0428,.0466,.0462,.0398]:[.0408,.0434,.043,.0367])[X],.0015)}),e?.0026:.0044,C,22,10,X=>(e?.42+.7*Math.sin(Math.PI*L(X*.8+.12)):U(1.02,.52,Math.pow(X,1.4))*(.8+.2*Math.sin(Math.PI*L(X*1.6))))*Math.sqrt(L(X*7+.02))*Math.sqrt(L((1-X)*6)));return u.add(Y),Y});if(e){let S=new ln,Y=64,X=112,H=new Oe(Y,X,m);for(let ft=0;ft<=Y;ft++)for(let Dt=0;Dt<=X;Dt++){let Ot=Hf(ft/Y,Dt/X*Math.PI*2);H.set(ft,Dt,Ot[0],Ot[1],Ot[2])}H.done(),S.add(H.mesh);let st=[];for(let ft=0;ft<48;ft++){let Dt=ft/48*Math.PI*2,Ot=Math.cos(Dt),Ee=Math.sin(Dt),ce=(Ee>0?U(56,45,Ee):U(56,64,-Ee))*Tn,ie=Hf(0,Dt);st.push(gt(ie[0]*1.004,ie[1]*1.004,ie[2]*1.004))}let Q=new Yi(st,!0);{let ft=new Oe(10,72,a("#FFFFFF"));for(let Dt=0;Dt<=10;Dt++)for(let Ot=0;Ot<=72;Ot++){let Ee=U(-8,188,Ot/72)*Tn,ce=Math.cos(Ee),ie=Math.sin(Ee),Vt=(ie>0?U(56,45,ie):U(56,64,-ie))*Tn,Ce=.135*Math.pow(L((ie+.1)/1.1),.8),pt=Dt/10,Ft=Vt+.05-(Ce+.05)*pt,Gt=Math.sin(Ft)*ce*Go[0],It=Math.sin(Ft)*ie*Go[1],ke=Math.cos(Ft)*Go[2],Ve=Math.hypot(Gt,It,ke);Gt/=Ve,It/=Ve,ke/=Ve;let Mn=Vo(Gt,It,ke,.6,0)+.0042*Math.sqrt(L((1-pt)*4));ft.set(Dt,Ot,Gt*Mn,It*Mn,ke*Mn)}ft.done(),ft.mesh.castShadow=!1,S.add(ft.mesh)}let Mt=new we(new ia(Q,96,.0085,10,!0),m);Mt.castShadow=!0,S.add(Mt),u.add(S)}else{let S=new ln;S.scale.x=.927,S.position.set(0,.029,-.002),S.rotation.x=-.115;{let H=Zn(256,256,(Vt,Ce,pt)=>{Vt.fillStyle="#808080",Vt.fillRect(0,0,Ce,pt);for(let Ft=0;Ft<pt;Ft+=8)Vt.fillStyle="#9a9a9a",Vt.fillRect(0,Ft,Ce,4),Vt.fillStyle="#666",Vt.fillRect(0,Ft+5,Ce,2)});H.wrapS=H.wrapT=mi,H.repeat.set(1,3.2),H.colorSpace=Ai;let st=a(t.b||"#FFFEFB",{bumpMap:H,bumpScale:.55}),Q=120,Mt=240,ft=new Oe(Q,Mt,st),Dt=.034,Ot=[[Vt=>.066-Dt*Math.sin(Vt),.033,.0125],[Vt=>.066+Dt*Math.sin(Vt),.033,.0195],[Vt=>.112+.016*Math.sin(Vt+.9),.03,.0085],[Vt=>.118-.018*Math.sin(Vt+.4),.027,.0135]],Ee=Vt=>Math.min(Ot[0][0](Vt)-Ot[0][1],Ot[1][0](Vt)-Ot[1][1])*.55+.45*-(Math.log(Math.exp(-(Ot[0][0](Vt)-.033)*140)+Math.exp(-(Ot[1][0](Vt)-.033)*140))/140),ce=.158;for(let Vt=0;Vt<=Q;Vt++)for(let Ce=0;Ce<=Mt;Ce++){let pt=Ce/Mt*Math.PI*2,Ft=Ee(pt)+.002,Gt=Vt/Q,It=Gt<.04?Ft+.004*(Gt/.04)-.002:U(Ft+.002,ce,Math.sin((Gt-.04)/.96*Math.PI/2)),ke=L((It-.045)/(ce-.045)),Ve=.1215*Math.sqrt(Math.max(0,1-Math.pow(ke,2.3))),Mn=0;Ot.forEach(([Nt,te,on],Ke)=>{let ne=(It-Nt(pt))/te;if(Math.abs(ne)<1){let yn=on*Math.pow(1-Math.pow(Math.abs(ne),4.5),.5)*(1-.1*Math.exp(-Math.pow((ne-.25)/.13,2)));yn>Mn&&(Mn=yn)}}),Gt<.04&&(Mn*=Gt/.04);let Cn=(Ve+Mn*(1-.55*ke*ke*ke))*(Vt===Q?0:Vt===Q-1?.55:1);ft.set(Vt,Ce,Math.sin(pt)*Cn*.985,It+Mn*ke*.35,Math.cos(pt)*Cn*1.02-.006)}ft.done();let ie=new ln;ie.name="qadri",ie.add(ft.mesh),S.add(ie)}S.name="wrap",u.add(S);let Y=Zn(1024,512,(H,st,Q)=>{H.fillStyle="#808080",H.fillRect(0,0,st,Q);for(let Mt=0;Mt<420;Mt++){let ft=Mt/420*st+Math.sin(Mt*7.3)*3,Dt=70+Mt*37%130;H.strokeStyle=`rgba(${Dt},${Dt},${Dt},.75)`,H.lineWidth=1+Mt%3,H.beginPath();for(let Ot=0;Ot<=Q;Ot+=16){let Ee=1-Ot/Q;H.lineTo(ft+Math.sin(Ee*11+ft*.012)*(3+15*Ee*Ee),Ot)}H.stroke()}});Y.colorSpace=Ai;let X=Ae("#0F0C0C",.46,{bumpMap:Y,bumpScale:3.2,sheen:.35,sheenRoughness:.35,sheenColor:new _e("#5A5360"),side:hn});{let H=(Q=>()=>(Q=Q*16807%2147483647)/2147483647)(4711),st=Ae("#1C1716",.58,{bumpMap:Y,bumpScale:1.9,vertexColors:!0,sheen:.22,sheenRoughness:.5,sheenColor:new _e("#564B50"),side:hn});{let Q=new ln;Q.name="crown";let Mt=(Nt,te)=>gt(Math.sin(Nt*Tn)*Math.cos(te*Tn),Math.sin(te*Tn),Math.cos(Nt*Tn)*Math.cos(te*Tn)),ft=Nt=>{let te=Math.abs(Nt);return te<30?U(54,47,te/30):te<62?U(47,25,(te-30)/32):te<84?U(25,8,(te-62)/22):te<112?U(8,-4,(te-84)/28):-10},Dt=Nt=>{mr=1;let te=Vo(Nt.x,Nt.y,Nt.z,.6,0);return mr=0,te},Ot=new ln;Ot.name="hairb",u.add(Ot);let Ee=Nt=>{let te=Math.abs(Nt);return te<78?U(26,-3,K(L((te-71)/7))):te<84?-3-1.6*Math.sin((te-78)/6*Math.PI):te<90?U(-3,11,K((te-84)/6)):te<99?11:U(11,-40,K(L((te-99)/21)))},ce=new Oe(24,232,Ae("#120E0D",.8,{side:hn}));for(let Nt=0;Nt<=24;Nt++)for(let te=0;te<=232;te++){let on=71+te/232*218,Ke=on>180?360-on:on,ne=Mt(on,U(Ee(Ke),U(26,52,K(L((Ke-71)/12))),Math.pow(Nt/24,.9))),yn=Math.asin(ne.y)/Tn,vn=Dt(ne)-6e-4+.0052*K(L(Nt/5))*K(L((Ke-71)/7))*(1-.85*K(L((yn-7)/14)));ce.set(Nt,te,ne.x*vn,ne.y*vn,ne.z*vn)}ce.done(),Ot.add(ce.mesh);let ie=new Oe(26,90,Ae("#0B0808",.75,{side:hn}));for(let Nt=0;Nt<=26;Nt++)for(let te=0;te<=90;te++){let on=-180+te*4,Ke=Mt(on,U(ft(on)+1.5,90,Nt/26)),ne=Dt(Ke)+.0012+.005*K(Nt/7);ie.set(Nt,te,Ke.x*ne,Ke.y*ne,Ke.z*ne)}ie.done(),ie.mesh.name="un",Q.add(ie.mesh);let Vt=[],Ce=[],pt=[],Ft=[],Gt=40,It=10,ke=(Nt,te,on,Ke,ne,yn=0,vn=.55)=>{let As=Vt.length/3,Si=H(),zi=Nt.length-1,Bn=fi=>{let nn=L(fi)*zi,On=Math.min(zi-1,nn|0),ji=nn-On,ii=wr=>Nt[L(wr,0,zi)],ss=wr=>te[L(wr,0,zi)],Rs=gt(Pi(ii(On-1).x,ii(On).x,ii(On+1).x,ii(On+2).x,ji),Pi(ii(On-1).y,ii(On).y,ii(On+1).y,ii(On+2).y,ji),Pi(ii(On-1).z,ii(On).z,ii(On+1).z,ii(On+2).z,ji)).normalize();return Rs.multiplyScalar(Dt(Rs)+Pi(ss(On-1),ss(On),ss(On+1),ss(On+2),ji))};for(let fi=0;fi<=Gt;fi++){let nn=fi/Gt,On=Bn(nn),ji=Bn(nn+.012).sub(Bn(nn-.012)).normalize(),ii=On.clone().normalize();ii.addScaledVector(ji,-ii.dot(ji)).normalize();let ss=gt().crossVectors(ji,ii),Rs=Math.cos(yn*nn),wr=Math.sin(yn*nn),ma=ss.clone().multiplyScalar(Rs).addScaledVector(ii,wr),js=ii.clone().multiplyScalar(Rs).addScaledVector(ss,-wr),jo=Math.pow(L(nn*7+.12),.5)*(Math.pow(Math.max(0,1-Math.pow(L((nn-vn)/(1-vn)),vn<.5?1.35:1.9)),vn<.5?.75:.5)*.97+.03),Mc=on*jo,yc=Ke*(.3+.7*jo);for(let Tr=0;Tr<=It;Tr++){let ga=Tr/It*Math.PI*2,Xr=Math.cos(ga)*Mc,Xa=Math.sin(ga)*yc*(1+.1*Math.cos(ga*5));Vt.push(On.x+ma.x*Xr+js.x*Xa,On.y+ma.y*Xr+js.y*Xa,On.z+ma.z*Xr+js.z*Xa),Ce.push(Si+Tr/It*.22,nn);let Ko=ne*(.9+.26*Math.sin(ga));if(pt.push(Ko,Ko*.93,Ko*.91),fi<Gt&&Tr<It){let P=As+fi*(It+1)+Tr;Ft.push(P,P+1,P+It+1,P+1,P+It+2,P+It+1)}}}};for(let Nt of[-1,1])for(let te=0;te<2;te++)for(let on=0;on<6;on++){let Ke=(on+.45*te)/5.6,ne=U(82,112,Ke),yn=(H()-.5)*4;ke([Mt(Nt*(ne-4),44),Mt(Nt*U(90,115,Ke),U(24,28,Ke)),Mt(Nt*U(102,124,Ke),U(10,8,Ke)),Mt(Nt*(U(111,134,Ke)+yn),-11),Mt(Nt*(U(117,142,Ke)+yn*.5),-31),Mt(Nt*(U(116,145,Ke)-2),-45-te*3-H()*6)],[-.0045,-.003,.0066+te*.002,.0092+te*.002,.011+te*.0025,.0215+te*.003],.0165*(.9+.25*H()),.0066,.7+.5*H(),Nt*(H()-.5)*.35)}for(let Nt=0;Nt<3;Nt++){let te=[13,14,13][Nt];for(let on=0;on<te;on++){let Ke=(on+.5*(Nt%2)+(H()-.5)*.35)/(te-1),ne=U(134,226,Ke),yn=(H()>.5?1:-1)*(2.5+H()*4),vn=H()>.5?1:-1;ke([Mt(ne,50),Mt(ne+yn*.5,27),Mt(ne-yn*.6,5),Mt(ne+yn,-15),Mt(ne-yn*.5,-33),Mt(ne+vn*5,-43-Nt*3-H()*9)],[-.0045,-.003,.007+Nt*.0022,.011+Nt*.0022,.013+Nt*.0026,.025+Nt*.0035],[.0175,.015,.012][Nt]*(.9+.3*H()),.007,.7+.5*H(),vn*.35)}}{let Nt=new Hn;Nt.setAttribute("position",new Ye(Vt,3)),Nt.setAttribute("uv",new Ye(Ce,2)),Nt.setAttribute("color",new Ye(pt,3)),Nt.setIndex(Ft),Nt.computeVertexNormals();let te=new we(Nt,st);te.castShadow=te.receiveShadow=!0,Ot.add(te),Vt.length=Ce.length=pt.length=Ft.length=0}for(let Nt of[-1,1])for(let te=0;te<3;te++){let on=[14,14,11][te];for(let Ke=0;Ke<on;Ke++){let ne=Math.max(0,(Ke+.5*(te%2)+(H()-.5)*.35)/on),yn=K(1-ne*2.6),vn=U(47,128,ne),As=gt(Nt*.035,Math.sin(vn*Tn),Math.cos(vn*Tn)).normalize(),Si=U(57,158,ne)+(H()-.5)*5,zi=U(9,-12,K(ne*1.7))+(H()-.5)*9-te*1.5,Bn=[.004,.009,.0135][te],fi=Mt(Nt*U(17,62,Math.pow(ne,.8)),U(63,66,ne)),nn=Mt(Nt*U(43,112,ne),U(43,38,ne)),On=Mt(Nt*U(56,138,ne),U(27,14,ne));ke([As,fi,nn,On,Mt(Nt*Si,zi)],[Bn+.004+.01*yn,Bn+.011+.018*yn,Bn+.012+.01*yn,Bn+.01+.003*yn,Bn*.7+.003],U(.0125,.0185,K(ne*1.6))*(.85+.35*H()),U(.0062,.008,ne),.7+.6*H(),Nt*(H()-.5)*.16,U(.3,.52,K(ne*1.5)))}}for(let Nt=0;Nt<3;Nt++){let te=[13,12,10][Nt];for(let on=0;on<te;on++){let Ke=(on+.5*(Nt%2)+(H()-.5)*.4)/(te-1),ne=U(104,256,Ke),yn=[.0075,.0115,.015][Nt];ke([Mt(180+(ne-180)*.55,86-Nt*3),Mt(180+(ne-180)*.8,62),Mt(180+(ne-180)*.95,36),Mt(ne+(H()-.5)*4,12),Mt(ne+(H()-.5)*5,-9-Nt*3+(H()-.5)*5)],[yn*.55,yn+.002,yn+.0035,yn+.002,yn*.8],.0195*(.85+.3*H()),.008,.62+.75*H(),(H()-.5)*.4)}}for(let[Nt,te,on,Ke]of[[1,20,23,0],[1,31,20,.002],[-1,29,24,.001]])ke([gt(Nt*.03,Math.sin(50*Tn),Math.cos(50*Tn)).normalize(),Mt(Nt*9,60),Mt(Nt*(te*.72),49),Mt(Nt*te*1.05,35),Mt(Nt*(te+3),on)],[.018,.034,.03,.018+Ke,.0085],.0088,.005,.95+.3*H(),Nt*.15,.34);let Ve=new Hn;Ve.setAttribute("position",new Ye(Vt,3)),Ve.setAttribute("uv",new Ye(Ce,2)),Ve.setAttribute("color",new Ye(pt,3)),Ve.setIndex(Ft),Ve.computeVertexNormals();let Mn=st.clone();Mn.side=hn;let Cn=new we(Ve,Mn);Cn.castShadow=Cn.receiveShadow=!0,Q.add(Cn),Q.visible=!1,u.add(Q)}}{let H=l.clone();H.vertexColors=!0;for(let st of[-1,1]){let Q=new we(jv(),H);Q.castShadow=Q.receiveShadow=!0,Q.position.set(st*.1045,-.015,-.006),Q.rotation.set(-.1,-st*.46,st*.05,"YXZ"),Q.scale.set(st*1.14,1.14,1.14),u.add(Q)}}}let I=new ha(7),N=new Float32Array(21),D=new ha(24),k=new Float32Array(72),nt=new ha(2),ht=new Float32Array(6),$=new ha(1),yt=new Float32Array(3),mt=e?null:new Oe(34,14,a(t.b||"#FFFEFB"));mt&&f(mt.mesh);let Ct=e?null:Ae("#C39A52",.72,{sheen:.35,sheenRoughness:.5,sheenColor:new _e("#E8CC98"),bumpMap:r,bumpScale:.05,side:hn}),Wt=e?null:new Oe(40,72,Ct,1),ge=e?[]:[0,1].map(()=>new Oe(40,6,Ct)),qe=e?null:new Oe(60,6,Ct,1),vt=e?[]:[0,1,2,3,4,5].map(()=>{let S=new ln,Y=Ct.clone();S.add(Us(.0066,Y,[1,1,.45],[0,0,0],18));let X=new we(new Aa(.0058,.0012,8,22),Y);return X.position.z=.0016,S.add(X),S.userData.m=Y,f(S)}),de=e?null:a("#17924F"),ye=e?null:new Oe(84,30,de),Ge=e?null:a("#FFFFFF"),oe=e?null:new Oe(150,34,Ge);oe&&f(oe.mesh),Wt&&(f(Wt.mesh),ge.forEach(S=>f(S.mesh)),f(qe.mesh),f(ye.mesh));let He=new Oe(2,72,a(e?"#F3C9D8":"#F4F2EE"));f(He.mesh);let Ie=new Oe(46,72,e?_:c),fe=e?null:new Oe(46,72,_,1);f(Ie.mesh),fe&&f(fe.mesh);let un=[];if(fe)for(let S of[0,1]){let Y=new Oe(46,6,h);f(Y.mesh),un.push(Y)}let bn=new Oe(44,6,h,1);f(bn.mesh);let Pt=e&&Zn(1024,512,(S,Y,X)=>{S.fillStyle=t.b||"#F7C6D8",S.fillRect(0,0,Y,X);let H=S.createLinearGradient(0,X,0,0);H.addColorStop(0,"rgba(0,0,0,0)"),H.addColorStop(1,"rgba(190,70,115,.30)"),S.fillStyle=H,S.fillRect(0,0,Y,X),S.lineCap="round";for(let[st,Q,Mt,ft]of[[.93,.13,.1,.5],[.8,.17,.13,.55],[.64,.2,.15,.5],[.44,.19,.14,.35],[.26,.15,.1,.25]])for(let Dt=0;Dt<4;Dt++)S.strokeStyle=`rgba(205,105,142,${ft/5})`,S.lineWidth=4+Dt*7,S.beginPath(),S.moveTo(Y*(.5-Q),X*(1-st)),S.quadraticCurveTo(Y*.5,X*(1-st+Mt*2),Y*(.5+Q),X*(1-st)),S.stroke()});Pt&&(Pt.wrapS=mi,Pt.offset.x=.5);let Jt=e?new Oe(22,56,a("#FFFFFF",{map:Pt,sheenColor:new _e("#FBE3EC")})):null,$t=e?(()=>{let S=new Nr;for(let X=0;X<8;X++){let H=X*Math.PI/4,st=X%2?.0062:.0165;X?S.lineTo(Math.sin(H)*st,Math.cos(H)*st):S.moveTo(0,st)}S.closePath();let Y=new we(new ea(S,{depth:.003,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2}),h);return f(Y)})():null;Jt&&f(Jt.mesh);let Se=new Oe(16,30,l),pe=f(Se.mesh);e||(Se.mesh.visible=!1);let Je=e?null:new Oe(61,10,c),Ue=e?null:new Oe(50,10,c,1),pn=Ae("#CDD0D7",.95,{side:hn}),_n=e?null:new Oe(104,3,pn,1),An=e?null:new Oe(26,18,c,1),G=e?null:new Oe(72,3,pn,1),ni=e?null:new Oe(20,3,pn,1),dn=e?null:new Oe(8,3,pn,1),zn=e?[]:Array.from({length:6},()=>{let S=new ln;S.add(Us(.004,Ae("#F3F3F6",.35),[1,1,.42],[0,0,0],16));let Y=new we(new Aa(.0036,6e-4,6,20),pn);return Y.position.z=.001,S.add(Y),f(S)}),se=e?[]:[].map(()=>f(Us(.0062,Ae("#C9A24B",.35,{metalness:.5}),[1,1,.55],[0,0,0],16)));if(Je){for(let S of[Je,Ue,_n,An,G,ni,dn])f(S.mesh);for(let S of[_n,G,ni,dn])S.mesh.castShadow=!1}let Xn=e?E2(a("#FFFFFF")):null;Xn&&(Xn.visible=!1,u.add(Xn));let ze=e?new Oe(46,4,h,1):null;ze&&f(ze.mesh);let Xe=e?a("#FFFFFF",{map:Um("#E57CA6","gold")}):p,F=e?h.clone():h,A=[-1,1].map(S=>{let Y={s:S,sl:new Oe(34,40,Xe,0,1),cu:new Oe(8,34,e?Ae("#fff",.8):c,0,1),tr:new Oe(40,8,F,0,1),h:e2(l)};return Y.fa=new Oe(22,24,l,0,1),Y.li=new Oe(5,40,Xe,0,1),f(Y.sl.mesh),f(Y.cu.mesh),f(Y.tr.mesh),f(Y.fa.mesh),f(Y.li.mesh),f(Y.h),Y.sw=new ha(1),Y.st=new Float32Array(3),Y}),ot=[-1,1].map(S=>{let Y=new ln,X=r2(l,e,S);return Y.add(X.mir),f(Y),{g:Y,s:S,...X}}),Bt=l.clone();Bt.side=hn;let Et=a(e?"#FBF1F4":"#FBFAF7"),qt=new Oe(26,32,Et),re=[-1,1].map(S=>({s:S,arm:new Oe(26,16,Et),leg:new Oe(34,18,Et),ank:new Oe(8,22,l)}));f(qt.mesh);let St=Us(1,Et,[.108,.078,.084],[0,0,0],24),bt=[-1,1].map(()=>Us(.0475,Et,[1,1,1],[0,0,0],20));f(St),bt.forEach(f),re.forEach(S=>{f(S.arm.mesh),f(S.leg.mesh),f(S.ank.mesh)});let ae=(S,Y,X,H)=>{let st=Y[0],Q=Y[1],Mt=Y[2],ft=st.distanceTo(Q)||1e-4,Dt=Q.distanceTo(Mt)||1e-4,Ot=ft+Dt,Ee=ie=>{let Vt=ie*Ot,Ce=Vt<ft?st.clone().lerp(Q,Vt/ft):Q.clone().lerp(Mt,(Vt-ft)/Dt),pt=.036,Ft=Math.abs(Vt-ft);if(Ft<pt){let Gt=st.clone().lerp(Q,1-pt/ft).lerp(Q.clone().lerp(Mt,pt/Dt),.5+(Vt-ft)/(2*pt));Ce.lerp(Gt,.55*(1-Ft/pt))}return Ce},ce=H.clone();for(let ie=0;ie<=S.n;ie++){let Vt=ie/S.n,Ce=Ee(Vt),pt=Ee(Math.min(1,Vt+.02)).sub(Ee(Math.max(0,Vt-.02))).normalize();ce.addScaledVector(pt,-ce.dot(pt)),ce.lengthSq()<1e-6&&ce.set(1,0,0),ce.normalize();let Ft=gt().crossVectors(pt,ce),Gt=Vt*(X.length-1),It=Math.min(X.length-2,Gt|0),ke=U(X[It],X[It+1],K(Gt-It));for(let Ve=0;Ve<=S.m;Ve++){let Mn=Ve/S.m*Math.PI*2,Cn=Math.cos(Mn)*ke,Nt=Math.sin(Mn)*ke;S.set(ie,Ve,Ce.x+ce.x*Cn+Ft.x*Nt,Math.max(.004,Ce.y+ce.y*Cn+Ft.y*Nt),Ce.z+ce.z*Cn+Ft.z*Nt)}}S.done()},be=e?null:a("#FFFFFF",{bumpScale:.16}),B=e?null:a("#FFFFFF",{bumpScale:.16}),_t=e?null:Ae("#17181B",.85,{side:hn}),Lt=e?null:new Oe(26,44,be,0,1),Kt=e?null:new Oe(60,14,be,1),he=e?null:new Oe(60,8,_t,1),ue=e?null:new Xs(new Di(.0046,10,8),_t,13);Lt&&([Lt,Kt,he].forEach(S=>{f(S.mesh),S.mesh.visible=!1}),ue.frustumCulled=!1,ue.visible=!1,f(ue));let je=(S,Y,X,H=1)=>{let st=Zn(S,Y,(Q,Mt,ft)=>{Q.fillStyle="#FDFCF9",Q.fillRect(0,0,Mt,ft),Q.lineCap="round";for(let[Dt,Ot,Ee,ce,ie]of X)for(let Vt of[-1,0,1]){let Ce=Mn=>[(Mn[0]+Vt)*Mt,ft*(1-Mn[1])],[pt,Ft]=Ce(Dt),[Gt,It]=Ce(Ot),[ke,Ve]=Ce(Ee);for(let Mn of[2.1,1.75,1.45,1.18,.94,.72,.52,.34])Q.lineWidth=ce*Mn*Mt,Q.strokeStyle=`rgba(112,104,92,${ie*.42})`,Q.beginPath(),Q.moveTo(pt,Ft),Q.quadraticCurveTo(Gt,It,ke,Ve),Q.stroke()}for(let[Dt,Ot]of[[.93,.012],[.955,.006],[.905,.006]])Q.fillStyle="rgba(140,130,112,.20)",Q.fillRect(0,ft*(1-Dt),Mt,ft*Ot);for(let Dt=0;Dt<5200;Dt++){Q.fillStyle=Dt%2?"rgba(255,255,255,.40)":"rgba(120,112,98,.055)",Q.beginPath();let Ot=Math.sin(Dt*12.9898)*43758.5453,Ee=Math.sin(Dt*78.233)*24634.6345;Q.arc((Ot-Math.floor(Ot))*Mt,(Ee-Math.floor(Ee))*ft,1.1+Dt%3*.5,0,7),Q.fill()}});return st.wrapS=mi,st},zt=[],fn=[];for(let S=0;S<8;S++){let Y=S/7;zt.push([[.665-.012*S,.1+.03*S],[.56-.03*S,.36+.04*S],[.7-.095*S,1.02-.05*Y],.0105+.004*(S*5%3)/2,.03]),zt.push([[.7+.012*S,.1+.03*S],[.86+.02*S,.3+.045*S],[.9+.08*S,1-.06*Y],.01+.004*(S*7%3)/2,.028])}for(let S=0;S<15;S++){let Y=(S+.35+.25*Math.sin(S*2.7))/15;fn.push([[Y,.36],[Y+.012*Math.sin(S*1.9),.62],[Y+.02*Math.sin(S*3.1),1],.0085+.005*(S*5%4)/3,.026])}fn.push([[.055,.36],[.075,.62],[.04,1],.014,.04]);let Be=[];for(let S=0;S<7;S++)Be.push([[(S+.3)/7,0],[(S+.45)/7,.5],[(S+.2)/7,1],.02,.03]);let me=e?null:Ae("#FDFCF9",.98,{bumpMap:(()=>{let S=Zn(256,256,(Y,X,H)=>{Y.fillStyle="#808080",Y.fillRect(0,0,X,H);for(let st=0;st<4200;st++){let Q=90+st*67%80;Y.fillStyle=`rgb(${Q},${Q},${Q})`,Y.fillRect(st*73%X,st*41%H,2,3)}});return S.wrapS=S.wrapT=mi,S.repeat.set(9,7),S.colorSpace=Ai,S})(),bumpScale:2.2,side:hn,sheen:.25,sheenRoughness:.8}),mn=S=>{let Y=me.clone();return Y.map=je(1024,512,S),Y},di=e?null:mn(zt),ds=e?null:mn(fn),gc=e?null:mn(Be),yr=e?null:new Oe(110,8,me,1),Va=e?null:new Oe(60,8,me,1);yr&&[yr,Va].forEach(S=>{f(S.mesh),S.mesh.visible=!1});let Zo={R:null,L:null},ti=!1,is=0,xc=Us(1,new Ni({color:"#7A2E33",roughness:.5})),Es=new ln;{let S=Ae("#1F5C46",.55),Y=Ae("#FBF4E2",.92),X=Zn(256,360,(Q,Mt,ft)=>{Q.fillStyle="#1F5C46",Q.fillRect(0,0,Mt,ft),Q.strokeStyle="#D9B25A",Q.lineWidth=7,Q.strokeRect(20,20,Mt-40,ft-40),Q.lineWidth=2.5,Q.strokeRect(34,34,Mt-68,ft-68),Q.translate(Mt/2,ft/2);for(let Dt of[62,40]){Q.beginPath();for(let Ot=0;Ot<=16;Ot++){let Ee=Ot*Math.PI/8,ce=Ot%2?Dt*.72:Dt;Q.lineTo(Math.sin(Ee)*ce,Math.cos(Ee)*ce)}Q.stroke()}Q.fillStyle="#D9B25A",Q.beginPath(),Q.arc(0,0,9,0,7),Q.fill()}),H=Zn(256,340,(Q,Mt,ft)=>{Q.fillStyle="#FCF6E8",Q.fillRect(0,0,Mt,ft),Q.strokeStyle="#C9A45A",Q.lineWidth=3,Q.strokeRect(18,18,Mt-36,ft-36),Q.strokeStyle="rgba(60,46,34,.78)",Q.lineCap="round";for(let Dt=0;Dt<9;Dt++){Q.lineWidth=5,Q.beginPath();let Ot=Mt-38,Ee=Dt===8?Mt*.45:38;for(;Ot>Ee;){let ce=14+(Ot*7+Dt*31)%26;Q.moveTo(Ot,50+Dt*30),Q.quadraticCurveTo(Ot-ce/2,50+Dt*30+((Ot+Dt)%3-1)*7,Math.max(Ee,Ot-ce),50+Dt*30),Ot-=ce+8}Q.stroke()}});for(let Q of[-1,1]){let Mt=new ln,ft=new we(new os(.118,.0045,.168),S);ft.position.set(Q*.059,0,0);let Dt=new we(new na(.112,.162),Ae("#fff",.55,{map:X}));Dt.rotation.x=Math.PI/2,Dt.position.set(Q*.059,-.0026,0);let Ot=14,Ee=new Oe(2,Ot,Y,1,Q>0?1:0),ce=pt=>.0045+.0125*Math.pow(Math.sin(Math.PI*Math.pow(L(pt),.55)),.8)+.002,ie=new na(.109,.156,Ot,1);ie.rotateX(-Math.PI/2);{let pt=ie.attributes.position,Ft=ie.attributes.uv;for(let Gt=0;Gt<pt.count;Gt++){let It=(pt.getX(Gt)+.0545)/.109,ke=Q>0?It:1-It;pt.setXYZ(Gt,Q*(ke*.109+.001),ce(ke),pt.getZ(Gt))}}ie.computeVertexNormals();let Vt=new we(ie,Ae("#fff",.95,{map:H,side:hn})),Ce=new we(new os(.108,.009,.155),Y);Ce.position.set(Q*.055,.0055,0),Mt.add(ft,Dt,Ce,Vt),Mt.rotation.z=Q*.2,Mt.traverse(pt=>{pt.castShadow=!0}),Es.add(Mt)}let st=new we(new Ds(.006,.006,.168,12,1),S);st.rotation.x=Math.PI/2,Es.add(st)}Es.visible=!1,f(Es);let _c=Ae("#9A6E3F",.8),Wa=Ae("#EBD9B4",.95),Jo=()=>{let S=new ln,Y=new we(new Ds(.0036,.004,.088,12),_c),X=new we(new Ds(.0052,.0038,.013,12),Wa);return X.position.y=.05,S.add(Y,X),S.traverse(H=>H.castShadow=!0),S},Ui=e?null:new ln;if(Ui){let S=Ae("#7A4A22",.32,{metalness:.05}),Y=new Xs(new Di(.0058,12,10),S,33);Y.frustumCulled=!1,Y.castShadow=!0,Ui.add(Y,Us(.0062,Ae("#D8A73E",.3,{metalness:.7}),[.8,1.7,.8],[0,0,0],14));let X=new we(new ta(.0085,.03,14),Ae("#1A6F4E",.9));Ui.add(X),f(Ui)}let fs=new Xs(new Di(.0062,16,12),Ae("#8A5426",.28,{clearcoat:.5}),33);fs.frustumCulled=!1,fs.castShadow=!0,fs.visible=!1,f(fs);let vr=new ln;vr.add(Us(.0066,Ae("#D8A73E",.3,{metalness:.7}),[.8,1.7,.8],[0,0,0],14));{let S=new we(new ta(.0085,.03,14),Ae(e?"#A4476F":"#1A6F4E",.9));S.position.y=-.022,vr.add(S)}vr.visible=!1,f(vr);let Sr=new Oe(120,5,Ae("#E9D9B8",.8));Sr.mesh.visible=!1,Sr.mesh.castShadow=!1,f(Sr.mesh);let Js=new ln;{let S=new zl([[0,-.03],[.018,-.03],[.021,-.026],[.024,0],[.027,.03],[.0255,.031],[.0225,0],[.019,-.022],[0,-.023]].map(H=>new kt(...H)),28),Y=new we(S,Ae("#E9F3F6",.18,{clearcoat:.8}));Y.castShadow=!0;let X=new we(new Ea(.0245,24),Ae("#8CC6E3",.1));X.rotation.x=-Math.PI/2,X.position.y=.018,Js.add(Y,X)}Js.visible=!1,f(Js);let pa=Us(.0115,Ae("#5A2C15",.35,{clearcoat:.4}),[.78,1.35,.78],[0,0,0],18);pa.visible=!1,f(pa);let br=new we(new Di(.085,36,28),Ae("#fff",.5,{map:Zn(512,256,(S,Y,X)=>{S.fillStyle="#FDFDFB",S.fillRect(0,0,Y,X);for(let H=0;H<4;H++)for(let st=0;st<6;st++){let Q=(st+H%2*.5+.25)*Y/6,Mt=(H+.5)*X/4,ft=1/Math.max(.35,Math.sin((H+.5)/4*Math.PI));S.fillStyle=(st+H)%2?"#1F7A4F":"#E0A93A",S.beginPath();for(let Dt=0;Dt<5;Dt++){let Ot=Dt*1.2566-1.57;S.lineTo(Q+Math.cos(Ot)*17*ft,Mt+Math.sin(Ot)*17)}S.fill()}})}));br.castShadow=!0,br.visible=!1,n.add(br);let Gr=new we(new os(3.6,.01,.66),[0,1,2,3,4,5].map(S=>S===2?new Ni({roughness:.95,map:Zn(1024,190,(Y,X,H)=>{Y.fillStyle="#2F7F9E",Y.fillRect(0,0,X,H);for(let st=0;st<6;st++)Y.fillStyle=st%2?"#3A90B0":"#2F7F9E",Y.fillRect(st*X/6,0,X/6,H);Y.strokeStyle="#F2E6C9",Y.lineWidth=5,Y.strokeRect(8,8,X-16,H-16)})}):new Ni({color:"#24657E",roughness:1})));Gr.receiveShadow=!0,Gr.visible=!1,n.add(Gr);let ws=new we(new Di(1,40,24),a(e?"#F3D3DF":"#DCE8EE"));{let S=ws.geometry.attributes.position;for(let Y=0;Y<S.count;Y++){let X=H=>Math.sign(H)*Math.pow(Math.abs(H),.55);S.setXYZ(Y,X(S.getX(Y)),S.getY(Y),X(S.getZ(Y)))}ws.geometry.computeVertexNormals()}ws.scale.set(.15,.05,.205),ws.castShadow=ws.receiveShadow=!0,ws.visible=!1,n.add(ws);let R=new we(new os(1.75,.012,.72),Ae(e?"#E3B9C8":"#A9C6D6",.95));R.receiveShadow=!0,R.visible=!1,n.add(R);let O=new we(new Eo(.03,1),Ae("#8C8F93",.95));O.scale.set(1.15,.8,1),O.castShadow=!0,O.visible=!1,f(O);let ut=new ln;{let S=Ae("#3E9A52",.7,{side:hn}),Y=new we(new Ds(.0034,.0046,.115,10),Ae("#7A5230",.9));Y.position.y=.055,ut.add(Y);for(let H=0;H<9;H++){let st=H*2.399,Q=.05+H*.0085,Mt=Us(.021*(1-.045*H),S,[.52,.16,1],[0,0,0],14),ft=new ln;Mt.position.z=.021,ft.add(Mt),ft.position.y=Q,ft.rotation.set(-.55-.06*H,st,0,"YXZ"),ut.add(ft)}let X=Us(.034,Ae("#6B4527",1),[1,.42,1],[0,.002,0],18);X.name="soil",ut.add(X),ut.traverse(H=>{H.castShadow=!0})}ut.visible=!1,f(ut);let rt=f(Jo());rt.visible=!1;let et=null;if(!e){et=Jo();{let S=36*Tn,Y=.0905,X=.1105,H=Math.sin(S),st=Math.cos(S);et.position.set(H*X*.985,Y,st*X*1.02-.006),et.userData.p=et.position.clone(),et.quaternion.setFromUnitVectors(gt(0,1,0),gt(-H*.14+st*.1,1,-st*.14-H*.1).normalize()),u.getObjectByName("wrap").add(et)}}let ee=e?null:D2(),Te=e?null:u.getObjectByName("wrap"),Qt={};ee&&(Te.add(ee),et.userData.q=et.quaternion.clone());let xe=()=>{let S=qa(),Y=S+"|"+le.hatColor+"|"+le.capColor,X=Te.getObjectByName("qadri");u.getObjectByName("crown").visible=S==="none",u.getObjectByName("hairb").visible=S!=="bald",x.uB.value=S==="bald"?1:S==="none"?0:-1;let H=["qadri","haqqani","baalawi","shami"].includes(S),st=Mr[le.hatColor]||Mr.white;X.visible=S==="qadri",S==="qadri"&&X.children[0].material.color.set(st),mt&&(mt.mesh.visible=H&&S!=="shami",mt.mesh.material.color.set(st));for(let Mt in Qt)Qt[Mt].visible=!1;if(S!=="qadri"&&S!=="none"&&S!=="bald"){if(!Qt[Y]){Qt[Y]=S==="doppa"?m2(qu[le.hatColor]?le.hatColor:"green"):S==="aslami"?x2(za[le.hatColor]?le.hatColor:"white",a):S==="lace"?_2(za[le.hatColor]?le.hatColor:"white"):S==="knit"?w2(le.hatColor):S==="shami"?T2(le.hatColor,"white",a):S==="baalawi"?R2(le.hatColor,a):S==="round"?I2(le.hatColor,a):S==="qari"?F2(le.hatColor,a):S==="ottoman"?L2(le.hatColor):M2(Mr[le.hatColor]?le.hatColor:"white",le.capColor||"#1F6B4A",a),Qt[Y].traverse(ft=>{ft.castShadow=ft.receiveShadow=!0}),Qt[Y].userData.head?u.add(Qt[Y]):Te.add(Qt[Y]);let Mt={doppa:[.947,1,1,-.015],aslami:[.952,1,1.005,-.019],lace:[.947,1,1,-.015],shami:[.952,1,1,-.0125],round:[.952,.96,.995,-.008],qari:[.952,1,1,-.0095],ottoman:[.972,1,1.005,-.0075],knit:[.982,1,.985,-.003]}[S];Mt&&(Qt[Y].scale.set(Mt[0],Mt[1],Mt[2]),Qt[Y].position.set(0,Mt[3],S==="knit"?0:-.003),Qt[Y].rotation.x={aslami:-.125,doppa:-.105,lace:-.105,knit:-.045,shami:-.085,round:-.085,qari:-.085,ottoman:-.075}[S]||0)}Qt[Y].visible=!0}let Q={bald:[0,0,0,1],qadri:[.085,.1335,-.2,1],haqqani:[.099,.1532,0,.95],doppa:[.07,.1205,0,.72],aslami:[.072,.1225,-.02,.8],lace:[.074,.1185,0,.95],none:[0,0,0,1],knit:[0,0,0,1],round:[0,0,0,1],qari:[0,0,0,1],ottoman:[0,0,0,1],baalawi:[.0915,.148,-.18,.92],shami:[.07,.126,-.02,.85]}[S];ee.userData.paint(le.nalColor),ee.position.set(0,Q[0],Q[1]),ee.rotation.x=Q[2],ee.scale.setScalar(Q[3]),H?(et.parent!==Te&&Te.add(et),et.position.copy(et.userData.p),et.quaternion.copy(et.userData.q),S==="haqqani"&&et.position.set(.0855,.116,.0885),S==="baalawi"&&et.position.set(.0825,.1055,.0725),S==="shami"&&et.position.set(.076,.0765,.077)):(u.add(et),et.position.set(.1165,.015,.017),et.quaternion.setFromUnitVectors(gt(0,1,0),gt(-.1,-.22,1).normalize()))},Re=new ln;{let S=Ae("#C99A35",.32,{metalness:.7}),Y=Ae("#1E1613",.9),X=new Ni({color:"#5A1A0C",emissive:"#FF5A1F",emissiveIntensity:.9});[[.03,.034,.008,.004],[.01,.018,.03,.022],[.036,.016,.02,.046],[.038,.036,.012,.061]].forEach(([Q,Mt,ft,Dt])=>{let Ot=new we(new Ds(Q,Mt,ft,4),S);Ot.rotation.y=Math.PI/4,Ot.position.y=Dt,Ot.castShadow=!0,Re.add(Ot)});for(let[Q,Mt]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let ft=new we(new ta(.0085,.022,4),S);ft.position.set(Q*.0215,.077,Mt*.0215),ft.rotation.y=Math.PI/4,Re.add(ft)}let st=new we(new Ds(.029,.029,.004,4),Y);st.rotation.y=Math.PI/4,st.position.y=.067,Re.add(st);for(let Q=0;Q<5;Q++){let Mt=new we(new Eo(.0068),X);Mt.position.set(Math.sin(Q*2.4)*.013,.071,Math.cos(Q*2.4)*.013),Re.add(Mt)}}Re.visible=!1,f(Re);let en=Zn(128,128,(S,Y)=>{let X=S.createRadialGradient(64,64,4,64,64,62);X.addColorStop(0,"rgba(255,255,255,.55)"),X.addColorStop(.5,"rgba(255,255,255,.22)"),X.addColorStop(1,"rgba(255,255,255,0)"),S.clearRect(0,0,Y,Y),S.fillStyle=X,S.fillRect(0,0,Y,Y)}),Rn=Array.from({length:16},()=>{let S=new El(new Mo({map:en,color:"#F4F1EC",transparent:!0,depthWrite:!1,opacity:0}));return S.visible=!1,f(S)}),Le=2,gn=0,In={t:1,x:0,y:0,cx:0,cy:0},Yn=gt(1,0,0),$n={},Ii=new Array(24).fill(92),Fe=new Array(24).fill(.75),Bi=Array.from({length:24},(S,Y)=>[(Y+1)%24,(Y+23)%24]),jt={on:!1,e:null,y:null,cx:null,cz:null,sx:0,sz:0,vx:0,vz:0,fl:0,vf:0,pj:null,px:0},vi=12,an=24,Vr=new ha(vi*an),$i=new Float32Array(vi*an*3),$s=[],Fn=[],xi=[];for(let S=0;S<vi;S++)for(let Y=0;Y<an;Y++){let X=S/(vi-1);$s.push(U(300,36,Math.pow(X,.75))),Fn.push(.92*Math.pow(X,1.15));let H=[S*an+(Y+1)%an,S*an+(Y+an-1)%an];S&&H.push((S-1)*an+Y),S<vi-1&&H.push((S+1)*an+Y),xi.push(H)}let Oi=0,ei=0,_i=S=>.46+.54*S/(vi-1);function Ts(S,Y,X,H){let st=Y<.34&&!S.sp&&!(S.ln>.02)&&!(S.cs>.05);if(Oi=st?1-K(L((Y-.14)/.2)):0,!st||S.cw){Vr.rest(),Oi=0;return}ei=H;let Q=Ie.n,Mt=Ie.m,ft=Mt+1,Dt=Ie.p,Ot=s.position;for(let Vt=0;Vt<vi;Vt++){let Ce=_i(Vt)*Q,pt=Math.min(Q-1,Ce|0),Ft=Ce-pt;for(let Gt=0;Gt<an;Gt++){let It=Gt*Mt/an,ke=It|0,Ve=It-ke,Mn=(pt*ft+ke)*3,Cn=((pt+1)*ft+ke)*3,Nt=(Vt*an+Gt)*3;for(let te=0;te<3;te++)$i[Nt+te]=U(U(Dt[Mn+te],Dt[Mn+3+te],Ve),U(Dt[Cn+te],Dt[Cn+3+te],Ve),Ft)+(te===0?Ot.x:te===1?Ot.y:Ot.z)}}let Ee=[],ce=[],ie=[];for(let Vt=0;Vt<vi;Vt++){let Ce=0,pt=0;for(let Ft=0;Ft<an;Ft++)Ce+=$i[(Vt*an+Ft)*3],pt+=$i[(Vt*an+Ft)*3+2];Ee.push(Ce/an),ce.push(pt/an)}Vr.step($i,X,$s,.26,Fn,(Vt,Ce)=>{let pt=(Vt/an|0)/(vi-1),Ft=Vt%an/an*6.283,Gt=pt*pt*(Math.sin(H*.83+Ft)+.65*Math.sin(H*1.93+Ft*2+pt*3));return Ce===1?0:.42*Gt*(Ce?Math.cos(Ft):Math.sin(Ft))},xi,150,(Vt,Ce,pt)=>{let Ft=Vt/an|0,Gt=Ft/(vi-1),It=Vt*3;if(!Ft){Ce[It]=Ce[It+1]=Ce[It+2]=0,pt[It]=pt[It+1]=pt[It+2]=0;return}let ke=$i[It]-Ee[Ft],Ve=$i[It+2]-ce[Ft],Mn=Math.hypot(ke,Ve)||1;ke/=Mn,Ve/=Mn;let Cn=Ce[It]*ke+Ce[It+2]*Ve,Nt=-.01*Gt,te=.085*Gt,on=L(Cn,Nt,te);if(on!==Cn){Ce[It]+=(on-Cn)*ke,Ce[It+2]+=(on-Cn)*Ve;let vn=pt[It]*ke+pt[It+2]*Ve;(Cn<Nt&&vn<0||Cn>te&&vn>0)&&(pt[It]-=vn*ke*1.15,pt[It+2]-=vn*Ve*1.15)}let Ke=-Ve,ne=ke;Cn=Ce[It]*Ke+Ce[It+2]*ne;let yn=L(Cn,-.06*Gt,.06*Gt);yn!==Cn&&(Ce[It]+=(yn-Cn)*Ke,Ce[It+2]+=(yn-Cn)*ne,pt[It]*=.8,pt[It+2]*=.8),Ce[It+1]=L(Ce[It+1],-.004*Gt,.05*Gt)})}let $o=(S,Y,X)=>{let H=L((S-.46)/.54)*(vi-1),st=Math.min(vi-2,H|0),Q=H-st,Mt=Y*an,ft=(Mt|0)%an,Dt=(ft+1)%an,Ot=Mt-(Mt|0),Ee=Vr.d;for(let ce=0;ce<3;ce++)X[ce]=Oi*U(U(Ee[(st*an+ft)*3+ce],Ee[(st*an+Dt)*3+ce],Ot),U(Ee[((st+1)*an+ft)*3+ce],Ee[((st+1)*an+Dt)*3+ce],Ot),Q);return X},Wr=[0,0,0];function v1(S,Y,X,H){let st=Ie.n,Q=Ie.m,Mt=Ie.p,ft=Q+1;jt.e||(jt.e=new Float32Array((st+1)*ft),jt.y=new Float32Array(st+1),jt.cx=new Float32Array(st+1),jt.cz=new Float32Array(st+1),jt.b=new Float32Array((st+1)*ft));for(let pt=0;pt<=st;pt++){let Ft=0,Gt=0,It=0;for(let ke=0;ke<Q;ke++){let Ve=(pt*ft+ke)*3;Ft+=Mt[Ve],Gt+=Mt[Ve+1],It+=Mt[Ve+2]}jt.cx[pt]=Ft/Q,jt.y[pt]=Gt/Q,jt.cz[pt]=It/Q}let Dt=(S.jy||0)+(S.ay||0),Ot=S.jx||0;if(H>1e-4&&jt.pj!==null){let pt=Math.min(H,.05),Ft=(Dt-jt.pj)/pt,Gt=(Ot-jt.px)/pt,It=-(S.wd||0),ke=-Gt*.1,Ve=L(-Ft*.055,-.02,.1);jt.vz+=((It-jt.sz)*90-jt.vz*11)*pt,jt.vx+=((ke-jt.sx)*90-jt.vx*11)*pt,jt.vf+=((Ve-jt.fl)*120-jt.vf*13)*pt,jt.sz+=jt.vz*pt,jt.sx+=jt.vx*pt,jt.fl+=jt.vf*pt}else jt.sz=-(S.wd||0),jt.sx=0,jt.fl=0,jt.vx=jt.vz=jt.vf=0;jt.pj=Dt,jt.px=Ot;let Ee=Math.abs(S.lz-S.rz)+Math.abs(S.ly)+Math.abs(S.ry)+Math.abs(S.fs||0)+Math.abs(jt.sz)+Math.abs(jt.sx)+Math.abs(jt.fl);if(jt.on=X<.3&&!S.bare&&!S.sp&&(Ee>.004||(S.kb||0)>.01),!jt.on)return;let ce=[];for(let pt of[-1,1]){let Ft=pt>0?S.lz:S.rz,Gt=pt>0?S.ly:S.ry,It=(pt>0?S.ftl:S.ft)*Tn,ke=pt*(.056+(S.fs||0))+S.fx,Ve=Zo[pt>0?"L":"R"],Mn=[Ve[0].x,Ve[0].y-.02,Ve[0].z],Cn=[ke,Gt+.065,.012+Ft],Nt=Cn[0]-Mn[0],te=Cn[1]-Mn[1],on=Cn[2]-Mn[2],Ke=Math.hypot(Nt,te,on),ne=Math.sqrt(Math.max(0,.09-Math.min(.09,Ke*Ke/4))),yn=Math.max(0,ne-.095)*1.05+.012,vn=1/Ke,As=[Ve[1].x,Ve[1].y,Ve[1].z],Si=[ke,Gt+.03+Math.sin(-It)*.05,.105+Ft],zi=[ke,Gt+.034,-.04+Ft],Bn=(fi,nn,On,ji,ii)=>{for(let ss=0;ss<=ii;ss++){let Rs=ss/ii;ce.push([U(fi[0],nn[0],Rs),U(fi[1],nn[1],Rs),U(fi[2],nn[2],Rs),U(On,ji,Rs)])}};Bn(Mn,As,.07,.06,6),Bn(As,Cn,.058,.05,7),Bn(zi,Si,.048,.044,4)}let ie=jt.e;ie.fill(0);let Vt=0;for(let pt=0;pt<=st;pt++){if(pt/st<.46){Vt=pt;continue}let Ft=jt.y[pt],Gt=jt.cx[pt],It=jt.cz[pt],ke=ce.filter(Ve=>Math.abs(Ve[1]-Ft)<Ve[3]);for(let Ve=0;Ve<=Q;Ve++){let Mn=(pt*ft+Ve)*3,Cn=Mt[Mn]-Gt,Nt=Mt[Mn+2]-It,te=Math.hypot(Cn,Nt)||1e-4,on=Cn/te,Ke=Nt/te,ne=te;for(let yn of ke){let vn=yn[1]-Ft,As=yn[3]*yn[3]-vn*vn,Si=yn[0]-Gt,zi=yn[2]-It,Bn=on*Si+Ke*zi,fi=As-(Si*Si+zi*zi)+Bn*Bn;if(fi>0){let nn=Bn+Math.sqrt(fi)+.01;nn>ne&&(ne=nn)}}ie[pt*ft+Ve]=ne-te,jt.b[pt*ft+Ve]=te}}let Ce=new Float32Array(ft);for(let pt=Vt+1;pt<=st;pt++){let Ft=pt*ft,Gt=Math.abs(jt.y[pt]-jt.y[pt-1]);for(let It=0;It<=Q;It++)ie[Ft+It]=Math.max(ie[Ft+It],ie[Ft-ft+It]-.42*Gt)}for(let pt=st-1;pt>Vt;pt--){let Ft=pt*ft,Gt=Math.abs(jt.y[pt]-jt.y[pt+1]);for(let It=0;It<=Q;It++)ie[Ft+It]=Math.max(ie[Ft+It],ie[Ft+ft+It]-1.05*Gt)}for(let pt=Vt+1;pt<=st;pt++){let Ft=pt*ft;for(let Gt=0;Gt<12;Gt++){for(let It=0;It<Q;It++)Ce[It]=(ie[Ft+(It+Q-1)%Q]+ie[Ft+It]*2+ie[Ft+(It+1)%Q])/4;for(let It=0;It<Q;It++)ie[Ft+It]=Math.max(ie[Ft+It]*(Gt<7?1:.65)+Ce[It]*(Gt<7?0:.35),Ce[It])}ie[Ft+Q]=ie[Ft]}}let qr=(S,Y=1,X=1)=>{let H=X&&Oi>0;if(!jt.on&&!H)return;let st=Ie.n,Q=Ie.m,Mt=Q+1,ft=S.p,Dt=jt.y,Ot=jt.e;for(let Ee=0;Ee<ft.length;Ee+=3){let ce=ft[Ee+1];if(ce>Dt[st*.44|0])continue;let ie=st*.44|0;for(;ie<st-1&&Dt[ie+1]>ce;)ie++;let Vt=L((Dt[ie]-ce)/(Dt[ie]-Dt[ie+1]||1)),Ce=U(jt.cx[ie],jt.cx[ie+1],Vt),pt=U(jt.cz[ie],jt.cz[ie+1],Vt),Ft=ft[Ee]-Ce,Gt=ft[Ee+2]-pt,It=Math.hypot(Ft,Gt)||1e-4,ke=Math.atan2(Ft,Gt)/(Math.PI*2);ke<0&&(ke+=1);let Ve=S1(ke),Mn=Math.min(Q-1,Ve|0),Cn=Ve-Mn,Nt=jt.on?U(U(Ot[ie*Mt+Mn],Ot[ie*Mt+Mn+1],Cn),U(Ot[(ie+1)*Mt+Mn],Ot[(ie+1)*Mt+Mn+1],Cn),Vt):0,te=L((Dt[st*.44|0]-ce)/(Dt[st*.44|0]-Dt[st])),on=te*te,Ke=jt.on?jt.fl:0,ne=Nt*Y+Ke*on*.9;ft[Ee]+=Ft/It*ne+(jt.on?jt.sx*on*.5:0),ft[Ee+2]+=Gt/It*ne+(jt.on?jt.sz*on:0),ft[Ee+1]+=(Nt*.2+Math.max(0,Ke)*.55)*on,H&&($o((ie+Vt)/st,ke,Wr),ft[Ee]+=Wr[0],ft[Ee+1]+=Wr[1],ft[Ee+2]+=Wr[2])}},S1=S=>S*Ie.m;function b1(S,Y=0,X=.016){if(Oa=e?0:1,oi=Sm(e),!e){let P=(S.cap||0)>.5?1:0;if(P!==is){is=P;let q=qa();if(P&&["qadri","haqqani","baalawi","shami","aslami","doppa"].includes(q)){le.hat="knit";let Z=le.hatColor;le.hatColor="white",xe(),le.hat=q,le.hatColor=Z}else xe()}}{let q=(S.sp||0)*Tn,Z=(S.cw||0)*Tn;if(s.rotation.set(q,0,Z),s.position.set((S.jx||0)+.6*Math.sin(Z),(S.jy||0)+(S.ay||0)+.6-.6*Math.cos(q)*Math.cos(Z),-.6*Math.sin(q)),_r=Math.abs(S.sb||0)>.05?{a:S.sb*Tn,y:S.hy+.02}:null,ua=null,S.ln>.001){let j=S.ln*Math.PI/2,ct=Math.sin(j),J=Math.cos(j),W=U(S.hy,.182,K(S.ln))-S.hy*J;s.rotation.set(0,0,j),s.position.set(S.hy*ct*.95,W,0),ua={s:ct,c:J,p:W}}}let H=L(S.ft/80),st=P=>gt(0,Math.cos(P*Tn),Math.sin(P*Tn));n.rotation.y=(S.rot||0)*Tn;let Q=(P,q,Z)=>{let j=L(P,-40,95)*Tn;return gt(0,.045*Math.cos(j)+.1*Math.sin(j)+Z,.1-.1*Math.cos(j)+.045*Math.sin(j)+q)};ot.forEach(P=>{let q=P.s>0,Z=q?S.ftl:S.ft,j=q?S.lz:S.rz,ct=q?S.ly:S.ry,J=L((Z-95)/77);P.g.position.set(P.s*(.056-.02*J+S.fs)+S.fx,.002+ct+J*.03,.1+j-J*.02-(S.fx?-.04:0)),P.g.rotation.set(L(Z,-40,95)*Tn+(J?J*1.2:0),J*-.7+(S.fx?-1*L(-S.fx/.17):0),0);let W=!!S.bare||S.cs>.55||S.ln>.2;P.foot.forEach(tt=>tt.visible=!e||W),P.shoe.forEach(tt=>tt.visible=!W),P.mir.position.y=!e&&!W?.0078:0,P.toe.rotation.x=-L(Z,0,82)*Tn*(1-J),S.cs>0&&(P.g.rotation.y=-P.s*.9*S.cs,P.g.rotation.z=P.s*.5*S.cs)}),re.forEach(P=>{let q=P.s>0,Z=Q(q?S.ftl:S.ft,q?S.lz:S.rz,q?S.ly:S.ry);Z.x=P.s*(.056+(S.fs||0))+S.fx;let j=gt(P.s*.052,S.hy+.004,S.hz),ct=S.kb||0,J=Z.clone().sub(j),W=L(J.length(),.03,fr+lc-.002),tt=J.clone().normalize(),it=gt(P.s*U(.1,1,ct)+(S.fx?-.4:0),U(.12,-.05,ct),U(1,.42,ct));it.addScaledVector(tt,-it.dot(tt)).normalize();let lt=j.clone().addScaledVector(tt,W/2).addScaledVector(it,Math.sqrt(Math.max(0,fr*fr-W*W/4)));lt.y=Math.max(.052,lt.y),Zo[q?"L":"R"]=[j,lt,Z];let V=!e&&le.outfit==="sk"&&!ti,at=!e&&le.outfit==="ihram"&&!ti,xt=ti||V||S.hy>.48&&!(S.cs>.2);P.leg.mesh.visible=xt,P.leg.mesh.material=at?Bt:Et;let dt=Z.clone().lerp(lt,e?.02:V?.205:at?0:.15);xt&&ae(P.leg,[j,lt,dt],V?[.046,.05,.058,.072,.08,.07,.043]:at?[.05,.05,.043,.04,.037,.029,.026]:ti?[.066,.068,.058,.052,.048,.042,.04]:[.038,.04,.037,.036,.037,.038,.039],gt(1,0,0));let Rt=!e&&(xt||S.cs>.55);if(P.ank.mesh.visible=Rt,Rt){let Ut=lt.clone().sub(Z).normalize(),Tt=Z.clone().addScaledVector(Ut,-.016),wt=Z.clone().addScaledVector(Ut,.022),At=Z.clone().addScaledVector(Ut,.075);ae(P.ank,[Tt,wt,At],[.0205,.0225,.0235,.0255,.028],gt(1,0,0))}});let Mt=Q(S.ft,(S.lz+S.rz)/2,0),ft=gt(0,S.hy,S.hz);Mt.x=S.fx;let Dt=gt(0,Mt.y-ft.y,Mt.z-ft.z),Ot=L(Math.hypot(Dt.y,Dt.z),.02,fr+lc-.001),Ee=L((fr*fr+Ot*Ot-lc*lc)/(2*fr*Ot),-1,1),ce=Math.atan2(Dt.z,-Dt.y)+Math.acos(Ee)*K((fr+lc-.012-Ot)/.11),ie=gt(S.fx*.25,Math.max(.058,ft.y-Math.cos(ce)*fr),ft.z+Math.sin(ce)*fr),Vt=K(S.cs||0);Vt>0&&(ie.lerp(gt(0,.088,ft.z+.225),Vt),Mt.lerp(gt(0,.034,ft.z+.305),Vt));let Ce=.0035*(S.by||0),pt=st(S.le),Ft=ft.clone().addScaledVector(pt,Dv),Gt=Ft.clone().addScaledVector(st((S.le+S.nk)/2),.04),It=Gt.clone().addScaledVector(st(S.nk),.15*oi-(e?.014:-.0095)).addScaledVector(st(S.nk+90),(e?0:.031)+.034*L(S.hp/26)*(1-L((S.nk-30)/40))),ke=e?It:Gt.clone().addScaledVector(st(S.nk),.235).addScaledVector(st(S.nk+90),.034*L(S.hp/26)*(1-L((S.nk-30)/40)));u.position.copy(It),u.scale.setScalar(oi),u.rotation.set(0,0,0),u.rotation.order="YXZ";let Ve=new Ei().setFromAxisAngle(Yn,S.hp*Tn),Mn=new Ei().setFromAxisAngle(gt(0,1,0),S.yw*Tn),Cn=new Ei().setFromAxisAngle(gt(0,0,1),S.rl*Tn);u.quaternion.copy(Ve).multiply(Mn).multiply(Cn),e||(u.updateMatrix(),x.uN.value.copy(u.matrix).invert().multiply(new sn().compose(Gt.clone().addScaledVector(st(S.nk),.15*oi+.0095).addScaledVector(st(S.nk+90),.031),new Ei().setFromAxisAngle(Yn,S.nk*Tn),gt(oi,oi,oi))));{let P=(J,W)=>gt(0,J*oi,W*oi).applyQuaternion(u.quaternion).add(It),q=st(S.nk),Z=e?[Gt.clone().addScaledVector(q,-.05),Gt.clone().addScaledVector(q,-.01),Gt.clone().addScaledVector(q,.03),P(-.066,-.03),P(-.03,-.03)]:[Gt.clone().addScaledVector(q,-.05),Gt.clone().addScaledVector(q,-.008),Gt.clone().addScaledVector(q,.03),P(-.098,-.029),P(-.06,-.02)],j=e?[.047,.044,.04,.04,.043]:le.outfit==="ihram"?[.098,.064,.048,.0442,.033]:[.06,.05,.0462,.0442,.033],ct=J=>{let W=L(J)*4,tt=Math.min(3,W|0),it=W-tt,lt=V=>Z[L(V,0,4)];return gt(Pi(lt(tt-1).x,lt(tt).x,lt(tt+1).x,lt(tt+2).x,it),Pi(lt(tt-1).y,lt(tt).y,lt(tt+1).y,lt(tt+2).y,it),Pi(lt(tt-1).z,lt(tt).z,lt(tt+1).z,lt(tt+2).z,it))};for(let J=0;J<=16;J++){let W=J/16,tt=ct(W),it=ct(Math.min(1,W+.03)).sub(ct(Math.max(0,W-.03))).normalize(),lt=gt(1,0,0).addScaledVector(it,-it.x).normalize(),V=gt().crossVectors(lt,it).negate(),at=W*4,xt=Math.min(3,at|0),dt=U(j[xt],j[xt+1],K(at-xt));for(let Rt=0;Rt<=30;Rt++){let Ut=Rt/30*Math.PI*2,Tt=Math.cos(Ut)*dt,wt=Math.sin(Ut)*dt;Se.set(J,Rt,tt.x+lt.x*wt-V.x*Tt,tt.y+lt.y*wt-V.y*Tt,tt.z+lt.z*wt-V.z*Tt)}}Se.done()}let Nt=Math.max(Vt,L((.6-Ot)/.45)),te=ft.clone().addScaledVector(pt,.17),on=(P,q,Z)=>P.clone().lerp(q,Z),Ke=[[Gt.clone().addScaledVector(st(S.nk),.012),.046,.046,.046],[Gt.clone().addScaledVector(pt,-.016),e?.076:.08,.055,.058],[Ft.clone().addScaledVector(pt,-.012),e?.134:.137,.082+Ce,.084],[Ft.clone().addScaledVector(pt,-.075),.146,.096+Ce,.092],[te,.142,.1+Ce*.6,.09],[ft.clone().addScaledVector(pt,.03),.15,.108,.104],[on(ft,ie,.42),.162+S.kw-.006*Nt,U(.128,.092,Nt),U(.12,.085,Nt)],[on(ft,ie,.94),U(.172,.16,Nt)+S.kw,U(.144,.07,Nt),U(.134,.054,Nt)],[on(ie,Mt,.4),U(.188,.17,Nt)+S.kw*.6,U(.16,.054,Nt),U(.15,.064,Nt)],[on(ie,Mt,e?.955:.86),U(.204,.158,Nt),U(.176,.056,Nt),U(.166,.06,Nt)]];if(Vt>0){let P=[[5,.172,.112,.108],[6,.262,.078,.075],[7,.3,.06,.05],[8,.276,.044,.042],[9,.215,.016,.02]];for(let[q,Z,j,ct]of P)Ke[q][1]=U(Ke[q][1],Z,Vt),Ke[q][2]=U(Ke[q][2],j,Vt),Ke[q][3]=U(Ke[q][3],ct,Vt)}let ne=P=>{let q=Ke.length-1,Z=L(P)*q,j=Math.min(q-1,Z|0),ct=Z-j,J=tt=>Ke[L(tt,0,q)],W=tt=>Pi(tt(J(j-1)),tt(J(j)),tt(J(j+1)),tt(J(j+2)),ct);return{x:W(tt=>tt[0].x),y:W(tt=>tt[0].y),z:W(tt=>tt[0].z),w:W(tt=>tt[1]),f:W(tt=>tt[2]),b:W(tt=>tt[3])}},yn=(P,q,Z,j,ct=0,J=1)=>{for(let W=0;W<=P.n;W++){let tt=U(ct,J,W/P.n),it=ne(tt),lt=.004,V=ne(tt-lt),at=ne(tt+lt),xt=at.y-V.y,dt=at.z-V.z,Rt=Math.hypot(xt,dt)||1;xt/=Rt,dt/=Rt,j(W,tt,it,dt,-xt)}},vn=P=>P<.006?.006+(P-.006)*.02:P,As=(P,q,Z,j,ct,J,W,tt,it)=>{let lt=Math.sin(W),V=Math.cos(W),at=(V>0?j.f:j.b)+tt,xt=Math.pow(Math.abs(lt),.86)*Math.sign(lt);P.set(q,Z,j.x+xt*(j.w+tt)*it,vn(j.y+V*at*it*ct),j.z+V*at*it*J)},Si=(P,q,Z)=>1+Z*L((q-.45)/.55)*(Math.sin(P*7+1)*.6+Math.sin(P*11+q*3)*.4);yn(Ie,0,0,(P,q,Z,j,ct)=>{for(let J=0;J<=Ie.m;J++){let W=J/Ie.m*Math.PI*2;As(Ie,P,J,Z,j,ct,W,e?.002:le.outfit==="ihram"?.004+.01*K(L((q-.45)/.4)):-.004,Si(W,q,.035))}});{let P=!e&&le.outfit==="ihram"&&!ti;qt.mesh.visible=ti||P,qt.mesh.material=P?Bt:Et,St.visible=ti}if(bt.forEach(P=>P.visible=ti),ti||!e&&le.outfit==="ihram"){let P=!ti;for(let q=0;q<=qt.n;q++){let Z=ne(U(.012,.6,q/qt.n)),j=q===qt.n?.3:P?U(.97,.86,L((q/qt.n-.3)/.5)):U(.9,U(.84,.72,L((q/qt.n-.55)/.45)),L(q/3));for(let ct=0;ct<=qt.m;ct++){let J=ct/qt.m*Math.PI*2;qt.set(q,ct,Z.x+Math.sin(J)*Z.w*j,Math.max(.01,Z.y+(Math.abs(pt.z)>.6?Math.cos(J)*-(Math.cos(J)>0?Z.f:Z.b)*pt.z*j:0)),Z.z+Math.cos(J)*(Math.cos(J)>0?Z.f:Z.b)*pt.y*j)}}qt.done(),St.position.copy(ft).addScaledVector(pt,.004)}if(v1(S,ft,Nt,X),qr(Ie,1,0),Ts(S,Nt,X,Y),Oi>0){let P=Ie.p,q=Ie.m+1;for(let Z=Math.floor(Ie.n*.46);Z<=Ie.n;Z++)for(let j=0;j<=Ie.m;j++){$o(Z/Ie.n,j%Ie.m/Ie.m,Wr);let ct=(Z*q+j)*3;P[ct]+=Wr[0],P[ct+1]+=Wr[1],P[ct+2]+=Wr[2]}}{let P=!e&&le.outfit==="sk",q=!e&&le.outfit==="ihram";if((P||q)&&!ti){let Z=Ie.p,j=Ie.m+1,ct=Ie.n;for(let J=0;J<=Ie.m;J++){let W=J%Ie.m/Ie.m*Math.PI*2,tt=Math.exp(-Math.pow((Math.abs(Math.sin(W))-1)/.035,2)),it=(P?.8-.15*tt-.01*Math.cos(W*2):U(.992,.88,S.cs>.2?0:K(L((S.hy-.4)/.12))))*ct,lt=it|0,V=it-lt,at=(lt*j+J)*3,xt=(Math.min(ct,lt+1)*j+J)*3,dt=U(Z[at],Z[xt],V),Rt=U(Z[at+1],Z[xt+1],V),Ut=U(Z[at+2],Z[xt+2],V);for(let Tt=lt+1;Tt<=ct;Tt++){let wt=(Tt*j+J)*3;Z[wt]=dt,Z[wt+1]=Rt,Z[wt+2]=Ut}if(q){let Tt=.4*ct|0,wt=(Tt*j+J)*3;for(let At=0;At<Tt;At++){let Xt=(At*j+J)*3;Z[Xt]=Z[wt],Z[Xt+1]=Z[wt+1],Z[Xt+2]=Z[wt+2]}}}}}Ie.done();{let P=(Ie.n-3)*(Ie.m+1)*3,q=Ie.p,Z=0,j=0,ct=0;for(let J=0;J<Ie.m;J++)Z+=q[P+J*3],j+=q[P+J*3+1],ct+=q[P+J*3+2];Z/=Ie.m,j/=Ie.m,ct/=Ie.m;for(let J=0;J<=Ie.m;J++){let W=q[P+J*3],tt=q[P+J*3+1],it=q[P+J*3+2];He.set(0,J,W,tt,it),He.set(1,J,(W+Z)/2,(tt+j)/2,(it+ct)/2),He.set(2,J,Z,j,ct)}He.done()}let zi=e?"":le.outfit,Bn=zi==="djellaba",fi=zi==="sk",nn=zi==="ihram",On=nn&&le.tawaf,ji=Bn?.952:nn?.64:.925,ii=P=>Bn?.52*Math.pow(L((.18-P)/.095),1.05)+.002:nn?.5*Math.pow(L((.215-P)/.13),.9)+.002:U(U(.47,.36,P)+.17*Math.exp(-Math.pow(P/.16,2)),1.42,Vt*K(L((P-.3)/.2))),ss=P=>(P.y-Ft.y)*pt.y+(P.z-Ft.z)*pt.z,Rs=(P,q)=>{let Z=q<0?0:1;if(!nn||!Xr[Z]||On&&q<0)return[0,0,0];let j=ne(P),ct=ne(P-.004),J=ne(P+.004),W=ss(j),[tt,it,lt]=Xr[Z],V=J.y-ct.y,at=J.z-ct.z,xt=Math.hypot(V,at)||1;V/=xt,at/=xt;let dt=K(L((Ft.z-.015-lt.z)/.06)),Rt=0,Ut=0,Tt=0;for(let At=0;At<=14;At++){let Xt=At>8,Yt=Xt?it.clone().lerp(lt,(At-8)/6*U(.55,1,dt)):tt.clone().lerp(it,At/8),Me=ss(Yt),De=U(.052,.048,At/14),Pe=W-Me;if(Pe>De)continue;let Ne=Pe>0?Math.sqrt(Math.max(0,1-Math.pow(Pe/De,2))):1,Qe=Math.max(0,Me-W),We=(Yt.y-j.y)*at-(Yt.z-j.z)*V;Rt=Math.max(Rt,(Yt.x-j.x)*q+De*Ne-Qe*.1-j.w),Ut=Math.max(Ut,-We+De*Ne-Qe*.35-j.b),Xt||(Tt=Math.max(Tt,We+De*Ne-Qe*.35-j.f))}let wt=K(L((.016-W)/.055));return[Rt*wt,Ut*wt,Tt*wt]},wr=new Map,ma=(P,q,Z=0)=>{let j=P.toFixed(4)+q,ct=wr.get(j);return ct===void 0&&(ct=Rs(P,q),wr.set(j,ct)),ct[Z]},js=(P,q)=>{if(Bn)return .0135+.0185*K(P*1.4);if(nn){let ct=q>Math.PI?q-Math.PI*2:q,J=ct*.95+P*5.2,W=J-Math.floor(J*1.35)/1.35;return .0085+.0125*K(L(P*2.2))+(.0052*Math.pow(Math.abs(Math.sin(J*4.1)),.7)-.0026)*K(L(P*4))+.0016*Math.sin(J*11+1)}let Z=ii(P),j=Math.min(q-Z,Math.PI*2-Z-q);return .0105+.0165*K(P*1.4)+.0095*Math.exp(-Math.pow(j/.3,2))*K((P-.1)/.22)*(1-.35*Nt)};if(Wt&&le.waistcoat&&(zi==="thobe"||fi)){let P=fi?.65:.7,q=!le.waistcoatOpen,Z=J=>q?U(.74,.006,Math.pow(L((J-.07)/.215),.72)):U(.76,.2,Math.pow(L((J-.07)/.215),.72))+.05*K((J-.3)/.3),j=J=>.0062+.006*K(J*1.5),ct=(J,W,tt,it,lt,V,at)=>{let xt=Math.sin(tt),dt=Math.cos(tt),Rt=j(it),Ut=Si(tt,it,.035),Tt=lt.x+Math.pow(Math.abs(xt),.86)*Math.sign(xt)*(lt.w+Rt)*Ut,wt=(lt.f+Rt)*dt*Ut;for(let At=0;At<=6;At++){let Xt=At/6*Math.PI*2;J.set(W,At,Tt+Math.cos(Xt)*.0034,vn(lt.y+(wt+Math.sin(Xt)*.0034)*V),lt.z+(wt+Math.sin(Xt)*.0034)*at)}return[Tt,lt.y+wt*V,lt.z+wt*at]};yn(Wt,0,0,(J,W,tt,it,lt)=>{let V=Z(W);for(let at=0;at<=Wt.m;at++)As(Wt,J,at,tt,it,lt,U(V,Math.PI*2-V,at/Wt.m),j(W),Si(U(V,Math.PI*2-V,at/Wt.m),W,.035));ct(ge[0],J,V,W,tt,it,lt),ct(ge[1],J,Math.PI*2-V,W,tt,it,lt)},.075,P),qr(Wt),Wt.done(),ge.forEach(J=>{qr(J),J.done()});{let J=ne(P),W=ne(P-.004),tt=ne(P+.004),it=tt.y-W.y,lt=tt.z-W.z,V=Math.hypot(it,lt)||1;it/=V,lt/=V;let at=Z(P);for(let xt=0;xt<=60;xt++){let dt=U(at,Math.PI*2-at,xt/60),Rt=Math.sin(dt),Ut=Math.cos(dt),Tt=j(P),wt=Si(dt,P,.035),At=((Ut>0?J.f:J.b)+Tt)*wt*Ut,Xt=J.x+Math.pow(Math.abs(Rt),.86)*Math.sign(Rt)*(J.w+Tt)*wt;for(let Yt=0;Yt<=6;Yt++){let Me=Yt/6*Math.PI*2;qe.set(xt,Yt,Xt+Rt*Math.cos(Me)*.003,vn(J.y+At*lt+it*Math.sin(Me)*.0034),J.z-At*it+lt*Math.sin(Me)*.0034)}}qr(qe),qe.done()}vt.forEach((J,W)=>{let tt=.29+W*.06;J.visible=tt<P-.03;let it=ne(tt),lt=ne(tt-.004),V=ne(tt+.004),at=V.y-lt.y,xt=V.z-lt.z,dt=Math.hypot(at,xt)||1;at/=dt,xt/=dt;let Rt=Z(tt)+(q?.075:.095),Ut=Math.sin(Rt),Tt=(it.f+j(tt))*Math.cos(Rt)*Si(-Rt,tt,.035)+.003;J.position.set(it.x-Math.pow(Ut,.86)*(it.w+j(tt)),vn(it.y+Tt*xt),it.z-Tt*at),J.rotation.set(Math.atan2(-xt,-at),-.25,0)})}let jo=(P,q,Z,j)=>{let ct=s.position;if([P,q].forEach((J,W)=>{ht[W*3]=J.x+ct.x,ht[W*3+1]=J.y+ct.y,ht[W*3+2]=J.z+ct.z}),S.sp||S.cw||S.ln>.02||S.cs>.05){nt.rest();return}nt.step(ht,X,[60,60],.17,[.9,.9],(J,W)=>W===1?0:.45*Math.sin(Y*1.25+J*2+W),null,0,(J,W,tt)=>{let it=J*3,lt=J?j:Z,V=W[it]*lt.x+W[it+1]*lt.y+W[it+2]*lt.z,at=L(V,-.003,.075);if(at!==V){W[it]+=(at-V)*lt.x,W[it+1]+=(at-V)*lt.y,W[it+2]+=(at-V)*lt.z;let xt=tt[it]*lt.x+tt[it+1]*lt.y+tt[it+2]*lt.z;tt[it]-=xt*lt.x*1.2,tt[it+1]-=xt*lt.y*1.2,tt[it+2]-=xt*lt.z*1.2}W[it]=L(W[it],-.05,.05),W[it+1]=L(W[it+1],-.004,.03)})},Mc=(P,q)=>{let Z=P<q?Math.pow(K((q-P)/q),1.35):0,j=P>1-q?Math.pow(K((P-1+q)/q),1.35):0;return[Z*nt.d[0]+j*nt.d[3],Z*nt.d[1]+j*nt.d[4],Z*nt.d[2]+j*nt.d[5]]},yc=()=>{if(ye&&(nn||le.scarf&&!Bn)){let P=nn?.098:.09,q=nn?.0275:le.coat?.034:.017,Z=(W,tt,it,lt)=>{let V=ne(W),at=nn?ma(W,1):0,xt={x:V.x,y:V.y,z:V.z,w:V.w+at,f:V.f,b:V.b},dt=ne(W-.004),Rt=ne(W+.004),Ut=Rt.y-dt.y,Tt=Rt.z-dt.z,wt=Math.hypot(Ut,Tt)||1;Ut/=wt,Tt/=wt;let At=Math.pow(L(Math.abs(tt)/(xt.w+.02)),1.16),Xt=((it>0?xt.f:xt.b)*Math.sqrt(1-At*At)+lt)*it;return gt(xt.x+tt,vn(xt.y+Xt*Tt),xt.z-Xt*Ut)},j=gt(0,pt.z,-pt.y),ct=[Z(nn?.56:.485,.098,1,q),Z(.36,.098,1,q),Z(.23,.096,1,q),Ft.clone().add(gt(P-.004,0,0)).addScaledVector(j,-.074).addScaledVector(pt,.016),Ft.clone().add(gt(P-.008,0,0)).addScaledVector(pt,.049),Ft.clone().add(gt(P-.004,0,0)).addScaledVector(j,.078).addScaledVector(pt,.016),Z(.28,.096,-1,q),Z(.42,.098,-1,q),Z(nn?.5:.54,.098,-1,q)],J=new Yi(ct,!1,"centripetal");jo(ct[0],ct[ct.length-1],j.clone().negate(),j);for(let W=0;W<=84;W++){let tt=W/84,it=J.getPoint(tt),lt=Mc(tt,.36);it.x+=lt[0],it.y+=lt[1],it.z+=lt[2];let V=J.getTangent(tt),at=Math.exp(-Math.pow((tt-.52)/.16,2)),xt=gt(1,0,0).addScaledVector(V,-V.x).normalize(),dt=gt().crossVectors(xt,V).normalize(),Rt=nn?U(.058,.052,at):U(.046,.03,at),Ut=Math.min(1,Math.min(tt,1-tt)*60+.25);for(let Tt=0;Tt<=30;Tt++){let wt=Tt/30*Math.PI*2,At=Math.cos(wt),Xt=.0052*(1+Math.sin(At*6.2+tt*2.2))*(1-.72*at)+.0016*Math.sin(At*13+1)*(1-at),Yt=.0042*Math.sign(Math.sin(wt))*Math.pow(Math.abs(Math.sin(wt)),.5)*Ut,Me=Xt+Yt;ye.set(W,Tt,it.x+xt.x*At*Rt+dt.x*Me,vn(it.y+xt.y*At*Rt+dt.y*Me),it.z+xt.z*At*Rt+dt.z*Me)}}ye.done()}};if(nn||yc(),oe&&le.shawl&&!Bn&&!nn){let P=le.coat?.036:.019,q=(V,at)=>{let xt=ne(V),dt=Math.pow(L(Math.abs(at)/(xt.w+.02)),1.16);return gt(xt.x+at,xt.y,xt.z+xt.f*Math.sqrt(1-dt*dt)+P)},Z=gt(0,pt.z,-pt.y),j=Z.clone().negate(),ct=[],J=V=>[[q(.52,.094*V),j],[q(.38,.094*V),j],[q(.24,.092*V),j],[Ft.clone().add(gt(.09*V,0,0)).addScaledVector(Z,-.074).addScaledVector(pt,.018),j.clone().addScaledVector(pt,.8)],[Ft.clone().add(gt(.086*V,0,0)).addScaledVector(pt,.054),pt],[Ft.clone().add(gt(.066*V,0,0)).addScaledVector(Z,.062).addScaledVector(pt,.046),Z.clone().addScaledVector(pt,.9)]],W=J(-1),tt=J(1).reverse();ct.push(...W,[Ft.clone().addScaledVector(Z,.092).addScaledVector(pt,.022),Z.clone().addScaledVector(pt,.35)],...tt);let it=new Yi(ct.map(V=>V[0]),!1,"centripetal"),lt=ct.length-1;jo(ct[0][0],ct[lt][0],j,j);for(let V=0;V<=150;V++){let at=V/150,xt=at*lt,dt=Math.min(lt-1,xt|0),Rt=it.getPoint(at),Ut=Mc(at,.24);Rt.x+=Ut[0],Rt.y+=Ut[1],Rt.z+=Ut[2];let Tt=it.getTangent(at),wt=ct[dt][1].clone().normalize().lerp(ct[dt+1][1].clone().normalize(),xt-dt);wt.addScaledVector(Tt,-wt.dot(Tt)).normalize();let At=gt().crossVectors(Tt,wt).normalize(),Xt=Math.exp(-Math.pow((at-.5)/.14,2)),Yt=U(.052,.06,Xt),Me=Math.min(1,Math.min(at,1-at)*80+.25),De=at<.5?1:-1;for(let Pe=0;Pe<=34;Pe++){let Ne=Pe/34*Math.PI*2,Qe=Math.cos(Ne),We=1-.7*Math.exp(-Math.pow((Math.abs(at-.5)-.21)/.09,2)),Ln=.005*(1+Math.sin(Qe*7*De+at*3))*We+.0014*Math.sin(Qe*15),Wn=.004*Math.sign(Math.sin(Ne))*Math.pow(Math.abs(Math.sin(Ne)),.5)*Me,kn=Ln+Wn;oe.set(V,Pe,Rt.x+At.x*Qe*Yt+wt.x*kn,vn(Rt.y+At.y*Qe*Yt+wt.y*kn),Rt.z+At.z*Qe*Yt+wt.z*kn)}}oe.done()}let Tr=()=>{if(fe&&(le.coat&&!Bn&&!nn&&!fi||Bn||nn)){if(yn(fe,0,0,(P,q,Z,j,ct)=>{let J=ii(q);for(let W=0;W<=fe.m;W++){let tt=nn?Math.PI*(1+2*W/fe.m):U(J,Math.PI*2-J,W/fe.m);if(nn){let it=Math.sin(tt),lt=Math.cos(tt),V=js(q,tt),at=ma(q,it<0?-1:1),xt=(lt>0?Z.f:Z.b)+V,dt=Math.pow(Math.abs(it),U(.86,.95,L(at/.06)))*Math.sign(it),Rt=Z.w+V+at,Ut=Math.sign(lt)*Math.pow(Math.abs(lt),U(1,.72,L(at/.07))),Tt=xt+ma(q,it<0?-1:1,lt<0?1:2)*K(L((Math.abs(dt*Rt)-.012)/.085)),wt=gt(Z.x+dt*Rt,Z.y+Ut*Tt*j,Z.z+Ut*Tt*ct);if(at>0||Math.abs(it)>.4){let[At,Xt,Yt]=Xr[it<0?0:1];if(!(On&&it<0))for(let[Me,De,Pe]of[[At,Xt,1],[Xt,Yt,U(.16,.9,K(L((Ft.z-.015-Yt.z)/.06)))]]){let Ne=De.clone().sub(Me),Qe=L(wt.clone().sub(Me).dot(Ne)/Ne.lengthSq(),0,Pe),We=wt.clone().sub(Me.clone().addScaledVector(Ne,Qe)),Ln=We.length(),Wn=.053;Ln<Wn&&Ln>1e-4&&wt.addScaledVector(We,(Wn-Ln)/Ln)}}fe.set(P,W,wt.x,vn(wt.y),wt.z)}else As(fe,P,W,Z,j,ct,tt,js(q,tt),Si(tt,q,.035))}un.forEach((W,tt)=>{let it=tt?Math.PI*2-J:J,lt=Math.sin(it),V=Math.cos(it),at=js(q,it),xt=Si(it,q,.035),dt=Z.x+Math.pow(Math.abs(lt),.86)*Math.sign(lt)*(Z.w+at)*xt,Rt=(Z.f+at)*V*xt;for(let Ut=0;Ut<=6;Ut++){let Tt=Ut/6*Math.PI*2,wt=Bn?q<.185?.95:q<.46?.1:.24:On?.02:nn?q<.215?.8:.03:1,At=Math.cos(Tt)*.0085*wt,Xt=Math.sin(Tt)*.0055*wt;W.set(P,Ut,dt+At,vn(Z.y+(Rt+Xt)*j),Z.z+(Rt+Xt)*ct)}})},Bn?.058:nn?.06:.085,ji),nn){let P=fe.p,q=fe.m+1;for(let Z=0;Z<=fe.m;Z++){let j=Math.PI*(1+2*Z/fe.m),ct=Math.sin(j),J=On?U(Ft.y+.03,Ft.y-.15,K(L((.62-ct)/1.3))):Ft.y+.046-.104*Math.exp(-Math.pow((j-Math.PI*2+.1)/.46,2)),W=0;for(;W<fe.n-1&&P[((W+1)*q+Z)*3+1]>J;)W++;let tt=(W*q+Z)*3,it=((W+1)*q+Z)*3,lt=L((P[tt+1]-J)/(P[tt+1]-P[it+1]||1)),V=U(P[tt],P[it],lt),at=U(P[tt+1],P[it+1],lt),xt=U(P[tt+2],P[it+2],lt);for(let dt=0;dt<=W;dt++){let Rt=(dt*q+Z)*3;P[Rt]=V,P[Rt+1]=at,P[Rt+2]=xt}}}qr(fe,1.04),fe.done(),un.forEach(P=>{qr(P,1.04),P.done()})}};nn||Tr();let ga=()=>{if(!e&&(Bn||nn)&&!ti){let P=(j,ct,J)=>{let W=ne(j),tt=ne(j-.004),it=ne(j+.004),lt=it.y-tt.y,V=it.z-tt.z,at=Math.hypot(lt,V)||1;lt/=at,V/=at;let xt=Math.sin(ct),dt=Math.cos(ct),Rt=(dt>0?W.f:W.b)+J;return gt(W.x+Math.pow(Math.abs(xt),.86)*Math.sign(xt)*(W.w+J),vn(W.y+dt*Rt*V),W.z-dt*Rt*lt)},q=gt(0,pt.y,pt.z),Z=(j,ct,J,W,tt)=>{let it=new Yi(ct,!1,"centripetal");for(let lt=0;lt<=j.n;lt++){let V=lt/j.n,at=it.getPoint(V),xt=it.getTangent(V),dt=gt(at.x-Ft.x,at.y-Ft.y,at.z-Ft.z);dt.addScaledVector(q,-dt.dot(q)),dt.addScaledVector(xt,-dt.dot(xt)),dt.lengthSq()<1e-8&&dt.set(0,0,1),dt.normalize();let Rt=gt().crossVectors(xt,dt),Ut=tt?1:Math.sqrt(L(Math.min(V,1-V)*22+.02)),Tt=(typeof J=="function"?J(V):J)*Ut,wt=(typeof W=="function"?W(V):W)*Ut;for(let At=0;At<=j.m;At++){let Xt=At/j.m*Math.PI*2,Yt=Math.cos(Xt)*Tt,Me=Math.sin(Xt)*wt;j.set(lt,At,at.x+Rt.x*Yt+dt.x*Me,vn(at.y+Rt.y*Yt+dt.y*Me),at.z+Rt.z*Yt+dt.z*Me)}}j.done()};if(Bn){for(let W=0;W<=26;W++){let tt=W/26,it=U(.03,.33,tt),lt=U(.98,.05,Math.pow(tt,1.2)),V=.034*Math.pow(Math.sin(Math.PI*L(.12+tt*.85)),.75);for(let at=0;at<=44;at++){let xt=at/44*Math.PI*2,dt=Math.cos(xt),Rt=Math.sin(xt),Ut=js(it,Math.PI)+(Rt>0?.004+V*(1-.6*dt*dt)*Math.pow(Rt,.8)+.0022*Math.sin(dt*7+tt*5)*Rt:-.002),Tt=P(it,Math.PI+lt*dt,Ut);Lt.set(W,at,Tt.x,Tt.y,Tt.z)}}Lt.done();let j=st(S.nk),ct=[];for(let W=0;W<=14;W++){let tt=U(.5,Math.PI*2-.5,W/14),it=K((1-Math.cos(tt))/2),lt=U(.08,.092,it),V=U(-.04,.004,it),at=gt(Math.sin(tt)*lt,Gt.y+j.y*V-Math.cos(tt)*lt*j.z,Gt.z+j.z*V+Math.cos(tt)*lt*j.y),xt=1-K(L(Math.min(W,14-W)/2.6));at.lerp(P(.064,W<7?.52:Math.PI*2-.52,.0165),xt),ct.push(at)}Z(Kt,ct,W=>U(.009,.0195,K(L(Math.sin(Math.PI*W)*1.25))),W=>U(.0065,.0145,K(L(Math.sin(Math.PI*W)*1.25)))),Z(he,ct.map((W,tt)=>{let it=gt(W.x,0,W.z-Gt.z).normalize();return W.clone().addScaledVector(it,U(.0065,.015,K(L(Math.sin(Math.PI*tt/14)*1.25)))).addScaledVector(j,-.004)}),.0032,.0024);let J=new sn;for(let W=0;W<13;W++)ue.setMatrixAt(W,J.setPosition(P(U(.196,.425,W/12),0,js(.3,0)+.0042)));ue.instanceMatrix.needsUpdate=!0}else{{let j=fe.p,ct=fe.m+1,J=[];for(let W=0;W<=fe.m;W+=3)J.push(gt(j[W*3],j[W*3+1],j[W*3+2]));Z(yr,J,On?.012:.0095,On?.0075:.006,1)}Z(Va,[0,.25,.5,.75,1].map(j=>P(U(.55,.876,j),.34-.1*j,.005)),.011,.0042)}}};nn||ga();{let P=fe?ji:.985,q=ne(P),Z=ne(P-.004),j=ne(P+.004),ct=j.y-Z.y,J=j.z-Z.z,W=Math.hypot(ct,J)||1;ct/=W,J/=W;let tt=fe?ii(ji):0;for(let it=0;it<=44;it++){let lt=U(tt,Math.PI*2-tt,it/44),V=Math.sin(lt),at=Math.cos(lt),xt=fe?js(ji,lt)+.001:.003,dt=Si(lt,P,fe?.035:.03),Rt=((at>0?q.f:q.b)+xt)*dt,Ut=q.x+Math.pow(Math.abs(V),.86)*Math.sign(V)*(q.w+xt)*dt;for(let Tt=0;Tt<=6;Tt++){let wt=Tt/6*Math.PI*2,At=Math.cos(wt)*.004,Xt=Math.sin(wt)*.007;bn.set(it,Tt,Ut+V*At,vn(q.y+at*(Rt+At)*J*1+ct*Xt),q.z+at*(Rt+At)*-ct+J*Xt)}}qr(bn,fe&&le.coat?1.04:1),bn.done()}if(ze&&(yn(ze,0,0,(P,q,Z,j,ct)=>{for(let J=0;J<=4;J++){let W=U(-.006,.006,J/4);ze.set(P,J,Z.x+W,vn(Z.y+(Z.f+.008)*j),Z.z+(Z.f+.008)*ct)}},.33,.98),qr(ze,1.05),ze.done()),se.length&&se.forEach((P,q)=>{let Z=.135+q*.052,j=ne(Z),ct=ne(Z-.004),J=ne(Z+.004),W=J.y-ct.y,tt=J.z-ct.z,it=Math.hypot(W,tt)||1;W/=it,tt/=it;let lt=j.f*Si(0,Z,.035)-.002;P.position.set(j.x,j.y+lt*tt,j.z-lt*W),P.rotation.x=Math.atan2(-tt,-W)}),Je){let P=st(S.nk),q=(V,at,xt)=>[Math.sin(V)*at,Gt.y+P.y*(.012+xt)+Math.cos(V)*at*-P.z,Gt.z+P.z*(.012+xt)+Math.cos(V)*at*P.y],Z=V=>.0165-.005*Math.exp(-Math.pow(Math.sin(V/2)/.16,2));for(let V=0;V<=61;V++){let at=V>60?0:V/60*Math.PI*2,xt=V>60?.0026:.0026*(1-K(at/.9));for(let dt=0;dt<=10;dt++){let Rt=dt/10*Math.PI*2,Ut=Math.cos(Rt),Tt=Math.sin(Rt),wt=Math.sign(Tt)*Math.pow(Math.abs(Tt),.45),At=wt>0?wt*Z(at):wt*.0165,Xt=U(.0555,.049,(At+.0165)/.034)+xt+Math.sign(Ut)*Math.pow(Math.abs(Ut),.6)*.0026;Je.set(V,dt,...q(at,Xt,At))}}Je.done();let j=(V,at,xt)=>{let dt=ne(V),Rt=ne(V-.004),Ut=ne(V+.004),Tt=Ut.y-Rt.y,wt=Ut.z-Rt.z,At=Math.hypot(Tt,wt)||1;Tt/=At,wt/=At;let Xt=Math.pow(L(Math.abs(at)/dt.w),1.16),Yt=dt.f*Math.sqrt(1-Xt*Xt)*Si(Math.asin(Xt),V,.035)+xt;return[dt.x+at,vn(dt.y+Yt*wt),dt.z-Yt*Tt]},ct=.05,J=.405,W=.44,tt=.0138,it=V=>V<J?tt:tt*L((W-V)/(W-J)),lt=(V,at,xt=9e-4)=>{let dt=at.length-1;for(let Rt=0;Rt<=V.n;Rt++){let Ut=Rt/V.n*dt,Tt=Math.min(dt-1,Ut|0),wt=Ut-Tt,At=U(at[Tt][0],at[Tt+1][0],wt),Xt=U(at[Tt][1],at[Tt+1][1],wt),Yt=(at[Tt+1][0]-at[Tt][0])*.62,Me=at[Tt+1][1]-at[Tt][1],De=Math.hypot(Yt,Me)||1;for(let Pe=0;Pe<=3;Pe++){let Ne=U(-xt,xt,Pe/3);V.set(Rt,Pe,...j(At+Me/De*Ne/.62,Xt-Yt/De*Ne,(Pe===0||Pe===3?2e-4:.0014)+(at.g||0)))}}V.done()};for(let V=0;V<=50;V++){let at=U(ct,W,V/50),xt=Math.max(2e-4,it(at));for(let dt=0;dt<=10;dt++){let Rt=dt/10;Ue.set(V,dt,...j(at,U(-xt,xt,Rt),dt===0||dt===10?-8e-4:.0021))}}Ue.done();{let V=[[ct,-tt],[J,-tt],[W,0],[J,tt],[ct,tt]];V.g=6e-4,lt(_n,V,.001)}{let Ut=At=>At>.254?.011*(At-.254)/.018:0;for(let At=0;At<=26;At++){let Xt=U(.17,.272,At/26),Yt=Ut(Xt);for(let Me=0;Me<=18;Me++)An.set(At,Me,...j(Xt,U(.04+Yt,.088-Yt,Me/18),At===0||At===26||Me===0||Me===18?-4e-4:.0016))}An.done();let Tt=[[.17,.04],[.272-.018,.04],[.272,.04+.011],[.272,.088-.011],[.272-.018,.088],[.17,.088],[.17,.04]];Tt.g=6e-4,lt(G,Tt,9e-4);let wt=[[.17+.02,.04],[.17+.02,.088]];wt.g=.0012,lt(ni,wt,6e-4)}for(let V=0;V<=8;V++){let at=U(Z(0)-.0012,-.0165,V/8),xt=U(.0555,.049,(at+.0165)/.034)+.0028;for(let dt=0;dt<=3;dt++){let Rt=U(-9e-4,9e-4,dt/3);dn.set(V,dt,...q((-tt+.001+Rt)/.055,xt+(dt===0||dt===3?-6e-4:6e-4),at))}}dn.done(),zn.forEach((V,at)=>{if(at<1){let dt=U(.0555,.049,.5147058823529412)+.005;V.position.set(...q(0,dt,.001)),V.rotation.x=-Math.atan2(P.z,P.y)*-1}else{let xt=.095+(at-1)*.07,dt=j(xt,0,.003),Rt=j(xt-.01,0,.003);V.position.set(...dt),V.rotation.x=Math.atan2(-(dt[2]-Rt[2]),-(dt[1]-Rt[1]))}})}let Xr=[];if(A.forEach((P,q)=>{let Z=Fv*(S.as||1),j=Lv*(S.as||1),ct=P.s<0?S.R:S.L,J=P.s,W=Ft.clone().addScaledVector(pt,-.04).add(gt(J*.126,0,0)),tt=gt(J*ct[0],ct[1],ct[2]);if(!e){let Sn=gt(J*ct[3],ct[4],ct[5]).normalize(),Pn=tt.clone().addScaledVector(Sn,.1),xn=Pn.sub(ke),jn=xn.length(),Kn=1-K(L((jn-.215)/.13));Kn>0&&tt.addScaledVector(xn,Kn*(oi/1.42-1)).addScaledVector(It.clone().sub(ke),Kn)}let it=J<0?K(L((S.mw||0)*1.4-.3)):0,lt,V;if(it>0){let Sn=gt((S.mx||0)*oi,rn(-.0622,-.063)*oi-.003,.126*oi).applyQuaternion(u.quaternion).add(It),Pn=gt(-1,-.2,.52).normalize(),xn=c2*Tn,jn=gt(0,1,0).addScaledVector(Pn,-Pn.y).normalize(),Kn=gt().crossVectors(jn,Pn).multiplyScalar(-1).normalize();Kn.z<0&&Kn.multiplyScalar(-1),lt=jn.clone().multiplyScalar(Math.sin(xn)).addScaledVector(Kn,Math.cos(xn)),V=gt().crossVectors(lt,Pn).normalize();let Gi=Sn.clone().addScaledVector(Pn,.066).clone().addScaledVector(lt,-.073).addScaledVector(V,-.0229);tt.lerp(Gi,it)}let at=tt.clone().sub(W),xt=L(at.length(),.05,Z+j-.002);at.normalize(),W.distanceTo(tt)>Z+j-.002&&tt.copy(W).addScaledVector(at,Z+j-.002);let dt=gt(J*ct[11],ct[12],ct[13]);dt.addScaledVector(at,-dt.dot(at)).normalize();let Rt=(Z*Z+xt*xt-j*j)/(2*Z*xt),Ut=W.clone().addScaledVector(at,Z*L(Rt,-1,1)).addScaledVector(dt,Z*Math.sqrt(Math.max(0,1-L(Rt,-1,1)**2)));Ut.y=Math.max(Ut.y,.052);let Tt=Ut.clone();P.S=W,P.E=Tt,P.W=tt,Xr[q]=[W.clone(),Tt.clone(),tt.clone()];let wt=nn&&!ti?1:Bn?.893:.955;if(re[q].arm.mesh.visible=ti,re[q].arm.mesh.material=Et,!e){let Sn=nn&&!ti;[P.cu,P.tr].forEach(Pn=>{ti||(Pn.mesh.visible=Sn?!1:Pn===P.tr?le.coat&&!fi||Bn:!0)}),ti||(P.sl.mesh.visible=!0),ti||(P.li.mesh.visible=!Sn)}ti&&bt[q].position.copy(W).add(gt(-J*.012,-.002,0)),ti&&ae(re[q].arm,[W,Tt,tt],[.04,.041,.036,.033,.031,.028,.027],gt(0,0,1));let At=nn&&!ti;Ut.lerp(W.clone().add(tt).multiplyScalar(.5),At?.05:.2);let Xt=e?W:W.clone().add(gt(-J*.004,0,0)).addScaledVector(pt,-.008),Yt=[e?W.clone().add(gt(-J*.05,0,0)).addScaledVector(pt,.004):W.clone().add(gt(-J*.064,0,0)).addScaledVector(pt,.012),Xt,Xt.clone().lerp(Ut,.55),Ut,Ut.clone().lerp(tt,.5),tt],Me=e?[.04,.059,.056,.05,.049,.0515]:At?[.026,.0465,.0425,.036,.0315,.0232]:[.03,.0545,.0545,.05,.049,.0515],De=Sn=>{let xn=L(Sn)*5,jn=Math.min(4,xn|0),Kn=xn-jn,pi=ci=>Yt[L(ci,0,5)],Gi=ci=>Pi(pi(jn-1)[ci],pi(jn)[ci],pi(jn+1)[ci],pi(jn+2)[ci],Kn);return gt(Gi("x"),Gi("y"),Gi("z"))},Pe=Sn=>{let Pn=L(Sn)*5,xn=Math.min(4,Pn|0),jn=Pn-xn,Kn=pi=>Me[L(pi,0,5)];return Pi(Kn(xn-1),Kn(xn),Kn(xn+1),Kn(xn+2),jn)*(e?U(.8,1,L(Pn/2)):Bn?U(1,1.1,L(Pn/4)):At||le.coat&&!fi?1:U(.9,.8,L(Pn/3)))};P.st[0]=tt.x+s.position.x,P.st[1]=tt.y+s.position.y,P.st[2]=tt.z+s.position.z,(S.sp||S.cw)&&P.sw.rest(),P.sw.step(P.st,X,[120],.24,[.55],(Sn,Pn)=>Pn===1?0:.5*Math.sin(Y*1.4+Pn+J),null,0,(Sn,Pn,xn)=>{let jn=Math.hypot(Pn[0],Pn[1],Pn[2]);if(jn>.02){let Kn=.02/jn;for(let pi=0;pi<3;pi++)Pn[pi]*=Kn,xn[pi]*=.7}});let Ne=(e?.75:1)*(S.sp||S.cw||S.ln>.05?0:1),Qe=gt(P.sw.d[0],P.sw.d[1],P.sw.d[2]),We=gt(0,0,1),Ln=(Sn,Pn)=>({g:gt(0,-1,0).addScaledVector(Sn,Sn.y),w:Math.pow(K(L((Pn-.4)/.55)),1.3)*Ne}),Wn=(Sn,Pn,xn,jn)=>{let Kn=De(xn),pi=Kn.clone(),Gi=De(Math.min(1,xn+.01)).sub(De(xn-.01)).normalize(),ci=Sn===P.sl&&!At?U(.033,.0425,K(L((xn-.45)/.25))):0,si=!At&&(Sn===P.sl||Sn===P.li)?Ln(Gi,xn):null;if(si){let Vi=Sn===P.li?L((jn-.028)/.022):1;Kn.addScaledVector(si.g,.0085*si.w*Vi).addScaledVector(Qe,si.w*Vi),si.w*=Vi}We.addScaledVector(Gi,-We.dot(Gi)),We.lengthSq()<1e-6&&We.set(1,0,0),We.normalize();let Fi=gt().crossVectors(Gi,We);for(let Vi=0;Vi<=Sn.m;Vi++){let ri=Vi/Sn.m*Math.PI*2,Ks=jn*(1+(At?0:.025)*Math.sin(ri*4+xn*14));if(si&&si.w>0){let Ar=Math.cos(ri),zs=Math.sin(ri),Yr=(We.x*Ar+Fi.x*zs)*si.g.x+(We.y*Ar+Fi.y*zs)*si.g.y+(We.z*Ar+Fi.z*zs)*si.g.z;Ks*=1+(Yr>0?.34:.06)*Yr*si.w}let Cs=Kn.x+(We.x*Math.cos(ri)+Fi.x*Math.sin(ri))*Ks,Qs=Kn.y+(We.y*Math.cos(ri)+Fi.y*Math.sin(ri))*Ks,as=Kn.z+(We.z*Math.cos(ri)+Fi.z*Math.sin(ri))*Ks;if(ci){let Ar=We.x*Math.cos(ri)+Fi.x*Math.sin(ri),zs=We.y*Math.cos(ri)+Fi.y*Math.sin(ri),Yr=We.z*Math.cos(ri)+Fi.z*Math.sin(ri),Zr=(Cs-pi.x)*Ar+(Qs-pi.y)*zs+(as-pi.z)*Yr;Zr<ci&&(Cs+=Ar*(ci-Zr),Qs+=zs*(ci-Zr),as+=Yr*(ci-Zr))}Sn.set(Pn,Vi,Cs,vn(Qs),as)}return{p:Kn,tn:Gi,b:Fi.clone(),n:We.clone(),hg:si,p0:pi}},kn;for(let Sn=0;Sn<=34;Sn++)kn=Wn(P.sl,Sn,U(0,wt,Sn/34),Pe(U(0,wt,Sn/34))*(e?.93:1));P.sl.done();let Os=Pe(wt)*(e?.93:1);for(let Sn=0;Sn<=40;Sn++){let Pn=Sn/40*Math.PI*2,xn=kn.n.clone().multiplyScalar(Math.cos(Pn)).addScaledVector(kn.b,Math.sin(Pn));for(let jn=0;jn<=8;jn++){let Kn=jn/8*Math.PI*2,pi=kn.hg?xn.dot(kn.hg.g):0,Gi=kn.hg?1+(pi>0?.34:.06)*pi*kn.hg.w:1,ci=kn.p.clone().addScaledVector(xn,Os*(1+.025*Math.sin(Pn*4+13.4))*Gi);{let si=xn.dot(ci.clone().sub(kn.p0));si<.0425&&ci.addScaledVector(xn,.0425-si)}ci.addScaledVector(xn,Math.cos(Kn)*.0044+6e-4).addScaledVector(kn.tn,Math.sin(Kn)*.0062),P.tr.set(Sn,jn,ci.x,vn(ci.y),ci.z)}}P.tr.done();{for(let xn=0;xn<=5;xn++){let jn=xn/5;Wn(P.li,xn,U(wt-.005,wt-.07,jn),U(Os*.985,.0285,Math.pow(jn,1.25)))}P.li.done();let Sn=[.0385,.0385,.0382,.0376,.037,.0362,.035,.0322,.0268],Pn=Bn?[.76,.8,.845,.885,.918,.945,.962,.97,.966]:[.76,.8,.84,.875,.905,.93,.946,.953,.95];for(let xn=0;xn<=8;xn++)Wn(P.cu,xn,Pn[xn],Sn[xn]);P.cu.done()}let li=gt(J*ct[3],ct[4],ct[5]).normalize(),rs=gt(J*ct[6],ct[7],ct[8]);it>0&&(li.lerp(lt,it).normalize(),rs.lerp(V,it)),rs.addScaledVector(li,-rs.dot(li)).normalize();let xa=gt().crossVectors(li,rs);P.h.matrixAutoUpdate=!0;let vc=new sn().makeBasis(xa,li,rs);P.h.quaternion.setFromRotationMatrix(vc),P.h.position.copy(tt).addScaledVector(li,-.004);{let Sn=De(.7),Pn=De(.86),xn=De(.965),jn=tt.clone().addScaledVector(li,.004),Kn=tt.clone().addScaledVector(li,.016),pi=[Sn,Pn,xn,jn,Kn],Gi=[.029,.0262,.0236,.0222,.015],ci=Fi=>{let Vi=L(Fi)*4,ri=Math.min(3,Vi|0),Ks=Vi-ri,Cs=as=>pi[L(as,0,4)],Qs=as=>Pi(Cs(ri-1)[as],Cs(ri)[as],Cs(ri+1)[as],Cs(ri+2)[as],Ks);return gt(Qs("x"),Qs("y"),Qs("z"))},si=gt(0,0,1);for(let Fi=0;Fi<=22;Fi++){let Vi=Fi/22,ri=ci(Vi),Ks=ci(Math.min(1,Vi+.02)).sub(ci(Math.max(0,Vi-.02))).normalize();si.addScaledVector(Ks,-si.dot(Ks)),si.lengthSq()<1e-6&&si.set(1,0,0),si.normalize();let Cs=gt().crossVectors(Ks,si),Qs=Vi*4,as=Math.min(3,Qs|0),Ar=U(Gi[as],Gi[as+1],Qs-as)*(Fi===22?.55:1);for(let zs=0;zs<=24;zs++){let Yr=zs/24*Math.PI*2,Zr=Math.cos(Yr)*Ar,ju=Math.sin(Yr)*Ar;P.fa.set(Fi,zs,ri.x+si.x*Zr+Cs.x*ju,Math.max(.004,ri.y+si.y*Zr+Cs.y*ju),ri.z+si.z*Zr+Cs.z*ju)}}P.fa.done()}P.h.scale.set(J<0?-1.24:1.24,1.24,1.24),a2(P.h,J,ct[9],ct[10],J<0?S.ix:0,J<0?S.tu:S.tl||0,Y),it>0&&d2(P.h,it),P.tb=null,J<0&&(S.tb||0)>0&&(P.tb=u2(P.h,K(L(S.tb)),S.tc||0)),Im(P.h)}),nn&&!ti&&(Tr(),ga(),yc()),Jt){let P=gt(),q=u.quaternion;for(let it=0;it<=22;it++){let lt=it/22;for(let V=0;V<=56;V++){let at=V/56*Math.PI*2,xt=Math.sin(at),dt=Math.cos(at),Rt=U(0,(le.long?.57:.4)+.075*Math.max(0,dt),lt),Ut=ne(Rt),Tt=ne(Rt-.004),wt=ne(Rt+.004),At=wt.y-Tt.y,Xt=wt.z-Tt.z,Yt=Math.hypot(At,Xt)||1;At/=Yt,Xt/=Yt;let Me=Math.max(Ut.w+.013,U(.135,.05,lt))+.046*K(lt*1.7),De=Math.max((dt>0?Ut.f:Ut.b)+.016+.01*Math.sin(lt*3),U(.13,.05,lt)),Pe=1+.03*lt*Math.sin(at*9+lt*2)+.012*Math.sin(at*4+lt*7),Ne=(1-lt)*(.036+.055*Math.max(0,-dt)),Qe=Ut.x+Math.pow(Math.abs(xt),.9)*Math.sign(xt)*Me*Pe,We=Ut.y-At*Ne+dt*De*Pe*Xt,Ln=Ut.z-Xt*Ne+dt*De*Pe*-At;if(it<9){let Wn=1-K(L((it-1.2)/7.8)),kn=f2(at-S.yw*Tn*.85,it/9);P.set(kn[0]*oi,kn[1]*oi,kn[2]*oi).applyQuaternion(q).add(It),Qe=U(Qe,P.x,Wn),We=U(We,P.y,Wn),Ln=U(Ln,P.z,Wn)}Jt.set(it,V,Qe,vn(We),Ln)}}{let it=Jt.p,lt=gt(),V=gt();for(let at=0;at<it.length;at+=3){V.set(it[at],it[at+1],it[at+2]);{let xt=at/3/57|0,dt=K(L((xt-3)/6));if(dt>0&&Math.abs(S.le)<50&&!(S.ln>.3))for(let Rt=0;Rt<4;Rt++)for(let Ut of A)for(let Tt=0;Tt<2;Tt++){let wt=Tt?Ut.E:Ut.S,At=Tt?Ut.W:Ut.E;if(!At)continue;let Xt=At.x-wt.x,Yt=At.z-wt.z,Me=At.y-wt.y,De=Math.hypot(Xt,Yt),Pe=K(L((De/(Math.hypot(De,Me)||1)-.42)/.3));if(Pe<=0)continue;let Ne=L(((V.x-wt.x)*Xt+(V.z-wt.z)*Yt)/(De*De)),Qe=wt.x+Xt*Ne,We=wt.z+Yt*Ne,Ln=wt.y+Me*Ne,Wn=Tt?.066:.074,kn=Math.hypot(V.x-Qe,V.z-We);if(kn<Wn*1.25){let Os=Ln+(kn<Wn?Math.sqrt(Wn*Wn-kn*kn)*.96:0)-(kn>Wn?(kn-Wn)*2.2:0),li=Os-V.y;if(li>0&&li<.24)if(Rt<3){let rs=V.x-Gt.x,xa=V.z-Gt.z,vc=Math.hypot(rs,xa)||1,Sn=li*Pe*dt;V.x+=rs/vc*Sn*.42,V.z+=xa/vc*Sn*.42,V.y+=Sn*.34}else V.y+=li*Pe*dt}}}for(let xt=0;xt<2;xt++)for(let dt of A)for(let Rt=0;Rt<2;Rt++){let Ut=Rt?dt.E:dt.S,Tt=Rt?dt.W:dt.E;if(!Tt)continue;lt.copy(Tt).sub(Ut);let wt=lt.lengthSq()||1e-6,At=L(P.copy(V).sub(Ut).dot(lt)/wt,0,1);P.copy(Ut).addScaledVector(lt,At);let Xt=V.x-P.x,Yt=V.y-P.y,Me=V.z-P.z,De=Math.hypot(Xt,Yt,Me)||1e-4,Pe=Rt?U(.066,.058,At):.073;if(De<Pe&&(Rt||V.x*dt.s>.05)){let Ne=Xt/De+(Rt?0:dt.s*.35),Qe=Yt/De+(Rt?.05:.25),We=Me/De,Ln=Math.hypot(Ne,Qe,We)||1,Wn=Pe-De;V.x+=Ne/Ln*Wn*1.05,V.y+=Qe/Ln*Wn*1.05,V.z+=We/Ln*Wn*1.05}}it[at]=V.x,it[at+1]=V.y,it[at+2]=V.z}{for(let xt=0;xt<2;xt++)for(let dt=5;dt<=22;dt++)for(let Rt=0;Rt<56;Rt++){let Ut=(dt*57+Rt)*3,Tt=(dt*57+(Rt+55)%56)*3,wt=(dt*57+(Rt+1)%56)*3,At=((dt-1)*57+Rt)*3,Xt=(Math.min(22,dt+1)*57+Rt)*3,Yt=(it[Tt+1]+it[wt+1]+it[At+1]*.6+(dt<22?it[Xt+1]:it[Ut+1]-(it[At+1]-it[Ut+1]))*.6)/3.2,Me=Yt-it[Ut+1];Me>0&&(it[Ut+1]+=Me*.55)}for(let xt=0;xt<=22;xt++)for(let dt=0;dt<3;dt++)it[(xt*57+56)*3+dt]=it[xt*57*3+dt]}{let dt=s.position;for(let Ut=0;Ut<24;Ut++){let Tt=Ut*56/24,wt=Tt|0,At=Tt-wt,Xt=(1254+wt)*3;for(let Yt=0;Yt<3;Yt++)k[Ut*3+Yt]=U(it[Xt+Yt],it[Xt+3+Yt],At)+(Yt===0?dt.x:Yt===1?dt.y:dt.z)}let Rt=S.sp||S.cw||S.ln>.02||Math.abs(S.le)>40;if(Rt?D.rest():D.step(k,X,Ii,.24,Fe,(Ut,Tt)=>{let wt=Ut/24*6.283;return Tt===1?0:.55*(Math.sin(Y*.9+wt)+.5*Math.sin(Y*2.1+wt*3))*(Tt?Math.cos(wt):Math.sin(wt))},Bi,130,(Ut,Tt,wt)=>{let At=Ut/24*6.283,Xt=Math.sin(At),Yt=Math.cos(At),Me=Ut*3,De=Tt[Me]*Xt+Tt[Me+2]*Yt,Pe=L(De,-.004,.034);Pe!==De&&(Tt[Me]+=(Pe-De)*Xt,Tt[Me+2]+=(Pe-De)*Yt,wt[Me]*=.6,wt[Me+2]*=.6);let Ne=L(Tt[Me]*-Yt+Tt[Me+2]*Xt,-.022,.022)-(Tt[Me]*-Yt+Tt[Me+2]*Xt);Tt[Me]+=Ne*-Yt,Tt[Me+2]+=Ne*Xt,Tt[Me+1]=L(Tt[Me+1],-.006,.026)}),!Rt)for(let Ut=6;Ut<=22;Ut++){let Tt=Math.pow((Ut-6)/16,1.6);for(let wt=0;wt<=56;wt++){let At=wt%56*24/56,Xt=At|0,Yt=At-Xt,Me=(Ut*57+wt)*3;for(let De=0;De<3;De++)it[Me+De]+=Tt*U(D.d[Xt*3+De],D.d[(Xt+1)%24*3+De],Yt)}}}}Jt.done();let Z=Jt.p,j=(it,lt)=>{let V=(it*57+lt)*3;return gt(Z[V],Z[V+1],Z[V+2])},ct=j(10,5),J=j(10,6).sub(j(10,4)),W=j(9,5).sub(j(11,5)),tt=gt().crossVectors(J,W).normalize();W.addScaledVector(tt,-W.dot(tt)).normalize(),$t.visible=!ti&&Math.abs(S.le)<62,$t.position.copy(ct).addScaledVector(tt,.002),$t.quaternion.setFromRotationMatrix(new sn().makeBasis(gt().crossVectors(W,tt),W,tt))}if(mt&&mt.mesh.visible&&!is){let P=st(S.le),q=gt(0,P.z,-P.y),Z=(wt,At=-.155)=>gt(0,wt*oi,At*oi).applyQuaternion(u.quaternion).add(It),j=Z(.088,-.11),ct=Z(.05,-.139),J=Z(-.05,-.146),W=Ft.clone().addScaledVector(q,.158).addScaledVector(P,.03),tt=Ft.clone().addScaledVector(q,.134).addScaledVector(P,-.06),it=Ft.clone().addScaledVector(q,.132).addScaledVector(P,-.13),lt=Ft.clone().addScaledVector(q,.138).addScaledVector(P,-.205),V=qa()==="baalawi",at=q.clone().negate(),xt=(wt,At,Xt)=>gt(wt*oi,At*oi,Xt*oi).applyQuaternion(u.quaternion).add(It),dt=(wt,At,Xt)=>{let Yt=ne(wt);return gt(Yt.x+At,Yt.y+(Yt.f+Xt)*pt.z*-1*-1*0+0,Yt.z+Yt.f*Math.sqrt(Math.max(.1,1-Math.pow(Math.abs(At)/(Yt.w+.02),2)))+Xt)},Rt=(le.coat?.034:.018)+(le.shawl?.026:0),Ut=V?[xt(-.096,.03,-.05),xt(-.116,-.012,-.034),xt(-.112,-.066,-.01),Ft.clone().add(gt(-.098,0,0)).addScaledVector(at,.034).addScaledVector(pt,le.shawl?.076:.048),dt(.2,-.086,Rt),dt(.3,-.084,Rt),dt(.41,-.084,Rt)]:[j,ct,J,W,tt,it,lt];{I.bw!==V&&(I.rest(),I.bw=V);let wt=N;Ut.forEach((Xt,Yt)=>{wt[Yt*3]=Xt.x+s.position.x,wt[Yt*3+1]=Xt.y+s.position.y,wt[Yt*3+2]=Xt.z+s.position.z}),(S.sp||S.cw||S.ln>.02||S.bare&&S.le>40)&&I.rest();let At=V?at:q;I.step(wt,X,[2e3,1500,700,210,110,66,44],.17,[0,.05,.25,.55,.8,.95,1.05],(Xt,Yt)=>Yt===1?0:.1*Xt*Math.sin(Y*(1.1+.2*Yt)+Xt*.5),[[1],[0,2],[1,3],[2,4],[3,5],[4,6],[5]],60,(Xt,Yt,Me)=>{let De=Xt*3,Pe=Xt/6,Ne=Yt[De]*At.x+Yt[De+1]*At.y+Yt[De+2]*At.z,Qe=L(Ne,-.006,.13*Pe);if(Qe!==Ne){Yt[De]+=(Qe-Ne)*At.x,Yt[De+1]+=(Qe-Ne)*At.y,Yt[De+2]+=(Qe-Ne)*At.z;let We=Me[De]*At.x+Me[De+1]*At.y+Me[De+2]*At.z;Ne<0==We<0&&(Me[De]-=We*At.x*1.2,Me[De+1]-=We*At.y*1.2,Me[De+2]-=We*At.z*1.2)}Yt[De]=L(Yt[De],-.1*Pe,.1*Pe)}),Ut.forEach((Xt,Yt)=>{Xt.x+=I.d[Yt*3],Xt.y+=I.d[Yt*3+1]*.6,Xt.z+=I.d[Yt*3+2]})}let Tt=new Yi(Ut,!1,"centripetal");for(let wt=0;wt<=34;wt++){let At=wt/34,Xt=Tt.getPoint(At),Yt=Tt.getTangent(At),Me=gt(0,Yt.z,-Yt.y).normalize(),De=U(.024,.043,K(At*1.15))*(qa()==="haqqani"?1.32:1),Pe=V?0:.02*At;for(let Ne=0;Ne<=14;Ne++){let Qe=Ne/14*Math.PI*2,We=Math.cos(Qe),Ln=.0045*Math.sin(We*5+At*3)*At;mt.set(wt,Ne,Xt.x+Pe+We*De,vn(Xt.y+Me.y*(Math.sin(Qe)*.0082+Ln)),Xt.z+Me.z*(Math.sin(Qe)*.0082+Ln))}}mt.done()}if(_r)for(let P of[u,A[0].h,A[1].h,...zn,...vt,$t].filter(Boolean)){let q=zu(P.position.x,P.position.y);P.position.x=q[0],P.position.y=q[1],P.quaternion.premultiply(new Ei().setFromAxisAngle(gt(0,0,1),-q[2]))}gn+=X;let Xa=0;if(gn>Le){let P=(gn-Le)/.18;Xa=P<1?Math.sin(P*Math.PI):0,P>=1&&(gn=0,Le=2+Math.random()*2.6)}let Ko=L(S.ey*(1-Xa));X>1e-4&&(In.t-=X,In.t<0&&(In.t=.9+Math.random()*1.9,In.x=(Math.random()-.5)*.11,In.y=(Math.random()-.5)*.055),In.cx+=(In.x-In.cx)*Math.min(1,X*26),In.cy+=(In.y-In.cy)*Math.min(1,X*26)),M.forEach(P=>{let{e:q,L:Z,s:j,g:ct}=P,J=j<0&&S.wk||0,W=Ko*(1-J),tt=1-W,it=Math.max(S.hc||0,J,L((S.sq||0)*1.15)*tt);q.rotation.x=.35*S.gz+In.cy,q.rotation.y=(S.gx||0)*.4-j*.185+In.cx,Z.rotation.order="ZXY",Z.rotation.x=U(U(.5,-.44,it),e?-.66:-.72,W)-.16*(S.ew||0)*W,Z.rotation.z=-j*.3*(S.ls||0)*L(1.25-W*.55),P.hc=it*tt,ct.userData.p||(ct.userData.p=ct.position.clone()),ct.position.copy(ct.userData.p),ct.position.z-=.0052*tt;{let lt=W<.14,V=E[j<0?0:1];ct.visible=!lt,V[0].visible=lt&&it<=.5,V[1].visible=lt&&it>.5}P.wing&&(P.wing.visible=W>.55)}),T.forEach((P,q)=>{let Z=q?1:-1,j=P.userData.c||(P.geometry.computeBoundingBox(),P.userData.c=P.geometry.boundingBox.getCenter(new z)),ct=(S.bd||0)*(q?0:1),J=-Z*(.42*((S.bt||0)-.75*ct)),W=Math.cos(J),tt=Math.sin(J);P.rotation.z=J,P.position.set(j.x-(j.x*W-j.y*tt),j.y-(j.x*tt+j.y*W)+.01*(S.bw||0)+.002*(S.bt||0)+.0085*(S.b1||0)*(q?1:0)-.0058*ct,8e-4*Math.abs(S.bw||0))}),M.forEach(P=>{P.low.rotation.x=U(Math.PI+.66-.42*(S.sq||0)+.3*(S.ew||0),Math.PI-.42,P.hc||0),P.low.rotation.z=P.s*.1*(S.ls||0)});{let P=L(S.sm,-1,1),q=L(S.op,0,1.5),Z=L(S.pu||0),j=L(S.sk||0,-1,1),ct=Ym(P,q,Z,j),J=v.morphTargetInfluences;x.uM.value.set(ct.w+.0052*L(S.gr||0),ct.y,ct.c,ct.op),x.uK.value=ct.sk,x.uP.value=Z*Math.min(1,q),x.uG.value=L(S.gr||0),x.uF.value=L((-(S.bt||0)-.3)*1.35+(S.bd||0)*.5),x.uS.value=L((P-.7)/.3)*(1-Z),J[0]=Math.max(0,P)*(1-Z),J[1]=q,J[2]=Math.max(0,-P)*(1-Z),J[3]=Z,J[4]=j,J[5]=L(S.pf||0)}{let P=(S.mw||0)>.12;if(rt.visible=P,et&&(et.visible=!P),P){let q=A[0].h,Z=gt(0,.062,.0185).multiply(q.scale).applyQuaternion(q.quaternion).add(q.position),j=gt((S.mx||0)*oi,rn(-.0622,-.063)*oi-.004,.122*oi).applyQuaternion(u.quaternion).add(It),ct=j.clone().sub(Z),J=ct.length();ct.normalize(),rt.quaternion.setFromUnitVectors(gt(0,1,0),ct),rt.position.copy(j).addScaledVector(ct,-.062),rt.scale.set(1.05,1.32,1.05)}}{let P=(S.bk||0)>.12;if(Re.visible=P,P){let q=A[1].h;Re.position.copy(gt(0,.034,.018).multiply(q.scale).applyQuaternion(q.quaternion).add(q.position)),Re.scale.setScalar(1.15*L((S.bk-.12)*3))}Rn.forEach((q,Z)=>{if(q.visible=P,P){let j=(Y*.26+Z/16)%1,ct=.012+.055*j;q.position.set(Re.position.x+Math.sin(j*7+Z)*.035*j-.05*j*j,Re.position.y+.085+.42*j,Re.position.z+Math.cos(j*5+Z*2)*.02*j-.05*j*j),q.scale.set(ct*2,ct*2.4,1),q.material.opacity=.95*Math.min(1,j*6)*(1-j)*L(S.bk)}})}if(Es.visible=(S.pk||0)>.15,Es.visible){let P=o2(S),q=gt(0,.84,-.54),Z=gt(0,.54,.84);Es.position.copy(P),Es.quaternion.setFromRotationMatrix(new sn().makeBasis(gt(-1,0,0),q,Z.clone().negate())),Es.scale.setScalar(L((S.pk-.15)*2))}if((S.pk||0)>.3&&A.forEach(P=>{l2(P.h,L((S.pk-.3)*2)),Im(P.h)}),Ui){let P=A[1].h,q=gt(-.002,.056,.02).multiply(P.scale).applyQuaternion(P.quaternion).add(P.position),Z=le.tasbih&&!(S.le>8&&S.wd>.03)&&!S.bare&&!(S.ln>.05)&&!(S.gm>0)&&!(S.cs>.3)&&q.y>.3&&q.y<.95&&(S.pk||0)<.15&&(S.bk||0)<.12;if(Ui.visible=Z,Z||$.rest(),Z){yt[0]=q.x+s.position.x,yt[1]=q.y+s.position.y,yt[2]=q.z+s.position.z,$.step(yt,X,[74],.09,[1],(lt,V)=>V===1?0:.12*Math.sin(Y*1.7+V),null,0,(lt,V,at)=>{for(let xt of[0,2]){let dt=L(V[xt],-.075,.075);dt!==V[xt]&&(V[xt]=dt,at[xt]*=-.2)}V[1]=0,at[1]=0});let j=0,ct=$.d,J=lt=>[ct[0]*lt/.15,(ct[0]*ct[0]+ct[2]*ct[2])*lt*2.2,ct[2]*lt/.15],W=new sn;for(let lt=0;lt<33;lt++){let V=(lt+.5)/33*Math.PI*2,at=.03*Math.sin(V)*Math.sqrt((1-Math.cos(V))/2),xt=-.06*(1-Math.cos(V)),dt=J(-xt);W.makeTranslation(q.x+.026+at*.8+dt[0],q.y+xt+dt[1],q.z+.032+at*.6+dt[2]),Ui.children[0].setMatrixAt(lt,W)}Ui.children[0].instanceMatrix.needsUpdate=!0;let tt=J(.12),it=gt(q.x+.026+tt[0],q.y-.12+tt[1],q.z+.032+tt[2]);Ui.children[1].position.set(it.x,it.y-.01,it.z),Ui.children[2].position.set(it.x,it.y-.03,it.z)}}{let P=(S.tb||0)>.35&&!!A[0].tb;if(fs.visible=vr.visible=Sr.mesh.visible=P,P){let q=A[0].h,Z=Pe=>Pe.clone().multiply(q.scale).applyQuaternion(q.quaternion).add(q.position),{Q:j,R:ct,rd:J,pm:W}=A[0].tb,tt=new sn,it=S.tc||0,lt=Math.floor(it),V=Vn.pull(it-lt),at=ct*1.24,xt=Math.PI*at,dt=(Vn.L-xt)/2,Rt=Z(j.clone().addScaledVector(W,-ct)),Ut=Z(j.clone().addScaledVector(W,ct)),Tt=Rt.clone().add(Ut).multiplyScalar(.5),wt=Ut.clone().sub(Rt).setY(0).normalize();yt[0]=Tt.x+s.position.x,yt[1]=Tt.y+s.position.y,yt[2]=Tt.z+s.position.z,$.step(yt,X,[60],.1,[.9],(Pe,Ne)=>Ne===1?0:.07*Math.sin(Y*1.5+Ne),null,0,(Pe,Ne,Qe)=>{for(let We of[0,2]){let Ln=L(Ne[We],-.05,.05);Ln!==Ne[We]&&(Ne[We]=Ln,Qe[We]*=-.2)}Ne[1]=0,Qe[1]=0});let At=$.d,Xt=.0095,Yt=(S.cs||0)>.4?.128:.012,Me=Pe=>{Pe=((Pe+Vn.L/2)%Vn.L+Vn.L)%Vn.L-Vn.L/2;let Ne=Math.abs(Pe),Qe=Pe<0?-1:1;if(Ne<=xt/2){let xa=Pe/at;return Z(j.clone().addScaledVector(J,ct*Math.cos(xa)).addScaledVector(W,ct*Math.sin(xa)))}let We=Ne-xt/2,Ln=We/dt,Wn=Qe<0?Rt:Ut,kn=U(1,Xt/at,K(L(Ln*1.05)))*(Ln>.93?Math.sqrt(Math.max(0,1-Math.pow((Ln-.93)/.07,2))):1),Os=Tt.y-(We-Math.max(0,We-dt*.93)*.35)+(Wn.y-Tt.y)*Math.max(0,1-Ln*3),li=Ln*Ln,rs=gt(Tt.x+wt.x*Qe*at*kn+At[0]*li,Os,Tt.z+wt.z*Qe*at*kn+At[2]*li);return rs.y<Yt&&(rs.z+=Math.min(.05,(Yt-rs.y)*.55),rs.y=Yt),rs},De=-(.62/Math.PI)*xt-Vn.ds*0;for(let Pe=0;Pe<Vn.n;Pe++){let Ne=((Pe-16+lt)%Vn.n+Vn.n)%Vn.n;Ne>16&&(Ne-=Vn.n);let Qe=De+(Ne+V)*Vn.ds+(Ne>0?Vn.gap:Ne===0?Vn.gap*V:0);tt.setPosition(Me(Qe)),fs.setMatrixAt(Pe,tt)}fs.instanceMatrix.needsUpdate=!0;{let Pe=((11.5+lt)%Vn.n+Vn.n)%Vn.n;Pe>16.6&&(Pe-=Vn.n);let Ne=De+(Pe+V)*Vn.ds+(Pe>0?Vn.gap:0),Qe=Me(Ne),We=L((Qe.y-(Tt.y-dt*.965))/.02),Ln=Pe>0?1:-1;vr.position.set(Qe.x+wt.x*Ln*.011*We,Qe.y-.008,Qe.z+wt.z*Ln*.011*We+(Qe.y<=Yt+.001?.014:0)),vr.rotation.x=Qe.y<=Yt+.001?-1.35:0}for(let Pe=0;Pe<=120;Pe++){let Ne=-Vn.L/2+Pe/120*Vn.L,Qe=Me(Ne),We=Me(Ne+.002).sub(Me(Ne-.002)).normalize(),Ln=Math.abs(We.y)>.9?gt(1,0,0):gt(0,1,0),Wn=gt().crossVectors(We,Ln).normalize(),kn=gt().crossVectors(We,Wn);for(let Os=0;Os<=5;Os++){let li=Os/5*Math.PI*2;Sr.set(Pe,Os,Qe.x+(Wn.x*Math.cos(li)+kn.x*Math.sin(li))*.0013,Qe.y+(Wn.y*Math.cos(li)+kn.y*Math.sin(li))*.0013,Qe.z+(Wn.z*Math.cos(li)+kn.z*Math.sin(li))*.0013)}}Sr.done()}P&&Ui&&(Ui.visible=!1)}{let P=A[0].h,q=(S.cp||0)>.25;Js.visible=q,q&&(Js.position.copy(gt(.004,.052,.046).multiply(P.scale).applyQuaternion(P.quaternion).add(P.position)),Js.rotation.set(-(S.cp>1?(S.cp-1)*1.15:0),0,0),Js.scale.setScalar(1.12)),pa.visible=(S.dt||0)>.5,pa.visible&&pa.position.copy(gt(-.004,.088,.03).multiply(P.scale).applyQuaternion(P.quaternion).add(P.position))}{let P=A[0].h;if(O.visible=(S.gm||0)===4,O.visible&&(S.hd>.5?O.position.copy(gt(.004,.062,.03).multiply(P.scale).applyQuaternion(P.quaternion).add(P.position)):O.position.set(S.bx,.02+S.by2,S.bz)),ut.visible=(S.gm||0)===5,ut.visible){let q=S.kg||1;if(ut.scale.setScalar(q),S.hd>.5){let Z=A[0].h.position.clone().add(A[1].h.position).multiplyScalar(.5);ut.position.set(Z.x,Math.max(.012,Z.y+.018),Z.z+.085)}else ut.position.set(S.bx,.012,S.bz)}}{br.visible=(S.gm||0)===2,br.visible&&(br.position.set(S.bx,.085+S.by2,S.bz),br.rotation.set(S.bz*9,0,-S.bx*9)),Gr.visible=(S.gm||0)===1,Gr.visible&&Gr.position.set(S.mg,-.003,.05);let P=(S.ln||0)>.02||(S.gm||0)===3;ws.visible=R.visible=P,P&&(ws.position.set(-.545,.04,0),R.position.set(.02,-.002,.02))}et&&(et.visible=!is&&le.miswak&&["qadri","haqqani","baalawi","shami"].includes(qa())&&!((S.mw||0)>.12)),ee&&(ee.visible=!is&&le.nalayn&&["qadri","haqqani","baalawi","shami"].includes(qa()))}let qa=()=>le.outfit==="ihram"&&le.hat!=="bald"?"none":le.hat,l0=null,le={waistcoat:!1,waistcoatColor:"#C39A52",waistcoatOpen:!1,shawl:"",scarf:!1,scarfColor:"#17924F",coatColor:"",outfit:"thobe",djColor:"grey",tawaf:!1,miswak:!0,nalayn:!0,nalColor:"green",coat:!0,tasbih:!0,hat:"qadri",hatColor:"white",capColor:"#1F6B4A"},Er=(S={})=>{if(Object.assign(le,S),ee&&(xe(),is=0),Wt){let Y=le;[Wt,...ge,qe].forEach(H=>H.mesh.visible=!!Y.waistcoat),vt.forEach(H=>{H.visible=!!Y.waistcoat,H.userData.m.color.set(Y.waistcoatColor).multiplyScalar(.78)}),Ct.color.set(Y.waistcoatColor),ye.mesh.visible=!!Y.scarf&&!Y.shawl,oe.mesh.visible=!!Y.shawl,Y.shawl&&Er.sh!==Y.shawl&&(Ge.map=A2(Y.shawl),Ge.needsUpdate=!0,Er.sh=Y.shawl),de.color.set(Y.scarfColor);let X=Y.coatColor||"#1A6F4E";Er.c!==X&&((Er.c||Y.coatColor)&&(_.map=g(X,!1),_.needsUpdate=!0,p.color.set(X)),Er.c=X)}if(fe){let Y=le.outfit||"thobe",X=Y==="djellaba",H=Y==="sk",st=Y==="ihram",Q=!!le.coat&&Y==="thobe";fe.mesh.visible=Q||X||st,fe.mesh.material=X?be:st?di:_,un.forEach(ft=>{ft.mesh.visible=Q||X,ft.mesh.material=X?_t:h}),bn.mesh.visible=Q,A.forEach(ft=>{ft.sl.mesh.material=ft.li.mesh.material=Q?p:X?B:st?Bt:c,ft.tr.mesh.visible=Q||X,ft.tr.mesh.material=X?_t:F,ft.cu.mesh.visible=!st,ft.li.mesh.visible=!st,ft.sl.mesh.visible=!0}),[Je,Ue,_n,An,G,ni,dn].forEach(ft=>ft.mesh.visible=!st),zn.forEach(ft=>ft.visible=!st),[Lt,Kt,he].forEach(ft=>ft.mesh.visible=X),ue.visible=X,[yr,Va].forEach(ft=>ft.mesh.visible=st),Ie.mesh.material=st?ds:c;let Mt=!!le.waistcoat&&(Y==="thobe"||H);if([Wt,...ge,qe].forEach(ft=>ft.mesh.visible=Mt),vt.forEach(ft=>ft.visible=Mt),X&&(ye.mesh.visible=!1),st&&(ye.mesh.visible=!0),ye.mesh.material=st?gc:de,(X||st)&&(oe.mesh.visible=!1),X&&Er.dj!==le.djColor){let ft=fc[le.djColor]?le.djColor:"grey",Dt=fc[ft];be.map=Om(ft,1),B.map=Om(ft,0),be.needsUpdate=B.needsUpdate=!0,_t.color.set(Dt.t);for(let Ot of[be,B])Ot.sheenColor.set(Mi(Dt.c,.3));Er.dj=le.djColor}}return le};if(e){Object.assign(le,{abaya:"gold",abayaColor:"pink",hijabColor:"#F7C6D8",hijab:"plain",niqab:!1,niqabColor:"",pin:!0,long:!1});let S={};l0=Y=>{Object.assign(le,Y);let X=Zf[le.abayaColor]||le.abayaColor,H=X+le.abaya;S.a!==H&&(S.a=H,_.map=v2(X,le.abaya),_.needsUpdate=!0,_.sheenColor.set(Mi(X,.35)),Xe.map=Um(X,le.abaya),Xe.needsUpdate=!0,Xe.sheenColor.set(Mi(X,.35)),F.color.set(le.abaya==="tatreez"?"#C4252F":["lace","pearl"].includes(le.abaya)?"#F6F1EA":"#D9A43A"),F.metalness=["tatreez","lace","pearl"].includes(le.abaya)?0:.55,p.color.set(X),p.sheenColor.set(Mi(X,.35)));let st=le.hijabColor,Q=st+le.hijab;if(S.h!==Q){S.h=Q,m.color.set(["plain","tatreez"].includes(le.hijab)?st:"#FFFFFF");let Mt=S2(st,le.hijab);Mt&&Mt.repeat.set(5,2),m.map=Mt,m.sheenColor.set(Mi(st,.4)),m.needsUpdate=!0,Jt.mesh.material.map=b2(st,le.hijab),Jt.mesh.material.sheenColor.set(Mi(st,.4)),Jt.mesh.material.needsUpdate=!0}return Xn.visible=!!le.niqab,Xn.material.color.set(le.niqabColor||st),Xn.material.sheenColor.set(Mi(le.niqabColor||st,.35)),$t.visible=!!le.pin,ze.mesh.visible=["gold","tiles"].includes(le.abaya),le}}return Wt&&Er({}),{bodyOnly:S=>{ti=S,[Ie,fe,...un,bn,Lt,Kt,he,yr,Va,He,Jt,ze,Je,Ue,_n,An,G,ni,dn,Wt,...ge,qe,ye,oe,...A.flatMap(X=>[X.sl,X.cu,X.tr,X.li,X.fa])].filter(Boolean).forEach(X=>{S?(X.mesh.userData.v=X.mesh.visible,X.mesh.visible=!1):X.mesh.visible=X.mesh.userData.v}),[...zn,...vt].forEach(X=>X.visible=!S&&X.visible),$t&&($t.visible=!S),Ui&&Ui.traverse(X=>{X.visible=!S})},root:n,set:b1,who:i,wear:e?S=>l0(S):Er,wearing:le}}var Lm=(i,t,e,n,s)=>{let r=document.createElement("canvas");r.width=i,r.height=t;let a=r.getContext("2d",{willReadFrequently:!0});n(a,i,t);let o=a.getImageData(0,0,i,t).data,l=[...new Set(s)].map(c=>{let h=new _e(c).convertLinearToSRGB();return[h.r*255,h.g*255,h.b*255]});return Zn(i*e,t*e,c=>{c.fillStyle="#1B1613",c.fillRect(0,0,i*e,t*e),c.lineCap="round";for(let h=0;h<t;h++)for(let d=0;d<i;d++){let p=(h*i+d)*4,m=l[0],g=1e9;for(let x of l){let y=(x[0]-o[p])**2+(x[1]-o[p+1])**2+(x[2]-o[p+2])**2;y<g&&(g=y,m=x)}let _=d*e,f=h*e,u=x=>`rgb(${m.map(y=>Math.max(0,Math.min(255,y*x+(x>1?8:0)))|0).join()})`;c.fillStyle=u(.8),c.fillRect(_+.4,f+.4,e-.8,e-.8),c.lineWidth=e*.4,c.strokeStyle=u(.94),c.beginPath(),c.moveTo(_+e*.24,f+e*.24),c.lineTo(_+e*.76,f+e*.76),c.stroke(),c.strokeStyle=u(1.08),c.beginPath(),c.moveTo(_+e*.76,f+e*.24),c.lineTo(_+e*.24,f+e*.76),c.stroke()}})},hs=(i,t,e,n,s=1.5)=>{i.beginPath(),i.moveTo(t[0][0],t[0][1]);for(let r=1;r<t.length;r++){let a=t[r];a.length>4?i.bezierCurveTo(...a):a.length>2?i.quadraticCurveTo(...a):i.lineTo(...a)}i.closePath(),i.fillStyle=e,i.fill(),n&&(i.strokeStyle=n,i.lineWidth=s,i.lineJoin="round",i.stroke())},Dm=(i,t,e,n,s)=>{i.save(),i.translate(t,e),i.scale(n,n);let r=s.l;for(let a of[-1,1])hs(i,[[0,0],[a*7,-1,a*14,-7],[a*9,-8,a*3,-6]],s.c,r),hs(i,[[0,-1],[a*5,-4,a*11.5,-13],[a*5,-13,a*1.5,-8]],s.b,r),hs(i,[[0,-3],[a*3,-9,a*6,-18],[a*1,-15,0,-9]],s.a,r);hs(i,[[0,-1],[-5,-8,0,-19],[5,-8,0,-1]],s.d,r),hs(i,[[-7,1],[0,-3,7,1],[0,4,-7,1]],s.c,r),i.restore()},Nm=(i,t,e,n,s)=>{i.save(),i.translate(t,e),i.scale(n,n);let r=s.l;for(let a of[-1,1])for(let[o,l]of[[r,5.2],[a>0?s.a:s.b,2.9]])i.strokeStyle=o,i.lineWidth=l,i.lineCap="round",i.beginPath(),i.moveTo(a*1.6,1),i.bezierCurveTo(a*2,-5,a*3,-10,a*8,-10.5),i.bezierCurveTo(a*13,-10.5,a*13.5,-3.5,a*9,-3),i.stroke();hs(i,[[0,-9],[-4,-12,-11,-15],[-7,-19],[-3,-17.5],[0,-20],[3,-17.5],[7,-19],[11,-15],[4,-12,0,-9]],s.c,r),i.restore()},ko=(i,t,e,n,s)=>{let r=a=>Array.from({length:8},(o,l)=>{let c=(l+.5)*Math.PI/4;return[t+Math.cos(c)*a,e+Math.sin(c)*a]});hs(i,r(n),s.a,s.l,1.4),hs(i,r(n*.72),s.c,s.l,1.1);for(let a=0;a<4;a++){let o=a*Math.PI/2+Math.PI/4;i.fillStyle=s.b,i.beginPath(),i.arc(t+Math.cos(o)*n*.27,e+Math.sin(o)*n*.27,n*.24,0,7),i.fill()}i.fillStyle=s.d,i.beginPath(),i.arc(t,e,n*.14,0,7),i.fill()},p2=(i,t,e,n,s)=>{i.fillStyle=s.l,i.fillRect(0,e,t,1.2),i.fillRect(0,e+n-1.3,t,1.4),i.fillStyle=s.e||s.bg,i.fillRect(0,e+1.2,t,n-2.5);let r=e+n/2,a=s.k||0;if(i.fillStyle=s.f||s.a,a===0)for(let o=0;o<t;o+=7)hs(i,[[o+.5,r],[o+3.5,r-2.6],[o+6.5,r],[o+3.5,r+2.6]],s.f||s.a);else if(a===1)for(let o=0;o<t;o+=5)hs(i,[[o,e+n-1.3],[o+5,e+n-1.3],[o+5,e+1.2]],s.f||s.a);else for(let o=0;o<t;o+=10)i.fillRect(o+1,r-2,7,1.4),i.fillRect(o+1,r-2,1.4,4),i.fillRect(o+3.6,r+.8,5,1.4),i.fillRect(o+7,r-1,1.4,3)},qu={green:{n:"Garden Green",bg:"#F2E3CF",l:"#8E2A22",a:"#3E9A45",b:"#3E9A45",c:"#57B25C",d:"#F2E3CF",f:"#3E9A45",k:0},royal:{n:"Royal Blue",bg:"#FFFFFF",l:"#16205C",a:"#2F52D6",b:"#2F52D6",c:"#4A6BE6",d:"#FFFFFF",f:"#2F52D6",k:1},sky:{n:"Sky",bg:"#3E9BE0",l:"#17202E",a:"#D93A32",b:"#2E8B45",c:"#F2C14A",d:"#FFFFFF",e:"#7EC6F2",f:"#B8458C",k:2},gold:{n:"Desert Gold",bg:"#DDF0F2",l:"#4A2415",a:"#B58436",b:"#A9762B",c:"#C99A4A",d:"#EBD9AE",f:"#B58436",k:0},teal:{n:"Turquoise",bg:"#F4E7D2",l:"#8A2B24",a:"#2B9DAE",b:"#2B9DAE",c:"#4FB6C4",d:"#F4E7D2",e:"#F4E7D2",f:"#4B9A52",k:1},berry:{n:"Berry",bg:"#CDEFE9",l:"#2A1A55",a:"#D3264E",b:"#3FA34A",c:"#6B3FA8",d:"#F06A8A",e:"#F3BBD2",f:"#2A1A55",k:2},mint:{n:"Mint",bg:"#F7F2F1",l:"#15181A",a:"#A9E0DA",b:"#A9E0DA",c:"#C6EEE9",d:"#FFFFFF",f:"#7CCFC6",k:0},mono:{n:"Black and White",bg:"#17171A",l:"#17171A",a:"#FFFFFF",b:"#FFFFFF",c:"#F1F1F1",d:"#FFFFFF",e:"#17171A",f:"#FFFFFF",k:1},festival:{n:"Eid",bg:"#FFF8EC",l:"#1C1B1F",a:"#D8372F",b:"#2E8B45",c:"#2A6FD0",d:"#F0A92E",e:"#FFF8EC",f:"#8A4A22",k:0},star:{n:"Bukhara Tiles",bg:"#2A4FB8",l:"#1B1A17",a:"#F2C84B",b:"#2E8B45",c:"#BFE08A",d:"#D8372F",e:"#3E9A45",f:"#D8372F",k:0,geo:1},ocean:{n:"Samarkand Tiles",bg:"#FFFFFF",l:"#17203F",a:"#5AB0E8",b:"#2E8B45",c:"#2447B8",d:"#F2D25C",e:"#17203F",f:"#FFFFFF",k:1,geo:1}},Mr={white:"#FFFEFB",green:"#1F7A4F",purple:"#6A2C66",navy:"#24386E",maroon:"#7E2430",black:"#26262B",sand:"#D9C19A",sky:"#7DB7DE"},za={white:"#FBFBFC",cream:"#F3E8D2",green:"#2C7A57",navy:"#2A3E70",maroon:"#86303A",black:"#2B2B30"};function m2(i){let t=qu[i],e=new ln,n=[t.bg,t.l,t.a,t.b,t.c,t.d,t.e||t.bg,t.f||t.a],a=Lm(68,36,12,(b,w,M)=>{if(b.fillStyle=t.bg,b.fillRect(0,0,w,M),t.geo){for(let E=0;E<4;E++)ko(b,8.5+E*17,13.5,8.6,t);for(let E=0;E<=4;E++)hs(b,[[E*17,1],[E*17+4,5],[E*17,9],[E*17-4,5]],t.d,t.l,1),hs(b,[[E*17,18],[E*17+4,22],[E*17,26],[E*17-4,22]],t.d,t.l,1)}else Dm(b,17,24.5,1.12,t),Nm(b,51,25,1.1,t);p2(b,w,27,9,t)},n);a.wrapS=mi,a.repeat.x=6,a.anisotropy=8;let o=Lm(92,92,9,(b,w)=>{b.fillStyle=t.bg,b.fillRect(0,0,w,w);for(let M=0;M<4;M++)b.save(),b.translate(w/2,w/2),b.rotate(M*Math.PI/2),t.geo?(ko(b,0,-18,9,t),ko(b,17,-33,8,t),ko(b,-17,-33,8,t),ko(b,0,-37,8,t)):(Dm(b,0,-20,1.02,{...t}),b.save(),b.rotate(Math.PI/4),Nm(b,0,-19,.98,t),b.restore(),hs(b,[[0,-2],[-5,-9,0,-17],[5,-9,0,-2]],t.b,t.l)),b.restore();t.geo?ko(b,w/2,w/2,9,t):(b.fillStyle=t.d,b.beginPath(),b.arc(w/2,w/2,3,0,7),b.fill()),b.strokeStyle=t.l,b.lineWidth=2,b.beginPath(),b.arc(w/2,w/2,w/2-2,0,7),b.stroke()},n);o.anisotropy=8;let l=b=>Ae("#fff",.82,{map:b,bumpMap:b,bumpScale:.5,side:hn}),c=10,h=120,d=b=>.033+.0045*Math.cos(b)*-1,p=.0985,m=new Oe(c,h,l(a)),g=m.mesh.geometry.attributes.uv,_=(b,w)=>.1212+.004*Math.sin(b*Math.PI*.62)+.0012*Math.cos(w*4)*b;for(let b=0;b<=c;b++)for(let w=0;w<=h;w++){let M=b/c,E=w/h*Math.PI*2-Math.PI*.0833*1,C=_(M,E);m.set(b,w,Math.sin(E)*C,U(d(E),p,M),Math.cos(E)*C*1.02-.006)}m.done(),e.add(m.mesh);let f=16,u=new Oe(f,h,l(o)),x=u.mesh.geometry.attributes.uv;for(let b=0;b<=f;b++)for(let w=0;w<=h;w++){let M=b/f,E=w/h*Math.PI*2,C=1-M,T=1-Math.abs((E/(Math.PI/2)+.5)%1-.5)*2,I=_(1,E)*Math.pow(C,.96)+(M<.08?.0014*Math.sin(M/.08*Math.PI):0),N=p+.0335*Math.pow(M,.8)+.003*Math.sin(M*Math.PI)*T+(M===0?-.001:.001);u.set(b,w,Math.sin(E)*I,N,Math.cos(E)*I*1.02-.006),x.setXY(b*(h+1)+w,.5+Math.sin(E)*C*.5,.5-Math.cos(E)*C*.5*-1)}u.done(),e.add(u.mesh);let y=[];for(let b=0;b<60;b++){let w=b/60*Math.PI*2,M=_(0,w)+4e-4;y.push(gt(Math.sin(w)*M,d(w),Math.cos(w)*M*1.02-.006))}let v=new we(new ia(new Yi(y,!0),120,.0022,8,!0),Ae(t.l,.8));return e.add(v),e}var g2=()=>{let n=(s,r)=>{let a=["#E3E7EE","#767676","#d8d8d8"][r],o=["#FFFFFF","#cfcfcf","#6a6a6a"][r],l=["#B9C1CE","#5c5c5c","#bdbdbd"][r],c=["#A9AFBA","#1c1c1c","#ffffff"][r];s.fillStyle=a,s.fillRect(0,0,1024,1024),s.fillStyle=["#EEF1F6","#8a8a8a","#d0d0d0"][r],s.fillRect(0,814.08,1024,209.92);for(let u=0;u<1024;u+=3)s.fillStyle=r===1?u%2?"rgba(255,255,255,.10)":"rgba(0,0,0,.10)":"rgba(120,130,150,.05)",s.fillRect(u,0,1,1024);for(let u=0;u<1024;u+=3)s.fillStyle=r===1?u%2?"rgba(255,255,255,.10)":"rgba(0,0,0,.10)":"rgba(120,130,150,.05)",s.fillRect(0,u,1024,1);let h=(u,x,y)=>{for(let v of[-1024,0,1024])s.save(),s.translate(u+v,x),s.scale(1.22,1),y(),s.restore()},d=(u,x,y,v,b)=>{s.save(),s.translate(u,x),s.rotate(y),s.fillStyle=l,s.beginPath(),s.ellipse(v/2,1.6,v/2+1.5,b+1.5,0,0,7),s.fill(),s.fillStyle=o,s.beginPath(),s.ellipse(v/2,0,v/2,b,0,0,7),s.fill(),s.strokeStyle=r===1?"rgba(0,0,0,.30)":r?"rgba(255,255,255,.25)":"rgba(150,160,178,.34)",s.lineWidth=1;for(let w=2;w<v;w+=3){let M=b*Math.sqrt(Math.max(0,1-Math.pow(w/v*2-1,2)));s.beginPath(),s.moveTo(w,-M),s.lineTo(w+1.5,M),s.stroke()}s.restore()},p=(u,x)=>{for(let[y,v]of[[l,1.4],[o,0]]){s.strokeStyle=y,s.lineWidth=x+(v?1.6:0),s.lineCap="round",s.beginPath(),s.moveTo(u[0],u[1]+v);for(let b=2;b<u.length;b+=6)s.bezierCurveTo(u[b],u[b+1]+v,u[b+2],u[b+3]+v,u[b+4],u[b+5]+v);s.stroke()}},m=(u,x,y)=>{s.fillStyle=o,s.beginPath(),s.arc(u,x,y*2,0,7),s.fill(),s.fillStyle=c,s.beginPath(),s.arc(u,x,y,0,7),s.fill()},g=(u,x,y=5)=>{for(let v=0;v<y;v++){let b=x+v*Math.PI*2/y;s.save(),s.rotate(b),d(u*.22,0,0,u*.8,u*.27),s.restore()}m(0,0,u*.115)},_=(u,x)=>{s.save(),s.scale(x*u,u),p([0,20,6,46,-14,66,-34,74,-50,80,-58,62,-46,56,-38,52,-32,62,-40,66],3),d(-4,46,.45,17,5),d(-10,60,2.5,15,4.5),d(4,36,-.5,14,4.5),d(-26,74,1.2,14,4.5),s.restore()},f=(u,x,y,v,b)=>{for(let w=0;w<x;w++){let M=(w+.5+v)*1024/x;h(M,u,()=>{_(y/36,(w+(b?1:0))%2?1:-1),g(y,w*37%60*Math.PI/180)}),h(M+1024/x/2,u+y*.35,()=>{m(0,-14,3),d(-3,2,1.9,15,4.6),d(3,2,1.25,15,4.6),m(0,28,2.4)})}};f(716.8,4,48,0,0),f(558.08,4,43,.5,1),f(419.84,4,36,0,0);for(let u=0;u<8;u++)h((u+.5)*1024/8,307.2,()=>{g(15,u,5)});for(let u=0;u<10;u++)h((u+.2)*1024/10,215.04,()=>m(0,0,3));for(let u=0;u<8;u++)h((u+.5)*1024/8,822.272,()=>{p([-50,-3,-34,22,34,22,50,-3],3.4),m(0,3,2.6)});s.globalAlpha=r?1:.85;for(let u=0;u<4;u++)h((u+.5)*1024/4,926.72,()=>{g(33,u*29*Math.PI/180)}),h((u+1)*1024/4,926.72,()=>{d(0,4,-1.1,26,7),d(0,4,-2.04,26,7),d(0,4,-1.57,30,7),p([0,6,2,18,-8,26,-20,26],3)});s.globalAlpha=1};return[0,1,2].map(s=>{let r=Zn(1024,1024,a=>n(a,s));return r.wrapS=mi,r.repeat.set(4,1),r.anisotropy=8,s&&(r.colorSpace=Ai),r})},hc=null;function x2(i,t){hc=hc||g2();let e=za[i]||"#FBFBFC",n=i==="black"||i==="navy",s=new ln,r=new Ao({color:e,map:hc[0],bumpMap:hc[1],bumpScale:2.6,roughnessMap:hc[2],roughness:1,metalness:0,side:hn,sheen:.2,sheenRoughness:.5,sheenColor:new _e("#FFFFFF")}),a=Ae(new _e(e).multiplyScalar(n?1.9:.8),.95),o=110,l=288,c=new Oe(o,l,r),h=[.95,.42,.7,.34],d=[1,.8,.92,.8],p=y=>.031-.0045*Math.cos(y),m=y=>{let v=((y-Math.PI/4)/(Math.PI/2)+8)%4,b=Math.round(v)%4,w=Math.abs(v-Math.round(v))*Math.PI/2,M=Math.sign(v-Math.round(v)),E=Math.floor((y/(Math.PI/2)+8.5)%4),C=Math.pow(Math.cos(2*y),2)*d[E%4];return{dg:w,side:M,w:h[b],hump:C,pk:h[b]*Math.exp(-w/.07),val:Math.exp(-Math.pow((w-.27)/.13,2))}},g=.205,_=(y,v,b)=>{let w=.1205+.012*v.hump+.0235*v.pk-.0055*v.val,M=.1315,E=[[.1209,p(b)],[.1222,.044],[.1229,.0575],[.1226,.0668],[.1236+.0022*v.hump,.086],[.1196+.0045*v.hump+.0045*v.pk,.106+.004*v.hump+.004*v.pk],[.101+.011*v.hump+.013*v.pk-.004*v.val,w-.001],[.08+.006*v.hump+.004*v.pk,w+.0045*v.hump+.001-.004*v.pk],[.048,M+.0035*v.hump+.003*v.pk],[.018,M-.001],[0,M-.0015]],C=[0,.07,.14,.205,.33,.45,.56,.66,.79,.92,1],T=0;for(;T<C.length-2&&y>C[T+1];)T++;let I=L((y-C[T])/(C[T+1]-C[T])),N=E.length-1,D=k=>E[L(k,0,N)];return[Math.max(0,Pi(D(T-1)[0],D(T)[0],D(T+1)[0],D(T+2)[0],I)),Pi(D(T-1)[1],D(T)[1],D(T+1)[1],D(T+2)[1],I),w]},f=(y,v,b=0)=>{let w=m(v),[M,E,C]=_(y,w,v),T=K(L((y-g)/.05))*(1-K(L((y-.7)/.2))),I=w.dg/(Math.max(.004,C-E)+.016)*.12,N=.0026*w.w*Math.sin(I*7+w.side*.6)*Math.exp(-I*.85)*T,D=.0011*Math.sin((E-.066)*330+2.2*Math.sin(v*2+.6))*Math.exp(-Math.pow((E-.079)/.012,2))*(.45+.55*Math.sin(v*3+1.1)),k=.001*Math.sin(v*9+y*8)*T,nt=.0016*Math.exp(-Math.pow(w.dg/.016,2))*T,ht=y<g?.0013*Math.min(1,(g-y)*50):0;return M+=y<.93?N+D+k+nt+ht+b:b*0,gt(Math.sin(v)*M,E+(y>.6?b:0),Math.cos(v)*M*1.02-.006)};for(let y=0;y<=o;y++)for(let v=0;v<=l;v++){let b=f(y/o,v/l*Math.PI*2);c.set(y,v,b.x,b.y,b.z)}c.done(),s.add(c.mesh);let u=new Ds(4e-4,4e-4,1,5),x=(y,v)=>{let b=[];for(let E=0;E<v;E++){let C=y((E+.12)/v),T=y((E+.68)/v),I=T.clone().sub(C),N=I.length();N>1e-5&&b.push([C.addScaledVector(I,.5),I.normalize(),N])}let w=new Xs(u,a,b.length),M=new sn;b.forEach(([E,C,T],I)=>{M.compose(E,new Ei().setFromUnitVectors(gt(0,1,0),C),gt(1,T,1)),w.setMatrixAt(I,M)}),w.frustumCulled=!1,s.add(w)};x(y=>f(g-.012,y*Math.PI*2,5e-4),170),x(y=>f(.018,y*Math.PI*2,5e-4),170);for(let y=0;y<4;y++)for(let v of[-1,1])x(b=>f(U(g+.02,.7,b),Math.PI/4+y*Math.PI/2+v*.036,6e-4),26);return s}function _2(i){let t=za[i],e=new ln,n=new _e(t).convertLinearToSRGB(),s=f=>`rgb(${[n.r,n.g,n.b].map(u=>u*255*f|0).join()})`,r=f=>Zn(1024,512,(u,x,y)=>{let v=f?"#5a5a5a":s(.86),b=f?"#e8e8e8":s(1),w=f?"#9a9a9a":s(.95);u.fillStyle=w,u.fillRect(0,0,x,y),u.lineCap="round";let M=(T,I,N)=>{for(let D=0;D<6;D++){let k=D*Math.PI/3;u.fillStyle=b,u.beginPath(),u.ellipse(T+Math.cos(k)*N*.55,I+Math.sin(k)*N*.55,N*.42,N*.24,k,0,7),u.fill(),u.strokeStyle=v,u.lineWidth=1.6,u.stroke()}u.fillStyle=v,u.beginPath(),u.arc(T,I,N*.15,0,7),u.fill()},E=(T,I)=>{for(let N=T,D=0;N<I;N+=34,D++)for(let k=-32;k<x+32;k+=64)M(k+D%2*32,N,20);u.strokeStyle=v,u.lineWidth=1.4;for(let N=T+17;N<I;N+=34){u.beginPath();for(let D=0;D<=x;D+=4)u.lineTo(D,N+4*Math.sin(D/64*Math.PI*2));u.stroke()}};E(20,150),E(262,440);let C=(T,I)=>{for(let N=0;N<x;N+=32)u.fillStyle=b,u.beginPath(),u.arc(N+16,T,16,I?0:Math.PI,I?Math.PI:0),u.fill(),u.strokeStyle=v,u.lineWidth=2.4,u.stroke(),u.beginPath(),u.arc(N+16,T,8,I?0:Math.PI,I?Math.PI:0),u.stroke()};C(166,0),C(246,1),u.fillStyle=b,u.fillRect(0,170,x,72);for(let T=0;T<x;T+=25.6)for(let[I,N]of[[0,-10],[-7,0],[7,0],[0,10]])u.fillStyle=f?"#000":i==="white"||i==="cream"?"#8E8880":s(.35),u.beginPath(),u.ellipse(T+12.8+I,206+N,5,6.5,0,0,7),u.fill();u.strokeStyle=v,u.lineWidth=2;for(let T of[180,232])u.beginPath(),u.moveTo(0,T),u.lineTo(x,T),u.stroke();u.fillStyle=b,u.fillRect(0,452,x,60),u.strokeStyle=v,u.setLineDash([7,6]);for(let T of[462,482,502])u.beginPath(),u.moveTo(0,T),u.lineTo(x,T),u.stroke();u.setLineDash([])}),a=r(0),o=r(1);for(let f of[a,o])f.wrapS=mi,f.repeat.x=2,f.anisotropy=8;o.colorSpace=Ai;let l=Ae("#fff",.85,{map:a,bumpMap:o,bumpScale:1.6,side:hn}),c=120,h=30,d=new Oe(h,c,l),p=f=>.031-.005*Math.cos(f),m=.136;for(let f=0;f<=h;f++)for(let u=0;u<=c;u++){let x=f/h,y=u/c*Math.PI*2,v=U(.1208,.119,x),b=U(p(y),m,Math.min(1,x/.93));if(x>.9){let w=(x-.9)/.1;v-=.0075*(1-Math.sqrt(1-w*w*.98)),b=m-.004+.0075*Math.sin(w*Math.PI/2)}d.set(f,u,Math.sin(y)*v,b,Math.cos(y)*v*1.02-.006)}d.done(),e.add(d.mesh);let g=Ae(t,.85,{bumpMap:o,bumpScale:1.2,side:hn}),_=new Oe(10,c,g);for(let f=0;f<=10;f++)for(let u=0;u<=c;u++){let x=f/10,y=u/c*Math.PI*2,v=.1122*(1-x);_.set(f,u,Math.sin(y)*v,m+.0034+.005*Math.sin(x*Math.PI/2),Math.cos(y)*v*1.02-.006)}return _.done(),e.add(_.mesh),e}function M2(i,t,e){let n=new ln,s=e(Mr[i]||i),r=Ae(t,.88,{sheen:.8,sheenRoughness:.42,sheenColor:new _e(t).lerp(new _e("#fff"),.3),side:hn}),a=170,o=280,l=new Oe(a,o,s),c=m=>{let g=Math.cos(m-.1);return .042+.026*Math.exp(-Math.pow((1-g)/.1,1))-.006*(1-g)},h=m=>(m=m-Math.floor(m),Math.pow(Math.sin(Math.PI*Math.pow(m,.6)),.6));for(let m=0;m<=a;m++)for(let g=0;g<=o;g++){let _=g/o*Math.PI*2,f=Math.cos(_),u=Math.sin(_),x=c(_),y=.15+.005*Math.sin(_+.8),v=(x+y)/2,b=(y-x)/2,w=m/a,M=U(-100,122,w)*Tn,E=.048+.003*Math.cos(_*2+.5),C=.101,T=K(L((Math.sin(_-.35)*.5+.5-.42)/.1)),I=w*7.5+2.3*Math.sin((_-.1)/2)**2*1.15,N=w*7.5-1.7*Math.sin((_+.5)/1)*.9+.8,D=U(h(I),h(N),T)*.7+.3*U(h(I*2.3+.2),h(N*2.1+.4),T)+.16*Math.sin(w*62+_*7+3*u),k=Math.exp(-Math.pow((Math.sin(_-.35)*.5+.5-.47)/.035,2))*(f>0?1:.4),nt=(.0082*(D-.52)+.0028*T+.001*k)*Math.sqrt(Math.max(0,Math.sin(Math.PI*L(w*1.01)))),ht=C+(E+nt)*Math.cos(M),$=v+(b+nt)*Math.sin(M);l.set(m,g,u*ht*.99,$,f*ht*1.02-.006)}l.done(),n.add(l.mesh);let d=new Oe(60,96,r);for(let m=0;m<=60;m++)for(let g=0;g<=96;g++){let _=m/60,f=g/96*Math.PI*2,u,x;if(_<.4){let v=_/.4;u=U(.1212,.111,v*v),x=U(.0325-.0045*Math.cos(f),.124,v)}else{let v=(_-.4)/.6;u=.111*Math.pow(1-v,.86),x=.124+.079*Math.pow(v,1.06)}let y=1+.006*Math.exp(-Math.pow(Math.sin(f)/.03,2))*(_>.4?1:0)+.01*Math.sin(f*3+_*4)*L(_-.4)*(1-_)*3;d.set(m,g,Math.sin(f)*u*y,x,Math.cos(f)*u*y*1.02-.006)}d.done(),n.add(d.mesh);let p=[];for(let m=0;m<60;m++){let g=m/60*Math.PI*2;p.push(gt(Math.sin(g)*.1216,.0325-.0045*Math.cos(g),Math.cos(g)*.1216*1.02-.006))}return n.add(new we(new ia(new Yi(p,!0),120,.0019,8,!0),r)),n.traverse(m=>{m.castShadow=m.receiveShadow=!0}),n}var Zf={pink:"#E57CA6",rose:"#B5476E",plum:"#6B2F5E",lilac:"#A78BC9",navy:"#24386E",sky:"#6FAFD8",teal:"#1E7F86",emerald:"#1A6F4E",sage:"#8FAE8B",sand:"#D3B88C",coffee:"#6E4A35",maroon:"#7E2430",black:"#25242A",grey:"#8B8F98",cream:"#EFE5D3",white:"#F7F5F1"},s1={gold:"Gold edge",tatreez:"Palestinian thobe",garden:"Garden",stars:"Night of stars",tiles:"Samarkand tiles",ikat:"Uzbek ikat",lace:"Lace hem",open:"Open abaya",ombre:"Sunset fade",pearl:"Pearls",kimono:"Two bands",plain:"Plain"},Mi=(i,t)=>"#"+new _e(i).lerp(new _e(t>0?"#ffffff":"#000000"),Math.abs(t)).getHexString(),zr=(i,t,e,n,s,r)=>{i.fillStyle=s;for(let a=0;a<5;a++){let o=a*Math.PI*.4+t;i.beginPath(),i.ellipse(t+Math.cos(o)*n*.62,e+Math.sin(o)*n*.62,n*.55,n*.36,o,0,7),i.fill()}i.fillStyle=r,i.beginPath(),i.arc(t,e,n*.27,0,7),i.fill()},Gf=(i,t,e,n,s,r)=>{i.fillStyle=r,i.beginPath(),i.ellipse(t+Math.cos(n)*s,e+Math.sin(n)*s,s,s*.38,n,0,7),i.fill()},Ji=(i,t,e,n,s)=>{i.fillStyle=s,i.beginPath();for(let r=0;r<16;r++){let a=r*Math.PI/8,o=r%2?n*.55:n;i.lineTo(t+Math.cos(a)*o,e+Math.sin(a)*o)}i.fill()},y2={star:["......r......","..r..rrr..r..","..rrrrdrrrr..","..rrrdgdrrr..","...rdgogdr...",".rrrgooogrrr.","rrddgoooogddr".slice(0,13),".rrrgooogrrr.","...rdgogdr...","..rrrdgdrrr..","..rrrrdrrrr..","..r..rrr..r..","......r......"],cypress:["....r....","...rrr...","...rdr...","..rrdrr..","...rdr...","..rgdgr..",".rrrdrrr.","..rrdrr..",".rrgdgrr.","rrrrdrrrr",".rrrdrrr.","rrrgdgrrr",".rrrdrrr.","...ddd...","....d....","..ooooo.."],rose:["...r.r...","..rrrrr..",".rrdrdrr.","..rdodr..",".rrdrdrr.","..rrrrr..","...rgr...","....g....",".gg.g.gg.","..ggggg..","....g...."],diam:["....r....","...rrr...","..rrdrr..",".rrdodrr.","rrdogodrr",".rrdodrr.","..rrdrr..","...rrr...","....r...."],bud:["..r..",".rrr.","rrorr",".rrr.","..g..",".ggg.","..g.."]},Jf=(i,t,e,n)=>{let s=(r,a,o)=>{let l=n[o];if(!l)return;let c=r*t,h=a*t,d=t*.14,p=t*.86;i.fillStyle=l[1],i.fillRect(c+t*.05,h+t*.05,t*.9,t*.9),i.strokeStyle=l[0],i.lineWidth=t*.36,i.beginPath(),i.moveTo(c+d,h+d),i.lineTo(c+p,h+p),i.moveTo(c+p,h+d),i.lineTo(c+d,h+p),i.stroke()};return{put:s,m:(r,a,o)=>{let l=y2[r],c=l.length;for(let h=0;h<c;h++)for(let d=0;d<l[h].length;d++)l[h][d]!=="."&&s(a+d,o+c-1-h,l[h][d])},row:(r,a,o=0,l=256)=>{for(let c=o;c<l;c++)s(c,r,a)},col:(r,a,o,l)=>{for(let c=o;c<l;c++)s(r,c,a)},zig:(r,a,o,l=8,c=0,h=256)=>{for(let d=c;d<h;d++){let p=(d-c)%l,m=p<l/2?p:l-1-p;s(d,r+m,a),m===0&&o&&s(d,r+l/2-1,o)}}}},$f=i=>i>.6?{r:["#C4252F","#A01B26"],d:["#7E1420","#5F0E18"],g:["#2C7A4C","#1F5B38"],o:["#D98F22","#B57416"]}:{r:["#D9303A","#A81E2A"],d:["#F0A08E","#C9584E"],g:["#3FA268","#2A7549"],o:["#F0B143","#C98A26"]};function Um(i,t){let e=Zn(1024,1024,(n,s,r)=>{let a=new _e(i).getHSL({}).l,o=Mi(i,a>.6?-.28:.62),l="#E0AC48",c=a>.75?["#C24E74","#3E8E6B","#E0AC48","#4B7FBF"]:["#F7C9D6","#BFE0C4","#F2CF7E","#FFFFFF"];if(n.lineCap="round",t==="ombre"){let h=n.createLinearGradient(0,0,0,r);h.addColorStop(0,Mi(i,a>.6?-.22:.42)),h.addColorStop(.7,i),n.fillStyle=h}else n.fillStyle=i;if(n.fillRect(0,0,s,r),t==="tatreez"){let h=s/96,d=Jf(n,h,96,$f(a));d.row(3,"r",0,96),d.row(4,"o",0,96);for(let p=0;p<96;p+=16)d.m("star",p+1,7),d.m("bud",p+13,10);d.row(22,"o",0,96),d.row(23,"r",0,96),d.zig(25,"r","g",8,0,96);for(let p=0;p<96;p+=16)d.m("cypress",p+3,32);for(let p=52;p<92;p+=14)d.m("diam",43,p),d.m("bud",36,p+1),d.m("bud",55,p+1);d.col(33,"r",50,96),d.col(62,"r",50,96)}if(t==="gold"){n.fillStyle=o,n.fillRect(0,0,s,r*.11),n.fillStyle=l,n.fillRect(0,r*.11,s,8);for(let h=0;h<14;h++)n.beginPath(),n.ellipse((h+.5)*s/14,r*.062,17,11,0,0,7),n.fill()}if(t==="garden")for(let h=0;h<9;h++){let d=(h+.5)*s/9,p=r*(.09+.05*(h%3));n.strokeStyle="#5F9A6B",n.lineWidth=7,n.beginPath(),n.moveTo(d,0),n.lineTo(d,p),n.stroke(),Gf(n,d,p*.5,.6,20,"#6FAE7A"),Gf(n,d,p*.7,2.5,20,"#4F8A5E"),zr(n,d,p,34,c[h%4],l)}if(t==="stars")for(let h=0;h<34;h++){let d=Math.pow(h*37%100/100,1.7)*r*.75;Ji(n,h*61.8%100/100*s,d+14,9+h*7%13,h%4?l:"#FFF3D0")}if(t==="tiles"){let h=r*.17,d=7,p=s/d;n.fillStyle="#F4EEDF",n.fillRect(0,0,s,h);for(let m=0;m<d;m++)Ji(n,(m+.5)*p,h/2,p*.46,"#1E6E8C"),Ji(n,(m+.5)*p,h/2,p*.31,l),Ji(n,(m+.5)*p,h/2,p*.17,"#F4EEDF");n.fillStyle=l,n.fillRect(0,h,s,12),n.fillStyle="#1E6E8C",n.fillRect(0,h+12,s,14)}if(t==="ikat")for(let h=0;h<4;h++)for(let d=0;d<4;d++){let p=(h+.5)*s/4,m=(d+.35)*r/3.4;[[86,130,o],[62,98,d%2?"#C8436A":"#2E8FA3"],[36,62,"#F2CF7E"]].forEach(([g,_,f])=>{n.fillStyle=f,n.beginPath();for(let u of[1,-1])for(let x=0;x<=12;x++){let y=u>0?x/12:1-x/12;n.lineTo(p+u*g*Math.sin(y*Math.PI)*(1+.13*(x%2?1:-1)),m+(y-.5)*_*2)}n.fill()})}if(t==="lace"){n.fillStyle="#fff";let h=12,d=s/h;for(let p=0;p<h;p++)n.beginPath(),n.arc((p+.5)*d,r*.1,d*.56,0,Math.PI),n.fill();n.fillRect(0,0,s,r*.102);for(let p=0;p<h;p++)zr(n,(p+.5)*d,r*.058,d*.3,Mi(i,.12),"#fff")}if(t==="pearl")for(let h=20;h<s;h+=60)for(let[d,p]of[[36,17],[82,11]]){let m=h+(p<12?30:0),g=n.createRadialGradient(m-5,d-5,1,m,d,p);g.addColorStop(0,"#fff"),g.addColorStop(1,"#D9CDBE"),n.fillStyle=g,n.beginPath(),n.arc(m,d,p,0,7),n.fill()}if(t==="kimono"){n.fillStyle=a>.6?"#A2476B":o,n.fillRect(0,r*.04,s,r*.12),n.fillStyle=l;for(let h of[.032,.16])n.fillRect(0,r*h,s,9);for(let h=0;h<9;h++)Ji(n,(h+.5)*s/9,r*.1,20,l)}if(t==="open"){n.fillStyle=l,n.fillRect(0,r*.05,s,10);for(let h=0;h<9;h++)zr(n,(h+.5)*s/9,r*.1,21,o,l)}});return e.wrapS=mi,e.anisotropy=8,e}function v2(i,t){let s=Zn(2048,2048,(r,a,o)=>{let l=new _e(i).getHSL({}).l,c=Mi(i,l>.6?-.28:.62),h=Mi(i,-.35),d="#E0AC48",p=(_=>()=>(_=_*16807%2147483647)/2147483647)(97),m=l>.75?["#C24E74","#3E8E6B","#E0AC48","#4B7FBF"]:["#F7C9D6","#BFE0C4","#F2CF7E","#FFFFFF"];if(r.fillStyle=i,r.fillRect(0,0,a,o),t==="ombre"){let _=r.createLinearGradient(0,0,0,o*.8);_.addColorStop(0,Mi(i,l>.6?-.3:.55)),_.addColorStop(.5,Mi(i,l>.6?-.1:.2)),_.addColorStop(1,i),r.fillStyle=_,r.fillRect(0,0,a,o)}if(t==="open"){r.fillStyle=l>.6?"#8E6B5A":"#F6EFE4",r.fillRect(0,0,a*.048,o),r.fillRect(a*.952,0,a*.048,o),r.fillStyle=d;for(let _ of[.048,.945])r.fillRect(_*a,0,a*.0075,o);for(let _=20;_<o;_+=64)for(let f of[.06,.94])zr(r,f*a,_,15,c,d)}let g=r.createLinearGradient(0,o*.35,0,0);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"rgba(20,0,20,.12)"),r.fillStyle=g,r.fillRect(0,0,a,o*.35),r.lineCap="round";for(let[_,f,u]of[[.1,.13,.34],[.17,.1,.27],[.25,.12,.36],[.34,.1,.3],[.43,.12,.36],[.57,.12,.36],[.66,.1,.3],[.75,.12,.36],[.83,.1,.27],[.9,.13,.34]])for(let x=0;x<7;x++){{let y=r.createLinearGradient(0,o*.045,0,o*(u+.12));y.addColorStop(0,`rgba(25,0,25,${f/5.5})`),y.addColorStop(.45,`rgba(25,0,25,${f/7})`),y.addColorStop(1,"rgba(25,0,25,0)"),r.strokeStyle=y}r.lineWidth=8+x*7,r.beginPath(),r.moveTo(_*a,o*.045),r.quadraticCurveTo(_*a+12,o*.2,_*a-(_-.5)*52,o*(u+.12)),r.stroke()}if(t==="gold"){r.fillStyle=c,r.fillRect(0,0,a,o*.075),r.fillRect(0,0,a*.013,o),r.fillRect(a*.987,0,a*.013,o),r.fillStyle=d;for(let _=0;_<44;_++)r.beginPath(),r.ellipse((_+.5)*a/44,o*.04,12,8,0,0,7),r.fill()}if(t==="garden"){for(let _=0;_<26;_++){let f=(_+.5)*a/26,u=o*(.1+.17*p()+(Math.min(f,a-f)/a<.1?.1:0));r.strokeStyle="#5F9A6B",r.lineWidth=6,r.beginPath(),r.moveTo(f,0);let x=f+(p()-.5)*90;r.quadraticCurveTo(f+(p()-.5)*120,u*.5,x,u),r.stroke();for(let y=1;y<5;y++)Gf(r,f+(x-f)*y/5,u*y/5,y%2?.7:2.4,17,y%2?"#6FAE7A":"#4F8A5E");zr(r,x,u,27+p()*14,m[_%4],d),_%2&&zr(r,f+(p()-.5)*60,u*.45,19,m[(_+1)%4],"#fff")}r.fillStyle=c,r.fillRect(0,0,a,o*.012)}if(t==="stars"){for(let _=0;_<330;_++){let f=Math.pow(p(),2.1)*o*.9,u=p()*a;Ji(r,u,f,5+p()*(15-11*f/o),p()>.25?d:"#FFF3D0")}r.strokeStyle=d,r.lineWidth=5;for(let _ of[26,42])r.beginPath(),r.moveTo(0,_),r.lineTo(a,_),r.stroke()}if(t==="tiles"){let _=o*.115;r.fillStyle="#F4EEDF",r.fillRect(0,0,a,_);let f=22,u=a/f;for(let x=0;x<f;x++){let y=(x+.5)*u,v=_*.5;Ji(r,y,v,u*.46,"#1E6E8C"),Ji(r,y,v,u*.31,d),Ji(r,y,v,u*.17,"#F4EEDF");for(let b of[0,_])Ji(r,y+u/2,b,u*.26,"#2F9C8E")}r.fillStyle=d,r.fillRect(0,_,a,9),r.fillRect(0,0,a,7),r.fillStyle="#1E6E8C",r.fillRect(0,_+9,a,12),r.fillStyle=d,r.fillRect(0,_+21,a,5)}if(t==="ikat"){let f=a/12;for(let u=0;u<12;u++){let x=(u+.5)*f;for(let y=0;y<7;y++){let v=y*o/6.4+60,b=(w,M,E)=>{r.fillStyle=E,r.beginPath();for(let C of[1,-1])for(let T=0;T<=12;T++){let I=C>0?T/12:1-T/12,N=v+(I-.5)*M*2,D=x+C*w*Math.sin(I*Math.PI)*(1+.13*(T%2?1:-1));r.lineTo(D,N)}r.fill()};b(58,130,c),b(43,100,y%2?"#C8436A":"#2E8FA3"),b(26,66,"#F2CF7E"),b(11,34,h)}}}if(t==="lace"){r.fillStyle="#FFFFFF";let _=40,f=a/_;for(let u=0;u<_;u++){let x=(u+.5)*f;r.globalAlpha=.94,r.beginPath(),r.arc(x,o*.06,f*.56,0,Math.PI),r.fill(),r.fillRect(x-f/2,0,f,o*.061)}r.globalAlpha=1;for(let u=0;u<_;u++){let x=(u+.5)*f;zr(r,x,o*.034,f*.3,Mi(i,.12),"#fff"),r.fillStyle=Mi(i,.05);for(let y=0;y<5;y++){let v=y/4*Math.PI;r.beginPath(),r.arc(x+Math.cos(v)*f*.4,o*.061+Math.sin(v)*f*.4,4.5,0,7),r.fill()}}r.fillStyle="#fff";for(let u=o*.09;u<o*.95;u+=30)for(let x of[.012,.988])r.beginPath(),r.arc(x*a,u,9,0,7),r.fill()}if(t==="pearl"){let _=(f,u,x)=>{let y=r.createRadialGradient(f-x*.3,u-x*.3,1,f,u,x);y.addColorStop(0,"#fff"),y.addColorStop(1,"#D9CDBE"),r.fillStyle=y,r.beginPath(),r.arc(f,u,x,0,7),r.fill()};for(let f=16;f<a;f+=34)_(f,30,12),_(f+17,58,8);for(let f=0;f<16;f++){let u=(f+.5)*a/16;for(let x=-6;x<=6;x++)_(u+x*a/210,o*.055+(36-x*x)*3.1,7)}for(let f=70;f<o*.96;f+=36)for(let u of[.01,.99])_(u*a,f,10)}if(t==="tatreez"){let _=a/256,f=Jf(r,_,256,$f(l));f.row(1,"r"),f.row(2,"r"),f.row(3,"o"),f.zig(5,"g","r",8),f.row(11,"r");for(let u=0;u<256;u+=16)f.m("star",u+1,14),f.m("bud",u+13,17);f.row(29,"r"),f.zig(31,"r","o",8),f.row(37,"o"),f.row(38,"r");for(let u=0;u<256;u+=16)u%32?f.m("cypress",u+4,41):f.m("rose",u+4,41);for(let u of[64,192]){for(let x of[-15,15])f.col(u+x,"r",60,190);for(let x of[-13,13])for(let y=60;y<190;y+=2)f.put(u+x,y,"o");for(let x=61,y=0;x<176;x+=16,y++)y%2?f.m("star",u-6,x+1):f.m("diam",u-4,x+3),y%2||(f.m("bud",u-11,x+4),f.m("bud",u+7,x+4))}for(let[u,x]of[[0,12],[244,256]]){let y=u||x-1;f.col(y,"r",60,256);for(let v=60;v<256;v+=2)f.put(u?u+2:x-3,v,"o");for(let v=60;v<250;v+=12)f.m("diam",u?u+4:x-13,v)}for(let[u,x]of[[0,34],[222,256]]){let y=u||x-1;f.col(y,"r",134,240),f.col(u?u+1:x-2,"r",134,240),f.row(134,"r",u,x),f.row(135,"r",u,x),f.row(136,"o",u,x);for(let v=139;v<230;v+=16)f.m("star",u?u+4:x-17,v);for(let v=147;v<230;v+=16)f.m("bud",u?u+4:x-9,v-7)}for(let u of[104,151])f.col(u,"r",62,104);f.row(62,"r",104,152),f.row(104,"r",104,152);for(let u of[66,86])for(let x=108;x<146;x+=14)(x-108)/14%2?f.m("rose",x+1,u):f.m("star",x-1,u)}if(t==="kimono"){let _=l>.6?"#A2476B":c;r.fillStyle=_,r.fillRect(0,o*.03,a,o*.085),r.fillRect(0,o*.15,a,o*.028),r.fillStyle=d;for(let f of[.027,.115,.147,.178])r.fillRect(0,o*f,a,7);for(let f=0;f<30;f++){let u=(f+.5)*a/30;hs(r,[[u,o*.04],[u+26,o*.0725],[u,o*.105],[u-26,o*.0725]],i,null),Ji(r,u,o*.0725,14,d)}}});return s.wrapS=mi,s.anisotropy=8,s}var r1={plain:"Plain",tatreez:"Embroidered edge",flowers:"Little flowers",dots:"Dots",stars:"Stars",stripe:"Soft stripes"},S2=(i,t)=>{if(t==="plain"||t==="tatreez")return null;let e=new _e(i).getHSL({}).l,n=e>.6?Mi(i,-.38):Mi(i,.6),s=Zn(512,512,(r,a)=>{if(r.fillStyle=i,r.fillRect(0,0,a,a),t==="stripe"){r.fillStyle=n,r.globalAlpha=.5;for(let o=0;o<a;o+=64)r.fillRect(0,o,a,12);r.globalAlpha=1}else for(let o=0;o<4;o++)for(let l=0;l<4;l++){let c=(o+.5+l%2*.5)%4*128,h=(l+.5)*128;for(let d of[0,-512])t==="flowers"?zr(r,c+d,h,25,n,e>.6?"#fff":"#F2CF7E"):t==="stars"?Ji(r,c+d,h,19,"#E0AC48"):(r.fillStyle=n,r.beginPath(),r.arc(c+d,h,14,0,7),r.fill())}});return s.wrapS=s.wrapT=mi,s.anisotropy=8,s},b2=(i,t)=>{let e=Zn(1024,512,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);let a=new _e(i).getHSL({}).l,o=a>.6?Mi(i,-.38):Mi(i,.6),l=new _e(i).multiplyScalar(.55).getStyle().replace("rgb","rgba").replace(")","");if(t==="stripe"){n.fillStyle=o,n.globalAlpha=.5;for(let h=20;h<r;h+=58)n.fillRect(0,h,s,11);n.globalAlpha=1}else if(t==="tatreez"){let h=s/160,d=Jf(n,h,80,$f(a));d.row(1,"r",0,160),d.row(2,"o",0,160),d.zig(4,"r","g",8,0,160);for(let p=0;p<160;p+=16)d.m("diam",p+1,10),d.m("bud",p+11,11);d.row(21,"o",0,160),d.row(22,"r",0,160)}else if(t!=="plain")for(let h=0;h<5;h++)for(let d=0;d<14;d++){let p=(d+.5+h%2*.5)*s/14,m=(h+.5)*r/5;t==="flowers"?zr(n,p,m,22,o,a>.6?"#fff":"#F2CF7E"):t==="stars"?Ji(n,p,m,16,"#E0AC48"):(n.fillStyle=o,n.beginPath(),n.arc(p,m,11,0,7),n.fill())}let c=n.createLinearGradient(0,r,0,0);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,l+",.35)"),n.fillStyle=c,n.fillRect(0,0,s,r),n.lineCap="round";for(let[h,d,p,m]of[[.93,.13,.1,.5],[.8,.17,.13,.55],[.64,.2,.15,.5],[.44,.19,.14,.35],[.26,.15,.1,.25]])for(let g=0;g<4;g++)n.strokeStyle=l+`,${m/5})`,n.lineWidth=4+g*7,n.beginPath(),n.moveTo(s*(.5-d),r*(1-h)),n.quadraticCurveTo(s*.5,r*(1-h+p*2),s*(.5+d),r*(1-h)),n.stroke()});return e.wrapS=mi,e.offset.x=.5,e};function E2(i){let n=new Oe(40,60,i,1),s=(r,a)=>{let o=.12;for(let l=0;l<9;l++){let c=Math.asin(L(a/o,-.95,.95)),h=gt(Math.sin(r)*Math.cos(c),Math.sin(c),Math.cos(r)*Math.cos(c));o=Vo(h.x,h.y,h.z,0,0)}return Math.sqrt(Math.max(1e-6,o*o-a*a))};for(let r=0;r<=60;r++){let a=U(-76,76,r/60)*Tn,o=Math.sin(a)*.115,l=-.0405+.0225*Math.exp(-Math.pow(o/.017,2))+.011*K(L((Math.abs(a)/Tn-38)/34)),c=-.262+.055*Math.pow(Math.abs(a)/(76*Tn),2),h=0;for(let d=0;d<=40;d++){let p=d/40,m=U(l,c,Math.pow(p,1.12)),g=m>-.115?s(a,m)+.0045:0,_=h*(1-.0015);g=Math.max(g,d?_:0),h=g;let f=K(L((p-.18)/.6)),u=f*(.0052*Math.sin(a*15+.6)+.003*Math.sin(a*27+p*2)),x=g+u+.01*f;n.set(d,r,Math.sin(a)*x*(1-.06*f),m,Math.cos(a)*x)}}return n.done(),n.mesh}var ku={white:"#F6F3EC",cream:"#E6D6B8",brown:"#7A553A",black:"#2B2A2E",green:"#2F7A55",maroon:"#86303A",navy:"#2A3E70",grey:"#9A9CA3"};function w2(i){let t=ku[i]||ku.white,e=new ln,n=Zn(512,512,(d,p)=>{d.fillStyle="#4a4a4a",d.fillRect(0,0,p,p);let m=16,g=p/m;for(let _=0;_<m;_++)for(let f=0;f<=m;f++){let u=(f+_%2*.5)*g,x=(_+.5)*g,y=_%4===3;for(let v of[-1,1]){let b=d.createLinearGradient(u,x-g*.5,u+v*g*.5,x+g*.4);b.addColorStop(0,"#fff"),b.addColorStop(1,"#8a8a8a"),d.strokeStyle=b,d.lineWidth=y?g*.2:g*.34,d.lineCap="round",d.beginPath(),d.moveTo(u+v*g*(y?.4:.3),x-g*.42),d.lineTo(u+v*g*.03,x+g*.34),d.stroke()}y&&(d.fillStyle="#000",d.beginPath(),d.ellipse(u+g*.5,x,g*.17,g*.26,0,0,7),d.fill())}});n.colorSpace=Ai;let s=new _e(t),r=Zn(512,512,(d,p)=>{d.drawImage(n.image,0,0),d.globalCompositeOperation="source-over";let m=d.getImageData(0,0,p,p),g=m.data,_=s.clone().convertLinearToSRGB();for(let f=0;f<g.length;f+=4){let u=.84+.22*g[f]/255;g[f]=Math.min(255,_.r*255*u),g[f+1]=Math.min(255,_.g*255*u),g[f+2]=Math.min(255,_.b*255*u)}d.putImageData(m,0,0)});for(let d of[r,n])d.wrapS=d.wrapT=mi,d.repeat.set(5,2.4),d.anisotropy=8;let a=Ae("#fff",.92,{map:r,bumpMap:n,bumpScale:3.4,side:hn}),o=44,l=140,c=new Oe(o,l,a),h=d=>U(17,34,Math.pow((Math.cos(d)+1)/2,1.15));for(let d=0;d<=o;d++)for(let p=0;p<=l;p++){let m=p/l*Math.PI*2,g=d/o,_=U(h(m),90,g)*Tn,f=gt(Math.sin(m)*Math.cos(_),Math.sin(_),Math.cos(m)*Math.cos(_)),u=g<.13?.0032:0,x=Vo(f.x,f.y,f.z,.6,0)+.0072+u*Math.sqrt(L((.13-g)/.03))+.0055*K(g*1.6)+(g<.02?-.003:0);c.set(d,p,f.x*x,f.y*x,f.z*x)}return c.done(),e.add(c.mesh),e.userData.head=!0,e}function T2(i,t,e){let n=new ln,s=Mr[i]||Mr.white,r=e(s,{side:hn}),a=130,o=260,l=new Oe(a,o,r),c=d=>.029-.0065*Math.cos(d),h=5;for(let d=0;d<=a;d++)for(let p=0;p<=o;p++){let m=p/o*Math.PI*2,g=d/a,_,f,u=.115+.0045*Math.sin(m+2.6);if(g<.8){let x=g/.8,y=x*h+.3*Math.sin(m+.5)*Math.sin(x*Math.PI)+.12*Math.sin(2*m),v=y-Math.floor(y);_=U(.1205,.1165,x)+.0135*Math.pow(Math.sin(Math.PI*L(.1+x*.83)),.55)+.0022*Math.pow(1-v,.8)-9e-4*Math.exp(-Math.pow(v/.05,2)),f=U(c(m),u,x)}else{let x=(g-.8)/.2;_=U(.113,0,Math.pow(x,1.25)),f=u+.001+.0215*Math.pow(Math.sin(x*Math.PI/2),.62)}l.set(d,p,Math.sin(m)*_*.985,f,Math.cos(m)*_*1.02-.006)}return l.done(),n.add(l.mesh),n}var Bm={green:["#1F7A4F",0],white:["#F7F4EC",0],hibara:["#8C2F2C",1],yemeni:["#2F6B4B",1],black:["#26252A",2],red:["#A9342F",1],blue:["#2A4B86",2],cream:["#EADFC6",2]},A2=i=>{let[t,e]=Bm[i]||Bm.green,n=new _e(t).getHSL({}).l,s=Zn(512,2048,(r,a,o)=>{r.fillStyle=t,r.fillRect(0,0,a,o);let l=n>.6?"#2F6B4B":"#F2E6C9",c=n>.6?"#A9342F":"#D9A441";if(e===1)for(let h=0;h<a;h+=64)r.fillStyle=l,r.fillRect(h+8,0,9,o),r.fillStyle=c,r.fillRect(h+24,0,4,o),r.fillStyle="rgba(0,0,0,.25)",r.fillRect(h+42,0,5,o);for(let h of[0,1]){let d=m=>h?o-m:m,p=(m,g,_)=>{r.fillStyle=_,r.fillRect(0,h?o-m-g:m,a,g)};if(e!==1){if(p(60,10,l),p(80,34,c),p(124,10,l),e===2)for(let m=0;m<a;m+=42)Ji(r,m+21,d(97),13,t)}else p(50,16,l),p(76,8,c)}});return s.anisotropy=8,s};function R2(i,t){let e=new ln,n=t(Mr[i]||Mr.white,{side:hn}),s=170,r=280,a=new Oe(s,r,n),o=l=>{let c=l-Math.floor(l);return Math.pow(Math.sin(Math.PI*Math.pow(c,.55)),.62)};for(let l=0;l<=s;l++)for(let c=0;c<=r;c++){let h=c/r*Math.PI*2,d=h>Math.PI?h-Math.PI*2:h,p=Math.cos(h),m=Math.sin(h),g=l/s,_=U(-.0255,.061,Math.pow((p+1)/2,2.35))+(.0115*m-.002)*K(L((p+.75)/.9)),f=.142,u=.119,x=.15,y=.056,v=Math.asin(L((_-y)/u,-.98,.98)),b=U(v,Math.PI/2,Math.pow(g,.92)),w=K(L((d*180/Math.PI-U(6,58,Math.pow(g,.8)))/7)),M=K(L((Math.abs(d)-2.5)/.5)),E=.006*(o(g*9.2+.55*Math.sin(d*.9))-.55)*Math.sin(Math.PI*L(.06+g*.9))*(1-.55*M),C=.0062+.0022*Math.sin(g*7+d*2.2)+.0014*Math.sin(g*15-d*3.1),I=1+U(C,E,d>0?w:U(0,w,1)*0+(d<-2.5,0))/.145,N=.1135,D=.1215,k=K(L(g/.075)),nt=Math.cos(b)*f*I,ht=Math.cos(b)*x*I,$=U(N,nt,k),yt=U(D,ht,k),mt=U(_,y+Math.sin(b)*u*I,k)-(1-k)*-.002;a.set(l,c,m*$,mt,p*yt-.008)}return a.done(),e.add(a.mesh),e}var fc={grey:{n:"Grey",c:"#636B72",t:"#17181B"},cream:{n:"Cream",c:"#F4EFE1",t:"#CDB27A"},navy:{n:"Navy",c:"#22314F",t:"#C6A353"},brown:{n:"Brown",c:"#6E4C34",t:"#2C1E15"},green:{n:"Green",c:"#1F5A45",t:"#C6A353"},maroon:{n:"Maroon",c:"#6B2530",t:"#D8B96A"},stripe:{n:"Striped",c:"#F2ECD6",t:"#2A2C33",s:"#454C5C"},black:{n:"Black",c:"#22232A",t:"#C6A353"}},Om=(i,t)=>{let e=fc[i],n=Zn(t?2048:1024,1024,(s,r,a)=>{if(s.fillStyle=e.c,s.fillRect(0,0,r,a),e.s){let l=t?10:5,c=r/l;for(let h=0;h<l;h++){s.fillStyle=e.s,s.fillRect(h*c+c*.3,0,c*.4,a);for(let d=0;d<a;d+=5)s.fillStyle=e.s,s.fillRect(h*c+c*.3-3+d*13%5,d,5,4),s.fillRect(h*c+c*.7-2+d*29%5,d,5,4);for(let d of[.93,1.07]){s.fillStyle="#FFFFFF",s.fillRect((h*c+c*d)%r-4,0,8,a),s.fillStyle=e.t;for(let p=0;p<a;p+=9)s.fillRect((h*c+c*d)%r-7,p,3,5),s.fillRect((h*c+c*d)%r+4,p+4,3,5)}}}for(let l=0;l<(t?9e3:4500);l++)s.fillStyle=l%2?"rgba(255,255,255,.055)":"rgba(0,0,0,.060)",s.fillRect(l*97.7%r,l*57.3%a,3+l%4,1.5);let o=s.createLinearGradient(0,a*.4,0,0);if(o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,0,0,.10)"),s.fillStyle=o,s.fillRect(0,0,r,a*.4),t){let l=a*.61,c=a*.575,h=60,d=new _e(e.t),p="#"+d.clone().offsetHSL(0,0,d.getHSL({}).l>.5?.1:.12).getHexString(),m="#"+d.clone().offsetHSL(0,0,-.1).getHexString();for(let g of[0,1]){s.save(),g&&(s.translate(r,0),s.scale(-1,1)),s.beginPath(),s.moveTo(0,a),s.lineTo(h,a),s.lineTo(h,l),s.lineTo(0,c),s.closePath(),s.fillStyle=e.t,s.fill(),s.save(),s.clip(),s.lineWidth=3;for(let _=c;_<a;_+=9)for(let[f,u]of[[4,20],[24,40]])s.strokeStyle=p,s.beginPath(),s.moveTo(f,_),s.lineTo((f+u)/2,_+6),s.lineTo(u,_),s.stroke();s.strokeStyle=m,s.lineWidth=3;for(let _ of[22,42])s.beginPath(),s.moveTo(_,a),s.lineTo(_,c),s.stroke();s.restore(),s.strokeStyle=p,s.lineWidth=4,s.setLineDash([7,5]),s.beginPath(),s.moveTo(h-5,a),s.lineTo(h-5,l+2),s.lineTo(0,c+7),s.stroke(),s.setLineDash([]),s.fillStyle=e.t,s.fillRect(0,0,7,c+6),s.restore()}}});return n.wrapS=mi,n},Hu={green:"#2E8A3C",white:"#F6F4EC",navy:"#1F3A78",maroon:"#8A2334",black:"#1C1C20",sky:"#3FA3CF",purple:"#6A2C7A",teal:"#0F7F86"},Gu={medal:{n:"Medallion",w:"#FBFAF6",c:"#14161F",d:"medal"},lattice:{n:"Green lattice",w:"#FBFAF6",c:"#0F3D36",d:"lattice"},sandal:{n:"Black Nalayn",w:"#FBFAF6",c:"#17181D",d:"sandal"},green:{n:"All green",w:"#0E4A44",c:"#176049",d:"sandal"},black:{n:"All black",w:"#1B1C22",c:"#1E1F25",d:"sandal"},white:{n:"White quilted",w:"#FBFAF6",c:"#F6F5F1",d:"quilt"}},C2=i=>Zn(1024,1024,(t,e)=>{let n=e/2,s="#D9AE4A",r="#F3D98C",a=new _e(i.c),o=a.getHSL({}).l;t.fillStyle=i.c,t.fillRect(0,0,e,e),t.lineCap="round",t.lineJoin="round";let l=p=>"#"+a.clone().offsetHSL(0,0,o>.6?-p*1.3:p).getHexString();if(i.d==="quilt"){t.lineWidth=5;for(let p=0;p<4;p++){t.save(),t.translate(n,n),t.rotate(p*Math.PI/2),t.beginPath(),t.moveTo(0,0),t.lineTo(-n*1.5,-n*1.5),t.lineTo(n*1.5,-n*1.5),t.closePath(),t.clip();for(let m=18;m<n*1.5;m+=24)t.strokeStyle="#C4BFB2",t.beginPath(),t.moveTo(-m,-m*.98),t.lineTo(0,-m*1.55),t.lineTo(m,-m*.98),t.stroke(),t.strokeStyle="#FFFFFF",t.lineWidth=3,t.beginPath(),t.moveTo(-m,-m*.98-7),t.lineTo(0,-m*1.55-7),t.lineTo(m,-m*.98-7),t.stroke(),t.lineWidth=5;t.restore()}return}t.strokeStyle=l(i.c==="#176049"?-.05:.055),t.lineWidth=3,t.setLineDash([13,11]);for(let p=26;p<e;p+=25)t.beginPath(),t.moveTo(0,p),t.lineTo(e,p),t.stroke();t.setLineDash([]);let c=p=>{let m=(g,_)=>[n+g*p,n+_*p];t.beginPath(),t.moveTo(...m(0,-400)),t.lineTo(...m(66,-388)),t.lineTo(...m(92,-336)),t.lineTo(...m(214,-300)),t.bezierCurveTo(...m(150,-226),...m(124,-160),...m(128,-88)),t.bezierCurveTo(...m(134,-10),...m(196,30),...m(206,130)),t.bezierCurveTo(...m(212,232),...m(110,316),...m(0,398)),t.bezierCurveTo(...m(-110,316),...m(-212,232),...m(-206,130)),t.bezierCurveTo(...m(-196,30),...m(-134,-10),...m(-128,-88)),t.bezierCurveTo(...m(-124,-160),...m(-150,-226),...m(-214,-300)),t.lineTo(...m(-92,-336)),t.lineTo(...m(-66,-388)),t.closePath()},h=(p,m)=>{p(),t.strokeStyle="#8A6420",t.lineWidth=m+4,t.stroke(),p(),t.strokeStyle=s,t.lineWidth=m,t.stroke(),p(),t.strokeStyle=r,t.lineWidth=m*.55,t.setLineDash([m*.55,m*.95]),t.stroke(),t.setLineDash([])},d=(p,m,g)=>{t.fillStyle=s,t.beginPath(),t.arc(p,m,g,0,7),t.fill(),t.strokeStyle=r,t.lineWidth=2;for(let _=-g+3;_<g;_+=5){let f=Math.sqrt(g*g-_*_)-2;t.beginPath(),t.moveTo(p+_,m-f),t.lineTo(p+_,m+f),t.stroke()}t.strokeStyle="#8A6420",t.lineWidth=3,t.setLineDash([7,5]),t.beginPath(),t.arc(p,m,g+7,0,7),t.stroke(),t.setLineDash([])};if(i.d==="sandal")h(()=>c(1.08),12),h(()=>c(.8),11),d(n-66,n+158,25),d(n+66,n+158,25);else if(i.d==="lattice"){t.save(),c(1),t.clip(),t.fillStyle="#1B5448",t.fillRect(0,0,e,e);for(let[p,m]of[[15,"#8A6420"],[10,s],[4,r]]){t.strokeStyle=m,t.lineWidth=p;for(let[g,_,f,u]of[[n,n-10,108,12],[n,n-226,92,10],[n,n+206,96,12],[n-150,n+90,74,10],[n+150,n+90,74,10],[n-108,n-292,64,8],[n+108,n-292,64,8],[n,n+350,60,8]]){for(let x=0;x<u;x++){let y=x*Math.PI*2/u,v=y+Math.PI*2/u*2;t.beginPath(),t.moveTo(g+Math.cos(y)*f,_+Math.sin(y)*f),t.lineTo(g+Math.cos(y+Math.PI/u)*f*.46,_+Math.sin(y+Math.PI/u)*f*.46),t.lineTo(g+Math.cos(v)*f,_+Math.sin(v)*f),t.stroke()}t.beginPath(),t.arc(g,_,f,0,7),t.stroke()}}t.restore(),h(()=>c(1),13);for(let p=0;p<8;p++){let m=p*Math.PI/4+Math.PI/8,g=n+Math.cos(m)*(p%4===1||p%4===2?300:262),_=n+Math.sin(m)*330;t.strokeStyle=s,t.lineWidth=9,t.beginPath(),t.arc(g,_,17,0,7),t.stroke(),t.fillStyle="#081E1A",t.beginPath(),t.arc(g,_,11,0,7),t.fill()}}else{h(()=>c(.56),9),h(()=>c(.46),8),d(n-36,n+92,14),d(n+36,n+92,14);let p=16;h(()=>{t.beginPath(),t.arc(n,n,262,0,7)},7),h(()=>{t.beginPath(),t.arc(n,n,276,0,7)},6);for(let m=0;m<p;m++){let g=m*Math.PI*2/p,_=Math.PI/p,f=(u,x)=>[n+Math.cos(g+x)*u,n+Math.sin(g+x)*u];h(()=>{t.beginPath(),t.moveTo(...f(352,-_)),t.quadraticCurveTo(...f(372,-_*.35),...f(438,0)),t.quadraticCurveTo(...f(372,_*.35),...f(352,_))},7),h(()=>{let u=f(452,0);t.beginPath(),t.arc(u[0],u[1],12,0,7)},5),h(()=>{t.beginPath(),t.moveTo(...f(284,-_*.8)),t.bezierCurveTo(...f(330,-_*.9),...f(352,-_*.2),...f(318,0)),t.bezierCurveTo(...f(352,_*.2),...f(330,_*.9),...f(284,_*.8))},5);for(let[u,x]of[[338,0],[312,-_*.45],[312,_*.45]]){let y=f(u,x);h(()=>{t.beginPath(),t.arc(y[0],y[1],9,0,7)},4)}}}}),P2=()=>{let i=Zn(512,1024,(t,e,n)=>{t.fillStyle="#808080",t.fillRect(0,0,e,n);for(let s=0;s<n;s+=4){let r=96+s*37%70;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(0,s,e,2)}for(let s=0;s<60;s++){let r=s*173%n;t.strokeStyle=s%2?"rgba(30,30,30,.55)":"rgba(235,235,235,.5)",t.lineWidth=2+s%3,t.beginPath(),t.moveTo(0,r),t.bezierCurveTo(e*.3,r+s*31%26-13,e*.7,r+s*53%26-13,e,r),t.stroke()}});return i.wrapS=i.wrapT=mi,i.repeat.set(3,1),i.anisotropy=8,i.colorSpace=Ai,i},Bf=null;function I2(i,t){Bf=Bf||P2();let e=Gu[i]||Gu.medal,n=new ln,s=Ae(e.w,.88,{bumpMap:Bf,bumpScale:1.5,side:hn,sheen:.2,sheenRoughness:.6}),r=t(e.c,{side:hn}),a=120,o=260,l=new Oe(a,o,s),c=f=>.03-.004*Math.cos(f),h=[[.1216,0],[.1262,.015],[.1318,.037],[.1366,.06],[.1378,.0745],[.134,.086],[.125,.092],[.113,.0925]];for(let f=0;f<=a;f++)for(let u=0;u<=o;u++){let x=u/o*Math.PI*2,y=f/a,v=h.length-1,b=y*v,w=Math.min(v-1,b|0),M=b-w,E=ht=>h[L(ht,0,v)],C=Pi(E(w-1)[0],E(w)[0],E(w+1)[0],E(w+2)[0],M),T=Pi(E(w-1)[1],E(w)[1],E(w+1)[1],E(w+2)[1],M),I=Math.exp(-Math.pow((x>Math.PI?x-Math.PI*2:x)/.55,2)),N=y*23+.9*Math.sin(x+.4)*Math.sin(y*Math.PI)+.35*Math.sin(3*x+y*4)+2.6*I*Math.sin((x>Math.PI?x-Math.PI*2:x)*2.2)*Math.sin(y*Math.PI),D=N-Math.floor(N),k=.00165*Math.pow(1-D,.7)-.0013*Math.exp(-Math.pow(D/.07,2)),nt=C+k*Math.sin(Math.PI*L(.08+y*.9));l.set(f,u,Math.sin(x)*nt,c(x)+T,Math.cos(x)*nt*1.03-.006)}l.done(),n.add(l.mesh);let d=(f,u)=>{let x=new Oe(f.length-1,120,r);for(let y=0;y<f.length;y++)for(let v=0;v<=120;v++){let b=v/120*Math.PI*2;x.set(y,v,Math.sin(b)*f[y][0],f[y][1]+(u?c(b):.03),Math.cos(b)*f[y][0]*1.03-.006)}x.done(),n.add(x.mesh)};d([[.119,-.0062],[.1226,-.0062],[.124,-.003],[.1232,.003],[.12,.004]],1),d([[.113,.088],[.115,.0935],[.1158,.1],[.115,.1052],[.1122,.1082],[.108,.1094]],0);let p=new Ea(.1086,96),m=p.attributes.position,g=p.attributes.uv;for(let f=0;f<m.count;f++){let u=m.getX(f),x=m.getY(f),y=Math.hypot(u,x)/.1086;m.setXYZ(f,u,.03+.1094+.0042*(1-y*y),-x*1.03-.006)}p.computeVertexNormals();{let f=p.attributes.normal;for(let u=0;u<f.count;u++)f.getY(u)<0&&f.setXYZ(u,-f.getX(u),-f.getY(u),-f.getZ(u))}let _=new we(p,Ae("#FFFFFF",.8,{map:C2(e),side:hn}));return n.add(_),n}var Vu={maroon:"#7A2E33",black:"#1D1D22",green:"#14513F",navy:"#22305A"};function F2(i,t){let e=Vu[i]||Vu.maroon,n=new ln,s=Ae(e,.96,{sheen:.55,sheenRoughness:.55,sheenColor:new _e(e).lerp(new _e("#fff"),.35),side:hn}),r=t("#FBFAF7",{side:hn}),a=d=>.029-.0035*Math.cos(d),o=new Oe(40,140,s),l=[[.1212,0],[.1222,.004],[.1212,.04],[.119,.075],[.1168,.104],[.115,.1105],[.1105,.1138],[.08,.115],[0,.1154]];for(let d=0;d<=40;d++)for(let p=0;p<=140;p++){let m=p/140*Math.PI*2,g=l.length-1,_=d/40*g,f=Math.min(g-1,_|0),u=_-f,x=b=>l[L(b,0,g)],y=Math.max(0,Pi(x(f-1)[0],x(f)[0],x(f+1)[0],x(f+2)[0],u)),v=Pi(x(f-1)[1],x(f)[1],x(f+1)[1],x(f+2)[1],u);o.set(d,p,Math.sin(m)*y,a(m)+v,Math.cos(m)*y*1.03-.006)}o.done(),n.add(o.mesh);let c=new Oe(36,180,r);for(let d=0;d<=36;d++)for(let p=0;p<=180;p++){let m=p/180*Math.PI*2,g=Math.pow((1+Math.cos(m))/2,2.2),_=a(m)+.001+.015*g,f=a(m)+.06+.0165*g,u=d/36,x=L((u-.06)/.88),y=U(_,f,x),v=Math.pow(Math.sin(Math.PI*L(u)),.28),w=U(.1222,.1178,L((y-a(m))/.1))+4e-4+.0072*v+.0026*Math.sin(Math.PI*x)+5e-4*Math.sin(x*9+m*2)*Math.sin(Math.PI*x);c.set(d,p,Math.sin(m)*w,y,Math.cos(m)*w*1.03-.006)}c.done(),n.add(c.mesh);let h=new Oe(160,4,Ae("#DAD9D3",.95),1);for(let d=0;d<=160;d++){let p=.35+d/160*(Math.PI*2-.7),m=Math.pow((1+Math.cos(p))/2,2.2),g=a(p)+.028+.0155*m+.004*Math.sin(p*1.5),_=U(.1222,.1178,L((g-a(p))/.1))+.0106;for(let f=0;f<=4;f++){let u=f/4*Math.PI*2;h.set(d,f,Math.sin(p)*(_+Math.cos(u)*4e-4),g+Math.sin(u)*4e-4,Math.cos(p)*(_+Math.cos(u)*4e-4)*1.03-.006)}}return h.done(),n.add(h.mesh),n}var Wu={black:{n:"Black leather",l:"#1B1C20",f:["#4A4644","#7C7672","#A8A29D","#CFCAC5","#2E2B2A"]},brown:{n:"Brown leather",l:"#4A2C1C",f:["#6B4E38","#9A7A5B","#C6A987","#E2CDB2","#4A3424"]}};function L2(i){let t=Wu[i]||Wu.black,e=new ln,n=Zn(256,256,(M,E,C)=>{M.fillStyle="#808080",M.fillRect(0,0,E,C);for(let T=0;T<5200;T++){let I=104+T*53%50;M.fillStyle=`rgba(${I},${I},${I},.8)`,M.beginPath(),M.arc(T*97.3%E,T*61.7%C,1.2+T%3*.6,0,7),M.fill()}});n.wrapS=n.wrapT=mi,n.repeat.set(7,4),n.colorSpace=Ai;let s=Ae(t.l,.4,{clearcoat:.35,clearcoatRoughness:.45,bumpMap:n,bumpScale:.55,side:hn}),r=Ae(new _e(t.l).multiplyScalar(.45),.8),a=80,o=240,l=new Oe(a,o,s),c=[[.1212,.03],[.1236,.052],[.1206,.09],[.1078,.128],[.085,.162],[.056,.189],[.029,.2045],[.01,.2098],[0,.2105]],h=(M,E,C=0)=>{let T=c.length-1,I=L(M)*T,N=Math.min(T-1,I|0),D=I-N,k=mt=>c[L(mt,0,T)],nt=(E-Math.PI/6)/(Math.PI/3),ht=Math.abs(nt-Math.round(nt))*Math.PI/3,$=Math.max(0,Pi(k(N-1)[0],k(N)[0],k(N+1)[0],k(N+2)[0],D)),yt=Pi(k(N-1)[1],k(N)[1],k(N+1)[1],k(N+2)[1],D);return $*=1+.02*Math.pow(Math.sin(L(ht/(Math.PI/6))*Math.PI/2),.7)*Math.sin(L(M*1.02)*Math.PI*.9+.2),$-=.0026*Math.exp(-Math.pow(ht/.02,2))*L($/.03),$+=7e-4*Math.sin(E*5+M*13)*Math.sin(M*Math.PI)+C,gt(Math.sin(E)*$,yt,Math.cos(E)*$*1.03-.006)};for(let M=0;M<=a;M++)for(let E=0;E<=o;E++){let C=h(M/a,E/o*Math.PI*2);l.set(M,E,C.x,C.y,C.z)}l.done(),e.add(l.mesh);for(let M=0;M<6;M++){let E=[];for(let C=0;C<=16;C++)E.push(h(U(.12,.985,C/16),Math.PI/6+M*Math.PI/3,4e-4));e.add(Bu(E,.0011,r,40,6))}e.add(Us(.0062,s,[1,.55,1],[0,.2098,-.006],16));let d=M=>M>Math.PI?M-Math.PI*2:M,p=M=>{let E=Math.abs(d(M));return E<.5?U(.043,.088,Math.pow(E/.5,.85)):.088+.0025*Math.sin(M*3)},m=M=>.0225-.003*Math.cos(M),g=new Ni({color:t.f[0],roughness:1,side:hn}),_=new Oe(14,200,g),f=(M,E)=>{let C=U(m(E),p(E),L(M));return[.1235+.015*Math.pow(Math.sin(Math.PI*L(.12+M*.8)),.5),C]};for(let M=0;M<=14;M++)for(let E=0;E<=200;E++){let C=E/200*Math.PI*2,[T,I]=f(M/14,C);M===0&&(T=.1215),M===14&&(T=.119),_.set(M,E,Math.sin(C)*T,I,Math.cos(C)*T*1.03-.006)}_.done(),e.add(_.mesh);let u=5200,x=new ta(82e-5,1,3,1,!0);x.translate(0,.5,0);let y=new Xs(x,new Ni({color:"#fff",roughness:.95}),u),v=new sn,b=(M=>()=>(M=M*16807%2147483647)/2147483647)(911),w=t.f.map(M=>new _e(M));for(let M=0;M<u;M++){let E=b()*Math.PI*2,C=b()<.3,T=C?1-.1*b():b(),[I,N]=f(T,E),D=gt(Math.sin(E),0,Math.cos(E)),k=gt(Math.cos(E),0,-Math.sin(E)),nt=D.clone().multiplyScalar(C?.55+.5*b():.62).add(gt(0,C?.75*b()+.1:-.78-.35*b(),0)).addScaledVector(k,(b()-.5)*.62).normalize(),ht=(C?.0105:.0125)*(.7+.7*b());v.compose(gt(Math.sin(E)*(I-.0015),N,Math.cos(E)*(I-.0015)*1.03-.006),new Ei().setFromUnitVectors(gt(0,1,0),nt),gt(1,ht,1)),y.setMatrixAt(M,v);let $=.5+.5*Math.sin(E*7+T*3+Math.sin(E*3)*2);y.setColorAt(M,w[Math.min(4,(b()*.6+$*.4)*4.6|0)].clone().multiplyScalar(.85+.3*b()))}y.frustumCulled=!1,e.add(y);{let M=new ln,E=Ae("#9A8F86",.34,{metalness:.85}),C=Ae("#D8D2CC",.28,{metalness:.9}),T=new Nr;T.moveTo(0,-.0185),T.bezierCurveTo(-.01,-.013,-.0175,-.002,-.018,.0085),T.bezierCurveTo(-.018,.014,-.01,.0165,0,.0165),T.bezierCurveTo(.01,.0165,.018,.014,.018,.0085),T.bezierCurveTo(.0175,-.002,.01,-.013,0,-.0185),M.add(new we(new ea(T,{depth:.0022,bevelEnabled:!0,bevelSize:.001,bevelThickness:.001,bevelSegments:3,curveSegments:20}),E));let I=(k,nt,ht,$)=>{let yt=gt(k,nt,.0036),mt=gt(ht,$,.0036),Ct=new we(new bo(95e-5,yt.distanceTo(mt),4,8),C);Ct.position.copy(yt).add(mt).multiplyScalar(.5),Ct.quaternion.setFromUnitVectors(gt(0,1,0),mt.clone().sub(yt).normalize()),M.add(Ct)};I(-.0088,-.004,-.0088,.01),I(.0088,-.004,.0088,.01),I(0,-.0095,0,.0025),I(0,.0025,-.0045,.01),I(0,.0025,.0045,.01);let N=h(.3,0,.001),D=h(.36,0,.001);M.position.copy(N),M.rotation.x=-Math.atan2(N.z-D.z,D.y-N.y),M.scale.setScalar(.92),e.add(M)}return e}function D2(){let i=new ln,t=Ae("#E2B24A",.26,{metalness:.8,side:hn}),e=(m,g)=>{let _=new Nr,f=m,u=x=>.5+(x-.5)*g;return _.moveTo(0,u(1)),_.bezierCurveTo(.13*f,u(.955),.262*f,u(.835),.262*f,u(.68)),_.bezierCurveTo(.262*f,u(.56),.196*f,u(.5),.196*f,u(.4)),_.bezierCurveTo(.196*f,u(.31),.245*f,u(.235),.318*f,u(.185)),_.bezierCurveTo(.25*f,u(.075),.12*f,u(.03),0,u(0)),_.bezierCurveTo(-.12*f,u(.03),-.25*f,u(.075),-.318*f,u(.185)),_.bezierCurveTo(-.245*f,u(.235),-.196*f,u(.31),-.196*f,u(.4)),_.bezierCurveTo(-.196*f,u(.5),-.262*f,u(.56),-.262*f,u(.68)),_.bezierCurveTo(-.262*f,u(.835),-.13*f,u(.955),0,u(1)),_},n=e(1,1);n.holes.push(new wa(e(.885,.93).getPoints(40))),i.add(new we(new ea(n,{depth:.04,bevelEnabled:!0,bevelSize:.008,bevelThickness:.016,bevelSegments:3,curveSegments:40}),t));let s=new we(new ea(e(.97,.98),{depth:.012,bevelEnabled:!1,curveSegments:40}),t);i.add(s);let r={},a=m=>r[m]||(r[m]=Zn(512,800,(g,_,f)=>{g.fillStyle=m,g.fillRect(0,0,_,f);let u=236;g.lineJoin="round";for(let[x,y]of[[9,"rgba(60,40,5,.40)"],[5.5,"#F3CF74"]]){g.strokeStyle=y,g.lineWidth=x;for(let v=-1;v<7;v++)for(let b=-1;b<5;b++){let w=_/2+(b-1.5+(v%2?.5:0))*u*1.02+u*.51,M=f*.5+(v-2.5)*u*.88;g.beginPath();for(let E=0;E<=20;E++){let C=E*Math.PI/10-Math.PI/2,T=E%2?u*.235:u*.375;g.lineTo(w+Math.cos(C)*T,M+Math.sin(C)*T)}g.stroke();for(let E=0;E<10;E++){let C=E*Math.PI/5-Math.PI/2,T=C+Math.PI/10;g.beginPath(),g.moveTo(w+Math.cos(C)*u*.375,M+Math.sin(C)*u*.375),g.lineTo(w+Math.cos(T)*u*.52,M+Math.sin(T)*u*.52),g.lineTo(w+Math.cos(C+Math.PI/5)*u*.375,M+Math.sin(C+Math.PI/5)*u*.375),g.stroke()}}}})),o=Ae("#fff",.3,{clearcoat:.6}),l=new kl(e(.9,.94),40),c=l.attributes.uv,h=l.attributes.position;for(let m=0;m<c.count;m++)c.setXY(m,.5+h.getX(m)/.7,h.getY(m));let d=new we(l,o);d.position.z=.03,i.add(d),i.traverse(m=>{m.castShadow=!0});let p=new ln;return i.scale.set(.066,.062,.066),i.position.y=-.5*.062,p.add(i),p.userData.paint=m=>{o.map=a(Hu[m]||Hu.green),o.needsUpdate=!0},p.userData.paint("green"),p}function a1(){let i=Zn(512,900,(s,r,a)=>{s.translate(r,a),s.rotate(Math.PI),s.fillStyle="#7C2433",s.fillRect(0,0,r,a),s.strokeStyle="#E3BE6A",s.lineWidth=10,s.strokeRect(22,22,r-44,a-44),s.lineWidth=3,s.strokeRect(42,42,r-84,a-84),s.fillStyle="#1F4E63",s.beginPath(),s.moveTo(84,a-84),s.lineTo(84,330),s.quadraticCurveTo(96,190,r/2,96),s.quadraticCurveTo(r-96,190,r-84,330),s.lineTo(r-84,a-84),s.fill(),s.lineWidth=7,s.stroke(),s.strokeStyle="rgba(227,190,106,.55)",s.lineWidth=3;for(let o=420;o<a-120;o+=86)for(let l=136;l<r-110;l+=80){s.beginPath();for(let c=0;c<=8;c++){let h=c*Math.PI/4;s.lineTo(l+22*Math.cos(h)*(c%2?.55:1),o+22*Math.sin(h)*(c%2?.55:1))}s.stroke()}s.strokeStyle="#E3BE6A",s.beginPath(),s.moveTo(r/2,110),s.lineTo(r/2,205),s.stroke(),s.fillStyle="#E3BE6A",s.beginPath(),s.arc(r/2,226,20,0,7),s.fill()}),t=new we(new os(.62,.006,1.3),[0,1,2,3,4,5].map(s=>s===2?new Ni({map:i,roughness:.95}):new Ni({color:"#5E1A26",roughness:1})));t.position.set(0,-.003,.52),t.receiveShadow=!0;let e=new ln;e.add(t);let n=new Ni({color:"#EFE2C2",roughness:1});for(let s of[-.145,1.185])for(let r=0;r<30;r++){let a=new we(new bo(.0022,.022,2,5),n);a.rotation.x=Math.PI/2,a.position.set(-.3+r*.6/29,-.001,s),e.add(a)}return e}function o1(i,{bg:t="#DCEBF3",floor:e="#CFE3D3"}={}){let n=new Pu({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});n.shadowMap.enabled=!0,n.shadowMap.type=Oh,n.toneMapping=Jl,n.toneMappingExposure=1;let s=new ba;s.background=new _e(t),s.fog=new yl(t,4.2,9);{let h=new Do(n);s.environment=h.fromScene(new Lu,.05).texture,s.environmentIntensity=.42}let r=new we(new Ea(12,48),new Ni({color:e,roughness:1}));r.rotation.x=-Math.PI/2,r.position.y=-.006,r.receiveShadow=!0,s.add(r),s.add(new Vl("#FFFFFF","#F3D9C6",.8));let a=new Ra("#FFF3E8",.62);a.position.set(-.7,.35,2.8),s.add(a);let o=new Ra("#FFF1E2",2.05);o.position.set(1.1,3.7,1.9),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-1.1,right:1.1,top:1.6,bottom:-1.1,near:.5,far:7}),o.shadow.radius=5,o.shadow.bias=-6e-4,o.shadow.normalBias=.02,s.add(o,o.target);let l=new Ra("#C9E0FF",1.3);l.position.set(-2.4,2.2,-2.2),s.add(l);let c=new Xi(26,1,.1,30);return{r:n,sc:s,cam:c,key:o,look(h,d){c.position.set(...h),c.lookAt(...d)},size(h,d,p=1){n.setPixelRatio(p),n.setSize(h,d,!1),c.aspect=h/d,c.updateProjectionMatrix()},draw(){n.render(s,c)}}}var ka=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),jf=i=>i*i*(3-2*i),l1=(i,t,e)=>i+(t-i)*e,N2={laugh:us("hips","laugh",{T:3.2}),shy:us("hands","shy",{T:3.2}),thumb:us("thumb","happy",{T:2.6}),heart:us("heart","content",{T:3}),joy:us("open","joy",{T:2.8}),nervous:us("hands","nervous",{T:3}),sad:us("hands","sad",{T:3.2}),shocked:us("open","shocked",{T:2.6}),oops:us("scratch","nervous",{T:2.8}),confused:us("chin","confused",{T:3}),cheeky:us("hips","cheeky",{T:3}),bliss:us("heart","bliss",{T:3.2}),calm:us("heart","angry",{T:2.2})},o0=i=>Xf[i]||Gm[i]||Vm[i]||qf[i]||qm[i]||N2[i]||Wf[i],U2=[["Worship",[["pray","Pray two Rak'ahs"],["dua","Make Du'a"],["tasbih","Read Tasbih"],["dhikr","Sit and make Dhikr"],["sitread","Sit and read"],["adhan","Call the Adhan"]]],["Sunnahs",[["miswak","Miswak"],["drink","Sit down to drink"],["date","Eat a date"],["smile","Smile"],["path","Clear the path"],["plant","Plant a tree"],["sneeze","Sneeze"],["yawn","Cover a yawn"],["attar","Attar"],["bukhoor","Bukhoor"],["thumbs","Kiss the thumbs"],["quls","Three Quls before sleep"],["sleep","Sleep on the right side"]]],["Play",[["run","Run"],["star","Star jumps"],["kick","Kick a ball"],["cart","Cartwheel"],["flip","Backflip"],["walk","Walk"],["sit","Sit down"]]],["Feelings",[["salam","Give Salam"],["wave","Wave"],["joy","Overjoyed"],["laugh","Laugh"],["proud","Proud"],["wow","Amazed"],["think","Think"],["shy","Shy"],["nervous","Nervous"],["confused","Confused"],["sad","Sad"],["shocked","Shocked"],["cheeky","Cheeky"],["thumb","Well done"],["heart","Hand on heart"],["clap","Clap"]]]],B2=["flip","cart","adhan"],O2=["miswak","thumbs","drink","date","quls","attar"],z2={miswak:["Hold it in the right hand, little finger underneath.","Radd al-Muhtar"],drink:["Sit down, use the right hand and drink in three breaths.","Muslim and Bukhari"],date:["Break your fast with dates.","Abu Dawud"],smile:["Smiling at your brother or sister is charity.","Tirmidhi"],path:["Moving something harmful off the path is part of faith.","Muslim"],plant:["Whatever eats from what you planted counts as your charity.","Bukhari"],sneeze:["Say Alhamdulillah when you sneeze.","Bukhari"],yawn:["Hold it back as much as you can.","Bukhari"],attar:["Do not turn perfume down when it is offered.","Bukhari"],bukhoor:["Scent the home.","Muslim"],thumbs:["When the Mu'adhdhin says the name of the Prophet \uFDFA.","Radd al-Muhtar"],quls:["Blow into the hands, then wipe the head, face and body, three times.","Bukhari"],sleep:["With Wudu, on the right side.","Bukhari"],tasbih:["Subhan Allah, one bead at a time.",""],dhikr:["Remember Allah sitting, standing and lying down.","Qur'an, Al 'Imran 3:191"],kick:["Pass it back!",""],walk:["Walk to the Masjid calmly.","Bukhari"]},k2=(i,t)=>U2.map(([e,n])=>[e,n.filter(([s])=>i==="abu"||!(B2.includes(s)||t&&O2.includes(s)))]),H2=i=>z2[i]||null,G2=i=>i==="pray"||!!o0(i),Ti=null,ns={},yi=null,Hr=null,Ss="abu",Un="idle",s0=0,ys=0,Kf=0,Zu=0,r0=.14,Yo=0,fa=null,Qf=0,Yu=null,kr=null,c1=0,t0=null,h1="idle",e0="",Ju={},Ga=1,gi={},da=4.3,mc=.8,a0=1,qo=0,p1=!1,Xo=[],m1=!0,u1=null,Xu=null,Ha=null,vs={t:0,play:!0,sp:1,cap:""},d1={blue:["#DCEAF3","#CFE3D3"],pink:["#F8E4EC","#F3D3DF"],night:["#1C2B38","#22362F"],rose:["#33222B","#3B2731"]},bs={abu:{outfit:"thobe",djColor:"grey",tawaf:!1,hat:"qadri",hatColor:"white",capColor:"#1F5A3E",coat:!0,coatColor:"#1A6F4E",waistcoat:!1,waistcoatColor:"#C39A52",waistcoatOpen:!1,scarf:!1,scarfColor:"#17924F",miswak:!0,nalayn:!0,nalColor:"green",tasbih:!0,shawl:""},amy:{abaya:"gold",abayaColor:"pink",hijabColor:"#F7C6D8",hijab:"plain",niqab:!1,niqabColor:"",pin:!0,long:!1}},V2=i=>bs[i],$u=()=>{if(!Ti||!Hr)return;let i=Hr.clientWidth,t=Hr.clientHeight;i&&t&&Ti.size(i,t,Ga)},g1=i=>(ns[i]||(ns[i]=i1(i),Ti.sc.add(ns[i].root),ns[i].wear(bs[i])),ns[i]);function W2(i,t={}){if(Hr=i,gi={top:0,mode:"full",...t},!Ti){yi=document.createElement("canvas"),yi.className="k3c",yi.setAttribute("role","img"),Ga=Math.min(2,devicePixelRatio||1),Ti=o1(yi),Yu=a1(),Yu.visible=!1,Ti.sc.add(Yu),yi.addEventListener("pointerdown",s=>{fa=s.clientX,Qf=0;let r=yi.getBoundingClientRect();Ha=[((s.clientX-r.left)/r.width-.5)*2,((s.clientY-r.top)/r.height-.42)*2,ys];try{yi.setPointerCapture(s.pointerId)}catch{}}),yi.addEventListener("pointermove",s=>{if(fa!==null){let r=s.clientX-fa;Qf+=Math.abs(r),Yo=r*.009,r0+=Yo,fa=s.clientX}});let n=()=>{fa!==null&&Qf<6&&gi.tap&&gi.tap(),fa=null};yi.addEventListener("pointerup",n),yi.addEventListener("pointercancel",()=>fa=null),window.IntersectionObserver&&(u1=new IntersectionObserver(s=>{m1=s[s.length-1].isIntersecting}),u1.observe(yi)),window.ResizeObserver&&(Xu=new ResizeObserver($u))}if(t.wear)for(let n in t.wear)Object.assign(bs[n],t.wear[n]);Ss=t.who||Ss;let e=d1[t.theme]||d1.blue;Ti.sc.background.set(e[0]),Ti.sc.fog.color.set(e[0]),Ti.sc.children[0].material.color.set(e[1]),g1(Ss);for(let n in ns)ns[n].root.visible=n===Ss,ns[n].wear(bs[n]);yi.setAttribute("aria-label",`${Ss==="amy"?"Amaya":"Abu Bakr"} in 3D. Drag to turn.`),yi.parentNode!==i&&i.appendChild(yi),Xu&&(Xu.disconnect(),Xu.observe(i)),$u(),t.move?x1(t.move):gi.mode==="pray"?(vs.t=0,vs.cap="",vs.play=!0):Un==="pray"&&(Un="idle"),a0=1,Xo.length=0,Zu||(Zu=requestAnimationFrame(_1))}var q2=()=>!!(yi&&yi.isConnected&&Ti);function x1(i){return o0(i)?(Un=i,s0=ys,!0):!1}var X2=()=>Un;function Y2(i,t){Object.assign(bs[i],t),ns[i]&&ns[i].wear(bs[i])}function Z2(i){if(Ss=i,!!Ti){g1(i);for(let t in ns)ns[t].root.visible=t===i;kr=null,yi.setAttribute("aria-label",`${i==="amy"?"Amaya":"Abu Bakr"} in 3D. Drag to turn.`)}}function J2(i){p1=!!i}function $2(i){gi.mode=i}var j2=i=>{let t=Ju[i]||(Ju[i]=Vf(i)),e=[],n=null;return t.K.forEach(s=>{s.s&&s.s!==n&&(n=s.s,e.push({t:s.a,k:n,n:pc[n][0],ar:pc[n][1]}))}),{T:t.T,L:e}};function _1(i){if(!yi.isConnected){Zu=0;return}if(Zu=requestAnimationFrame(_1),document.hidden||!m1||i-Kf<29)return;let t=(i-Kf)/1e3,e=ka(t,.001,.05);Kf=i,ys+=e;let n=ns[Ss],s=ys-s0;fa===null&&(r0+=Yo,Yo*=.9,Math.abs(Yo)<4e-4&&(Yo=0));let r=gi.mode==="pray",a;if(r){let v=Ju[Ss==="amy"]||(Ju[Ss==="amy"]=Vf(Ss==="amy"));vs.play&&(vs.t+=e*vs.sp,vs.t>v.T&&(vs.t=0,gi.end&&gi.end())),a={...zm(v,Math.min(vs.t,v.T-.01)),bare:1};let b=v.K.find(w=>vs.t<w.e)||v.K[v.K.length-1];b.s&&b.s!==vs.cap&&(vs.cap=b.s,gi.step&&gi.step(b.s,pc[b.s]))}else{let v=o0(Un),b=v.T||4;if(!["idle","walk","run"].includes(Un)&&s>b){let M=Un;Un="idle",s0=ys,a=Wf.idle.f(0),gi.done&&gi.done(M)}else a=v.f(Un==="idle"?s:s%b)}if((Un!==h1||Ss!==e0)&&(Ss===e0&&t0?(kr=t0,c1=ys):kr=null,h1=Un,e0=Ss),kr){let v=(ys-c1)/.38;if(v<1&&!!kr.bare==!!a.bare&&!kr.sp&&!kr.cw&&!a.sp&&!a.cw){let b=Ze(kr,a,jf(v));a.bare&&(b.bare=1),b.gm=a.gm||0,a=b}else kr=null}if(t0=a,qo+=((p1?1:0)-qo)*Math.min(1,e*14),qo>.02&&!r){let v=Math.abs(Math.sin(ys*9.6))*(.5+.5*Math.sin(ys*4.3+.7)**2);a={...a,op:Math.max(a.op||0,qo*(.08+.42*v)),hp:(a.hp||0)+qo*2.2*Math.sin(ys*4.1),bw:(a.bw||0)+qo*.22*Math.sin(ys*2.3)}}if(Ha&&!r){let v=ys-Ha[2];if(v>1.5)Ha=null;else{let b=jf(ka(v/.18))*(1-jf(ka((v-1.1)/.4)));a={...a,gx:l1(a.gx||0,ka(Ha[0],-1,1)*.9,b),gz:l1(a.gz||0,ka(Ha[1],-.8,.8),b),yw:(a.yw||0)+ka(Ha[0],-1,1)*9*b}}}Yu.visible=r,n.set(a,ys,e);let o=Hr.clientWidth||300,l=Hr.clientHeight||300,c=o/l,h=Xf[Un]&&Un!=="run"&&Un!=="star",d=qf[Un]&&Un!=="sleep",p=r?2.05:gi.mode==="head"?1.02:Un==="cart"?3:Un==="flip"?2.45:Un==="kick"?2:Un==="sleep"?2.5:Un==="star"?2.05:Un==="path"||Un==="plant"?1.75:d?1.45:1.66,m=r?.6:gi.mode==="head"?1.13:Un==="sleep"?.55:Un==="cart"?.95:Un==="flip"?1.02:Un==="star"?.9:d?.6:Un==="path"||Un==="plant"?.66:.735,g=(r?1.98:Un==="cart"?3.1:Un==="sleep"?2.6:Un==="flip"?1.6:Un==="kick"?1.7:Un==="star"?1.35:gi.mode==="head"?.86:d?1.25:1.05)/c;p=Math.max(p,g);let _=ka(gi.top/l,0,.45),f=p/(1-_),u=f/.4617,x=m+f*_/2;a0&&(da=u,mc=x,a0=0),da+=(u-da)*Math.min(1,e*4.5),mc+=(x-mc)*Math.min(1,e*4.5);let y=r0+(r?.85:0);if(Ti.look([Math.sin(y)*da,mc+da*(r?.16:.075),Math.cos(y)*da+(r?.47:0)],[0,mc,r?.47:0]),Ti.sc.fog.near=da+.8,Ti.sc.fog.far=da+5.5,Ti.draw(),yi.dataset.on?Hr.classList.contains("on")||(Hr.classList.add("on"),gi.ready&&gi.ready()):(yi.dataset.on=1,Hr.classList.add("on"),gi.ready&&gi.ready()),Xo.push(t),Xo.length>=45){let v=Xo.reduce((b,w)=>b+w)/Xo.length;Xo.length=0,v>.052&&Ga>1?(Ga=Math.max(1,Ga-.5),$u()):v>.16&&Ga<=1&&gi.slow&&gi.slow()}}function K2(i=720,t=720){if(!Ti)return"";let e=Ti.r.getPixelRatio();Ti.size(i,t,1),Ti.look([Math.sin(.22)*2.35,1.17,Math.cos(.22)*2.35],[0,1.1,0]),Ti.draw();let n=yi.toDataURL("image/jpeg",.9);return Ga=e,$u(),n}var Q2=[["qadri","Qadri"],["haqqani","Naqshbandi Haqqani"],["aslami","Naqshbandi Aslami"],["baalawi","Ba'alawi"],["shami","Damascus"],["round","Wrapped Imamah"],["qari","Qari"],["ottoman","Ottoman"],["doppa","Uzbek"],["knit","Knitted"],["lace","Lace cap"],["none","No hat"],["bald","Shaved head"]],tS=["qadri","haqqani","baalawi","shami"],f1=[["#F7C6D8","Soft pink"],["#F7F5F1","White"],["#EFE5D3","Cream"],["#D3B88C","Sand"],["#A78BC9","Lilac"],["#6FAFD8","Sky"],["#8FAE8B","Sage"],["#1E7F86","Teal"],["#24386E","Navy"],["#6B2F5E","Plum"],["#7E2430","Maroon"],["#6E4A35","Coffee"],["#25242A","Black"]],eS=[["green","Green"],["white","White"],["cream","Cream"],["black","Black"],["blue","Blue"],["hibara","Striped red"],["yemeni","Striped green"]],n0=[["#1A6F4E","Green"],["#24386E","Navy"],["#7E2430","Maroon"],["#26262B","Black"],["#C39A52","Gold"],["#6A2C66","Purple"],["#7DB7DE","Sky"],["#F2EDE2","Cream"],["#8B8F96","Grey"],["#17924F","Bright Green"]],nS=[["thobe","Thobe"],["djellaba","Djellaba"],["sk","Shalwar Kameez"],["ihram","Ihram"]],M1=[["The Qamis","The garment the Prophet \uFDFA loved most.","Tirmidhi and Abu Dawud",{coat:!1,waistcoat:!1,scarf:!1,shawl:""}],["The striped Yemeni cloak","The Hibarah was the cloth he \uFDFA loved most to wear.","Bukhari",{coat:!1,waistcoat:!1,scarf:!1,shawl:"hibara"}],["The green cloak","A Companion saw him \uFDFA wearing two green cloaks.","Tirmidhi and Abu Dawud",{coat:!1,waistcoat:!1,scarf:!1,shawl:"green"}],["The black Imamah","He \uFDFA entered Makkah on the day of its conquest wearing one.","Muslim",{hat:"qadri",hatColor:"black"}],["White clothes","He \uFDFA told us to wear white.","Tirmidhi and Abu Dawud",{hat:"qadri",hatColor:"white",coat:!1,waistcoat:!1,scarf:!1,shawl:"white"}]],y1=()=>({doppa:qu,aslami:za,lace:za,knit:ku,round:Gu,qari:Vu,ottoman:Wu})[bs.abu.hat]||(["none","bald"].includes(bs.abu.hat)?null:Mr),i0=i=>i[0].toUpperCase()+i.slice(1),iS=i=>i==="amy"?[["hat","Hijab"],["wear","Dress"],["acc","Extras"]]:[["hat","Hat"],["wear","Clothes"],["acc","Extras"],["sun","Sunnah"]];function sS(i,t){let e=bs.abu,n=bs.amy,s=(c,h,d,p)=>`<button class="k3-ch${p?" on":""}" aria-pressed="${!!p}" data-k3="${c}" data-v="${h}">${d}</button>`,r=(c,h,d,p,m)=>`<button class="k3-sw${m?" on":""}" style="background:${p}" aria-label="${d}" aria-pressed="${!!m}" data-k3="${c}" data-v="${h}"></button>`,a=(c,h)=>`<h3>${c}</h3><div class="k3-row">${h}</div>`,o=(c,h)=>`<button class="k3-tg" role="switch" aria-checked="${!!(i==="amy"?n:e)[c]}" data-k3="t" data-v="${c}"><span>${h}</span><i></i></button>`,l=(c,h,d)=>h.map(([p,m])=>r(c,p,m,p,p===d)).join("");if(i==="amy")return t==="hat"?a("Colour",l("hj",f1,n.hijabColor))+a("Pattern",Object.entries(r1).map(([c,h])=>s("hp",c,h,n.hijab===c)).join("")):t==="wear"?a("Style",Object.entries(s1).map(([c,h])=>s("ab",c,h,n.abaya===c)).join(""))+a("Colour",Object.entries(Zf).map(([c,h])=>r("ac",c,i0(c),h,n.abayaColor===c)).join("")):o("niqab","Niqab")+(n.niqab?`<div class="k3-sub">${a("Colour",r("nq","","Same as the hijab",n.hijabColor,!n.niqabColor)+l("nq",f1.filter(c=>["Black","White","Navy","Sand","Plum"].includes(c[1])),n.niqabColor))}</div>`:"")+o("long","Long hijab")+(n.niqab?"":o("pin","Star pin"));if(t==="sun")return'<p class="k3-p">What the Prophet \uFDFA wore, from the books of Hadith. Tap one and Abu Bakr puts it on.</p>'+M1.map(([c,h,d],p)=>`<button class="k3-sn" data-k3="sn" data-v="${p}"><b>${c}</b><span>${h}</span><small>${d}</small></button>`).join("");if(t==="hat"&&e.outfit==="ihram")return a("Head",s("hat",e.hat==="bald"?"none":e.hat,"With hair",e.hat!=="bald")+s("hat","bald","Shaved head",e.hat==="bald"))+'<p class="k3-p" style="margin-top:14px">No hats in Ihram. A man leaves his head uncovered until he has shaved or cut his hair.</p>';if(t==="hat"){let c=y1();return a("Style",Q2.map(([h,d])=>s("hat",h,d,e.hat===h)).join(""))+(c?a(["doppa","round","ottoman"].includes(e.hat)?"Design":"Colour",Object.entries(c).map(([h,d])=>typeof d=="string"?r("hc",h,i0(h),d,e.hatColor===h):s("hc",h,d.n,e.hatColor===h)).join("")):"")+(e.hat==="haqqani"?a("Pointed cap",l("cc",[["#1F5A3E","Green"],["#24386E","Navy"],["#8A2430","Maroon"],["#1B1B22","Black"],["#C79A3A","Gold"]],e.capColor)):"")}if(t==="wear"){let c=e.outfit||"thobe",h=o("waistcoat","Waistcoat")+(e.waistcoat?`<div class="k3-sub"><div class="k3-row">${s("wo",0,"Buttoned",!e.waistcoatOpen)}${s("wo",1,"Open",e.waistcoatOpen)}</div><div class="k3-row">${l("wc",n0,e.waistcoatColor)}</div></div>`:""),d=o("scarf","Scarf on the shoulder")+(e.scarf?`<div class="k3-sub k3-row">${l("sc",n0,e.scarfColor)}</div>`:"")+o("shawl","Shawl")+(e.shawl?`<div class="k3-sub k3-row">${eS.map(([p,m])=>s("sh",p,m,e.shawl===p)).join("")}</div>`:"");return a("Outfit",nS.map(([p,m])=>s("of",p,m,c===p)).join(""))+(c==="djellaba"?a("Colour",Object.entries(fc).map(([p,m])=>r("dj",p,m.n,m.s?`repeating-linear-gradient(90deg,${m.c} 0 7px,${m.s} 7px 14px)`:m.c,e.djColor===p)).join("")):c==="sk"?h+d:c==="ihram"?o("tawaf","Right shoulder uncovered, for Tawaf")+'<p class="k3-p" style="margin-top:12px">Two plain white cloths, with no stitching round the body. A man in Ihram does not cover his head, so the hat comes off.</p>':o("coat","Overcoat")+(e.coat?`<div class="k3-sub k3-row">${l("oc",n0,e.coatColor)}</div>`:"")+h+d)}return(e.outfit==="ihram"?"":tS.includes(e.hat)?o("miswak","Miswak in the Imamah")+o("nalayn","Nalayn pin")+(e.nalayn?`<div class="k3-sub k3-row">${Object.entries(Hu).map(([c,h])=>r("nc",c,i0(c),h,e.nalColor===c)).join("")}</div>`:""):`<p class="k3-p">The Nalayn pin and the miswak go on an Imamah. Choose Qadri, Naqshbandi Haqqani, Ba'alawi or Damascus to use them.</p>`)+o("tasbih","Tasbih")}function rS(i,t,e){let n=bs.abu,s=bs.amy;if(t==="hat"){n.hat=e;let r=y1();r&&!r[n.hatColor]&&(n.hatColor={doppa:"royal",round:"medal",qari:"maroon",ottoman:"black"}[e]||"white")}else if(t==="hc")n.hatColor=e;else if(t==="of")n.outfit=e;else if(t==="dj")n.djColor=e;else if(t==="nc")n.nalColor=e;else if(t==="cc")n.capColor=e;else if(t==="oc")n.coatColor=e;else if(t==="wc")n.waistcoatColor=e;else if(t==="sc")n.scarfColor=e;else if(t==="wo")n.waistcoatOpen=e==="1";else if(t==="hj")s.hijabColor=e;else if(t==="hp")s.hijab=e;else if(t==="ab")s.abaya=e,e==="tatreez"&&(s.abayaColor="black",s.hijabColor="#F7F5F1",s.hijab="tatreez");else if(t==="ac")s.abayaColor=e;else if(t==="nq")s.niqabColor=e;else if(t==="sh")n.shawl=e;else if(t==="sn")Object.assign(n,{outfit:"thobe"},M1[+e][3]);else if(t==="t")i==="amy"?s[e]=!s[e]:e==="shawl"?(n.shawl=n.shawl?"":"green",n.shawl&&(n.scarf=!1)):(n[e]=!n[e],e==="scarf"&&n.scarf&&(n.shawl=""),e==="coat"&&n.coat&&(n.waistcoat=!1),e==="waistcoat"&&n.waistcoat&&(n.coat=!1));else return!1;return ns[i]&&ns[i].wear(bs[i]),!0}return C1(aS);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
