(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Aa="180",Wu=0,cl=1,Xu=2,Ra=1,qu=2,Ln=3,$n=0,kt=1,Pn=2,jn=0,Fi=1,ul=2,hl=3,fl=4,Yu=5,ui=100,ju=101,Zu=102,$u=103,Ku=104,Ju=200,Qu=201,eh=202,th=203,Lo=204,Po=205,nh=206,ih=207,rh=208,sh=209,oh=210,ah=211,lh=212,ch=213,uh=214,Uo=0,Do=1,Io=2,zi=3,No=4,Fo=5,Oo=6,Bo=7,Cc=0,hh=1,fh=2,Zn=0,dh=1,ph=2,mh=3,gh=4,_h=5,vh=6,xh=7,Lc=300,ki=301,Hi=302,vs=303,zo=304,As=306,gr=1e3,fi=1001,ko=1002,qt=1003,Mh=1004,Pr=1005,Lt=1006,zs=1007,cn=1008,yn=1009,Pc=1010,Uc=1011,_r=1012,Ca=1013,Nn=1014,xn=1015,Fn=1016,La=1017,Pa=1018,vr=1020,Dc=35902,Ic=35899,Nc=1021,Fc=1022,en=1023,xr=1026,Mr=1027,Oc=1028,Ua=1029,Bc=1030,Da=1031,Ia=1033,os=33776,as=33777,ls=33778,cs=33779,Ho=35840,Vo=35841,Go=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,jo=37808,Zo=37809,$o=37810,Ko=37811,Jo=37812,Qo=37813,ea=37814,ta=37815,na=37816,ia=37817,ra=37818,sa=37819,oa=37820,aa=37821,la=36492,ca=36494,ua=36495,ha=36283,fa=36284,da=36285,pa=36286,yh=3200,Sh=3201,zc=0,bh=1,Xn="",Xt="srgb",Vi="srgb-linear",xs="linear",rt="srgb",vi=7680,dl=519,Eh=512,wh=513,Th=514,kc=515,Ah=516,Rh=517,Ch=518,Lh=519,pl=35044,ml="300 es",Mn=2e3,Ms=2001;class Xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gl=1234567;const cr=Math.PI/180,yr=180/Math.PI;function mi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Na(i,e){return(i%e+e)%e}function Ph(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Uh(i,e,t){return i!==e?(t-i)/(e-i):0}function ur(i,e,t){return(1-t)*i+t*e}function Dh(i,e,t,n){return ur(i,e,1-Math.exp(-t*n))}function Ih(i,e=1){return e-Math.abs(Na(i,e*2)-e)}function Nh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Oh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bh(i,e){return i+Math.random()*(e-i)}function zh(i){return i*(.5-Math.random())}function kh(i){i!==void 0&&(gl=i);let e=gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hh(i){return i*cr}function Vh(i){return i*yr}function Gh(i){return(i&i-1)===0&&i!==0}function Wh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qh(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const xt={DEG2RAD:cr,RAD2DEG:yr,generateUUID:mi,clamp:je,euclideanModulo:Na,mapLinear:Ph,inverseLerp:Uh,lerp:ur,damp:Dh,pingpong:Ih,smoothstep:Nh,smootherstep:Fh,randInt:Oh,randFloat:Bh,randFloatSpread:zh,seededRandom:kh,degToRad:Hh,radToDeg:Vh,isPowerOfTwo:Gh,ceilPowerOfTwo:Wh,floorPowerOfTwo:Xh,setQuaternionFromProperEuler:qh,normalize:Dt,denormalize:Ii};class fe{constructor(e=0,t=0){fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class On{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3];const d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==f||u!==g){let m=1-a;const p=l*d+c*f+u*g+h*_,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),E=Math.atan2(A,p*b);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}const M=a*b;if(l=l*m+d*M,c=c*m+f*M,u=u*m+g*M,h=h*m+_*M,m===1-a){const A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_l.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ks.copy(this).projectOnVector(e),this.sub(ks)}reflect(e){return this.sub(ks.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ks=new N,_l=new On;class Xe{constructor(e,t,n,r,s,o,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=r[0],m=r[3],p=r[6],b=r[1],S=r[4],M=r[7],A=r[2],E=r[5],T=r[8];return s[0]=o*_+a*b+l*A,s[3]=o*m+a*S+l*E,s[6]=o*p+a*M+l*T,s[1]=c*_+u*b+h*A,s[4]=c*m+u*S+h*E,s[7]=c*p+u*M+h*T,s[2]=d*_+f*b+g*A,s[5]=d*m+f*S+g*E,s[8]=d*p+f*M+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,g=t*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*c-u*n)*_,e[2]=(a*n-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hs.makeScale(e,t)),this}rotate(e){return this.premultiply(Hs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hs=new Xe;function Hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yh(){const i=Sr("canvas");return i.style.display="block",i}const vl={};function br(i){i in vl||(vl[i]=!0,console.warn(i))}function jh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const xl=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ml=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zh(){const i={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===rt&&(r.r=Dn(r.r),r.g=Dn(r.g),r.b=Dn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(r.r=Oi(r.r),r.g=Oi(r.g),r.b=Oi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xn?xs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vi]:{primaries:e,whitePoint:n,transfer:xs,toXYZ:xl,fromXYZ:Ml,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:xl,fromXYZ:Ml,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}const Qe=Zh();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xi;class $h{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xi===void 0&&(xi=Sr("canvas")),xi.width=e.width,xi.height=e.height;const r=xi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Dn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Kh=0;class Fa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Vs(r[o].image)):s.push(Vs(r[o]))}else s=Vs(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Vs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$h.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jh=0;const Gs=new N;class bt extends Xi{constructor(e=bt.DEFAULT_IMAGE,t=bt.DEFAULT_MAPPING,n=fi,r=fi,s=Lt,o=cn,a=en,l=yn,c=bt.DEFAULT_ANISOTROPY,u=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=mi(),this.name="",this.source=new Fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gs).x}get height(){return this.source.getSize(Gs).y}get depth(){return this.source.getSize(Gs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bt.DEFAULT_IMAGE=null;bt.DEFAULT_MAPPING=Lc;bt.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,n=0,r=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(f+1)/2,A=(p+1)/2,E=(u+d)/4,T=(h+_)/4,R=(g+m)/4;return S>M&&S>A?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=E/n,s=T/n):M>A?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=E/r,s=R/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=T/s,r=R/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-_)/b,this.z=(d-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qh extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new bt(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends Qh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vc extends bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ef extends bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fn{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rn):rn.fromBufferAttribute(s,o),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($i),Dr.subVectors(this.max,$i),Mi.subVectors(e.a,$i),yi.subVectors(e.b,$i),Si.subVectors(e.c,$i),Bn.subVectors(yi,Mi),zn.subVectors(Si,yi),ti.subVectors(Mi,Si);let t=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-ti.z,ti.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,ti.z,0,-ti.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-ti.y,ti.x,0];return!Ws(t,Mi,yi,Si,Dr)||(t=[1,0,0,0,1,0,0,0,1],!Ws(t,Mi,yi,Si,Dr))?!1:(Ir.crossVectors(Bn,zn),t=[Ir.x,Ir.y,Ir.z],Ws(t,Mi,yi,Si,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wn=[new N,new N,new N,new N,new N,new N,new N,new N],rn=new N,Ur=new fn,Mi=new N,yi=new N,Si=new N,Bn=new N,zn=new N,ti=new N,$i=new N,Dr=new N,Ir=new N,ni=new N;function Ws(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ni.fromArray(i,s);const a=r.x*Math.abs(ni.x)+r.y*Math.abs(ni.y)+r.z*Math.abs(ni.z),l=e.dot(ni),c=t.dot(ni),u=n.dot(ni);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const tf=new fn,Ki=new N,Xs=new N;class Oa{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):tf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ki.subVectors(e,this.center);const t=Ki.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ki,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ki.copy(e.center).add(Xs)),this.expandByPoint(Ki.copy(e.center).sub(Xs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Tn=new N,qs=new N,Nr=new N,kn=new N,Ys=new N,Fr=new N,js=new N;class Rs{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){qs.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(qs);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Nr),a=kn.dot(this.direction),l=-kn.dot(Nr),c=kn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(qs).addScaledVector(Nr,d),f}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);const n=Tn.dot(this.direction),r=Tn.dot(Tn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,r,s){Ys.subVectors(t,e),Fr.subVectors(n,e),js.crossVectors(Ys,Fr);let o=this.direction.dot(js),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,e);const l=a*this.direction.dot(Fr.crossVectors(kn,Fr));if(l<0)return null;const c=a*this.direction.dot(Ys.cross(kn));if(c<0||l+c>o)return null;const u=-a*kn.dot(js);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(e,t,n,r,s,o,a,l,c,u,h,d,f,g,_,m){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,d,f,g,_,m)}set(e,t,n,r,s,o,a,l,c,u,h,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/bi.setFromMatrixColumn(e,0).length(),s=1/bi.setFromMatrixColumn(e,1).length(),o=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,f=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nf,e,rf)}lookAt(e,t,n){const r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Hn.crossVectors(n,Gt),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Hn.crossVectors(n,Gt)),Hn.normalize(),Or.crossVectors(Gt,Hn),r[0]=Hn.x,r[4]=Or.x,r[8]=Gt.x,r[1]=Hn.y,r[5]=Or.y,r[9]=Gt.y,r[2]=Hn.z,r[6]=Or.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],S=n[7],M=n[11],A=n[15],E=r[0],T=r[4],R=r[8],v=r[12],x=r[1],L=r[5],F=r[9],U=r[13],B=r[2],z=r[6],O=r[10],D=r[14],k=r[3],K=r[7],oe=r[11],ae=r[15];return s[0]=o*E+a*x+l*B+c*k,s[4]=o*T+a*L+l*z+c*K,s[8]=o*R+a*F+l*O+c*oe,s[12]=o*v+a*U+l*D+c*ae,s[1]=u*E+h*x+d*B+f*k,s[5]=u*T+h*L+d*z+f*K,s[9]=u*R+h*F+d*O+f*oe,s[13]=u*v+h*U+d*D+f*ae,s[2]=g*E+_*x+m*B+p*k,s[6]=g*T+_*L+m*z+p*K,s[10]=g*R+_*F+m*O+p*oe,s[14]=g*v+_*U+m*D+p*ae,s[3]=b*E+S*x+M*B+A*k,s[7]=b*T+S*L+M*z+A*K,s[11]=b*R+S*F+M*O+A*oe,s[15]=b*v+S*U+M*D+A*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*l*h-r*c*h-s*a*d+n*c*d+r*a*f-n*l*f)+_*(+t*l*f-t*c*d+s*o*d-r*o*f+r*c*u-s*l*u)+m*(+t*c*h-t*a*f-s*o*h+n*o*f+s*a*u-n*c*u)+p*(-r*a*u-t*l*h+t*a*d+r*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=h*m*c-_*d*c+_*l*f-a*m*f-h*l*p+a*d*p,S=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,M=u*_*c-g*h*c+g*a*f-o*_*f-u*a*p+o*h*p,A=g*h*l-u*_*l-g*a*d+o*_*d+u*a*m-o*h*m,E=t*b+n*S+r*M+s*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=b*T,e[1]=(_*d*s-h*m*s-_*r*f+n*m*f+h*r*p-n*d*p)*T,e[2]=(a*m*s-_*l*s+_*r*c-n*m*c-a*r*p+n*l*p)*T,e[3]=(h*l*s-a*d*s-h*r*c+n*d*c+a*r*f-n*l*f)*T,e[4]=S*T,e[5]=(u*m*s-g*d*s+g*r*f-t*m*f-u*r*p+t*d*p)*T,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*T,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*f+t*l*f)*T,e[8]=M*T,e[9]=(g*h*s-u*_*s-g*n*f+t*_*f+u*n*p-t*h*p)*T,e[10]=(o*_*s-g*a*s+g*n*c-t*_*c-o*n*p+t*a*p)*T,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*f-t*a*f)*T,e[12]=A*T,e[13]=(u*_*r-g*h*r+g*n*d-t*_*d-u*n*m+t*h*m)*T,e[14]=(g*a*r-o*_*r-g*n*l+t*_*l+o*n*m-t*a*m)*T,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,g=s*h,_=o*u,m=o*h,p=a*h,b=l*c,S=l*u,M=l*h,A=n.x,E=n.y,T=n.z;return r[0]=(1-(_+p))*A,r[1]=(f+M)*A,r[2]=(g-S)*A,r[3]=0,r[4]=(f-M)*E,r[5]=(1-(d+p))*E,r[6]=(m+b)*E,r[7]=0,r[8]=(g+S)*T,r[9]=(m-b)*T,r[10]=(1-(d+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=bi.set(r[0],r[1],r[2]).length();const o=bi.set(r[4],r[5],r[6]).length(),a=bi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],sn.copy(this);const c=1/s,u=1/o,h=1/a;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=u,sn.elements[5]*=u,sn.elements[6]*=u,sn.elements[8]*=h,sn.elements[9]*=h,sn.elements[10]*=h,t.setFromRotationMatrix(sn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Mn,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===Mn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Ms)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Mn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r);let g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===Mn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Ms)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const bi=new N,sn=new Ze,nf=new N(0,0,0),rf=new N(1,1,1),Hn=new N,Or=new N,Gt=new N,yl=new Ze,Sl=new On;class dn{constructor(e=0,t=0,n=0,r=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class Ba{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sf=0;const bl=new N,Ei=new On,An=new Ze,Br=new N,Ji=new N,of=new N,af=new On,El=new N(1,0,0),wl=new N(0,1,0),Tl=new N(0,0,1),Al={type:"added"},lf={type:"removed"},wi={type:"childadded",child:null},Zs={type:"childremoved",child:null};class Tt extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new N,t=new dn,n=new On,r=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Xe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(wl,e)}rotateZ(e){return this.rotateOnAxis(Tl,e)}translateOnAxis(e,t){return bl.copy(e).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(wl,e)}translateZ(e){return this.translateOnAxis(Tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Br.copy(e):Br.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Ji,Br,this.up):An.lookAt(Br,Ji,this.up),this.quaternion.setFromRotationMatrix(An),r&&(An.extractRotation(r.matrixWorld),Ei.setFromRotationMatrix(An),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Al),wi.child=e,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lf),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Al),wi.child=e,this.dispatchEvent(wi),wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,e,of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Tt.DEFAULT_UP=new N(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const on=new N,Rn=new N,$s=new N,Cn=new N,Ti=new N,Ai=new N,Rl=new N,Ks=new N,Js=new N,Qs=new N,eo=new nt,to=new nt,no=new nt;class Qt{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),on.subVectors(e,t),r.cross(on);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){on.subVectors(r,t),Rn.subVectors(n,t),$s.subVectors(e,t);const o=on.dot(on),a=on.dot(Rn),l=on.dot($s),c=Rn.dot(Rn),u=Rn.dot($s),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return eo.setScalar(0),to.setScalar(0),no.setScalar(0),eo.fromBufferAttribute(e,t),to.fromBufferAttribute(e,n),no.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(eo,s.x),o.addScaledVector(to,s.y),o.addScaledVector(no,s.z),o}static isFrontFacing(e,t,n,r){return on.subVectors(n,t),Rn.subVectors(e,t),on.cross(Rn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),on.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Qt.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Qt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Ti.subVectors(r,n),Ai.subVectors(s,n),Ks.subVectors(e,n);const l=Ti.dot(Ks),c=Ai.dot(Ks);if(l<=0&&c<=0)return t.copy(n);Js.subVectors(e,r);const u=Ti.dot(Js),h=Ai.dot(Js);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ti,o);Qs.subVectors(e,s);const f=Ti.dot(Qs),g=Ai.dot(Qs);if(g>=0&&f<=g)return t.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ai,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Rl.subVectors(s,r),a=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(Rl,a);const p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Ti,o).addScaledVector(Ai,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},zr={h:0,s:0,l:0};function io(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class $e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Qe.workingColorSpace){if(e=Na(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=io(o,s,e+1/3),this.g=io(o,s,e),this.b=io(o,s,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=Xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=Gc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Qe.workingToColorSpace(Rt.copy(this),e),Math.round(je(Rt.r*255,0,255))*65536+Math.round(je(Rt.g*255,0,255))*256+Math.round(je(Rt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Rt.copy(this),t);const n=Rt.r,r=Rt.g,s=Rt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Xt){Qe.workingToColorSpace(Rt.copy(this),e);const t=Rt.r,n=Rt.g,r=Rt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(zr);const n=ur(Vn.h,zr.h,t),r=ur(Vn.s,zr.s,t),s=ur(Vn.l,zr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rt=new $e;$e.NAMES=Gc;let cf=0;class qi extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Fi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Po,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lo&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class za extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new N,kr=new fe;let uf=0;class Yt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}}class Wc extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xc extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ot extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let hf=0;const $t=new Ze,ro=new Tt,Ri=new N,Wt=new fn,Qi=new fn,St=new N;class Pt extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hc(e)?Xc:Wc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Wt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Qi.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(Wt.min,Qi.min),Wt.expandByPoint(St),St.addVectors(Wt.max,Qi.max),Wt.expandByPoint(St)):(Wt.expandByPoint(Qi.min),Wt.expandByPoint(Qi.max))}Wt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)St.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(St));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)St.fromBufferAttribute(a,c),l&&(Ri.fromBufferAttribute(e,c),St.add(Ri)),r=Math.max(r,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new N,l[R]=new N;const c=new N,u=new N,h=new N,d=new fe,f=new fe,g=new fe,_=new N,m=new N;function p(R,v,x){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,x),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,v),g.fromBufferAttribute(s,x),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(L),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(L),a[R].add(_),a[v].add(_),a[x].add(_),l[R].add(m),l[v].add(m),l[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,v=b.length;R<v;++R){const x=b[R],L=x.start,F=x.count;for(let U=L,B=L+F;U<B;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const S=new N,M=new N,A=new N,E=new N;function T(R){A.fromBufferAttribute(r,R),E.copy(A);const v=a[R];S.copy(v),S.sub(A.multiplyScalar(A.dot(v))).normalize(),M.crossVectors(E,v);const L=M.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,L)}for(let R=0,v=b.length;R<v;++R){const x=b[R],L=x.start,F=x.count;for(let U=L,B=L+F;U<B;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Yt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cl=new Ze,ii=new Rs,Hr=new Oa,Ll=new N,Vr=new N,Gr=new N,Wr=new N,so=new N,Xr=new N,Pl=new N,qr=new N;class _t extends Tt{constructor(e=new Pt,t=new za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Xr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(so.fromBufferAttribute(h,e),o?Xr.addScaledVector(so,u):Xr.addScaledVector(so.sub(t),u))}t.add(Xr)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(s),ii.copy(e.ray).recast(e.near),!(Hr.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Hr,Ll)===null||ii.origin.distanceToSquared(Ll)>(e.far-e.near)**2))&&(Cl.copy(s).invert(),ii.copy(e.ray).applyMatrix4(Cl),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ii)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,A=S;M<A;M+=3){const E=a.getX(M),T=a.getX(M+1),R=a.getX(M+2);r=Yr(this,p,e,n,c,u,h,E,T,R),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);r=Yr(this,o,e,n,c,u,h,b,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,A=S;M<A;M+=3){const E=M,T=M+1,R=M+2;r=Yr(this,p,e,n,c,u,h,E,T,R),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=m,S=m+1,M=m+2;r=Yr(this,o,e,n,c,u,h,b,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function ff(i,e,t,n,r,s,o,a){let l;if(e.side===kt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===$n,a),l===null)return null;qr.copy(a),qr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(qr);return c<t.near||c>t.far?null:{distance:c,point:qr.clone(),object:i}}function Yr(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Vr),i.getVertexPosition(l,Gr),i.getVertexPosition(c,Wr);const u=ff(i,e,t,n,Vr,Gr,Wr,Pl);if(u){const h=new N;Qt.getBarycoord(Pl,Vr,Gr,Wr,h),r&&(u.uv=Qt.getInterpolatedAttribute(r,a,l,c,h,new fe)),s&&(u.uv1=Qt.getInterpolatedAttribute(s,a,l,c,h,new fe)),o&&(u.normal=Qt.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};Qt.getNormal(Vr,Gr,Wr,d.normal),u.face=d,u.barycoord=h}return u}class Kn extends Pt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function g(_,m,p,b,S,M,A,E,T,R,v){const x=M/T,L=A/R,F=M/2,U=A/2,B=E/2,z=T+1,O=R+1;let D=0,k=0;const K=new N;for(let oe=0;oe<O;oe++){const ae=oe*L-U;for(let X=0;X<z;X++){const le=X*x-F;K[_]=le*b,K[m]=ae*S,K[p]=B,c.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=E>0?1:-1,u.push(K.x,K.y,K.z),h.push(X/T),h.push(1-oe/R),D+=1}}for(let oe=0;oe<R;oe++)for(let ae=0;ae<T;ae++){const X=d+ae+z*oe,le=d+ae+z*(oe+1),ue=d+(ae+1)+z*(oe+1),Ee=d+(ae+1)+z*oe;l.push(X,le,Ee),l.push(le,ue,Ee),k+=6}a.addGroup(f,k,v),f+=k,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Gi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function It(i){const e={};for(let t=0;t<i.length;t++){const n=Gi(i[t]);for(const r in n)e[r]=n[r]}return e}function df(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const pf={clone:Gi,merge:It};var mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Yc extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new N,Ul=new fe,Dl=new fe;class zt extends Yc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Ul,Dl),t.subVectors(Dl,Ul)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(cr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ci=-90,Li=1;class _f extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zt(Ci,Li,e,t);r.layers=this.layers,this.add(r);const s=new zt(Ci,Li,e,t);s.layers=this.layers,this.add(s);const o=new zt(Ci,Li,e,t);o.layers=this.layers,this.add(o);const a=new zt(Ci,Li,e,t);a.layers=this.layers,this.add(a);const l=new zt(Ci,Li,e,t);l.layers=this.layers,this.add(l);const c=new zt(Ci,Li,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jc extends bt{constructor(e=[],t=ki,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vf extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new jc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kn(5,5,5),s=new nn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:jn});s.uniforms.tEquirect.value=t;const o=new _t(r,s),a=t.minFilter;return t.minFilter===cn&&(t.minFilter=Lt),new _f(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class wt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xf={type:"move"};class oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xf)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ka{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new ka(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ha extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Va extends bt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=qt,u=qt,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ao=new N,Mf=new N,yf=new Xe;class Wn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ao.subVectors(n,t).cross(Mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ao),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||yf.getNormalMatrix(e),r=this.coplanarPoint(ao).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new Oa,Sf=new fe(.5,.5),jr=new N;class Ga{constructor(e=new Wn,t=new Wn,n=new Wn,r=new Wn,s=new Wn,o=new Wn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],_=s[9],m=s[10],p=s[11],b=s[12],S=s[13],M=s[14],A=s[15];if(r[0].setComponents(c-o,f-u,p-g,A-b).normalize(),r[1].setComponents(c+o,f+u,p+g,A+b).normalize(),r[2].setComponents(c+a,f+h,p+_,A+S).normalize(),r[3].setComponents(c-a,f-h,p-_,A-S).normalize(),n)r[4].setComponents(l,d,m,M).normalize(),r[5].setComponents(c-l,f-d,p-m,A-M).normalize();else if(r[4].setComponents(c-l,f-d,p-m,A-M).normalize(),t===Mn)r[5].setComponents(c+l,f+d,p+m,A+M).normalize();else if(t===Ms)r[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){ri.center.set(0,0,0);const t=Sf.distanceTo(e.center);return ri.radius=.7071067811865476+t,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(jr.x=r.normal.x>0?e.max.x:e.min.x,jr.y=r.normal.y>0?e.max.y:e.min.y,jr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bf extends bt{constructor(e,t,n,r,s=Lt,o=Lt,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}}class Cs extends bt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ls extends bt{constructor(e,t,n=Nn,r,s,o,a=qt,l=qt,c,u=xr,h=1){if(u!==xr&&u!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Zc extends bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wa extends Pt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;b(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function b(){const M=new N,A=new N;let E=0;const T=(t-e)/n;for(let R=0;R<=s;R++){const v=[],x=R/s,L=x*(t-e)+e;for(let F=0;F<=r;F++){const U=F/r,B=U*l+a,z=Math.sin(B),O=Math.cos(B);A.x=L*z,A.y=-x*n+m,A.z=L*O,h.push(A.x,A.y,A.z),M.set(z,T,O).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-x),v.push(g++)}_.push(v)}for(let R=0;R<r;R++)for(let v=0;v<s;v++){const x=_[v][R],L=_[v+1][R],F=_[v+1][R+1],U=_[v][R+1];(e>0||v!==0)&&(u.push(x,L,U),E+=3),(t>0||v!==s-1)&&(u.push(L,F,U),E+=3)}c.addGroup(p,E,0),p+=E}function S(M){const A=g,E=new fe,T=new N;let R=0;const v=M===!0?e:t,x=M===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const L=g;for(let F=0;F<=r;F++){const B=F/r*l+a,z=Math.cos(B),O=Math.sin(B);T.x=v*O,T.y=m*x,T.z=v*z,h.push(T.x,T.y,T.z),d.push(0,x,0),E.x=z*.5+.5,E.y=O*.5*x+.5,f.push(E.x,E.y),g++}for(let F=0;F<r;F++){const U=A+F,B=L+F;M===!0?u.push(B,B+1,U):u.push(B+1,B,U),R+=3}c.addGroup(p,R,M===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const u=n[r],d=n[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new fe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new N,r=[],s=[],o=[],a=new N,l=new Ze;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(je(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(je(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Xa extends bn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ef extends Xa{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function qa(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Zr=new N,lo=new qa,co=new qa,uo=new qa;class $c extends bn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new N){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Zr.subVectors(r[0],r[1]).add(r[0]),c=Zr);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Zr.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),lo.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,m),co.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,m),uo.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(lo.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),co.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),uo.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(lo.calc(l),co.calc(l),uo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Il(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function wf(i,e){const t=1-i;return t*t*e}function Tf(i,e){return 2*(1-i)*i*e}function Af(i,e){return i*i*e}function hr(i,e,t,n){return wf(i,e)+Tf(i,t)+Af(i,n)}function Rf(i,e){const t=1-i;return t*t*t*e}function Cf(i,e){const t=1-i;return 3*t*t*i*e}function Lf(i,e){return 3*(1-i)*i*i*e}function Pf(i,e){return i*i*i*e}function fr(i,e,t,n,r){return Rf(i,e)+Cf(i,t)+Lf(i,n)+Pf(i,r)}class Kc extends bn{constructor(e=new fe,t=new fe,n=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new fe){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,r.x,s.x,o.x,a.x),fr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Uf extends bn{constructor(e=new N,t=new N,n=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new N){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,r.x,s.x,o.x,a.x),fr(e,r.y,s.y,o.y,a.y),fr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jc extends bn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Df extends bn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qc extends bn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(hr(e,r.x,s.x,o.x),hr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eu extends bn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(hr(e,r.x,s.x,o.x),hr(e,r.y,s.y,o.y),hr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tu extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Il(a,l.x,c.x,u.x,h.x),Il(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new fe().fromArray(r))}return this}}var ys=Object.freeze({__proto__:null,ArcCurve:Ef,CatmullRomCurve3:$c,CubicBezierCurve:Kc,CubicBezierCurve3:Uf,EllipseCurve:Xa,LineCurve:Jc,LineCurve3:Df,QuadraticBezierCurve:Qc,QuadraticBezierCurve3:eu,SplineCurve:tu});class If extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ys[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new ys[r.type]().fromJSON(r))}return this}}class Ss extends If{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Jc(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new Qc(this.currentPoint.clone(),new fe(e,t),new fe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Kc(this.currentPoint.clone(),new fe(e,t),new fe(n,r),new fe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new tu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new Xa(e,t,n,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Rr extends Ss{constructor(e){super(e),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Ss().fromJSON(r))}return this}}function Nf(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=nu(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=kf(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=t;d<r;d+=t){const f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Er(s,o,t,a,l,c,0),o}function nu(i,e,t,n,r){let s;if(r===Kf(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Nl(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Nl(o/n|0,i[o],i[o+1],s);return s&&Wi(s,s.next)&&(Tr(s),s=s.next),s}function pi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Wi(t,t.next)||dt(t.prev,t,t.next)===0)){if(Tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Er(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Xf(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Of(i,n,r,s):Ff(i)){e.push(l.i,i.i,c.i),Tr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Bf(pi(i),e),Er(i,e,t,n,r,s,2)):o===2&&zf(i,e,t,n,r,s):Er(pi(i),e,t,n,r,s,1);break}}}function Ff(i){const e=i.prev,t=i,n=i.next;if(dt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),h=Math.min(a,l,c),d=Math.max(r,s,o),f=Math.max(a,l,c);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&ar(r,a,s,l,o,c,g.x,g.y)&&dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Of(i,e,t,n){const r=i.prev,s=i,o=i.next;if(dt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,l,c),g=Math.min(u,h,d),_=Math.max(a,l,c),m=Math.max(u,h,d),p=ma(f,g,e,t,n),b=ma(_,m,e,t,n);let S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=b;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&ar(a,u,l,h,c,d,S.x,S.y)&&dt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&ar(a,u,l,h,c,d,M.x,M.y)&&dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&ar(a,u,l,h,c,d,S.x,S.y)&&dt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&ar(a,u,l,h,c,d,M.x,M.y)&&dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Bf(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Wi(n,r)&&ru(n,t,t.next,r)&&wr(n,r)&&wr(r,n)&&(e.push(n.i,t.i,r.i),Tr(t),Tr(t.next),t=i=r),t=t.next}while(t!==i);return pi(t)}function zf(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jf(o,a)){let l=su(o,a);o=pi(o,o.next),l=pi(l,l.next),Er(o,e,t,n,r,s,0),Er(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function kf(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=nu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Yf(c))}r.sort(Hf);for(let s=0;s<r.length;s++)t=Vf(r[s],t);return t}function Hf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Vf(i,e){const t=Gf(i,e);if(!t)return e;const n=su(t,i);return pi(n,n.next),pi(t,t.next)}function Gf(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Wi(i,t))return t;do{if(Wi(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&iu(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);wr(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Wf(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Wf(i,e){return dt(i.prev,i,e.prev)<0&&dt(e.next,i,i.next)<0}function Xf(i,e,t,n){let r=i;do r.z===0&&(r.z=ma(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,qf(r)}function qf(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function ma(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function iu(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function ar(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&iu(i,e,t,n,r,s,o,a)}function jf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zf(i,e)&&(wr(i,e)&&wr(e,i)&&$f(i,e)&&(dt(i.prev,i,e.prev)||dt(i,e.prev,e))||Wi(i,e)&&dt(i.prev,i,i.next)>0&&dt(e.prev,e,e.next)>0)}function dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Wi(i,e){return i.x===e.x&&i.y===e.y}function ru(i,e,t,n){const r=Kr(dt(i,e,t)),s=Kr(dt(i,e,n)),o=Kr(dt(t,n,i)),a=Kr(dt(t,n,e));return!!(r!==s&&o!==a||r===0&&$r(i,t,e)||s===0&&$r(i,n,e)||o===0&&$r(t,i,n)||a===0&&$r(t,e,n))}function $r(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Kr(i){return i>0?1:i<0?-1:0}function Zf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ru(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wr(i,e){return dt(i.prev,i,i.next)<0?dt(i,e,i.next)>=0&&dt(i,i.prev,e)>=0:dt(i,e,i.prev)<0||dt(i,i.next,e)<0}function $f(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function su(i,e){const t=ga(i.i,i.x,i.y),n=ga(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Nl(i,e,t,n){const r=ga(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ga(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kf(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Jf{static triangulate(e,t,n=2){return Nf(e,t,n)}}class Un{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Un.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Fl(e),Ol(n,e);let o=e.length;t.forEach(Fl);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Ol(n,t[l]);const a=Jf.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Fl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ol(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ya extends Pt{constructor(e=new Rr([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new ot(r,3)),this.setAttribute("uv",new ot(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Qf;let S,M=!1,A,E,T,R;p&&(S=p.getSpacedPoints(u),M=!0,d=!1,A=p.computeFrenetFrames(u,!1),E=new N,T=new N,R=new N),d||(m=0,f=0,g=0,_=0);const v=a.extractPoints(c);let x=v.shape;const L=v.holes;if(!Un.isClockWise(x)){x=x.reverse();for(let ie=0,ne=L.length;ie<ne;ie++){const ee=L[ie];Un.isClockWise(ee)&&(L[ie]=ee.reverse())}}function U(ie){const ee=10000000000000001e-36;let Q=ie[0];for(let xe=1;xe<=ie.length;xe++){const he=xe%ie.length,_e=ie[he],ze=_e.x-Q.x,ke=_e.y-Q.y,C=ze*ze+ke*ke,y=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(Q.x),Math.abs(Q.y)),G=ee*y*y;if(C<=G){ie.splice(he,1),xe--;continue}Q=_e}}U(x),L.forEach(U);const B=L.length,z=x;for(let ie=0;ie<B;ie++){const ne=L[ie];x=x.concat(ne)}function O(ie,ne,ee){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ne,ee)}const D=x.length;function k(ie,ne,ee){let Q,xe,he;const _e=ie.x-ne.x,ze=ie.y-ne.y,ke=ee.x-ie.x,C=ee.y-ie.y,y=_e*_e+ze*ze,G=_e*C-ze*ke;if(Math.abs(G)>Number.EPSILON){const Y=Math.sqrt(y),se=Math.sqrt(ke*ke+C*C),P=ne.x-ze/Y,te=ne.y+_e/Y,$=ee.x-C/se,be=ee.y+ke/se,Re=(($-P)*C-(be-te)*ke)/(_e*C-ze*ke);Q=P+_e*Re-ie.x,xe=te+ze*Re-ie.y;const ce=Q*Q+xe*xe;if(ce<=2)return new fe(Q,xe);he=Math.sqrt(ce/2)}else{let Y=!1;_e>Number.EPSILON?ke>Number.EPSILON&&(Y=!0):_e<-Number.EPSILON?ke<-Number.EPSILON&&(Y=!0):Math.sign(ze)===Math.sign(C)&&(Y=!0),Y?(Q=-ze,xe=_e,he=Math.sqrt(y)):(Q=_e,xe=ze,he=Math.sqrt(y/2))}return new fe(Q/he,xe/he)}const K=[];for(let ie=0,ne=z.length,ee=ne-1,Q=ie+1;ie<ne;ie++,ee++,Q++)ee===ne&&(ee=0),Q===ne&&(Q=0),K[ie]=k(z[ie],z[ee],z[Q]);const oe=[];let ae,X=K.concat();for(let ie=0,ne=B;ie<ne;ie++){const ee=L[ie];ae=[];for(let Q=0,xe=ee.length,he=xe-1,_e=Q+1;Q<xe;Q++,he++,_e++)he===xe&&(he=0),_e===xe&&(_e=0),ae[Q]=k(ee[Q],ee[he],ee[_e]);oe.push(ae),X=X.concat(ae)}let le;if(m===0)le=Un.triangulateShape(z,L);else{const ie=[],ne=[];for(let ee=0;ee<m;ee++){const Q=ee/m,xe=f*Math.cos(Q*Math.PI/2),he=g*Math.sin(Q*Math.PI/2)+_;for(let _e=0,ze=z.length;_e<ze;_e++){const ke=O(z[_e],K[_e],he);ye(ke.x,ke.y,-xe),Q===0&&ie.push(ke)}for(let _e=0,ze=B;_e<ze;_e++){const ke=L[_e];ae=oe[_e];const C=[];for(let y=0,G=ke.length;y<G;y++){const Y=O(ke[y],ae[y],he);ye(Y.x,Y.y,-xe),Q===0&&C.push(Y)}Q===0&&ne.push(C)}}le=Un.triangulateShape(ie,ne)}const ue=le.length,Ee=g+_;for(let ie=0;ie<D;ie++){const ne=d?O(x[ie],X[ie],Ee):x[ie];M?(T.copy(A.normals[0]).multiplyScalar(ne.x),E.copy(A.binormals[0]).multiplyScalar(ne.y),R.copy(S[0]).add(T).add(E),ye(R.x,R.y,R.z)):ye(ne.x,ne.y,0)}for(let ie=1;ie<=u;ie++)for(let ne=0;ne<D;ne++){const ee=d?O(x[ne],X[ne],Ee):x[ne];M?(T.copy(A.normals[ie]).multiplyScalar(ee.x),E.copy(A.binormals[ie]).multiplyScalar(ee.y),R.copy(S[ie]).add(T).add(E),ye(R.x,R.y,R.z)):ye(ee.x,ee.y,h/u*ie)}for(let ie=m-1;ie>=0;ie--){const ne=ie/m,ee=f*Math.cos(ne*Math.PI/2),Q=g*Math.sin(ne*Math.PI/2)+_;for(let xe=0,he=z.length;xe<he;xe++){const _e=O(z[xe],K[xe],Q);ye(_e.x,_e.y,h+ee)}for(let xe=0,he=L.length;xe<he;xe++){const _e=L[xe];ae=oe[xe];for(let ze=0,ke=_e.length;ze<ke;ze++){const C=O(_e[ze],ae[ze],Q);M?ye(C.x,C.y+S[u-1].y,S[u-1].x+ee):ye(C.x,C.y,h+ee)}}}q(),J();function q(){const ie=r.length/3;if(d){let ne=0,ee=D*ne;for(let Q=0;Q<ue;Q++){const xe=le[Q];Me(xe[2]+ee,xe[1]+ee,xe[0]+ee)}ne=u+m*2,ee=D*ne;for(let Q=0;Q<ue;Q++){const xe=le[Q];Me(xe[0]+ee,xe[1]+ee,xe[2]+ee)}}else{for(let ne=0;ne<ue;ne++){const ee=le[ne];Me(ee[2],ee[1],ee[0])}for(let ne=0;ne<ue;ne++){const ee=le[ne];Me(ee[0]+D*u,ee[1]+D*u,ee[2]+D*u)}}n.addGroup(ie,r.length/3-ie,0)}function J(){const ie=r.length/3;let ne=0;pe(z,ne),ne+=z.length;for(let ee=0,Q=L.length;ee<Q;ee++){const xe=L[ee];pe(xe,ne),ne+=xe.length}n.addGroup(ie,r.length/3-ie,1)}function pe(ie,ne){let ee=ie.length;for(;--ee>=0;){const Q=ee;let xe=ee-1;xe<0&&(xe=ie.length-1);for(let he=0,_e=u+m*2;he<_e;he++){const ze=D*he,ke=D*(he+1),C=ne+Q+ze,y=ne+xe+ze,G=ne+xe+ke,Y=ne+Q+ke;De(C,y,G,Y)}}}function ye(ie,ne,ee){l.push(ie),l.push(ne),l.push(ee)}function Me(ie,ne,ee){qe(ie),qe(ne),qe(ee);const Q=r.length/3,xe=b.generateTopUV(n,r,Q-3,Q-2,Q-1);I(xe[0]),I(xe[1]),I(xe[2])}function De(ie,ne,ee,Q){qe(ie),qe(ne),qe(Q),qe(ne),qe(ee),qe(Q);const xe=r.length/3,he=b.generateSideWallUV(n,r,xe-6,xe-3,xe-2,xe-1);I(he[0]),I(he[1]),I(he[3]),I(he[1]),I(he[2]),I(he[3])}function qe(ie){r.push(l[ie*3+0]),r.push(l[ie*3+1]),r.push(l[ie*3+2])}function I(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ed(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ys[r.type]().fromJSON(r)),new Ya(n,e.options)}}const Qf={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new fe(s,o),new fe(a,l),new fe(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[r*3],f=e[r*3+1],g=e[r*3+2],_=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-h),new fe(d,1-g),new fe(_,1-p)]:[new fe(a,1-l),new fe(u,1-h),new fe(f,1-g),new fe(m,1-p)]}};function ed(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ps extends Pt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=je(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,h=new N,d=new fe,f=new N,g=new N,_=new N;let m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let b=0;b<=t;b++){const S=n+b*u*r,M=Math.sin(S),A=Math.cos(S);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*M,h.y=e[E].y,h.z=e[E].x*A,o.push(h.x,h.y,h.z),d.x=b/t,d.y=E/(e.length-1),a.push(d.x,d.y);const T=l[3*E+0]*M,R=l[3*E+1],v=l[3*E+0]*A;c.push(T,R,v)}}for(let b=0;b<t;b++)for(let S=0;S<e.length-1;S++){const M=S+b*e.length,A=M,E=M+e.length,T=M+e.length+1,R=M+1;s.push(A,E,R),s.push(T,R,E)}this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.points,e.segments,e.phiStart,e.phiLength)}}class Jn extends Pt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const b=p*d-o;for(let S=0;S<c;S++){const M=S*h-s;g.push(M,-b,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const S=b+c*p,M=b+c*(p+1),A=b+1+c*(p+1),E=b+1+c*p;f.push(S,M,E),f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Us extends Pt{constructor(e=new Rr([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(s,3)),this.setAttribute("uv",new ot(o,2));function c(u){const h=r.length/3,d=u.extractPoints(t);let f=d.shape;const g=d.holes;Un.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const b=g[m];Un.isClockWise(b)===!0&&(g[m]=b.reverse())}const _=Un.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const b=g[m];f=f.concat(b)}for(let m=0,p=f.length;m<p;m++){const b=f[m];r.push(b.x,b.y,0),s.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){const b=_[m],S=b[0]+h,M=b[1]+h,A=b[2]+h;n.push(S,M,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return td(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new Us(n,e.curveSegments)}}function td(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class ja extends Pt{constructor(e=new eu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,l=new N,c=new fe;let u=new N;const h=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function _(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),b(),p()}function m(S){u=e.getPointAt(S/t,u);const M=o.normals[S],A=o.binormals[S];for(let E=0;E<=r;E++){const T=E/r*Math.PI*2,R=Math.sin(T),v=-Math.cos(T);l.x=v*M.x+R*A.x,l.y=v*M.y+R*A.y,l.z=v*M.z+R*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let M=1;M<=r;M++){const A=(r+1)*(S-1)+(M-1),E=(r+1)*S+(M-1),T=(r+1)*S+M,R=(r+1)*(S-1)+M;g.push(A,E,R),g.push(E,T,R)}}function b(){for(let S=0;S<=t;S++)for(let M=0;M<=r;M++)c.x=S/t,c.y=M/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ja(new ys[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class nd extends qi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class pn extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class id extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rd extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ho={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class sd{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const ou=new sd;class Za{constructor(e){this.manager=e!==void 0?e:ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Za.DEFAULT_MATERIAL_NAME="__DEFAULT";const Pi=new WeakMap;class od extends Za{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ho.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Pi.get(o);h===void 0&&(h=[],Pi.set(o,h)),h.push({onLoad:t,onError:r})}return o}const a=Sr("img");function l(){u(),t&&t(this);const h=Pi.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}Pi.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),ho.remove(`image:${e}`);const d=Pi.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}Pi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ho.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class ad extends Za{constructor(e){super(e)}load(e,t,n,r){const s=new bt,o=new od(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class $a extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ld extends $a{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const fo=new Ze,Bl=new N,zl=new N;class au{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Bl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bl),zl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zl),t.updateMatrixWorld(),fo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const kl=new Ze,er=new N,po=new N;class cd extends au{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),er.setFromMatrixPosition(e.matrixWorld),n.position.copy(er),po.copy(n.position),po.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(po),n.updateMatrixWorld(),r.makeTranslation(-er.x,-er.y,-er.z),kl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl,n.coordinateSystem,n.reversedDepth)}}class _a extends $a{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new cd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ds extends Yc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ud extends au{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class us extends $a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new ud}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class hd extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Hl=new Ze;class Ka{constructor(e,t,n=0,r=1/0){this.ray=new Rs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hl),this}intersectObject(e,t=!0,n=[]){return va(e,this,n,t),n.sort(Vl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)va(e[r],this,n,t);return n.sort(Vl),n}}function Vl(i,e){return i.distance-e.distance}function va(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)va(s[o],e,t,!0)}}function Gl(i,e,t,n){const r=fd(n);switch(t){case Nc:return i*e;case Oc:return i*e/r.components*r.byteLength;case Ua:return i*e/r.components*r.byteLength;case Bc:return i*e*2/r.components*r.byteLength;case Da:return i*e*2/r.components*r.byteLength;case Fc:return i*e*3/r.components*r.byteLength;case en:return i*e*4/r.components*r.byteLength;case Ia:return i*e*4/r.components*r.byteLength;case os:case as:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ls:case cs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Wo:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case Go:return Math.max(i,8)*Math.max(e,8)/2;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case la:case ca:case ua:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ha:case fa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case da:case pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fd(i){switch(i){case yn:case Pc:return{byteLength:1,components:1};case _r:case Uc:case Fn:return{byteLength:2,components:1};case La:case Pa:return{byteLength:2,components:4};case Nn:case Ca:case xn:return{byteLength:4,components:1};case Dc:case Ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Aa);function lu(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function dd(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,md=`#ifdef USE_ALPHAHASH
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
#endif`,gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Md=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ad=`#ifdef USE_IRIDESCENCE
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
#endif`,Rd=`#ifdef USE_BUMPMAP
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Od=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Bd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,op=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,fp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,Ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Jp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Dm=`#define NORMAL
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
}`,Im=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Nm=`#define PHONG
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
}`,Fm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,zm=`#define TOON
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
}`,km=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hm=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Wm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:pd,alphahash_pars_fragment:md,alphamap_fragment:gd,alphamap_pars_fragment:_d,alphatest_fragment:vd,alphatest_pars_fragment:xd,aomap_fragment:Md,aomap_pars_fragment:yd,batching_pars_vertex:Sd,batching_vertex:bd,begin_vertex:Ed,beginnormal_vertex:wd,bsdfs:Td,iridescence_fragment:Ad,bumpmap_pars_fragment:Rd,clipping_planes_fragment:Cd,clipping_planes_pars_fragment:Ld,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Ud,color_fragment:Dd,color_pars_fragment:Id,color_pars_vertex:Nd,color_vertex:Fd,common:Od,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:zd,displacementmap_pars_vertex:kd,displacementmap_vertex:Hd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Gd,colorspace_fragment:Wd,colorspace_pars_fragment:Xd,envmap_fragment:qd,envmap_common_pars_fragment:Yd,envmap_pars_fragment:jd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:op,envmap_vertex:$d,fog_vertex:Kd,fog_pars_vertex:Jd,fog_fragment:Qd,fog_pars_fragment:ep,gradientmap_pars_fragment:tp,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:rp,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:lp,lights_phong_fragment:cp,lights_phong_pars_fragment:up,lights_physical_fragment:hp,lights_physical_pars_fragment:fp,lights_fragment_begin:dp,lights_fragment_maps:pp,lights_fragment_end:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:xp,map_fragment:Mp,map_pars_fragment:yp,map_particle_fragment:Sp,map_particle_pars_fragment:bp,metalnessmap_fragment:Ep,metalnessmap_pars_fragment:wp,morphinstance_vertex:Tp,morphcolor_vertex:Ap,morphnormal_vertex:Rp,morphtarget_pars_vertex:Cp,morphtarget_vertex:Lp,normal_fragment_begin:Pp,normal_fragment_maps:Up,normal_pars_fragment:Dp,normal_pars_vertex:Ip,normal_vertex:Np,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Op,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:kp,opaque_fragment:Hp,packing:Vp,premultiplied_alpha_fragment:Gp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:$p,shadowmap_vertex:Kp,shadowmask_pars_fragment:Jp,skinbase_vertex:Qp,skinning_pars_vertex:em,skinning_vertex:tm,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:rm,tonemapping_fragment:sm,tonemapping_pars_fragment:om,transmission_fragment:am,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:um,uv_vertex:hm,worldpos_vertex:fm,background_vert:dm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:_m,cube_frag:vm,depth_vert:xm,depth_frag:Mm,distanceRGBA_vert:ym,distanceRGBA_frag:Sm,equirect_vert:bm,equirect_frag:Em,linedashed_vert:wm,linedashed_frag:Tm,meshbasic_vert:Am,meshbasic_frag:Rm,meshlambert_vert:Cm,meshlambert_frag:Lm,meshmatcap_vert:Pm,meshmatcap_frag:Um,meshnormal_vert:Dm,meshnormal_frag:Im,meshphong_vert:Nm,meshphong_frag:Fm,meshphysical_vert:Om,meshphysical_frag:Bm,meshtoon_vert:zm,meshtoon_frag:km,points_vert:Hm,points_frag:Vm,shadow_vert:Gm,shadow_frag:Wm,sprite_vert:Xm,sprite_frag:qm},we={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},vn={basic:{uniforms:It([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:It([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:It([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:It([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:It([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:It([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:It([we.points,we.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:It([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:It([we.common,we.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:It([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:It([we.sprite,we.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:It([we.common,we.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:It([we.lights,we.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};vn.physical={uniforms:It([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Jr={r:0,b:0,g:0},si=new dn,Ym=new Ze;function jm(i,e,t,n,r,s,o){const a=new $e(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function _(S){let M=!1;const A=g(S);A===null?p(a,l):A&&A.isColor&&(p(A,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,M){const A=g(M);A&&(A.isCubeTexture||A.mapping===As)?(u===void 0&&(u=new _t(new Kn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Gi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),si.copy(M.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(si)),u.material.toneMapped=Qe.getTransfer(A.colorSpace)!==rt,(h!==A||d!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new _t(new Jn(2,2),new nn({name:"BackgroundMaterial",uniforms:Gi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(A.colorSpace)!==rt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,M){S.getRGB(Jr,qc(i)),n.buffers.color.setClear(Jr.r,Jr.g,Jr.b,M,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:_,addToRenderList:m,dispose:b}}function Zm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(x,L,F,U,B){let z=!1;const O=h(U,F,L);s!==O&&(s=O,c(s.object)),z=f(x,U,F,B),z&&g(x,U,F,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(x,L,F,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,L,F){const U=F.wireframe===!0;let B=n[x.id];B===void 0&&(B={},n[x.id]=B);let z=B[L.id];z===void 0&&(z={},B[L.id]=z);let O=z[U];return O===void 0&&(O=d(l()),z[U]=O),O}function d(x){const L=[],F=[],U=[];for(let B=0;B<t;B++)L[B]=0,F[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:U,object:x,attributes:{},index:null}}function f(x,L,F,U){const B=s.attributes,z=L.attributes;let O=0;const D=F.getAttributes();for(const k in D)if(D[k].location>=0){const oe=B[k];let ae=z[k];if(ae===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(ae=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(ae=x.instanceColor)),oe===void 0||oe.attribute!==ae||ae&&oe.data!==ae.data)return!0;O++}return s.attributesNum!==O||s.index!==U}function g(x,L,F,U){const B={},z=L.attributes;let O=0;const D=F.getAttributes();for(const k in D)if(D[k].location>=0){let oe=z[k];oe===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor));const ae={};ae.attribute=oe,oe&&oe.data&&(ae.data=oe.data),B[k]=ae,O++}s.attributes=B,s.attributesNum=O,s.index=U}function _(){const x=s.newAttributes;for(let L=0,F=x.length;L<F;L++)x[L]=0}function m(x){p(x,0)}function p(x,L){const F=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;F[x]=1,U[x]===0&&(i.enableVertexAttribArray(x),U[x]=1),B[x]!==L&&(i.vertexAttribDivisor(x,L),B[x]=L)}function b(){const x=s.newAttributes,L=s.enabledAttributes;for(let F=0,U=L.length;F<U;F++)L[F]!==x[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function S(x,L,F,U,B,z,O){O===!0?i.vertexAttribIPointer(x,L,F,B,z):i.vertexAttribPointer(x,L,F,U,B,z)}function M(x,L,F,U){_();const B=U.attributes,z=F.getAttributes(),O=L.defaultAttributeValues;for(const D in z){const k=z[D];if(k.location>=0){let K=B[D];if(K===void 0&&(D==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),D==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),K!==void 0){const oe=K.normalized,ae=K.itemSize,X=e.get(K);if(X===void 0)continue;const le=X.buffer,ue=X.type,Ee=X.bytesPerElement,q=ue===i.INT||ue===i.UNSIGNED_INT||K.gpuType===Ca;if(K.isInterleavedBufferAttribute){const J=K.data,pe=J.stride,ye=K.offset;if(J.isInstancedInterleavedBuffer){for(let Me=0;Me<k.locationSize;Me++)p(k.location+Me,J.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Me=0;Me<k.locationSize;Me++)m(k.location+Me);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Me=0;Me<k.locationSize;Me++)S(k.location+Me,ae/k.locationSize,ue,oe,pe*Ee,(ye+ae/k.locationSize*Me)*Ee,q)}else{if(K.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)p(k.location+J,K.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let J=0;J<k.locationSize;J++)m(k.location+J);i.bindBuffer(i.ARRAY_BUFFER,le);for(let J=0;J<k.locationSize;J++)S(k.location+J,ae/k.locationSize,ue,oe,ae*Ee,ae/k.locationSize*J*Ee,q)}}else if(O!==void 0){const oe=O[D];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(k.location,oe);break;case 3:i.vertexAttrib3fv(k.location,oe);break;case 4:i.vertexAttrib4fv(k.location,oe);break;default:i.vertexAttrib1fv(k.location,oe)}}}}b()}function A(){R();for(const x in n){const L=n[x];for(const F in L){const U=L[F];for(const B in U)u(U[B].object),delete U[B];delete L[F]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;const L=n[x.id];for(const F in L){const U=L[F];for(const B in U)u(U[B].object),delete U[B];delete L[F]}delete n[x.id]}function T(x){for(const L in n){const F=n[L];if(F[x.id]===void 0)continue;const U=F[x.id];for(const B in U)u(U[B].object),delete U[B];delete F[x.id]}}function R(){v(),o=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function $m(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Km(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==en&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==yn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==xn&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:A,maxSamples:E}}function Jm(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Wn,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const b=s?0:n,S=b*4;let M=p.clippingState||null;l.value=M,M=u(g,d,S,f);for(let A=0;A!==S;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==_;++S,M+=4)o.copy(h[S]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Qm(i){let e=new WeakMap;function t(o,a){return a===vs?o.mapping=ki:a===zo&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===vs||a===zo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vf(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Ni=4,Wl=[.125,.215,.35,.446,.526,.582],hi=20,mo=new Ds,Xl=new $e;let go=null,_o=0,vo=0,xo=!1;const ci=(1+Math.sqrt(5))/2,Ui=1/ci,ql=[new N(-ci,Ui,0),new N(ci,Ui,0),new N(-Ui,0,ci),new N(Ui,0,ci),new N(0,ci,-Ui),new N(0,ci,Ui),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],e0=new N;class Yl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=e0}=s;go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(go,_o,vo),this._renderer.xr.enabled=xo,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===Hi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:Fn,format:en,colorSpace:Vi,depthBuffer:!1},r=jl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t0(s)),this._blurMaterial=n0(s,e,t)}return r}_compileMaterial(e){const t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,mo)}_sceneToCubeUV(e,t,n,r,s){const l=new zt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Xl),h.toneMapping=Zn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new za({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),m=new _t(new Kn,_);let p=!1;const b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,p=!0):(_.color.copy(Xl),p=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[S],s.y,s.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[S]));const A=this._cubeSize;Qr(r,M*A,S>2?A:0,A,A),h.setRenderTarget(r),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ki||e.mapping===Hi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=$l()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Qr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,mo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ql[(r-s-1)%ql.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new _t(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*hi-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):hi;m>hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hi}`);const p=[];let b=0;for(let T=0;T<hi;++T){const R=T/_,v=Math.exp(-R*R/2);p.push(v),T===0?b+=v:T<m&&(b+=2*v)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const M=this._sizeLods[r],A=3*M*(r>S-Ni?r-S+Ni:0),E=4*(this._cubeSize-M);Qr(t,A,E,3*M,2*M),l.setRenderTarget(t),l.render(h,mo)}}function t0(i){const e=[],t=[],n=[];let r=i;const s=i-Ni+1+Wl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Ni?l=Wl[o-i+Ni-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let E=0;E<f;E++){const T=E%3*2/3-1,R=E>2?0:-1,v=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];b.set(v,_*g*E),S.set(d,m*g*E);const x=[E,E,E,E,E,E];M.set(x,p*g*E)}const A=new Pt;A.setAttribute("position",new Yt(b,_)),A.setAttribute("uv",new Yt(S,m)),A.setAttribute("faceIndex",new Yt(M,p)),e.push(A),r>Ni&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jl(i,e,t){const n=new hn(i,e,t);return n.texture.mapping=As,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function n0(i,e,t){const n=new Float32Array(hi),r=new N(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Zl(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function $l(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Ja(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function i0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===vs||l===zo,u=l===ki||l===Hi;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Yl(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new Yl(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function r0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function s0(i,e,t,n){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let S=0,M=b.length;S<M;S+=3){const A=b[S+0],E=b[S+1],T=b[S+2];d.push(A,E,E,T,T,A)}}else if(g!==void 0){const b=g.array;_=g.version;for(let S=0,M=b.length/3-1;S<M;S+=3){const A=S+0,E=S+1,T=S+2;d.push(A,E,E,T,T,A)}}else return;const m=new(Hc(d)?Xc:Wc)(d,1);m.version=_;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function o0(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function a0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function l0(i,e,t){const n=new WeakMap,r=new nt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let v=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*A*4*h),T=new Vc(E,M,A,h);T.type=xn,T.needsUpdate=!0;const R=S*4;for(let x=0;x<h;x++){const L=m[x],F=p[x],U=b[x],B=M*A*4*x;for(let z=0;z<L.count;z++){const O=z*R;f===!0&&(r.fromBufferAttribute(L,z),E[B+O+0]=r.x,E[B+O+1]=r.y,E[B+O+2]=r.z,E[B+O+3]=0),g===!0&&(r.fromBufferAttribute(F,z),E[B+O+4]=r.x,E[B+O+5]=r.y,E[B+O+6]=r.z,E[B+O+7]=0),_===!0&&(r.fromBufferAttribute(U,z),E[B+O+8]=r.x,E[B+O+9]=r.y,E[B+O+10]=r.z,E[B+O+11]=U.itemSize===4?r.w:1)}}d={count:h,texture:T,size:new fe(M,A)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function c0(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const cu=new bt,Kl=new Ls(1,1),uu=new Vc,hu=new ef,fu=new jc,Jl=[],Ql=[],ec=new Float32Array(16),tc=new Float32Array(9),nc=new Float32Array(4);function Yi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Jl[r];if(s===void 0&&(s=new Float32Array(r),Jl[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Is(i,e){let t=Ql[e];t===void 0&&(t=new Int32Array(e),Ql[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function u0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function h0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function f0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function d0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function p0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;nc.set(n),i.uniformMatrix2fv(this.addr,!1,nc),yt(t,n)}}function m0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;tc.set(n),i.uniformMatrix3fv(this.addr,!1,tc),yt(t,n)}}function g0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;ec.set(n),i.uniformMatrix4fv(this.addr,!1,ec),yt(t,n)}}function _0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function x0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function M0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function y0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function b0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function E0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function w0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=kc,s=Kl):s=cu,t.setTexture2D(e||s,r)}function T0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||hu,r)}function A0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||fu,r)}function R0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||uu,r)}function C0(i){switch(i){case 5126:return u0;case 35664:return h0;case 35665:return f0;case 35666:return d0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return _0;case 35667:case 35671:return v0;case 35668:case 35672:return x0;case 35669:case 35673:return M0;case 5125:return y0;case 36294:return S0;case 36295:return b0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return R0}}function L0(i,e){i.uniform1fv(this.addr,e)}function P0(i,e){const t=Yi(e,this.size,2);i.uniform2fv(this.addr,t)}function U0(i,e){const t=Yi(e,this.size,3);i.uniform3fv(this.addr,t)}function D0(i,e){const t=Yi(e,this.size,4);i.uniform4fv(this.addr,t)}function I0(i,e){const t=Yi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function N0(i,e){const t=Yi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function F0(i,e){const t=Yi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function O0(i,e){i.uniform1iv(this.addr,e)}function B0(i,e){i.uniform2iv(this.addr,e)}function z0(i,e){i.uniform3iv(this.addr,e)}function k0(i,e){i.uniform4iv(this.addr,e)}function H0(i,e){i.uniform1uiv(this.addr,e)}function V0(i,e){i.uniform2uiv(this.addr,e)}function G0(i,e){i.uniform3uiv(this.addr,e)}function W0(i,e){i.uniform4uiv(this.addr,e)}function X0(i,e,t){const n=this.cache,r=e.length,s=Is(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||cu,s[o])}function q0(i,e,t){const n=this.cache,r=e.length,s=Is(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||hu,s[o])}function Y0(i,e,t){const n=this.cache,r=e.length,s=Is(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||fu,s[o])}function j0(i,e,t){const n=this.cache,r=e.length,s=Is(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||uu,s[o])}function Z0(i){switch(i){case 5126:return L0;case 35664:return P0;case 35665:return U0;case 35666:return D0;case 35674:return I0;case 35675:return N0;case 35676:return F0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return z0;case 35669:case 35673:return k0;case 5125:return H0;case 36294:return V0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return j0}}class $0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C0(t.type)}}class K0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z0(t.type)}}class J0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Mo=/(\w+)(\])?(\[|\.)?/g;function ic(i,e){i.seq.push(e),i.map[e.id]=e}function Q0(i,e,t){const n=i.name,r=n.length;for(Mo.lastIndex=0;;){const s=Mo.exec(n),o=Mo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ic(t,c===void 0?new $0(a,i,e):new K0(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new J0(a),ic(t,h)),t=h}}}class hs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Q0(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function rc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const eg=37297;let tg=0;function ng(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const sc=new Xe;function ig(i){Qe._getMatrix(sc,Qe.workingColorSpace,i);const e=`mat3( ${sc.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case xs:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function oc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+ng(i.getShaderSource(e),a)}else return s}function rg(i,e){const t=ig(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sg(i,e){let t;switch(e){case dh:t="Linear";break;case ph:t="Reinhard";break;case mh:t="Cineon";break;case gh:t="ACESFilmic";break;case vh:t="AgX";break;case xh:t="Neutral";break;case _h:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const es=new N;function og(){Qe.getLuminanceCoefficients(es);const i=es.x.toFixed(4),e=es.y.toFixed(4),t=es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function lg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function lr(i){return i!==""}function ac(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function xa(i){return i.replace(ug,fg)}const hg=new Map;function fg(i,e){let t=Ye[e];if(t===void 0){const n=hg.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xa(t)}const dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(i){return i.replace(dg,pg)}function pg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function uc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function mg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ra?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===qu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(e="SHADOWMAP_TYPE_VSM"),e}function gg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ki:case Hi:e="ENVMAP_TYPE_CUBE";break;case As:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _g(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hi&&(e="ENVMAP_MODE_REFRACTION"),e}function vg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cc:e="ENVMAP_BLENDING_MULTIPLY";break;case hh:e="ENVMAP_BLENDING_MIX";break;case fh:e="ENVMAP_BLENDING_ADD";break}return e}function xg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Mg(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=mg(t),c=gg(t),u=_g(t),h=vg(t),d=xg(t),f=ag(t),g=lg(s),_=r.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lr).join(`
`),p.length>0&&(p+=`
`)):(m=[uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),p=[uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Zn?sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,rg("linearToOutputTexel",t.outputColorSpace),og(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lr).join(`
`)),o=xa(o),o=ac(o,t),o=lc(o,t),a=xa(a),a=ac(a,t),a=lc(a,t),o=cc(o),a=cc(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=b+m+o,M=b+p+a,A=rc(r,r.VERTEX_SHADER,S),E=rc(r,r.FRAGMENT_SHADER,M);r.attachShader(_,A),r.attachShader(_,E),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(L){if(i.debug.checkShaderErrors){const F=r.getProgramInfoLog(_)||"",U=r.getShaderInfoLog(A)||"",B=r.getShaderInfoLog(E)||"",z=F.trim(),O=U.trim(),D=B.trim();let k=!0,K=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,E);else{const oe=oc(r,A,"vertex"),ae=oc(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+oe+`
`+ae)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||D==="")&&(K=!1);K&&(L.diagnostics={runnable:k,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:D,prefix:p}})}r.deleteShader(A),r.deleteShader(E),R=new hs(r,_),v=cg(r,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,eg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}let yg=0;class Sg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new bg(e),t.set(e,n)),n}}class bg{constructor(e){this.id=yg++,this.code=e,this.usedTimes=0}}function Eg(i,e,t,n,r,s,o){const a=new Ba,l=new Sg,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,x,L,F,U){const B=F.fog,z=U.geometry,O=v.isMeshStandardMaterial?F.environment:null,D=(v.isMeshStandardMaterial?t:e).get(v.envMap||O),k=D&&D.mapping===As?D.image.height:null,K=g[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));const oe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=oe!==void 0?oe.length:0;let X=0;z.morphAttributes.position!==void 0&&(X=1),z.morphAttributes.normal!==void 0&&(X=2),z.morphAttributes.color!==void 0&&(X=3);let le,ue,Ee,q;if(K){const et=vn[K];le=et.vertexShader,ue=et.fragmentShader}else le=v.vertexShader,ue=v.fragmentShader,l.update(v),Ee=l.getVertexShaderID(v),q=l.getFragmentShaderID(v);const J=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),ye=U.isInstancedMesh===!0,Me=U.isBatchedMesh===!0,De=!!v.map,qe=!!v.matcap,I=!!D,ie=!!v.aoMap,ne=!!v.lightMap,ee=!!v.bumpMap,Q=!!v.normalMap,xe=!!v.displacementMap,he=!!v.emissiveMap,_e=!!v.metalnessMap,ze=!!v.roughnessMap,ke=v.anisotropy>0,C=v.clearcoat>0,y=v.dispersion>0,G=v.iridescence>0,Y=v.sheen>0,se=v.transmission>0,P=ke&&!!v.anisotropyMap,te=C&&!!v.clearcoatMap,$=C&&!!v.clearcoatNormalMap,be=C&&!!v.clearcoatRoughnessMap,Re=G&&!!v.iridescenceMap,ce=G&&!!v.iridescenceThicknessMap,Se=Y&&!!v.sheenColorMap,Fe=Y&&!!v.sheenRoughnessMap,Ie=!!v.specularMap,Te=!!v.specularColorMap,Ge=!!v.specularIntensityMap,H=se&&!!v.transmissionMap,me=se&&!!v.thicknessMap,ve=!!v.gradientMap,Ce=!!v.alphaMap,de=v.alphaTest>0,re=!!v.alphaHash,Ne=!!v.extensions;let We=Zn;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(We=i.toneMapping);const at={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:le,fragmentShader:ue,defines:v.defines,customVertexShaderID:Ee,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Me,batchingColor:Me&&U._colorsTexture!==null,instancing:ye,instancingColor:ye&&U.instanceColor!==null,instancingMorph:ye&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Vi,alphaToCoverage:!!v.alphaToCoverage,map:De,matcap:qe,envMap:I,envMapMode:I&&D.mapping,envMapCubeUVHeight:k,aoMap:ie,lightMap:ne,bumpMap:ee,normalMap:Q,displacementMap:d&&xe,emissiveMap:he,normalMapObjectSpace:Q&&v.normalMapType===bh,normalMapTangentSpace:Q&&v.normalMapType===zc,metalnessMap:_e,roughnessMap:ze,anisotropy:ke,anisotropyMap:P,clearcoat:C,clearcoatMap:te,clearcoatNormalMap:$,clearcoatRoughnessMap:be,dispersion:y,iridescence:G,iridescenceMap:Re,iridescenceThicknessMap:ce,sheen:Y,sheenColorMap:Se,sheenRoughnessMap:Fe,specularMap:Ie,specularColorMap:Te,specularIntensityMap:Ge,transmission:se,transmissionMap:H,thicknessMap:me,gradientMap:ve,opaque:v.transparent===!1&&v.blending===Fi&&v.alphaToCoverage===!1,alphaMap:Ce,alphaTest:de,alphaHash:re,combine:v.combine,mapUv:De&&_(v.map.channel),aoMapUv:ie&&_(v.aoMap.channel),lightMapUv:ne&&_(v.lightMap.channel),bumpMapUv:ee&&_(v.bumpMap.channel),normalMapUv:Q&&_(v.normalMap.channel),displacementMapUv:xe&&_(v.displacementMap.channel),emissiveMapUv:he&&_(v.emissiveMap.channel),metalnessMapUv:_e&&_(v.metalnessMap.channel),roughnessMapUv:ze&&_(v.roughnessMap.channel),anisotropyMapUv:P&&_(v.anisotropyMap.channel),clearcoatMapUv:te&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:$&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(v.sheenRoughnessMap.channel),specularMapUv:Ie&&_(v.specularMap.channel),specularColorMapUv:Te&&_(v.specularColorMap.channel),specularIntensityMapUv:Ge&&_(v.specularIntensityMap.channel),transmissionMapUv:H&&_(v.transmissionMap.channel),thicknessMapUv:me&&_(v.thicknessMap.channel),alphaMapUv:Ce&&_(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Q||ke),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(De||Ce),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:X,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:De&&v.map.isVideoTexture===!0&&Qe.getTransfer(v.map.colorSpace)===rt,decodeVideoTextureEmissive:he&&v.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(v.emissiveMap.colorSpace)===rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pn,flipSided:v.side===kt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ne&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&v.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function p(v){const x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)x.push(L),x.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(b(x,v),S(x,v),x.push(i.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function b(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function S(v,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){const x=g[v.type];let L;if(x){const F=vn[x];L=pf.clone(F.uniforms)}else L=v.uniforms;return L}function A(v,x){let L;for(let F=0,U=u.length;F<U;F++){const B=u[F];if(B.cacheKey===x){L=B,++L.usedTimes;break}}return L===void 0&&(L=new Mg(i,x,v,s),u.push(L)),L}function E(v){if(--v.usedTimes===0){const x=u.indexOf(v);u[x]=u[u.length-1],u.pop(),v.destroy()}}function T(v){l.remove(v)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:u,dispose:R}}function wg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Tg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function hc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Tg),n.length>1&&n.sort(d||hc),r.length>1&&r.sort(d||hc)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Ag(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new fc,i.set(n,[o])):r>=s.length?(o=new fc,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new $e};break;case"SpotLight":t={position:new N,direction:new N,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Cg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Lg=0;function Pg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ug(i){const e=new Rg,t=Cg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const r=new N,s=new Ze,o=new Ze;function a(c){let u=0,h=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,S=0,M=0,A=0,E=0,T=0;c.sort(Pg);for(let v=0,x=c.length;v<x;v++){const L=c[v],F=L.color,U=L.intensity,B=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*U,h+=F.g*U,d+=F.b*U;else if(L.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(L.sh.coefficients[O],U);T++}else if(L.isDirectionalLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const D=L.shadow,k=t.get(L);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=L.shadow.matrix,b++}n.directional[f]=O,f++}else if(L.isSpotLight){const O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(F).multiplyScalar(U),O.distance=B,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,n.spot[_]=O;const D=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,D.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[_]=D.matrix,L.castShadow){const k=t.get(L);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=z,M++}_++}else if(L.isRectAreaLight){const O=e.get(L);O.color.copy(F).multiplyScalar(U),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=O,m++}else if(L.isPointLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){const D=L.shadow,k=t.get(L);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,k.shadowCameraNear=D.camera.near,k.shadowCameraFar=D.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=O,g++}else if(L.isHemisphereLight){const O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(U),O.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==S||R.numSpotShadows!==M||R.numSpotMaps!==A||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=S,R.numSpotShadows=M,R.numSpotMaps=A,R.numLightProbes=T,n.version=Lg++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const S=c[p];if(S.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),h++}else if(S.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function dc(i){const e=new Ug(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Dg(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new dc(i),e.set(r,[a])):s>=o.length?(a=new dc(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fg(i,e,t){let n=new Ga;const r=new fe,s=new fe,o=new nt,a=new id({depthPacking:Sh}),l=new rd,c={},u=t.maxTextureSize,h={[$n]:kt,[kt]:$n,[Pn]:Pn},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Ig,fragmentShader:Ng}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Pt;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new _t(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let p=this.type;this.render=function(E,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const v=i.getRenderTarget(),x=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(jn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=p!==Ln&&this.type===Ln,B=p===Ln&&this.type!==Ln;for(let z=0,O=E.length;z<O;z++){const D=E[z],k=D.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const K=k.getFrameExtents();if(r.multiply(K),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/K.x),r.x=s.x*K.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/K.y),r.y=s.y*K.y,k.mapSize.y=s.y)),k.map===null||U===!0||B===!0){const ae=this.type!==Ln?{minFilter:qt,magFilter:qt}:{};k.map!==null&&k.map.dispose(),k.map=new hn(r.x,r.y,ae),k.map.texture.name=D.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const oe=k.getViewportCount();for(let ae=0;ae<oe;ae++){const X=k.getViewport(ae);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),F.viewport(o),k.updateMatrices(D,ae),n=k.getFrustum(),M(T,R,k.camera,D,this.type)}k.isPointLightShadow!==!0&&this.type===Ln&&b(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,x,L)};function b(E,T){const R=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new hn(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,R,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,R,f,_,null)}function S(E,T,R,v){let x=null;const L=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)x=L;else if(x=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const F=x.uuid,U=T.uuid;let B=c[F];B===void 0&&(B={},c[F]=B);let z=B[U];z===void 0&&(z=x.clone(),B[U]=z,T.addEventListener("dispose",A)),x=z}if(x.visible=T.visible,x.wireframe=T.wireframe,v===Ln?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:h[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=i.properties.get(x);F.light=R}return x}function M(E,T,R,v,x){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Ln)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const U=e.update(E),B=E.material;if(Array.isArray(B)){const z=U.groups;for(let O=0,D=z.length;O<D;O++){const k=z[O],K=B[k.materialIndex];if(K&&K.visible){const oe=S(E,K,v,x);E.onBeforeShadow(i,E,T,R,U,oe,k),i.renderBufferDirect(R,null,U,oe,E,k),E.onAfterShadow(i,E,T,R,U,oe,k)}}}else if(B.visible){const z=S(E,B,v,x);E.onBeforeShadow(i,E,T,R,U,z,null),i.renderBufferDirect(R,null,U,z,E,null),E.onAfterShadow(i,E,T,R,U,z,null)}}const F=E.children;for(let U=0,B=F.length;U<B;U++)M(F[U],T,R,v,x)}function A(E){E.target.removeEventListener("dispose",A);for(const R in c){const v=c[R],x=E.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}const Og={[Uo]:Do,[Io]:Oo,[No]:Bo,[zi]:Fo,[Do]:Uo,[Oo]:Io,[Bo]:No,[Fo]:zi};function Bg(i,e){function t(){let H=!1;const me=new nt;let ve=null;const Ce=new nt(0,0,0,0);return{setMask:function(de){ve!==de&&!H&&(i.colorMask(de,de,de,de),ve=de)},setLocked:function(de){H=de},setClear:function(de,re,Ne,We,at){at===!0&&(de*=We,re*=We,Ne*=We),me.set(de,re,Ne,We),Ce.equals(me)===!1&&(i.clearColor(de,re,Ne,We),Ce.copy(me))},reset:function(){H=!1,ve=null,Ce.set(-1,0,0,0)}}}function n(){let H=!1,me=!1,ve=null,Ce=null,de=null;return{setReversed:function(re){if(me!==re){const Ne=e.get("EXT_clip_control");re?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),me=re;const We=de;de=null,this.setClear(We)}},getReversed:function(){return me},setTest:function(re){re?J(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(re){ve!==re&&!H&&(i.depthMask(re),ve=re)},setFunc:function(re){if(me&&(re=Og[re]),Ce!==re){switch(re){case Uo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=re}},setLocked:function(re){H=re},setClear:function(re){de!==re&&(me&&(re=1-re),i.clearDepth(re),de=re)},reset:function(){H=!1,ve=null,Ce=null,de=null,me=!1}}}function r(){let H=!1,me=null,ve=null,Ce=null,de=null,re=null,Ne=null,We=null,at=null;return{setTest:function(et){H||(et?J(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(et){me!==et&&!H&&(i.stencilMask(et),me=et)},setFunc:function(et,En,mn){(ve!==et||Ce!==En||de!==mn)&&(i.stencilFunc(et,En,mn),ve=et,Ce=En,de=mn)},setOp:function(et,En,mn){(re!==et||Ne!==En||We!==mn)&&(i.stencilOp(et,En,mn),re=et,Ne=En,We=mn)},setLocked:function(et){H=et},setClear:function(et){at!==et&&(i.clearStencil(et),at=et)},reset:function(){H=!1,me=null,ve=null,Ce=null,de=null,re=null,Ne=null,We=null,at=null}}}const s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,S=null,M=null,A=null,E=null,T=new $e(0,0,0),R=0,v=!1,x=null,L=null,F=null,U=null,B=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,D=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=D>=1):k.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=D>=2);let K=null,oe={};const ae=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),le=new nt().fromArray(ae),ue=new nt().fromArray(X);function Ee(H,me,ve,Ce){const de=new Uint8Array(4),re=i.createTexture();i.bindTexture(H,re),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<ve;Ne++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(me+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return re}const q={};q[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(zi),ee(!1),Q(cl),J(i.CULL_FACE),ie(jn);function J(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function pe(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function ye(H,me){return h[H]!==me?(i.bindFramebuffer(H,me),h[H]=me,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=me),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Me(H,me){let ve=f,Ce=!1;if(H){ve=d.get(me),ve===void 0&&(ve=[],d.set(me,ve));const de=H.textures;if(ve.length!==de.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Ne=de.length;re<Ne;re++)ve[re]=i.COLOR_ATTACHMENT0+re;ve.length=de.length,Ce=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(ve)}function De(H){return g!==H?(i.useProgram(H),g=H,!0):!1}const qe={[ui]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};qe[$u]=i.MIN,qe[Ku]=i.MAX;const I={[Ju]:i.ZERO,[Qu]:i.ONE,[eh]:i.SRC_COLOR,[Lo]:i.SRC_ALPHA,[oh]:i.SRC_ALPHA_SATURATE,[rh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[Po]:i.ONE_MINUS_SRC_ALPHA,[sh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[uh]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(H,me,ve,Ce,de,re,Ne,We,at,et){if(H===jn){_===!0&&(pe(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),H!==Yu){if(H!==m||et!==v){if((p!==ui||M!==ui)&&(i.blendEquation(i.FUNC_ADD),p=ui,M=ui),et)switch(H){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,S=null,A=null,E=null,T.set(0,0,0),R=0,m=H,v=et}return}de=de||me,re=re||ve,Ne=Ne||Ce,(me!==p||de!==M)&&(i.blendEquationSeparate(qe[me],qe[de]),p=me,M=de),(ve!==b||Ce!==S||re!==A||Ne!==E)&&(i.blendFuncSeparate(I[ve],I[Ce],I[re],I[Ne]),b=ve,S=Ce,A=re,E=Ne),(We.equals(T)===!1||at!==R)&&(i.blendColor(We.r,We.g,We.b,at),T.copy(We),R=at),m=H,v=!1}function ne(H,me){H.side===Pn?pe(i.CULL_FACE):J(i.CULL_FACE);let ve=H.side===kt;me&&(ve=!ve),ee(ve),H.blending===Fi&&H.transparent===!1?ie(jn):ie(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);const Ce=H.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),he(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(H){x!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),x=H)}function Q(H){H!==Wu?(J(i.CULL_FACE),H!==L&&(H===cl?i.cullFace(i.BACK):H===Xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),L=H}function xe(H){H!==F&&(O&&i.lineWidth(H),F=H)}function he(H,me,ve){H?(J(i.POLYGON_OFFSET_FILL),(U!==me||B!==ve)&&(i.polygonOffset(me,ve),U=me,B=ve)):pe(i.POLYGON_OFFSET_FILL)}function _e(H){H?J(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function ze(H){H===void 0&&(H=i.TEXTURE0+z-1),K!==H&&(i.activeTexture(H),K=H)}function ke(H,me,ve){ve===void 0&&(K===null?ve=i.TEXTURE0+z-1:ve=K);let Ce=oe[ve];Ce===void 0&&(Ce={type:void 0,texture:void 0},oe[ve]=Ce),(Ce.type!==H||Ce.texture!==me)&&(K!==ve&&(i.activeTexture(ve),K=ve),i.bindTexture(H,me||q[H]),Ce.type=H,Ce.texture=me)}function C(){const H=oe[K];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function P(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(H){le.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),le.copy(H))}function Fe(H){ue.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ue.copy(H))}function Ie(H,me){let ve=c.get(me);ve===void 0&&(ve=new WeakMap,c.set(me,ve));let Ce=ve.get(H);Ce===void 0&&(Ce=i.getUniformBlockIndex(me,H.name),ve.set(H,Ce))}function Te(H,me){const Ce=c.get(me).get(H);l.get(me)!==Ce&&(i.uniformBlockBinding(me,Ce,H.__bindingPointIndex),l.set(me,Ce))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},K=null,oe={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,S=null,M=null,A=null,E=null,T=new $e(0,0,0),R=0,v=!1,x=null,L=null,F=null,U=null,B=null,le.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:pe,bindFramebuffer:ye,drawBuffers:Me,useProgram:De,setBlending:ie,setMaterial:ne,setFlipSided:ee,setCullFace:Q,setLineWidth:xe,setPolygonOffset:he,setScissorTest:_e,activeTexture:ze,bindTexture:ke,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:G,texImage2D:Re,texImage3D:ce,updateUBOMapping:Ie,uniformBlockBinding:Te,texStorage2D:$,texStorage3D:be,texSubImage2D:Y,texSubImage3D:se,compressedTexSubImage2D:P,compressedTexSubImage3D:te,scissor:Se,viewport:Fe,reset:Ge}}function zg(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return f?new OffscreenCanvas(C,y):Sr("canvas")}function _(C,y,G){let Y=1;const se=ke(C);if((se.width>G||se.height>G)&&(Y=G/Math.max(se.width,se.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const P=Math.floor(Y*se.width),te=Math.floor(Y*se.height);h===void 0&&(h=g(P,te));const $=y?g(P,te):h;return $.width=P,$.height=te,$.getContext("2d").drawImage(C,0,0,P,te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+P+"x"+te+")."),$}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,y,G,Y,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let P=y;if(y===i.RED&&(G===i.FLOAT&&(P=i.R32F),G===i.HALF_FLOAT&&(P=i.R16F),G===i.UNSIGNED_BYTE&&(P=i.R8)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(P=i.R8UI),G===i.UNSIGNED_SHORT&&(P=i.R16UI),G===i.UNSIGNED_INT&&(P=i.R32UI),G===i.BYTE&&(P=i.R8I),G===i.SHORT&&(P=i.R16I),G===i.INT&&(P=i.R32I)),y===i.RG&&(G===i.FLOAT&&(P=i.RG32F),G===i.HALF_FLOAT&&(P=i.RG16F),G===i.UNSIGNED_BYTE&&(P=i.RG8)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(P=i.RG8UI),G===i.UNSIGNED_SHORT&&(P=i.RG16UI),G===i.UNSIGNED_INT&&(P=i.RG32UI),G===i.BYTE&&(P=i.RG8I),G===i.SHORT&&(P=i.RG16I),G===i.INT&&(P=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(P=i.RGB8UI),G===i.UNSIGNED_SHORT&&(P=i.RGB16UI),G===i.UNSIGNED_INT&&(P=i.RGB32UI),G===i.BYTE&&(P=i.RGB8I),G===i.SHORT&&(P=i.RGB16I),G===i.INT&&(P=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(P=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(P=i.RGBA16UI),G===i.UNSIGNED_INT&&(P=i.RGBA32UI),G===i.BYTE&&(P=i.RGBA8I),G===i.SHORT&&(P=i.RGBA16I),G===i.INT&&(P=i.RGBA32I)),y===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(P=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(P=i.R11F_G11F_B10F)),y===i.RGBA){const te=se?xs:Qe.getTransfer(Y);G===i.FLOAT&&(P=i.RGBA32F),G===i.HALF_FLOAT&&(P=i.RGBA16F),G===i.UNSIGNED_BYTE&&(P=te===rt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(P=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(P=i.RGB5_A1)}return(P===i.R16F||P===i.R32F||P===i.RG16F||P===i.RG32F||P===i.RGBA16F||P===i.RGBA32F)&&e.get("EXT_color_buffer_float"),P}function M(C,y){let G;return C?y===null||y===Nn||y===vr?G=i.DEPTH24_STENCIL8:y===xn?G=i.DEPTH32F_STENCIL8:y===_r&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Nn||y===vr?G=i.DEPTH_COMPONENT24:y===xn?G=i.DEPTH_COMPONENT32F:y===_r&&(G=i.DEPTH_COMPONENT16),G}function A(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==qt&&C.minFilter!==Lt?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function E(C){const y=C.target;y.removeEventListener("dispose",E),R(y),y.isVideoTexture&&u.delete(y)}function T(C){const y=C.target;y.removeEventListener("dispose",T),x(y)}function R(C){const y=n.get(C);if(y.__webglInit===void 0)return;const G=C.source,Y=d.get(G);if(Y){const se=Y[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&v(C),Object.keys(Y).length===0&&d.delete(G)}n.remove(C)}function v(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const G=C.source,Y=d.get(G);delete Y[y.__cacheKey],o.memory.textures--}function x(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let se=0;se<y.__webglFramebuffer[Y].length;se++)i.deleteFramebuffer(y.__webglFramebuffer[Y][se]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=C.textures;for(let Y=0,se=G.length;Y<se;Y++){const P=n.get(G[Y]);P.__webglTexture&&(i.deleteTexture(P.__webglTexture),o.memory.textures--),n.remove(G[Y])}n.remove(C)}let L=0;function F(){L=0}function U(){const C=L;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),L+=1,C}function B(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function z(C,y){const G=n.get(C);if(C.isVideoTexture&&_e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,C,y);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function O(C,y){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){q(G,C,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function D(C,y){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){q(G,C,y);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function k(C,y){const G=n.get(C);if(C.version>0&&G.__version!==C.version){J(G,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}const K={[gr]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},oe={[qt]:i.NEAREST,[Mh]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[zs]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},ae={[Eh]:i.NEVER,[Lh]:i.ALWAYS,[wh]:i.LESS,[kc]:i.LEQUAL,[Th]:i.EQUAL,[Ch]:i.GEQUAL,[Ah]:i.GREATER,[Rh]:i.NOTEQUAL};function X(C,y){if(y.type===xn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Lt||y.magFilter===zs||y.magFilter===Pr||y.magFilter===cn||y.minFilter===Lt||y.minFilter===zs||y.minFilter===Pr||y.minFilter===cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,oe[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,oe[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ae[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===qt||y.minFilter!==Pr&&y.minFilter!==cn||y.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function le(C,y){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",E));const Y=y.source;let se=d.get(Y);se===void 0&&(se={},d.set(Y,se));const P=B(y);if(P!==C.__cacheKey){se[P]===void 0&&(se[P]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),se[P].usedTimes++;const te=se[C.__cacheKey];te!==void 0&&(se[C.__cacheKey].usedTimes--,te.usedTimes===0&&v(y)),C.__cacheKey=P,C.__webglTexture=se[P].texture}return G}function ue(C,y,G){return Math.floor(Math.floor(C/G)/y)}function Ee(C,y,G,Y){const P=C.updateRanges;if(P.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,G,Y,y.data);else{P.sort((ce,Se)=>ce.start-Se.start);let te=0;for(let ce=1;ce<P.length;ce++){const Se=P[te],Fe=P[ce],Ie=Se.start+Se.count,Te=ue(Fe.start,y.width,4),Ge=ue(Se.start,y.width,4);Fe.start<=Ie+1&&Te===Ge&&ue(Fe.start+Fe.count-1,y.width,4)===Te?Se.count=Math.max(Se.count,Fe.start+Fe.count-Se.start):(++te,P[te]=Fe)}P.length=te+1;const $=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ce=0,Se=P.length;ce<Se;ce++){const Fe=P[ce],Ie=Math.floor(Fe.start/4),Te=Math.ceil(Fe.count/4),Ge=Ie%y.width,H=Math.floor(Ie/y.width),me=Te,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,Ge,H,me,ve,G,Y,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,$),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function q(C,y,G){let Y=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=i.TEXTURE_3D);const se=le(C,y),P=y.source;t.bindTexture(Y,C.__webglTexture,i.TEXTURE0+G);const te=n.get(P);if(P.version!==te.__version||se===!0){t.activeTexture(i.TEXTURE0+G);const $=Qe.getPrimaries(Qe.workingColorSpace),be=y.colorSpace===Xn?null:Qe.getPrimaries(y.colorSpace),Re=y.colorSpace===Xn||$===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ce=_(y.image,!1,r.maxTextureSize);ce=ze(y,ce);const Se=s.convert(y.format,y.colorSpace),Fe=s.convert(y.type);let Ie=S(y.internalFormat,Se,Fe,y.colorSpace,y.isVideoTexture);X(Y,y);let Te;const Ge=y.mipmaps,H=y.isVideoTexture!==!0,me=te.__version===void 0||se===!0,ve=P.dataReady,Ce=A(y,ce);if(y.isDepthTexture)Ie=M(y.format===Mr,y.type),me&&(H?t.texStorage2D(i.TEXTURE_2D,1,Ie,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ce.width,ce.height,0,Se,Fe,null));else if(y.isDataTexture)if(Ge.length>0){H&&me&&t.texStorage2D(i.TEXTURE_2D,Ce,Ie,Ge[0].width,Ge[0].height);for(let de=0,re=Ge.length;de<re;de++)Te=Ge[de],H?ve&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Te.width,Te.height,Se,Fe,Te.data):t.texImage2D(i.TEXTURE_2D,de,Ie,Te.width,Te.height,0,Se,Fe,Te.data);y.generateMipmaps=!1}else H?(me&&t.texStorage2D(i.TEXTURE_2D,Ce,Ie,ce.width,ce.height),ve&&Ee(y,ce,Se,Fe)):t.texImage2D(i.TEXTURE_2D,0,Ie,ce.width,ce.height,0,Se,Fe,ce.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){H&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Ie,Ge[0].width,Ge[0].height,ce.depth);for(let de=0,re=Ge.length;de<re;de++)if(Te=Ge[de],y.format!==en)if(Se!==null)if(H){if(ve)if(y.layerUpdates.size>0){const Ne=Gl(Te.width,Te.height,y.format,y.type);for(const We of y.layerUpdates){const at=Te.data.subarray(We*Ne/Te.data.BYTES_PER_ELEMENT,(We+1)*Ne/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,We,Te.width,Te.height,1,Se,at)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Te.width,Te.height,ce.depth,Se,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ie,Te.width,Te.height,ce.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Te.width,Te.height,ce.depth,Se,Fe,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ie,Te.width,Te.height,ce.depth,0,Se,Fe,Te.data)}else{H&&me&&t.texStorage2D(i.TEXTURE_2D,Ce,Ie,Ge[0].width,Ge[0].height);for(let de=0,re=Ge.length;de<re;de++)Te=Ge[de],y.format!==en?Se!==null?H?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Te.width,Te.height,Se,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ie,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ve&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Te.width,Te.height,Se,Fe,Te.data):t.texImage2D(i.TEXTURE_2D,de,Ie,Te.width,Te.height,0,Se,Fe,Te.data)}else if(y.isDataArrayTexture)if(H){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Ie,ce.width,ce.height,ce.depth),ve)if(y.layerUpdates.size>0){const de=Gl(ce.width,ce.height,y.format,y.type);for(const re of y.layerUpdates){const Ne=ce.data.subarray(re*de/ce.data.BYTES_PER_ELEMENT,(re+1)*de/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,ce.width,ce.height,1,Se,Fe,Ne)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Se,Fe,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ce.width,ce.height,ce.depth,0,Se,Fe,ce.data);else if(y.isData3DTexture)H?(me&&t.texStorage3D(i.TEXTURE_3D,Ce,Ie,ce.width,ce.height,ce.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Se,Fe,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ce.width,ce.height,ce.depth,0,Se,Fe,ce.data);else if(y.isFramebufferTexture){if(me)if(H)t.texStorage2D(i.TEXTURE_2D,Ce,Ie,ce.width,ce.height);else{let de=ce.width,re=ce.height;for(let Ne=0;Ne<Ce;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,Ie,de,re,0,Se,Fe,null),de>>=1,re>>=1}}else if(Ge.length>0){if(H&&me){const de=ke(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Ce,Ie,de.width,de.height)}for(let de=0,re=Ge.length;de<re;de++)Te=Ge[de],H?ve&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Se,Fe,Te):t.texImage2D(i.TEXTURE_2D,de,Ie,Se,Fe,Te);y.generateMipmaps=!1}else if(H){if(me){const de=ke(ce);t.texStorage2D(i.TEXTURE_2D,Ce,Ie,de.width,de.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Fe,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ie,Se,Fe,ce);m(y)&&p(Y),te.__version=P.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function J(C,y,G){if(y.image.length!==6)return;const Y=le(C,y),se=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);const P=n.get(se);if(se.version!==P.__version||Y===!0){t.activeTexture(i.TEXTURE0+G);const te=Qe.getPrimaries(Qe.workingColorSpace),$=y.colorSpace===Xn?null:Qe.getPrimaries(y.colorSpace),be=y.colorSpace===Xn||te===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Re=y.isCompressedTexture||y.image[0].isCompressedTexture,ce=y.image[0]&&y.image[0].isDataTexture,Se=[];for(let re=0;re<6;re++)!Re&&!ce?Se[re]=_(y.image[re],!0,r.maxCubemapSize):Se[re]=ce?y.image[re].image:y.image[re],Se[re]=ze(y,Se[re]);const Fe=Se[0],Ie=s.convert(y.format,y.colorSpace),Te=s.convert(y.type),Ge=S(y.internalFormat,Ie,Te,y.colorSpace),H=y.isVideoTexture!==!0,me=P.__version===void 0||Y===!0,ve=se.dataReady;let Ce=A(y,Fe);X(i.TEXTURE_CUBE_MAP,y);let de;if(Re){H&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ge,Fe.width,Fe.height);for(let re=0;re<6;re++){de=Se[re].mipmaps;for(let Ne=0;Ne<de.length;Ne++){const We=de[Ne];y.format!==en?Ie!==null?H?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,0,0,We.width,We.height,Ie,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,Ge,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,0,0,We.width,We.height,Ie,Te,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,Ge,We.width,We.height,0,Ie,Te,We.data)}}}else{if(de=y.mipmaps,H&&me){de.length>0&&Ce++;const re=ke(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ge,re.width,re.height)}for(let re=0;re<6;re++)if(ce){H?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Se[re].width,Se[re].height,Ie,Te,Se[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ge,Se[re].width,Se[re].height,0,Ie,Te,Se[re].data);for(let Ne=0;Ne<de.length;Ne++){const at=de[Ne].image[re].image;H?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,0,0,at.width,at.height,Ie,Te,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,Ge,at.width,at.height,0,Ie,Te,at.data)}}else{H?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ie,Te,Se[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ge,Ie,Te,Se[re]);for(let Ne=0;Ne<de.length;Ne++){const We=de[Ne];H?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,0,0,Ie,Te,We.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,Ge,Ie,Te,We.image[re])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),P.__version=se.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function pe(C,y,G,Y,se,P){const te=s.convert(G.format,G.colorSpace),$=s.convert(G.type),be=S(G.internalFormat,te,$,G.colorSpace),Re=n.get(y),ce=n.get(G);if(ce.__renderTarget=y,!Re.__hasExternalTextures){const Se=Math.max(1,y.width>>P),Fe=Math.max(1,y.height>>P);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,P,be,Se,Fe,y.depth,0,te,$,null):t.texImage2D(se,P,be,Se,Fe,0,te,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),he(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,se,ce.__webglTexture,0,xe(y)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,se,ce.__webglTexture,P),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(C,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const Y=y.depthTexture,se=Y&&Y.isDepthTexture?Y.type:null,P=M(y.stencilBuffer,se),te=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=xe(y);he(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,P,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,P,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,P,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,C)}else{const Y=y.textures;for(let se=0;se<Y.length;se++){const P=Y[se],te=s.convert(P.format,P.colorSpace),$=s.convert(P.type),be=S(P.internalFormat,te,$,P.colorSpace),Re=xe(y);G&&he(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,be,y.width,y.height):he(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,be,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,be,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),z(y.depthTexture,0);const se=Y.__webglTexture,P=xe(y);if(y.depthTexture.format===xr)he(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,P):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(y.depthTexture.format===Mr)he(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,P):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function De(C){const y=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",se)};Y.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=Y}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Y=C.texture.mipmaps;Y&&Y.length>0?Me(y.__webglFramebuffer[0],C):Me(y.__webglFramebuffer,C)}else if(G){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=i.createRenderbuffer(),ye(y.__webglDepthbuffer[Y],C,!1);else{const se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=y.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,P)}}else{const Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ye(y.__webglDepthbuffer,C,!1);else{const se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,P)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(C,y,G){const Y=n.get(C);y!==void 0&&pe(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&De(C)}function I(C){const y=C.texture,G=n.get(C),Y=n.get(y);C.addEventListener("dispose",T);const se=C.textures,P=C.isWebGLCubeRenderTarget===!0,te=se.length>1;if(te||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=y.version,o.memory.textures++),P){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let be=0;be<y.mipmaps.length;be++)G.__webglFramebuffer[$][be]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(te)for(let $=0,be=se.length;$<be;$++){const Re=n.get(se[$]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&he(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<se.length;$++){const be=se[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);const Re=s.convert(be.format,be.colorSpace),ce=s.convert(be.type),Se=S(be.internalFormat,Re,ce,be.colorSpace,C.isXRRenderTarget===!0),Fe=xe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(P){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),X(i.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)pe(G.__webglFramebuffer[$][be],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be);else pe(G.__webglFramebuffer[$],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){for(let $=0,be=se.length;$<be;$++){const Re=se[$],ce=n.get(Re);let Se=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ce.__webglTexture),X(Se,Re),pe(G.__webglFramebuffer,C,Re,i.COLOR_ATTACHMENT0+$,Se,0),m(Re)&&p(Se)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,Y.__webglTexture),X($,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)pe(G.__webglFramebuffer[be],C,y,i.COLOR_ATTACHMENT0,$,be);else pe(G.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,$,0);m(y)&&p($),t.unbindTexture()}C.depthBuffer&&De(C)}function ie(C){const y=C.textures;for(let G=0,Y=y.length;G<Y;G++){const se=y[G];if(m(se)){const P=b(C),te=n.get(se).__webglTexture;t.bindTexture(P,te),p(P),t.unbindTexture()}}}const ne=[],ee=[];function Q(C){if(C.samples>0){if(he(C)===!1){const y=C.textures,G=C.width,Y=C.height;let se=i.COLOR_BUFFER_BIT;const P=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(C),$=y.length>1;if($)for(let Re=0;Re<y.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer);const be=C.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let Re=0;Re<y.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[Re]);const ce=n.get(y[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,G,Y,0,0,G,Y,se,i.NEAREST),l===!0&&(ne.length=0,ee.length=0,ne.push(i.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ne.push(P),ee.push(P),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let Re=0;Re<y.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,te.__webglColorRenderbuffer[Re]);const ce=n.get(y[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function xe(C){return Math.min(r.maxSamples,C.samples)}function he(C){const y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function _e(C){const y=o.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function ze(C,y){const G=C.colorSpace,Y=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Vi&&G!==Xn&&(Qe.getTransfer(G)===rt?(Y!==en||se!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=z,this.setTexture2DArray=O,this.setTexture3D=D,this.setTextureCube=k,this.rebindTextures=qe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=he}function kg(i,e){function t(n,r=Xn){let s;const o=Qe.getTransfer(r);if(n===yn)return i.UNSIGNED_BYTE;if(n===La)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Fc)return i.RGB;if(n===en)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===Mr)return i.DEPTH_STENCIL;if(n===Oc)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===Bc)return i.RG;if(n===Da)return i.RG_INTEGER;if(n===Ia)return i.RGBA_INTEGER;if(n===os||n===as||n===ls||n===cs)if(o===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===os)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===as)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===os)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===as)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Vo||n===Go||n===Wo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xo||n===qo)return o===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Yo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jo||n===Zo||n===$o||n===Ko||n===Jo||n===Qo||n===ea||n===ta||n===na||n===ia||n===ra||n===sa||n===oa||n===aa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===jo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ea)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ta)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ra)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===aa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===la||n===ca||n===ua)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===la)return o===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ca)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ua)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ha||n===fa||n===da||n===pa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ha)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`;class Gg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new nn({vertexShader:Hg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wg extends Xi{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Gg,p={},b=t.getContextAttributes();let S=null,M=null;const A=[],E=[],T=new fe;let R=null;const v=new zt;v.viewport=new nt;const x=new zt;x.viewport=new nt;const L=[v,x],F=new hd;let U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=A[q];return J===void 0&&(J=new oo,A[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=A[q];return J===void 0&&(J=new oo,A[q]=J),J.getGripSpace()},this.getHand=function(q){let J=A[q];return J===void 0&&(J=new oo,A[q]=J),J.getHandSpace()};function z(q){const J=E.indexOf(q.inputSource);if(J===-1)return;const pe=A[J];pe!==void 0&&(pe.update(q.inputSource,q.frame,c||o),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",D);for(let q=0;q<A.length;q++){const J=E[q];J!==null&&(E[q]=null,A[q].disconnect(J))}U=null,B=null,m.reset();for(const q in p)delete p[q];e.setRenderTarget(S),f=null,d=null,h=null,r=null,M=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",O),r.addEventListener("inputsourceschange",D),b.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ye=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=b.stencil?Mr:xr,ye=b.stencil?vr:Nn);const De={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(De),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new hn(d.textureWidth,d.textureHeight,{format:en,type:yn,depthTexture:new Ls(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new hn(f.framebufferWidth,f.framebufferHeight,{format:en,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ee.setContext(r),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(q){for(let J=0;J<q.removed.length;J++){const pe=q.removed[J],ye=E.indexOf(pe);ye>=0&&(E[ye]=null,A[ye].disconnect(pe))}for(let J=0;J<q.added.length;J++){const pe=q.added[J];let ye=E.indexOf(pe);if(ye===-1){for(let De=0;De<A.length;De++)if(De>=E.length){E.push(pe),ye=De;break}else if(E[De]===null){E[De]=pe,ye=De;break}if(ye===-1)break}const Me=A[ye];Me&&Me.connect(pe)}}const k=new N,K=new N;function oe(q,J,pe){k.setFromMatrixPosition(J.matrixWorld),K.setFromMatrixPosition(pe.matrixWorld);const ye=k.distanceTo(K),Me=J.projectionMatrix.elements,De=pe.projectionMatrix.elements,qe=Me[14]/(Me[10]-1),I=Me[14]/(Me[10]+1),ie=(Me[9]+1)/Me[5],ne=(Me[9]-1)/Me[5],ee=(Me[8]-1)/Me[0],Q=(De[8]+1)/De[0],xe=qe*ee,he=qe*Q,_e=ye/(-ee+Q),ze=_e*-ee;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ze),q.translateZ(_e),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Me[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const ke=qe+_e,C=I+_e,y=xe-ze,G=he+(ye-ze),Y=ie*I/C*ke,se=ne*I/C*ke;q.projectionMatrix.makePerspective(y,G,Y,se,ke,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ae(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let J=q.near,pe=q.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),F.near=x.near=v.near=J,F.far=x.far=v.far=pe,(U!==F.near||B!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,B=F.far),F.layers.mask=q.layers.mask|6,v.layers.mask=F.layers.mask&3,x.layers.mask=F.layers.mask&5;const ye=q.parent,Me=F.cameras;ae(F,ye);for(let De=0;De<Me.length;De++)ae(Me[De],ye);Me.length===2?oe(F,v,x):F.projectionMatrix.copy(v.projectionMatrix),X(q,F,ye)};function X(q,J,pe){pe===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=yr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return p[q]};let le=null;function ue(q,J){if(u=J.getViewerPose(c||o),g=J,u!==null){const pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ye=!1;pe.length!==F.cameras.length&&(F.cameras.length=0,ye=!0);for(let I=0;I<pe.length;I++){const ie=pe[I];let ne=null;if(f!==null)ne=f.getViewport(ie);else{const Q=h.getViewSubImage(d,ie);ne=Q.viewport,I===0&&(e.setRenderTargetTextures(M,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(M))}let ee=L[I];ee===void 0&&(ee=new zt,ee.layers.enable(I),ee.viewport=new nt,L[I]=ee),ee.matrix.fromArray(ie.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ne.x,ne.y,ne.width,ne.height),I===0&&(F.matrix.copy(ee.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ye===!0&&F.cameras.push(ee)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const I=h.getDepthInformation(pe[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<pe.length;I++){const ie=pe[I].camera;if(ie){let ne=p[ie];ne||(ne=new Zc,p[ie]=ne);const ee=h.getCameraImage(ie);ne.sourceTexture=ee}}}}for(let pe=0;pe<A.length;pe++){const ye=E[pe],Me=A[pe];ye!==null&&Me!==void 0&&Me.update(ye,J,c||o)}le&&le(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const Ee=new lu;Ee.setAnimationLoop(ue),this.setAnimationLoop=function(q){le=q},this.dispose=function(){}}}const oi=new dn,Xg=new Ze;function qg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,qc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),S=b.envMap,M=b.envMapRotation;S&&(m.envMap.value=S,oi.copy(M),oi.x*=-1,oi.y*=-1,oi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(oi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Yg(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){const M=S.program;n.uniformBlockBinding(b,M)}function c(b,S){let M=r[b.id];M===void 0&&(g(b),M=u(b),r[b.id]=M,b.addEventListener("dispose",m));const A=S.program;n.updateUBOMapping(b,A);const E=e.render.frame;s[b.id]!==E&&(d(b),s[b.id]=E)}function u(b){const S=h();b.__bindingPointIndex=S;const M=i.createBuffer(),A=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const S=r[b.id],M=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,T=M.length;E<T;E++){const R=Array.isArray(M[E])?M[E]:[M[E]];for(let v=0,x=R.length;v<x;v++){const L=R[v];if(f(L,E,v,A)===!0){const F=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let B=0;for(let z=0;z<U.length;z++){const O=U[z],D=_(O);typeof O=="number"||typeof O=="boolean"?(L.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,F+B,L.__data)):O.isMatrix3?(L.__data[0]=O.elements[0],L.__data[1]=O.elements[1],L.__data[2]=O.elements[2],L.__data[3]=0,L.__data[4]=O.elements[3],L.__data[5]=O.elements[4],L.__data[6]=O.elements[5],L.__data[7]=0,L.__data[8]=O.elements[6],L.__data[9]=O.elements[7],L.__data[10]=O.elements[8],L.__data[11]=0):(O.toArray(L.__data,B),B+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,S,M,A){const E=b.value,T=S+"_"+M;if(A[T]===void 0)return typeof E=="number"||typeof E=="boolean"?A[T]=E:A[T]=E.clone(),!0;{const R=A[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return A[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(b){const S=b.uniforms;let M=0;const A=16;for(let T=0,R=S.length;T<R;T++){const v=Array.isArray(S[T])?S[T]:[S[T]];for(let x=0,L=v.length;x<L;x++){const F=v[x],U=Array.isArray(F.value)?F.value:[F.value];for(let B=0,z=U.length;B<z;B++){const O=U[B],D=_(O),k=M%A,K=k%D.boundary,oe=k+K;M+=K,oe!==0&&A-oe<D.storage&&(M+=A-oe),F.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=D.storage}}}const E=M%A;return E>0&&(M+=A-E),b.__size=M,b.__cache={},this}function _(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){const S=b.target;S.removeEventListener("dispose",m);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class jg{constructor(e={}){const{canvas:t=Yh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let A=!1;this._outputColorSpace=Xt;let E=0,T=0,R=null,v=-1,x=null;const L=new nt,F=new nt;let U=null;const B=new $e(0);let z=0,O=t.width,D=t.height,k=1,K=null,oe=null;const ae=new nt(0,0,O,D),X=new nt(0,0,O,D);let le=!1;const ue=new Ga;let Ee=!1,q=!1;const J=new Ze,pe=new N,ye=new nt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function qe(){return R===null?k:1}let I=n;function ie(w,V){return t.getContext(w,V)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Aa}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",de,!1),I===null){const V="webgl2";if(I=ie(V,w),I===null)throw ie(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ne,ee,Q,xe,he,_e,ze,ke,C,y,G,Y,se,P,te,$,be,Re,ce,Se,Fe,Ie,Te,Ge;function H(){ne=new r0(I),ne.init(),Ie=new kg(I,ne),ee=new Km(I,ne,e,Ie),Q=new Bg(I,ne),ee.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),xe=new a0(I),he=new wg,_e=new zg(I,ne,Q,he,ee,Ie,xe),ze=new Qm(M),ke=new i0(M),C=new dd(I),Te=new Zm(I,C),y=new s0(I,C,xe,Te),G=new c0(I,y,C,xe),ce=new l0(I,ee,_e),$=new Jm(he),Y=new Eg(M,ze,ke,ne,ee,Te,$),se=new qg(M,he),P=new Ag,te=new Dg(ne),Re=new jm(M,ze,ke,Q,G,f,l),be=new Fg(M,G,ee),Ge=new Yg(I,xe,ee,Q),Se=new $m(I,ne,xe),Fe=new o0(I,ne,xe),xe.programs=Y.programs,M.capabilities=ee,M.extensions=ne,M.properties=he,M.renderLists=P,M.shadowMap=be,M.state=Q,M.info=xe}H();const me=new Wg(M,I);this.xr=me,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(O,D,!1))},this.getSize=function(w){return w.set(O,D)},this.setSize=function(w,V,j=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,D=V,t.width=Math.floor(w*k),t.height=Math.floor(V*k),j===!0&&(t.style.width=w+"px",t.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(O*k,D*k).floor()},this.setDrawingBufferSize=function(w,V,j){O=w,D=V,k=j,t.width=Math.floor(w*j),t.height=Math.floor(V*j),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(ae)},this.setViewport=function(w,V,j,Z){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,V,j,Z),Q.viewport(L.copy(ae).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(X)},this.setScissor=function(w,V,j,Z){w.isVector4?X.set(w.x,w.y,w.z,w.w):X.set(w,V,j,Z),Q.scissor(F.copy(X).multiplyScalar(k).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){Q.setScissorTest(le=w)},this.setOpaqueSort=function(w){K=w},this.setTransparentSort=function(w){oe=w},this.getClearColor=function(w){return w.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,j=!0){let Z=0;if(w){let W=!1;if(R!==null){const ge=R.texture.format;W=ge===Ia||ge===Da||ge===Ua}if(W){const ge=R.texture.type,Ae=ge===yn||ge===Nn||ge===_r||ge===vr||ge===La||ge===Pa,Ue=Re.getClearColor(),Le=Re.getClearAlpha(),He=Ue.r,Ve=Ue.g,Oe=Ue.b;Ae?(g[0]=He,g[1]=Ve,g[2]=Oe,g[3]=Le,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=He,_[1]=Ve,_[2]=Oe,_[3]=Le,I.clearBufferiv(I.COLOR,0,_))}else Z|=I.COLOR_BUFFER_BIT}V&&(Z|=I.DEPTH_BUFFER_BIT),j&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Re.dispose(),P.dispose(),te.dispose(),he.dispose(),ze.dispose(),ke.dispose(),G.dispose(),Te.dispose(),Ge.dispose(),Y.dispose(),me.dispose(),me.removeEventListener("sessionstart",mn),me.removeEventListener("sessionend",il),Qn.stop()};function ve(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=xe.autoReset,V=be.enabled,j=be.autoUpdate,Z=be.needsUpdate,W=be.type;H(),xe.autoReset=w,be.enabled=V,be.autoUpdate=j,be.needsUpdate=Z,be.type=W}function de(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function re(w){const V=w.target;V.removeEventListener("dispose",re),Ne(V)}function Ne(w){We(w),he.remove(w)}function We(w){const V=he.get(w).programs;V!==void 0&&(V.forEach(function(j){Y.releaseProgram(j)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,j,Z,W,ge){V===null&&(V=Me);const Ae=W.isMesh&&W.matrixWorld.determinant()<0,Ue=Bu(w,V,j,Z,W);Q.setMaterial(Z,Ae);let Le=j.index,He=1;if(Z.wireframe===!0){if(Le=y.getWireframeAttribute(j),Le===void 0)return;He=2}const Ve=j.drawRange,Oe=j.attributes.position;let Ke=Ve.start*He,it=(Ve.start+Ve.count)*He;ge!==null&&(Ke=Math.max(Ke,ge.start*He),it=Math.min(it,(ge.start+ge.count)*He)),Le!==null?(Ke=Math.max(Ke,0),it=Math.min(it,Le.count)):Oe!=null&&(Ke=Math.max(Ke,0),it=Math.min(it,Oe.count));const mt=it-Ke;if(mt<0||mt===1/0)return;Te.setup(W,Z,Ue,j,Le);let lt,st=Se;if(Le!==null&&(lt=C.get(Le),st=Fe,st.setIndex(lt)),W.isMesh)Z.wireframe===!0?(Q.setLineWidth(Z.wireframeLinewidth*qe()),st.setMode(I.LINES)):st.setMode(I.TRIANGLES);else if(W.isLine){let Be=Z.linewidth;Be===void 0&&(Be=1),Q.setLineWidth(Be*qe()),W.isLineSegments?st.setMode(I.LINES):W.isLineLoop?st.setMode(I.LINE_LOOP):st.setMode(I.LINE_STRIP)}else W.isPoints?st.setMode(I.POINTS):W.isSprite&&st.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))st.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Be=W._multiDrawStarts,ut=W._multiDrawCounts,Je=W._multiDrawCount,Ht=Le?C.get(Le).bytesPerElement:1,_i=he.get(Z).currentProgram.getUniforms();for(let Vt=0;Vt<Je;Vt++)_i.setValue(I,"_gl_DrawID",Vt),st.render(Be[Vt]/Ht,ut[Vt])}else if(W.isInstancedMesh)st.renderInstances(Ke,mt,W.count);else if(j.isInstancedBufferGeometry){const Be=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ut=Math.min(j.instanceCount,Be);st.renderInstances(Ke,mt,ut)}else st.render(Ke,mt)};function at(w,V,j){w.transparent===!0&&w.side===Pn&&w.forceSinglePass===!1?(w.side=kt,w.needsUpdate=!0,Lr(w,V,j),w.side=$n,w.needsUpdate=!0,Lr(w,V,j),w.side=Pn):Lr(w,V,j)}this.compile=function(w,V,j=null){j===null&&(j=w),p=te.get(j),p.init(V),S.push(p),j.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),w!==j&&w.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const Z=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ge=W.material;if(ge)if(Array.isArray(ge))for(let Ae=0;Ae<ge.length;Ae++){const Ue=ge[Ae];at(Ue,j,W),Z.add(Ue)}else at(ge,j,W),Z.add(ge)}),p=S.pop(),Z},this.compileAsync=function(w,V,j=null){const Z=this.compile(w,V,j);return new Promise(W=>{function ge(){if(Z.forEach(function(Ae){he.get(Ae).currentProgram.isReady()&&Z.delete(Ae)}),Z.size===0){W(w);return}setTimeout(ge,10)}ne.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let et=null;function En(w){et&&et(w)}function mn(){Qn.stop()}function il(){Qn.start()}const Qn=new lu;Qn.setAnimationLoop(En),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(w){et=w,me.setAnimationLoop(w),w===null?Qn.stop():Qn.start()},me.addEventListener("sessionstart",mn),me.addEventListener("sessionend",il),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(V),V=me.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,V,R),p=te.get(w,S.length),p.init(V),S.push(p),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ue.setFromProjectionMatrix(J,Mn,V.reversedDepth),q=this.localClippingEnabled,Ee=$.init(this.clippingPlanes,q),m=P.get(w,b.length),m.init(),b.push(m),me.enabled===!0&&me.isPresenting===!0){const ge=M.xr.getDepthSensingMesh();ge!==null&&Os(ge,V,-1/0,M.sortObjects)}Os(w,V,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(K,oe),De=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,De&&Re.addToRenderList(m,w),this.info.render.frame++,Ee===!0&&$.beginShadows();const j=p.state.shadowsArray;be.render(j,w,V),Ee===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,W=m.transmissive;if(p.setupLights(),V.isArrayCamera){const ge=V.cameras;if(W.length>0)for(let Ae=0,Ue=ge.length;Ae<Ue;Ae++){const Le=ge[Ae];sl(Z,W,w,Le)}De&&Re.render(w);for(let Ae=0,Ue=ge.length;Ae<Ue;Ae++){const Le=ge[Ae];rl(m,w,Le,Le.viewport)}}else W.length>0&&sl(Z,W,w,V),De&&Re.render(w),rl(m,w,V);R!==null&&T===0&&(_e.updateMultisampleRenderTarget(R),_e.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(M,w,V),Te.resetDefaultState(),v=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],Ee===!0&&$.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Os(w,V,j,Z){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ue.intersectsSprite(w)){Z&&ye.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);const Ae=G.update(w),Ue=w.material;Ue.visible&&m.push(w,Ae,Ue,j,ye.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ue.intersectsObject(w))){const Ae=G.update(w),Ue=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ye.copy(w.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ye.copy(Ae.boundingSphere.center)),ye.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(Ue)){const Le=Ae.groups;for(let He=0,Ve=Le.length;He<Ve;He++){const Oe=Le[He],Ke=Ue[Oe.materialIndex];Ke&&Ke.visible&&m.push(w,Ae,Ke,j,ye.z,Oe)}}else Ue.visible&&m.push(w,Ae,Ue,j,ye.z,null)}}const ge=w.children;for(let Ae=0,Ue=ge.length;Ae<Ue;Ae++)Os(ge[Ae],V,j,Z)}function rl(w,V,j,Z){const W=w.opaque,ge=w.transmissive,Ae=w.transparent;p.setupLightsView(j),Ee===!0&&$.setGlobalState(M.clippingPlanes,j),Z&&Q.viewport(L.copy(Z)),W.length>0&&Cr(W,V,j),ge.length>0&&Cr(ge,V,j),Ae.length>0&&Cr(Ae,V,j),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function sl(w,V,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new hn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Fn:yn,minFilter:cn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const ge=p.state.transmissionRenderTarget[Z.id],Ae=Z.viewport||L;ge.setSize(Ae.z*M.transmissionResolutionScale,Ae.w*M.transmissionResolutionScale);const Ue=M.getRenderTarget(),Le=M.getActiveCubeFace(),He=M.getActiveMipmapLevel();M.setRenderTarget(ge),M.getClearColor(B),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),De&&Re.render(j);const Ve=M.toneMapping;M.toneMapping=Zn;const Oe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),Ee===!0&&$.setGlobalState(M.clippingPlanes,Z),Cr(w,j,Z),_e.updateMultisampleRenderTarget(ge),_e.updateRenderTargetMipmap(ge),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let it=0,mt=V.length;it<mt;it++){const lt=V[it],st=lt.object,Be=lt.geometry,ut=lt.material,Je=lt.group;if(ut.side===Pn&&st.layers.test(Z.layers)){const Ht=ut.side;ut.side=kt,ut.needsUpdate=!0,ol(st,j,Z,Be,ut,Je),ut.side=Ht,ut.needsUpdate=!0,Ke=!0}}Ke===!0&&(_e.updateMultisampleRenderTarget(ge),_e.updateRenderTargetMipmap(ge))}M.setRenderTarget(Ue,Le,He),M.setClearColor(B,z),Oe!==void 0&&(Z.viewport=Oe),M.toneMapping=Ve}function Cr(w,V,j){const Z=V.isScene===!0?V.overrideMaterial:null;for(let W=0,ge=w.length;W<ge;W++){const Ae=w[W],Ue=Ae.object,Le=Ae.geometry,He=Ae.group;let Ve=Ae.material;Ve.allowOverride===!0&&Z!==null&&(Ve=Z),Ue.layers.test(j.layers)&&ol(Ue,V,j,Le,Ve,He)}}function ol(w,V,j,Z,W,ge){w.onBeforeRender(M,V,j,Z,W,ge),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(M,V,j,Z,w,ge),W.transparent===!0&&W.side===Pn&&W.forceSinglePass===!1?(W.side=kt,W.needsUpdate=!0,M.renderBufferDirect(j,V,Z,W,w,ge),W.side=$n,W.needsUpdate=!0,M.renderBufferDirect(j,V,Z,W,w,ge),W.side=Pn):M.renderBufferDirect(j,V,Z,W,w,ge),w.onAfterRender(M,V,j,Z,W,ge)}function Lr(w,V,j){V.isScene!==!0&&(V=Me);const Z=he.get(w),W=p.state.lights,ge=p.state.shadowsArray,Ae=W.state.version,Ue=Y.getParameters(w,W.state,ge,V,j),Le=Y.getProgramCacheKey(Ue);let He=Z.programs;Z.environment=w.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(w.isMeshStandardMaterial?ke:ze).get(w.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,He===void 0&&(w.addEventListener("dispose",re),He=new Map,Z.programs=He);let Ve=He.get(Le);if(Ve!==void 0){if(Z.currentProgram===Ve&&Z.lightsStateVersion===Ae)return ll(w,Ue),Ve}else Ue.uniforms=Y.getUniforms(w),w.onBeforeCompile(Ue,M),Ve=Y.acquireProgram(Ue,Le),He.set(Le,Ve),Z.uniforms=Ue.uniforms;const Oe=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=$.uniform),ll(w,Ue),Z.needsLights=ku(w),Z.lightsStateVersion=Ae,Z.needsLights&&(Oe.ambientLightColor.value=W.state.ambient,Oe.lightProbe.value=W.state.probe,Oe.directionalLights.value=W.state.directional,Oe.directionalLightShadows.value=W.state.directionalShadow,Oe.spotLights.value=W.state.spot,Oe.spotLightShadows.value=W.state.spotShadow,Oe.rectAreaLights.value=W.state.rectArea,Oe.ltc_1.value=W.state.rectAreaLTC1,Oe.ltc_2.value=W.state.rectAreaLTC2,Oe.pointLights.value=W.state.point,Oe.pointLightShadows.value=W.state.pointShadow,Oe.hemisphereLights.value=W.state.hemi,Oe.directionalShadowMap.value=W.state.directionalShadowMap,Oe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Oe.spotShadowMap.value=W.state.spotShadowMap,Oe.spotLightMatrix.value=W.state.spotLightMatrix,Oe.spotLightMap.value=W.state.spotLightMap,Oe.pointShadowMap.value=W.state.pointShadowMap,Oe.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=Ve,Z.uniformsList=null,Ve}function al(w){if(w.uniformsList===null){const V=w.currentProgram.getUniforms();w.uniformsList=hs.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function ll(w,V){const j=he.get(w);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function Bu(w,V,j,Z,W){V.isScene!==!0&&(V=Me),_e.resetTextureUnits();const ge=V.fog,Ae=Z.isMeshStandardMaterial?V.environment:null,Ue=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Vi,Le=(Z.isMeshStandardMaterial?ke:ze).get(Z.envMap||Ae),He=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ve=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!j.morphAttributes.position,Ke=!!j.morphAttributes.normal,it=!!j.morphAttributes.color;let mt=Zn;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(mt=M.toneMapping);const lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,st=lt!==void 0?lt.length:0,Be=he.get(Z),ut=p.state.lights;if(Ee===!0&&(q===!0||w!==x)){const Ut=w===x&&Z.id===v;$.setState(Z,w,Ut)}let Je=!1;Z.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==ut.state.version||Be.outputColorSpace!==Ue||W.isBatchedMesh&&Be.batching===!1||!W.isBatchedMesh&&Be.batching===!0||W.isBatchedMesh&&Be.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Be.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Be.instancing===!1||!W.isInstancedMesh&&Be.instancing===!0||W.isSkinnedMesh&&Be.skinning===!1||!W.isSkinnedMesh&&Be.skinning===!0||W.isInstancedMesh&&Be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Be.instancingMorph===!1&&W.morphTexture!==null||Be.envMap!==Le||Z.fog===!0&&Be.fog!==ge||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==$.numPlanes||Be.numIntersection!==$.numIntersection)||Be.vertexAlphas!==He||Be.vertexTangents!==Ve||Be.morphTargets!==Oe||Be.morphNormals!==Ke||Be.morphColors!==it||Be.toneMapping!==mt||Be.morphTargetsCount!==st)&&(Je=!0):(Je=!0,Be.__version=Z.version);let Ht=Be.currentProgram;Je===!0&&(Ht=Lr(Z,V,W));let _i=!1,Vt=!1,Zi=!1;const ht=Ht.getUniforms(),jt=Be.uniforms;if(Q.useProgram(Ht.program)&&(_i=!0,Vt=!0,Zi=!0),Z.id!==v&&(v=Z.id,Vt=!0),_i||x!==w){Q.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ht.setValue(I,"projectionMatrix",w.projectionMatrix),ht.setValue(I,"viewMatrix",w.matrixWorldInverse);const Ft=ht.map.cameraPosition;Ft!==void 0&&Ft.setValue(I,pe.setFromMatrixPosition(w.matrixWorld)),ee.logarithmicDepthBuffer&&ht.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ht.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,Vt=!0,Zi=!0)}if(W.isSkinnedMesh){ht.setOptional(I,W,"bindMatrix"),ht.setOptional(I,W,"bindMatrixInverse");const Ut=W.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ht.setValue(I,"boneTexture",Ut.boneTexture,_e))}W.isBatchedMesh&&(ht.setOptional(I,W,"batchingTexture"),ht.setValue(I,"batchingTexture",W._matricesTexture,_e),ht.setOptional(I,W,"batchingIdTexture"),ht.setValue(I,"batchingIdTexture",W._indirectTexture,_e),ht.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&ht.setValue(I,"batchingColorTexture",W._colorsTexture,_e));const Zt=j.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&ce.update(W,j,Ht),(Vt||Be.receiveShadow!==W.receiveShadow)&&(Be.receiveShadow=W.receiveShadow,ht.setValue(I,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(jt.envMap.value=Le,jt.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(jt.envMapIntensity.value=V.environmentIntensity),Vt&&(ht.setValue(I,"toneMappingExposure",M.toneMappingExposure),Be.needsLights&&zu(jt,Zi),ge&&Z.fog===!0&&se.refreshFogUniforms(jt,ge),se.refreshMaterialUniforms(jt,Z,k,D,p.state.transmissionRenderTarget[w.id]),hs.upload(I,al(Be),jt,_e)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(hs.upload(I,al(Be),jt,_e),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ht.setValue(I,"center",W.center),ht.setValue(I,"modelViewMatrix",W.modelViewMatrix),ht.setValue(I,"normalMatrix",W.normalMatrix),ht.setValue(I,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Ut=Z.uniformsGroups;for(let Ft=0,Bs=Ut.length;Ft<Bs;Ft++){const ei=Ut[Ft];Ge.update(ei,Ht),Ge.bind(ei,Ht)}}return Ht}function zu(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function ku(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,V,j){const Z=he.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),he.get(w.texture).__webglTexture=V,he.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){const j=he.get(w);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0};const Hu=I.createFramebuffer();this.setRenderTarget=function(w,V=0,j=0){R=w,E=V,T=j;let Z=!0,W=null,ge=!1,Ae=!1;if(w){const Le=he.get(w);if(Le.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Le.__webglFramebuffer===void 0)_e.setupRenderTarget(w);else if(Le.__hasExternalTextures)_e.rebindTextures(w,he.get(w.texture).__webglTexture,he.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Oe=w.depthTexture;if(Le.__boundDepthTexture!==Oe){if(Oe!==null&&he.has(Oe)&&(w.width!==Oe.image.width||w.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(w)}}const He=w.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ae=!0);const Ve=he.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[V])?W=Ve[V][j]:W=Ve[V],ge=!0):w.samples>0&&_e.useMultisampledRTT(w)===!1?W=he.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[j]:W=Ve,L.copy(w.viewport),F.copy(w.scissor),U=w.scissorTest}else L.copy(ae).multiplyScalar(k).floor(),F.copy(X).multiplyScalar(k).floor(),U=le;if(j!==0&&(W=Hu),Q.bindFramebuffer(I.FRAMEBUFFER,W)&&Z&&Q.drawBuffers(w,W),Q.viewport(L),Q.scissor(F),Q.setScissorTest(U),ge){const Le=he.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Le.__webglTexture,j)}else if(Ae){const Le=V;for(let He=0;He<w.textures.length;He++){const Ve=he.get(w.textures[He]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+He,Ve.__webglTexture,j,Le)}}else if(w!==null&&j!==0){const Le=he.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Le.__webglTexture,j)}v=-1},this.readRenderTargetPixels=function(w,V,j,Z,W,ge,Ae,Ue=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=he.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){Q.bindFramebuffer(I.FRAMEBUFFER,Le);try{const He=w.textures[Ue],Ve=He.format,Oe=He.type;if(!ee.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-Z&&j>=0&&j<=w.height-W&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue),I.readPixels(V,j,Z,W,Ie.convert(Ve),Ie.convert(Oe),ge))}finally{const He=R!==null?he.get(R).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(w,V,j,Z,W,ge,Ae,Ue=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=he.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le)if(V>=0&&V<=w.width-Z&&j>=0&&j<=w.height-W){Q.bindFramebuffer(I.FRAMEBUFFER,Le);const He=w.textures[Ue],Ve=He.format,Oe=He.type;if(!ee.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ke),I.bufferData(I.PIXEL_PACK_BUFFER,ge.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue),I.readPixels(V,j,Z,W,Ie.convert(Ve),Ie.convert(Oe),0);const it=R!==null?he.get(R).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,it);const mt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await jh(I,mt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ke),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ge),I.deleteBuffer(Ke),I.deleteSync(mt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,j=0){const Z=Math.pow(2,-j),W=Math.floor(w.image.width*Z),ge=Math.floor(w.image.height*Z),Ae=V!==null?V.x:0,Ue=V!==null?V.y:0;_e.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,Ae,Ue,W,ge),Q.unbindTexture()};const Vu=I.createFramebuffer(),Gu=I.createFramebuffer();this.copyTextureToTexture=function(w,V,j=null,Z=null,W=0,ge=null){ge===null&&(W!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=W,W=0):ge=0);let Ae,Ue,Le,He,Ve,Oe,Ke,it,mt;const lt=w.isCompressedTexture?w.mipmaps[ge]:w.image;if(j!==null)Ae=j.max.x-j.min.x,Ue=j.max.y-j.min.y,Le=j.isBox3?j.max.z-j.min.z:1,He=j.min.x,Ve=j.min.y,Oe=j.isBox3?j.min.z:0;else{const Zt=Math.pow(2,-W);Ae=Math.floor(lt.width*Zt),Ue=Math.floor(lt.height*Zt),w.isDataArrayTexture?Le=lt.depth:w.isData3DTexture?Le=Math.floor(lt.depth*Zt):Le=1,He=0,Ve=0,Oe=0}Z!==null?(Ke=Z.x,it=Z.y,mt=Z.z):(Ke=0,it=0,mt=0);const st=Ie.convert(V.format),Be=Ie.convert(V.type);let ut;V.isData3DTexture?(_e.setTexture3D(V,0),ut=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(_e.setTexture2DArray(V,0),ut=I.TEXTURE_2D_ARRAY):(_e.setTexture2D(V,0),ut=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);const Je=I.getParameter(I.UNPACK_ROW_LENGTH),Ht=I.getParameter(I.UNPACK_IMAGE_HEIGHT),_i=I.getParameter(I.UNPACK_SKIP_PIXELS),Vt=I.getParameter(I.UNPACK_SKIP_ROWS),Zi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,lt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,lt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,He),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ve),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Oe);const ht=w.isDataArrayTexture||w.isData3DTexture,jt=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){const Zt=he.get(w),Ut=he.get(V),Ft=he.get(Zt.__renderTarget),Bs=he.get(Ut.__renderTarget);Q.bindFramebuffer(I.READ_FRAMEBUFFER,Ft.__webglFramebuffer),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,Bs.__webglFramebuffer);for(let ei=0;ei<Le;ei++)ht&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,he.get(w).__webglTexture,W,Oe+ei),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,he.get(V).__webglTexture,ge,mt+ei)),I.blitFramebuffer(He,Ve,Ae,Ue,Ke,it,Ae,Ue,I.DEPTH_BUFFER_BIT,I.NEAREST);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||he.has(w)){const Zt=he.get(w),Ut=he.get(V);Q.bindFramebuffer(I.READ_FRAMEBUFFER,Vu),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,Gu);for(let Ft=0;Ft<Le;Ft++)ht?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Zt.__webglTexture,W,Oe+Ft):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Zt.__webglTexture,W),jt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.__webglTexture,ge,mt+Ft):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ut.__webglTexture,ge),W!==0?I.blitFramebuffer(He,Ve,Ae,Ue,Ke,it,Ae,Ue,I.COLOR_BUFFER_BIT,I.NEAREST):jt?I.copyTexSubImage3D(ut,ge,Ke,it,mt+Ft,He,Ve,Ae,Ue):I.copyTexSubImage2D(ut,ge,Ke,it,He,Ve,Ae,Ue);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else jt?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(ut,ge,Ke,it,mt,Ae,Ue,Le,st,Be,lt.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(ut,ge,Ke,it,mt,Ae,Ue,Le,st,lt.data):I.texSubImage3D(ut,ge,Ke,it,mt,Ae,Ue,Le,st,Be,lt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ge,Ke,it,Ae,Ue,st,Be,lt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ge,Ke,it,lt.width,lt.height,st,lt.data):I.texSubImage2D(I.TEXTURE_2D,ge,Ke,it,Ae,Ue,st,Be,lt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Je),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ht),I.pixelStorei(I.UNPACK_SKIP_PIXELS,_i),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zi),ge===0&&V.generateMipmaps&&I.generateMipmap(ut),Q.unbindTexture()},this.initRenderTarget=function(w){he.get(w).__webglFramebuffer===void 0&&_e.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?_e.setTextureCube(w,0):w.isData3DTexture?_e.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?_e.setTexture2DArray(w,0):_e.setTexture2D(w,0),Q.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,Q.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const Zg=""+new URL("cover-0-Dp4VI50F.jpg",import.meta.url).href,$g=""+new URL("cover-1-BJYwj7z-.jpg",import.meta.url).href,Kg=""+new URL("cover-2-Uao_UZyu.jpg",import.meta.url).href,Jg=""+new URL("cover-3-C82pHWeW.jpg",import.meta.url).href,Qg=""+new URL("cover-4-CpSVQgjv.jpg",import.meta.url).href,e1=""+new URL("cover-5-CHog68_i.jpg",import.meta.url).href,t1=""+new URL("cover-6-CM4YLwLr.jpg",import.meta.url).href,n1=""+new URL("cover-7-D-VxYRQM.jpg",import.meta.url).href,ai=[{title:"Смирись и расслабься!",artist:"Валентин Стрыкало",year:2012,cover:Zg,yt:"https://music.youtube.com/playlist?list=OLAK5uy_ljxzkGjGdqWT4c6Q6W7IVH6tljGAB_PIs",apple:"https://music.apple.com/us/album/1183512457",itunes:"https://itunes.apple.com/us/album/_/1183512457?app=itunes&ls=1",total:17,tracks:[{title:"Отель Кооператор",seconds:235,apple:"https://music.apple.com/us/album/1183512457?i=1183512582"},{title:"Фанк",seconds:193,apple:"https://music.apple.com/us/album/1183512457?i=1183512583"},{title:"Песня для девочек",seconds:255,apple:"https://music.apple.com/us/album/1183512457?i=1183512584"},{title:"Рустем",seconds:212,apple:"https://music.apple.com/us/album/1183512457?i=1183512585"},{title:"45 Лет",seconds:142,apple:"https://music.apple.com/us/album/1183512457?i=1183512586"},{title:"Всё решено",seconds:191,apple:"https://music.apple.com/us/album/1183512457?i=1183512588"},{title:"Кайен",seconds:182,apple:"https://music.apple.com/us/album/1183512457?i=1183512590"},{title:"Он постоянно",seconds:243,apple:"https://music.apple.com/us/album/1183512457?i=1183512591"},{title:"Лишь однажды",seconds:173,apple:"https://music.apple.com/us/album/1183512457?i=1183512592"},{title:"Наше лето",seconds:208,apple:"https://music.apple.com/us/album/1183512457?i=1183512593"},{title:"Русский рок",seconds:194,apple:"https://music.apple.com/us/album/1183512457?i=1183512594"},{title:"Серёжа",seconds:231,apple:"https://music.apple.com/us/album/1183512457?i=1183512595"},{title:"Первомай",seconds:216,apple:"https://music.apple.com/us/album/1183512457?i=1183512596"},{title:"Я бью женщин и детей",seconds:162,apple:"https://music.apple.com/us/album/1183512457?i=1183512597"},{title:"Gay Porn",seconds:319,apple:"https://music.apple.com/us/album/1183512457?i=1183512598"},{title:"Так гріє",seconds:279,apple:"https://music.apple.com/us/album/1183512457?i=1183512599"},{title:"Дешёвые драмы",seconds:228,apple:"https://music.apple.com/us/album/1183512457?i=1183512600"}]},{title:"Часть чего-то большего",artist:"Валентин Стрыкало",year:2013,cover:$g,yt:"https://music.youtube.com/playlist?list=OLAK5uy_lsNloUv2PuPeUoJB7iYiWgeH5sQDEWgzI",apple:"https://music.apple.com/us/album/1183511039",itunes:"https://itunes.apple.com/us/album/_/1183511039?app=itunes&ls=1",total:14,tracks:[{title:"Самый лучший друг",seconds:165,apple:"https://music.apple.com/us/album/1183511039?i=1183511207"},{title:"Офисный стиляга",seconds:133,apple:"https://music.apple.com/us/album/1183511039?i=1183511208"},{title:"Все мои друзья",seconds:160,apple:"https://music.apple.com/us/album/1183511039?i=1183511209"},{title:"Знаешь, Таня",seconds:274,apple:"https://music.apple.com/us/album/1183511039?i=1183511210"},{title:"Космос нас ждёт",seconds:203,apple:"https://music.apple.com/us/album/1183511039?i=1183511211"},{title:"Кладбище самолётов",seconds:352,apple:"https://music.apple.com/us/album/1183511039?i=1183511212"},{title:"Ты не такая",seconds:238,apple:"https://music.apple.com/us/album/1183511039?i=1183511213"},{title:"Танцы",seconds:179,apple:"https://music.apple.com/us/album/1183511039?i=1183511214"},{title:"Ебашь, Альбина",seconds:166,apple:"https://music.apple.com/us/album/1183511039?i=1183511215"},{title:"Преждевременное семяизвержение",seconds:289,apple:"https://music.apple.com/us/album/1183511039?i=1183511216"},{title:"Сега – винтовар",seconds:152,apple:"https://music.apple.com/us/album/1183511039?i=1183511217"},{title:"Я стараюсь быть лучше",seconds:327,apple:"https://music.apple.com/us/album/1183511039?i=1183511218"},{title:"Взрослые травмы",seconds:169,apple:"https://music.apple.com/us/album/1183511039?i=1183511219"},{title:"Улица Сталеваров",seconds:259,apple:"https://music.apple.com/us/album/1183511039?i=1183511220"}]},{title:"Meteora",artist:"Linkin Park",year:2003,cover:Kg,yt:"https://music.youtube.com/playlist?list=OLAK5uy_nE-SkwNA6lYF99wd-MHzJVqThnUIJGe3I",apple:"https://music.apple.com/us/album/528435845",itunes:"https://itunes.apple.com/us/album/_/528435845?app=itunes&ls=1",total:13,tracks:[{title:"Foreword",seconds:13,apple:"https://music.apple.com/us/album/528435845?i=528436910"},{title:"Don't Stay",seconds:188,apple:"https://music.apple.com/us/album/528435845?i=528436985"},{title:"Somewhere I Belong",seconds:214,apple:"https://music.apple.com/us/album/528435845?i=528437020"},{title:"Lying from You",seconds:175,apple:"https://music.apple.com/us/album/528435845?i=528437021"},{title:"Hit the Floor",seconds:164,apple:"https://music.apple.com/us/album/528435845?i=528437022"},{title:"Easier to Run",seconds:204,apple:"https://music.apple.com/us/album/528435845?i=528437023"},{title:"Faint",seconds:162,apple:"https://music.apple.com/us/album/528435845?i=528437024"},{title:"Figure.09",seconds:198,apple:"https://music.apple.com/us/album/528435845?i=528437025"},{title:"Breaking the Habit",seconds:196,apple:"https://music.apple.com/us/album/528435845?i=528437026"},{title:"From the Inside",seconds:176,apple:"https://music.apple.com/us/album/528435845?i=528437027"},{title:"Nobody's Listening",seconds:179,apple:"https://music.apple.com/us/album/528435845?i=528437028"},{title:"Session",seconds:145,apple:"https://music.apple.com/us/album/528435845?i=528437513"},{title:"Numb",seconds:188,apple:"https://music.apple.com/us/album/528435845?i=528437514"}]},{title:"Hybrid Theory",artist:"Linkin Park",year:2e3,cover:Jg,yt:"https://music.youtube.com/playlist?list=OLAK5uy_ncbxWnjKunOOgJ7N1XELrneNgiaMMPXxA",apple:"https://music.apple.com/us/album/528436018",itunes:"https://itunes.apple.com/us/album/_/528436018?app=itunes&ls=1",total:12,tracks:[{title:"Papercut",seconds:184,apple:"https://music.apple.com/us/album/528436018?i=528436568"},{title:"One Step Closer",seconds:156,apple:"https://music.apple.com/us/album/528436018?i=528437411"},{title:"With You",seconds:203,apple:"https://music.apple.com/us/album/528436018?i=528437421"},{title:"Points of Authority",seconds:200,apple:"https://music.apple.com/us/album/528436018?i=528437424"},{title:"Crawling",seconds:209,apple:"https://music.apple.com/us/album/528436018?i=528437426"},{title:"Runaway",seconds:184,apple:"https://music.apple.com/us/album/528436018?i=528437609"},{title:"By Myself",seconds:190,apple:"https://music.apple.com/us/album/528436018?i=528437611"},{title:"In the End",seconds:216,apple:"https://music.apple.com/us/album/528436018?i=528437613"},{title:"A Place for My Head",seconds:185,apple:"https://music.apple.com/us/album/528436018?i=528437708"},{title:"Forgotten",seconds:194,apple:"https://music.apple.com/us/album/528436018?i=528437709"},{title:"Cure for the Itch",seconds:157,apple:"https://music.apple.com/us/album/528436018?i=528437710"},{title:"Pushing Me Away",seconds:192,apple:"https://music.apple.com/us/album/528436018?i=528437711"}]},{title:"новый альбом про любовь",artist:"zhanulka",year:2024,cover:Qg,yt:"https://music.youtube.com/playlist?list=OLAK5uy_lMi4a-0HCqIIwAIxdhWRXBW_b2o-IThIk",apple:"https://music.apple.com/us/album/1731430504",itunes:"https://itunes.apple.com/us/album/_/1731430504?app=itunes&ls=1",total:7,tracks:[{title:"наколки",seconds:123,apple:"https://music.apple.com/us/album/1731430504?i=1731430505"},{title:"не я",seconds:107,apple:"https://music.apple.com/us/album/1731430504?i=1731430506"},{title:"первый скилл",seconds:126,apple:"https://music.apple.com/us/album/1731430504?i=1731430507"},{title:"мурашки",seconds:138,apple:"https://music.apple.com/us/album/1731430504?i=1731430509"},{title:"ток",seconds:173,apple:"https://music.apple.com/us/album/1731430504?i=1731430511"},{title:"лазить по стенам",seconds:153,apple:"https://music.apple.com/us/album/1731430504?i=1731430512"},{title:"кимоно (2021)",seconds:219,apple:"https://music.apple.com/us/album/1731430504?i=1731430513"}]},{title:"miXXXtape III: Смутное Время",artist:"Oxxxymiron",year:2021,cover:e1,yt:"https://music.youtube.com/playlist?list=OLAK5uy_lymf99oCPDYp1nKzrjsAN4ECUJvTo8odk",apple:"https://music.apple.com/us/album/1594946214",itunes:"https://itunes.apple.com/us/album/_/1594946214?app=itunes&ls=1",total:36,tracks:[{title:"Мох",seconds:126,apple:"https://music.apple.com/us/album/1594946214?i=1594946225"},{title:"Погружение",seconds:142,apple:"https://music.apple.com/us/album/1594946214?i=1594946737"},{title:"Flashback",seconds:63,apple:"https://music.apple.com/us/album/1594946214?i=1594946743"},{title:"Reality",seconds:91,apple:"https://music.apple.com/us/album/1594946214?i=1594946757"},{title:"Konstrukt",seconds:93,apple:"https://music.apple.com/us/album/1594946214?i=1594946760"},{title:"Мне скучно жить",seconds:63,apple:"https://music.apple.com/us/album/1594946214?i=1594947199"},{title:"Что такое империя",seconds:95,apple:"https://music.apple.com/us/album/1594946214?i=1594947208"},{title:"Imperial",seconds:78,apple:"https://music.apple.com/us/album/1594946214?i=1594947458"},{title:"Биполярочка",seconds:144,apple:"https://music.apple.com/us/album/1594946214?i=1594947465"},{title:"Северная страна",seconds:55,apple:"https://music.apple.com/us/album/1594946214?i=1594947481"},{title:"В долгий путь",seconds:45,apple:"https://music.apple.com/us/album/1594946214?i=1594947699"},{title:"Athens",seconds:62,apple:"https://music.apple.com/us/album/1594946214?i=1594947709"},{title:"Пора возвращаться домой",seconds:87,apple:"https://music.apple.com/us/album/1594946214?i=1594947713"},{title:"STRUGGLES",seconds:50,apple:"https://music.apple.com/us/album/1594946214?i=1594947725"},{title:"BACK 2 GRIME",seconds:44,apple:"https://music.apple.com/us/album/1594946214?i=1594948098"},{title:"HPL",seconds:94,apple:"https://music.apple.com/us/album/1594946214?i=1594948453"},{title:"Stereocoma",seconds:82,apple:"https://music.apple.com/us/album/1594946214?i=1594948603"},{title:"Дежавю",seconds:97,apple:"https://music.apple.com/us/album/1594946214?i=1594948777"},{title:"Лондонград",seconds:209,apple:"https://music.apple.com/us/album/1594946214?i=1594948784"},{title:"Цунами",seconds:163,apple:"https://music.apple.com/us/album/1594946214?i=1594948793"},{title:"Ветер Перемен",seconds:68,apple:"https://music.apple.com/us/album/1594946214?i=1594948803"},{title:"Tabasco",seconds:57,apple:"https://music.apple.com/us/album/1594946214?i=1594949410"},{title:"Fata Morgana",seconds:40,apple:"https://music.apple.com/us/album/1594946214?i=1594949676"},{title:"Дело нескольких минут",seconds:341,apple:"https://music.apple.com/us/album/1594946214?i=1594949682"},{title:"Машина прогресса",seconds:71,apple:"https://music.apple.com/us/album/1594946214?i=1594949689"},{title:"Сказка о потерянном времени",seconds:96,apple:"https://music.apple.com/us/album/1594946214?i=1594950102"},{title:"В книге все было по-другому",seconds:352,apple:"https://music.apple.com/us/album/1594946214?i=1594950119"},{title:"Под дождём",seconds:116,apple:"https://music.apple.com/us/album/1594946214?i=1594950409"},{title:"Aghori",seconds:42,apple:"https://music.apple.com/us/album/1594946214?i=1594950416"},{title:"Горсвет",seconds:79,apple:"https://music.apple.com/us/album/1594946214?i=1594950417"},{title:"Город под подошвой",seconds:229,apple:"https://music.apple.com/us/album/1594946214?i=1594950696"},{title:"Earth Burns",seconds:90,apple:"https://music.apple.com/us/album/1594946214?i=1594950702"},{title:"Бездыханным",seconds:57,apple:"https://music.apple.com/us/album/1594946214?i=1594950704"},{title:"Безумие",seconds:61,apple:"https://music.apple.com/us/album/1594946214?i=1594950710"},{title:"Организация",seconds:201,apple:"https://music.apple.com/us/album/1594946214?i=1594950725"},{title:"Колесо",seconds:144,apple:"https://music.apple.com/us/album/1594946214?i=1594951304"}]},{title:"Вот мой альбом, сори",artist:"Серега Пират",year:2026,cover:t1,yt:"https://music.youtube.com/playlist?list=OLAK5uy_m9JYh6kU3cPFRtQOEmMjcvlP9rkOGmeKI",apple:"https://music.apple.com/us/album/6781259410",itunes:"https://itunes.apple.com/us/album/_/6781259410?app=itunes&ls=1",total:6,tracks:[{title:"современный ковбой",seconds:174,apple:"https://music.apple.com/us/album/6781259410?i=6781259411"},{title:"в аквапарке",seconds:156,apple:"https://music.apple.com/us/album/6781259410?i=6781259412"},{title:"ну где моя нога",seconds:132,apple:"https://music.apple.com/us/album/6781259410?i=6781259413"},{title:"911",seconds:138,apple:"https://music.apple.com/us/album/6781259410?i=6781259414"},{title:"всем на меня наплевать",seconds:185,apple:"https://music.apple.com/us/album/6781259410?i=6781259415"},{title:"прости я не знаю",seconds:136,apple:"https://music.apple.com/us/album/6781259410?i=6781259716"}]},{title:"Искренний",artist:"FACE",year:2021,cover:n1,yt:"https://music.youtube.com/playlist?list=OLAK5uy_lTHmjXtewPvK4YNc43_k0fEGgoA4GlK-M",apple:"https://music.apple.com/us/album/1560107800",itunes:"https://itunes.apple.com/us/album/_/1560107800?app=itunes&ls=1",total:9,tracks:[{title:"Расстояние",seconds:185,apple:"https://music.apple.com/us/album/1560107800?i=1560107805"},{title:"ДНК",seconds:173,apple:"https://music.apple.com/us/album/1560107800?i=1560107807"},{title:"Домино",seconds:198,apple:"https://music.apple.com/us/album/1560107800?i=1560107812"},{title:"Истерика",seconds:191,apple:"https://music.apple.com/us/album/1560107800?i=1560107822"},{title:"Пей",seconds:200,apple:"https://music.apple.com/us/album/1560107800?i=1560107824"},{title:"Невзаимное Падение",seconds:174,apple:"https://music.apple.com/us/album/1560107800?i=1560108014"},{title:"Коттон",seconds:160,apple:"https://music.apple.com/us/album/1560107800?i=1560108018"},{title:"Через Шторм",seconds:211,apple:"https://music.apple.com/us/album/1560107800?i=1560108030"},{title:"Статус",seconds:187,apple:"https://music.apple.com/us/album/1560107800?i=1560108097"}]}],Qa=[{track:7,title:"Кайен",from:40,to:75},{track:14,title:"Улица Сталеваров",from:15,to:35},{track:8,title:"Figure.09",from:38,to:74},{track:8,title:"In the End",from:44,to:79},{track:3,title:"первый скилл",from:30,to:64},{track:5,title:"Konstrukt",from:0,to:62},{track:3,title:"ну где моя нога",from:1,to:47},{track:1,title:"Расстояние",from:126,to:149}];function pc(i){const e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function i1(i,e){return i?pc((e-i.from)/1.6)*pc((i.to-e)/2.2):1}const r1=""+new URL("01-CP53TD6R.mp3",import.meta.url).href,s1=""+new URL("02-CG0TwWfV.mp3",import.meta.url).href,o1=""+new URL("03-CSs5SiRe.mp3",import.meta.url).href,a1=""+new URL("04-BT255L7U.mp3",import.meta.url).href,l1=""+new URL("05-BNRCMaeq.mp3",import.meta.url).href,c1=""+new URL("06-Bs8Bazpl.mp3",import.meta.url).href,u1=""+new URL("07-uGFz7LZI.mp3",import.meta.url).href,h1=""+new URL("01-B6AIWDcU.mp3",import.meta.url).href,f1=""+new URL("02-2_cmofcQ.mp3",import.meta.url).href,d1=""+new URL("03-v93rnxPL.mp3",import.meta.url).href,p1=""+new URL("04-vGNwLRvc.mp3",import.meta.url).href,m1=""+new URL("05-DFw_DdxS.mp3",import.meta.url).href,g1=""+new URL("06-Bzx0yWKy.mp3",import.meta.url).href,_1=""+new URL("07-BE74g8q-.mp3",import.meta.url).href,v1=""+new URL("14-C60yKJyL.mp3",import.meta.url).href,x1=""+new URL("01-2_SkdEB-.mp3",import.meta.url).href,M1=""+new URL("02-Dkf1vOZ9.mp3",import.meta.url).href,y1=""+new URL("03-DYeGP5Gb.mp3",import.meta.url).href,S1=""+new URL("04-CHfA8whq.mp3",import.meta.url).href,b1=""+new URL("05-CYBmvfhc.mp3",import.meta.url).href,E1=""+new URL("06-C94k-LQt.mp3",import.meta.url).href,w1=""+new URL("07-6no1zBCN.mp3",import.meta.url).href,T1=""+new URL("08-C-kwKHCx.mp3",import.meta.url).href,A1=""+new URL("01-B1AEeDaD.mp3",import.meta.url).href,R1=""+new URL("02-xEgCxptV.mp3",import.meta.url).href,C1=""+new URL("03-CBh0MPlU.mp3",import.meta.url).href,L1=""+new URL("04-CZRkuRO-.mp3",import.meta.url).href,P1=""+new URL("05-B2-i7sWz.mp3",import.meta.url).href,U1=""+new URL("06-DY851c96.mp3",import.meta.url).href,D1=""+new URL("07-D9Ga4C9r.mp3",import.meta.url).href,I1=""+new URL("08-2oncH43-.mp3",import.meta.url).href,N1=""+new URL("01-DrEwmQ2a.mp3",import.meta.url).href,F1=""+new URL("02-CwmQ8-OV.mp3",import.meta.url).href,O1=""+new URL("03-BfEikK4l.mp3",import.meta.url).href,B1=""+new URL("04-BhXON7X4.mp3",import.meta.url).href,z1=""+new URL("05-6hU09Cf7.mp3",import.meta.url).href,k1=""+new URL("06-C0adZUeV.mp3",import.meta.url).href,H1=""+new URL("07-CHfHakte.mp3",import.meta.url).href,V1=""+new URL("01-XQMTTwCD.mp3",import.meta.url).href,G1=""+new URL("02-QYpzpl9f.mp3",import.meta.url).href,W1=""+new URL("03-CNe5nTLZ.mp3",import.meta.url).href,X1=""+new URL("04-CGPtu7FB.mp3",import.meta.url).href,q1=""+new URL("05-C7lCxFH4.mp3",import.meta.url).href,Y1=""+new URL("06-Rdubp3Ec.mp3",import.meta.url).href,j1=""+new URL("07-Cg7YKVW4.mp3",import.meta.url).href,Z1=""+new URL("01-BWWB_XAF.mp3",import.meta.url).href,$1=""+new URL("02-BskRqbSc.mp3",import.meta.url).href,K1=""+new URL("03-B7htmlHD.mp3",import.meta.url).href,J1=""+new URL("04-B7377wZ0.mp3",import.meta.url).href,Q1=""+new URL("05-5oHejHma.mp3",import.meta.url).href,e_=""+new URL("06-bGGG_fTv.mp3",import.meta.url).href,t_=""+new URL("01-DF4UW_2P.mp3",import.meta.url).href,n_=""+new URL("02-GMtaYqc0.mp3",import.meta.url).href,i_=""+new URL("03-j875_pPv.mp3",import.meta.url).href,r_=""+new URL("04-BHL-UDN0.mp3",import.meta.url).href,s_=""+new URL("05-Dr3O_wuL.mp3",import.meta.url).href,o_=""+new URL("06-ClavPYYT.mp3",import.meta.url).href,a_=""+new URL("07-LqVY1XzS.mp3",import.meta.url).href,du=Object.assign({"../media/side-a/audio/01/01.mp3":r1,"../media/side-a/audio/01/02.mp3":s1,"../media/side-a/audio/01/03.mp3":o1,"../media/side-a/audio/01/04.mp3":a1,"../media/side-a/audio/01/05.mp3":l1,"../media/side-a/audio/01/06.mp3":c1,"../media/side-a/audio/01/07.mp3":u1,"../media/side-a/audio/02/01.mp3":h1,"../media/side-a/audio/02/02.mp3":f1,"../media/side-a/audio/02/03.mp3":d1,"../media/side-a/audio/02/04.mp3":p1,"../media/side-a/audio/02/05.mp3":m1,"../media/side-a/audio/02/06.mp3":g1,"../media/side-a/audio/02/07.mp3":_1,"../media/side-a/audio/02/14.mp3":v1,"../media/side-a/audio/03/01.mp3":x1,"../media/side-a/audio/03/02.mp3":M1,"../media/side-a/audio/03/03.mp3":y1,"../media/side-a/audio/03/04.mp3":S1,"../media/side-a/audio/03/05.mp3":b1,"../media/side-a/audio/03/06.mp3":E1,"../media/side-a/audio/03/07.mp3":w1,"../media/side-a/audio/03/08.mp3":T1,"../media/side-a/audio/04/01.mp3":A1,"../media/side-a/audio/04/02.mp3":R1,"../media/side-a/audio/04/03.mp3":C1,"../media/side-a/audio/04/04.mp3":L1,"../media/side-a/audio/04/05.mp3":P1,"../media/side-a/audio/04/06.mp3":U1,"../media/side-a/audio/04/07.mp3":D1,"../media/side-a/audio/04/08.mp3":I1,"../media/side-a/audio/05/01.mp3":N1,"../media/side-a/audio/05/02.mp3":F1,"../media/side-a/audio/05/03.mp3":O1,"../media/side-a/audio/05/04.mp3":B1,"../media/side-a/audio/05/05.mp3":z1,"../media/side-a/audio/05/06.mp3":k1,"../media/side-a/audio/05/07.mp3":H1,"../media/side-a/audio/06/01.mp3":V1,"../media/side-a/audio/06/02.mp3":G1,"../media/side-a/audio/06/03.mp3":W1,"../media/side-a/audio/06/04.mp3":X1,"../media/side-a/audio/06/05.mp3":q1,"../media/side-a/audio/06/06.mp3":Y1,"../media/side-a/audio/06/07.mp3":j1,"../media/side-a/audio/07/01.mp3":Z1,"../media/side-a/audio/07/02.mp3":$1,"../media/side-a/audio/07/03.mp3":K1,"../media/side-a/audio/07/04.mp3":J1,"../media/side-a/audio/07/05.mp3":Q1,"../media/side-a/audio/07/06.mp3":e_,"../media/side-a/audio/08/01.mp3":t_,"../media/side-a/audio/08/02.mp3":n_,"../media/side-a/audio/08/03.mp3":i_,"../media/side-a/audio/08/04.mp3":r_,"../media/side-a/audio/08/05.mp3":s_,"../media/side-a/audio/08/06.mp3":o_,"../media/side-a/audio/08/07.mp3":a_}),pu=i=>String(i).padStart(2,"0"),fs=i=>Math.floor(i/60)+":"+pu(Math.floor(i%60)),l_=7,mu=i=>Math.min(l_,i.tracks.length),yo=i=>i.normalize("NFC").toLowerCase().replace(/ё/g,"е").replace(/[^\p{L}\d]/gu,""),c_=new Map([["первыйскиллитретий","первыйскилл"],["figure9","figure09"]]);function u_(i,e=du){const t=i.map(n=>{const r=new Map(n.tracks.map(({title:s},o)=>[yo(s),o]));return{artist:yo(n.artist),names:r,urls:[]}});for(const[n,r]of Object.entries(e)){let c=function(h){let d=yo(h);return d.startsWith(o.artist)&&(d=d.slice(o.artist.length)),o.names.get(c_.get(d)??d)};const s=n.match(/\/(\d\d)\/([^/]+)\.(mp3|m4a|flac|wav|ogg)$/i);if(!s)continue;const o=t[Number(s[1])-1];if(!o)continue;const a=s[2].trim(),l=a.match(/^(\d{1,2})(?:[ ._–—-]+|$)/),u=c(a)??(l&&c(a.slice(l[0].length)))??(l?Number(l[1])-1:-1);u>=0&&u<o.names.size&&(o.urls[u]??=r)}return t.map(({urls:n})=>n)}function h_(i,e,t=mu,n=()=>{},r=du){const s=u_(i,r),o=new Audio;o.preload="none";const a={album:-1,track:-1,playing:!1,loading:!1,error:!1,missing:!1,blocked:!1,full:!1,time:0,duration:0,cue:null,bass:0,mid:0,treble:0,level:0},l={...a,volume:.68,bins:new Uint8Array(512)};let c,u,h,d,f=0,g=!0;function _(){if(!c&&window.AudioContext)try{c=new window.AudioContext,u=c.createAnalyser(),u.fftSize=1024,u.smoothingTimeConstant=.48,h=c.createGain(),h.connect(u).connect(c.destination),c.createMediaElementSource(o).connect(h),o.volume=1}catch{u=null,h=null}c?.state==="suspended"&&c.resume().catch(()=>{})}function m(z=!1){const O=l.volume*i1(l.cue,l.time);h?z?(h.gain.cancelScheduledValues(c.currentTime),h.gain.value=O):h.gain.setTargetAtTime(O,c.currentTime,.015):o.volume=O}function p(z){l.volume=Math.min(1,Math.max(0,z)),m(),e()}function b(){l.bins.fill(0),l.bass=l.mid=l.treble=l.level=0}function S(){f++,clearInterval(d),l.playing=l.loading=!1,o.pause(),b(),e()}function M(){g=!0,S(),o.hasAttribute("src")&&(o.removeAttribute("src"),o.load()),Object.assign(l,a)}function A(z){g=!0,S(),l.blocked=z?.name==="NotAllowedError",l.error=!l.blocked}function E(){if(g||!l.playing)return;const{cue:z,album:O}=l;g=!0,S(),z&&(l.cue=null,n(O))}function T(){g||!l.playing||(l.time=o.currentTime,l.cue&&(m(),l.time>=l.cue.to&&E()))}function R(){g||o.paused||l.playing&&!l.loading||(l.playing=!0,l.loading=!1,clearInterval(d),l.cue&&(d=setInterval(T,32)),e())}function v(){const z=++f;l.loading=!0,_(),m(!0),o.play().then(()=>{z===f&&R()}).catch(O=>{z===f&&A(O)}),e()}function x(z,O,D=null){const k=i[z],K=k?.tracks[O];if(!K||!D&&O>=t(k))return;const oe=s[z][O];if(M(),Object.assign(l,{album:z,track:O,duration:K.seconds,time:D?.from??0,cue:D,full:!!oe}),!oe){l.missing=l.error=!0,e();return}g=!1,o.src=oe,l.time&&(o.currentTime=l.time),v()}function L(z){const O=Qa[z];O&&x(z,O.track-1,O)}function F(z,O,D=null){g||z!==l.album||O!==l.track||D!==l.cue?x(z,O,D):l.playing||l.loading?S():v()}function U(z){!l.full||!l.duration||l.cue||!Number.isFinite(z)||(l.time=o.currentTime=l.duration*Math.max(0,Math.min(.999,z)),e())}function B(z=1/60){if(T(),!l.playing||!u)return l;u.getByteFrequencyData(l.bins);const O=c.sampleRate/u.fftSize;function D(k,K,oe){const ae=Math.max(1,Math.floor(K/O)),X=Math.min(l.bins.length,Math.max(ae+1,Math.floor(oe/O)));let le=0;for(let q=ae;q<X;q++)le+=l.bins[q]**2;const ue=X>ae?Math.sqrt(le/(X-ae))/255:0,Ee=ue>l[k]?32:9;l[k]+=(ue-l[k])*(1-Math.exp(-z*Ee))}return D("bass",35,220),D("mid",220,2600),D("treble",2600,14e3),l.level=l.bass*.4+l.mid*.4+l.treble*.2,l}return o.addEventListener("loadedmetadata",()=>{if(!(g||!Number.isFinite(o.duration))){if(l.duration=o.duration,l.cue){if(l.duration<l.cue.to){A();return}o.currentTime<l.cue.from&&(o.currentTime=l.cue.from)}e()}}),o.addEventListener("ended",()=>{o.ended&&E()}),o.addEventListener("error",()=>{!g&&o.error&&A(o.error)}),o.addEventListener("playing",R),o.addEventListener("pause",()=>{!g&&l.playing&&o.paused&&!o.ended&&S()}),o.addEventListener("waiting",()=>{!g&&!o.paused&&(l.loading=!0,e())}),o.addEventListener("timeupdate",()=>{g||(T(),e())}),window.addEventListener("pagehide",M),{state:l,read:B,volume:p,seek:U,start:x,pause:S,stop:M,toggle:F,audition:L}}const Nt=960,In=768,un=i=>Math.max(0,Math.min(1,i));function pt(i,e,t){const n=un((i-e)/(t-e));return n*n*(3-2*n)}function gi(i){function e(s,o,a,l,c,u,h){i.beginPath(),i.roundRect(s,o,a,l,c),u&&(i.fillStyle=u,i.fill()),h&&(i.lineWidth=1,i.strokeStyle=h,i.stroke())}function t(s,o,a,l,c="#ececec",u=400,h='"Segoe UI", Arial, sans-serif'){return i.fillStyle=c,i.font=u+" "+l+"px "+h,i.fillText(s,o,a),i.measureText(s).width}function n(s,o,a=1.6){i.strokeStyle=o,i.lineWidth=a,i.lineJoin=i.lineCap="round",i.stroke(new Path2D(s))}function r(s,o,a,l="#cdcdcf",c=1,u=1.5){i.save(),i.translate(o,a),i.scale(c,c),n(s,l,u),i.restore()}return{box:e,text:t,stroke:n,icon:r}}function el(i,e,t,n,r,s,o){const a=un(t)*(e.length-1),l=Math.floor(a);i.drawImage(e[l],n,r,s,o),l!==a&&(i.save(),i.globalAlpha*=a-l,i.drawImage(e[l+1],n,r,s,o),i.restore())}const So='Consolas, "Courier New", monospace',gu=Math.PI*2;function f_(i,e){const t=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});t.drawImage(i,0,0,32,32);const n=t.getImageData(0,0,32,32).data;let r=0,s=[.54,.72,1];const o=Array.from({length:16},()=>[0,0,0,0]);for(let a=0;a<n.length;a+=4){const l=n[a],c=n[a+1],u=n[a+2],h=Math.max(l,c,u),d=h-Math.min(l,c,u);if(d<18||h<45)continue;const f=Math.atan2(Math.sqrt(3)*(c-u),2*l-c-u),g=o[Math.floor((f/gu+1)*16)%16],_=d*d/h;g[0]+=_,g[1]+=_*l,g[2]+=_*c,g[3]+=_*u}for(const[a,l,c,u]of o)if(a>r){r=a;const h=Math.max(l,c,u);s=[l,c,u].map(d=>.075+.925*d/h)}return r>1200?s:[[.92,.71,.37],[.86,.75,.49],[1,.69,.36],[.9,.26,.23],[.76,.6,1],[.48,.65,1],[1,.2,.3],[.65,.85,1]][e]}function _u(i){const e=i.compact?394:338,t=(i.coverX??480)-e/2,n=(i.coverY??475)-e/2;return[[t,n],[t+e,n],[t,n+e]]}function d_(i,e,t,n,r){const{compact:s,index:o,locked:a,signal:l,reduced:c,tint:u,album:h,cover:d}=n;if(!a||n.open>0||!d?.naturalWidth)return;if(n.leaving){const{image:U,x:B,y:z}=n.leaving,O=pt(n.exitProgress,0,1),D=s?394:338,k=D*(1-O);i.save(),i.globalAlpha=1-O*.8,i.beginPath(),i.rect(B-D/2,z-k/2,D,k),i.clip(),i.drawImage(U,B-D/2,z-D/2,D,D),i.restore();return}if(l<=0)return;const[[f,g],[_]]=_u(n),m=_-f,p=m/2,b=c?0:n.time,S=u.map(U=>Math.round(U*255)).join(","),M="rgb("+S+")",A="#fafafa",E=c?0:r.bass,T=c?0:r.treble,R=1-(1-l)**2.4;i.save(),i.translate(f+p,g+p),i.globalAlpha=pt(l,0,.16),i.save(),i.lineWidth=1.15,i.setLineDash([1.7,4.2]);for(let U=0;U<4;U++){const B=304+32*U+E*17;i.strokeStyle=U===1?"rgba("+S+",.63)":"#ffffff65",i.beginPath(),i.ellipse(0,0,B,94+31*U,Math.sin(U*2.35+b*.23)*1.23,0,gu),i.stroke()}i.restore();const v=p+11,x=7+(v-7)*pt(l,0,.24),L=p*R;i.strokeStyle="#ffffff99",i.lineWidth=1,i.strokeRect(-v,-x,v*2,x*2);for(const U of[-1,1])for(const B of[-1,1])i.fillStyle=A,i.fillRect(v*U-5,x*B-1,10,2),i.fillRect(v*U-1,x*B-5,2,10);for(const U of[-1,1]){const B=U*v,z=U*x*.55;i.fillStyle=M,i.fillRect(B,z,U*(13+34*T),1.6),i.fillRect(B+U*6,z-3,U*3,6),i.fillStyle="#ffffffa3",i.fillRect(B,z+6,U*(15+18*E),1)}i.save(),i.beginPath(),i.rect(-p,-L,m,L*2),i.clip(),i.imageSmoothingQuality="high",i.drawImage(d,-p,-p,m,m),i.restore(),R<1&&(i.fillStyle="rgba("+S+","+(1-R)+")",i.fillRect(-p,-L,m,2),i.fillRect(-p,L,m,2));for(const[U,B]of[[-x-27,46],[x+22,30]]){const z=i.createLinearGradient(0,U-B,0,U+B);z.addColorStop(0,"#00000000"),z.addColorStop(.5,"#000000b8"),z.addColorStop(1,"#00000000"),i.fillStyle=z;const O=U<0?U-B:x;i.fillRect(-v,O,v*2,U<0?-x-O:U+B-O)}i.shadowBlur=7,i.shadowColor="#000";const F=r.album===o&&r.track>=0?h.tracks[r.track].title:Qa[o].title;e(h.title,-v,-x-38,s?31:23,A,650,"left",v*2),e(h.artist+" / "+h.year,-v,-x-12,s?23:17,"#e1e3e7",450,"left",v*2,So),e(F,-v,x+30,s?25:20,A,500,"left",v*2-85,So),e(fs(r.time),v,x+30,s?24:19,M,600,"right",78,So),i.restore(),t("open",f-11,g-11,m+22,m+22)}const bo=960,Eo=900,Ot="#fbfaf5",gn="#bbbcbf";let Ct="#ff6541";const wo='"Segoe UI", Arial, sans-serif',ts="Consolas, monospace";function p_(){const i=document.createElement("canvas");i.width=1440,i.height=1350;const e=i.getContext("2d");e.scale(1.5,1.5);const t=new Cs(i);t.generateMipmaps=!1,t.minFilter=Lt;let n=[],r="",s=0;function o(E,T,R,v,x){n.push({id:E,x:T,y:R,w:v,h:x})}function a(E,T){return n.find(R=>E>=R.x&&T>=R.y&&E<=R.x+R.w&&T<=R.y+R.h)?.id}function l(E,T,R,v,x=Ot,L=500,F="left",U=900,B=wo){e.font=L+" "+v+"px "+B,e.fillStyle=x,e.textAlign=F,e.fillText(E,T,R,U)}function c(E,T,R,v,x,L=0){e.fillStyle=x,e.beginPath(),e.roundRect(E,T,R,v,L),e.fill()}function u(E,T=Ot,R=3){e.lineWidth=R,e.lineCap=e.lineJoin="round",e.strokeStyle=T,e.stroke(new Path2D(E))}function h(E,T,R,v,x=1){e.save(),e.translate(E,T),e.scale(R*x,x),u("M-16 0H16M3 -13L16 0L3 13",v?Ct:Ot,3),e.restore()}function d(E,T,R,v,x,L){if(c(E-R,T-R,2*R,2*R,v?Ct:Ot,R),x){f(E,T,R*.49,"#111");return}L?(c(E-R*.31,T-R*.4,R*.21,R*.8,"#111",1),c(E+R*.11,T-R*.4,R*.21,R*.8,"#111",1)):(e.beginPath(),e.moveTo(E-R*.24,T-R*.43),e.lineTo(E+R*.46,T),e.lineTo(E-R*.24,T+R*.43),e.closePath(),e.fillStyle="#111",e.fill())}function f(E,T,R,v=Ct){e.strokeStyle=v,e.lineWidth=4,e.beginPath(),e.arc(E,T,R,s*7,s*7+Math.PI*1.5),e.stroke()}function g(E,T,R,v,x,L=Ot,F=600){e.font=F+" "+x+"px "+wo;let U="",B="";for(const z of E.split(" ")){const O=U?U+" "+z:z;U&&(B||e.measureText(O).width>v)?B+=(B?" ":"")+z:U=O}l(U,T,R,x,L,F,"left",v),B&&l(B,T,R+x*1.07,x,L,F,"left",v)}function _(E,T,R){const{index:v,album:x,more:L,loadingMore:F}=E,U=R?75:424,B=R?810:465,z=R?307:164,O=R?78:64,D=E.count,k=x.total>D;e.save(),e.beginPath(),e.rect(U-8,z-1,B+16,D*O+62),e.clip();const K=pt(L,0,1)*(O*2.7+35);e.translate(0,-K);for(let ae=0;ae<D;ae++){const X=x.tracks[ae],le="song"+ae,ue=z+O*ae,Ee=T.album===v&&T.track===ae,q=r===le,J=Ee?Ct:Ot;(Ee||q)&&c(U-6,ue+1,B+12,O-2,q?"#ffffff1d":"#ffffff0d",8);const pe=Math.max(ue-K,z);ue-K+O>z&&o(le,U-6,pe,B+12,ue-K+O-pe);const ye=ue+O/2;if(Ee&&T.loading)f(U+23,ye,10);else if(Ee&&T.playing)for(let qe=0;qe<4;qe++){const I=7+22*T.bins[[1,4,9,17][qe]]/255;c(U+10+8*qe,ye-I/2,5,I,Ct,2)}else q?l("▶",U+8,ye+8,23,Ct):l(pu(ae+1),U+6,ye+8,R?35:22,Ee?Ct:gn,400,"left",48,ts);const Me=R?41:27;e.font="550 "+Me+"px "+wo;const De=B-(R?187:138);e.measureText(X.title).width>De*1.25?g(X.title,U+57,ye-3,De,R?31:21,J,550):l(X.title,U+57,ye+Me*.34,Me,J,550,"left",De),l(fs(X.seconds),U+B-6,ye+8,R?34:23,Ee?Ct:gn,400,"right",100,ts),c(U,ue+O-1,B,1.2,"#ffffff25")}const oe=z+O*D;if(k)if(F)f(U+B/2,oe+30,13);else if(L===0)l("Ещё "+(x.total-D)+"  ↓",U+B/2,oe+37,R?38:23,r==="more"?Ot:gn,500,"center"),o("more",U,oe,B,57);else{const ae=oe+21;c(U-5,ae,B+10,O*2.7+18,"#ffffff0d",14),l(x.yt.includes("/search?")?"Найти альбом":"Прослушать альбом полностью",U+B/2,ae+48,R?34:25,Ot,500,"center",B-20),l("можете на",U+B/2,ae+80,R?32:25,Ot,500,"center"),l("YTMusic ↗",U+B/2,ae+125,R?41:32,r==="youtube"?Ot:Ct,650,"center"),l("↑   К трекам",U+B/2,ae+178,R?28:21,gn,500,"center"),o("youtube",U,ae-K,B,145),o("less",U,ae+145-K,B,64)}e.restore()}function m(E,T){const{index:R,compact:v}=E,x=T.album===R,L=723;for(const D of[-1,1]){const k=D<0?"prev":"next",K=176+D*79;e.save(),e.translate(K,L),e.scale(D,1),e.fillStyle=r===k?Ct:Ot,e.fill(new Path2D("M-12 -14L9 0L-12 14Z M9 -14H14V14H9Z")),e.restore(),o(k,K-32,680,64,86)}d(176,L,37,r==="play",T.loading&&x,T.playing&&x),o("play",132,680,88,86);const F=322,U=541,B=x&&!T.error?T.time:0,z=x&&!T.error?T.duration:0,O=z?un(B/z):0;if(c(F,L-3,U,6,"#ffffff45",3),c(F,L-3,U*O,6,Ot,3),z&&!T.cue&&(c(F+U*O-9,L-9,18,18,Ct,9),o("seek",F-10,L-23,U+20,61)),l(fs(B),F,L-22,v?27:21,gn,400,"left",85,ts),l(z?fs(z):"–:––",F+U,L-22,v?27:21,gn,400,"right",85,ts),x&&T.error)l("Открыть на YTMusic ↗",F+U/2,L-22,22,Ct,600,"center",340),o("youtube",F+73,L-63,392,46);else if(x&&T.playing)for(let D=0;D<32;D++)c(F+108+D*10,L-20,6,-Math.max(3,28*T.bins[D+1]/255),Ct,1);else l(x&&T.cue?"Отрывок":"Полная запись",F+U/2,L-22,v?27:21,gn,500,"center");l("Слушать альбом на YTMusic ↗",480,806,v?31:23,r==="youtube"?Ct:gn,450,"center"),o("youtube",190,767,580,60)}function p(E){const{open:T,compact:R,cover:v}=E;if(!v?.naturalWidth)return;const x=R?157:300,L=R?99:83,F=R?140:175,[U,B,z]=_u(E),O=pt(T,0,1),D=Math.sin(Math.PI*O),k=(K,oe)=>K+(oe-K)*O;e.save(),e.transform(k(B[0]-U[0],x)+D*54,k(B[1]-U[1],0)-D*18,k(z[0]-U[0],0)+D*18,k(z[1]-U[1],x)+D*54,k(U[0],L)-D*36,k(U[1],F)-D*63),e.shadowColor="#080708aa",e.shadowBlur=27,e.shadowOffsetY=16,e.drawImage(v,0,0,1,1),e.restore()}function b(E,T){const{index:R,album:v,compact:x,open:L}=E,F=e.createRadialGradient(216,-70,0,303,56,778);F.addColorStop(0,"rgb("+E.tint.map(z=>Math.round(z*134)).join(",")+")"),F.addColorStop(.59,"#201e22"),F.addColorStop(1,"#070709"),e.save(),e.globalAlpha=pt(L,.06,.78),c(0,0,bo,Eo,F),e.globalAlpha=pt(L,.36,1),e.translate(0,36*(1-e.globalAlpha)),h(123,108,-1,r==="back",.8),l("Кассеты",151,117,x?32:26,r==="back"?Ct:Ot,550),o("back",79,58,242,86),l(v.year+"    /    "+v.total+" "+S(v.total),849,117,x?30:24,gn,500,"right");const U=x?282:83,B=x?588:300;g(v.title,U,x?191:531,B,x?42:36,Ot,700),l(v.artist,U,x?286:633,x?35:26,gn,500,"left",B),_(E,T,x),m(E,T),e.restore(),p(E)}function S(E){return E%100>10&&E%100<15?"треков":E%10===1?"трек":E%10>=2&&E%10<=4?"трека":"треков"}function M(){c(0,0,bo,Eo,"#15141a"),e.save(),e.translate(470,441),e.rotate(-.16),c(-382,-248,764,496,"#f1e4d0",29);for(let E=0;E<3;E++)c(-349,-203+E*24,698,13,"#17171b");c(-300,-52,600,209,"#17171b",104);for(const E of[-192,192])c(E-67,-14,134,134,"#efe6d6",68),c(E-37,16,74,74,"#17171b",37);c(-330,-125,660,9,"#17171b"),e.restore(),t.needsUpdate=!0}function A(E,T){n=[],Ct="rgb("+E.tint.map(R=>Math.round(76+R*179)).join(",")+")",r=E.hot,s=E.time,e.clearRect(0,0,bo,Eo),E.open===0?d_(e,l,o,E,T):b(E,T),t.needsUpdate=!0}return M(),{texture:t,pick:a,draw:A}}function bs(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Pt;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(const u in s){const h=mc(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);const g=mc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function mc(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new Yt(o,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){const _=u.getComponent(d,g);a.setComponent(d+h,g,_)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}const qn=.692,Jt=.105,m_=.151,dr=2.78,To=1.39,ds=.165,Bt=328965,g_=1118481,ns=11250603,Ao=15658734;function is(){const i=[];function e(s,o){const a=s.index?s.toNonIndexed():s,l=new $e(o),c=new Float32Array(a.attributes.position.count*3);for(let u=0;u<c.length;u+=3)l.toArray(c,u);a.setAttribute("color",new Yt(c,3)),i.push(a)}function t(s,o,a,l,c,u,h,d=0){e(new Kn(l,c,u).rotateZ(d).translate(s,o,a),h)}function n(s,o,a,l,c=36){const u=a.map(([h,d])=>new fe(h,d));e(new Ps(u,c).rotateX(Math.PI/2).translate(s,o,0),l)}function r(s=!1){const o=bs(i);return s?bs([o,o.clone().rotateY(Math.PI)]):o}return{add:e,bar:t,turn:n,finish:r}}function tr(i,e,t,n=0){const r=new Rr,s=i/2,o=n+e/2,a=n-e/2;return r.moveTo(-s+t,a),r.lineTo(s-t,a),r.quadraticCurveTo(s,a,s,a+t),r.lineTo(s,o-t),r.quadraticCurveTo(s,o,s-t,o),r.lineTo(-s+t,o),r.quadraticCurveTo(-s,o,-s,o-t),r.lineTo(-s,a+t),r.quadraticCurveTo(-s,a,-s+t,a),r}function nr(i,e,t,n){const r=new Ss;r.absarc(e,t,n,0,Math.PI*2,!0),i.holes.push(r)}function rs(i,e,t,n,r){return new Ya(i,{depth:t,bevelThickness:n,bevelSize:n,steps:1,bevelSegments:n>.01?2:1,curveSegments:r}).translate(0,0,e)}function __(){const t=new Uint8Array(524288);let n=501;const r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let o=1;o<t.length;o+=4)t[o]=125+r()*74;for(let o=0;o<180;o++){const a=Math.PI*r(),l=r()*512,c=r()*256,u=2+r()**3*44;for(let h=0;h<u;h++){const d=Math.floor(l+Math.cos(a)*h)&511,f=Math.floor(c+Math.sin(a)*h)&255;t[4*(d+f*512)+1]=o%3?234:78}}const s=new Va(t,512,256);return s.wrapS=s.wrapT=gr,s.generateMipmaps=!0,s.magFilter=Lt,s.minFilter=cn,s.needsUpdate=!0,s}function v_(){const i=is(),e=is(),t=is(),n=is(),r=tr(3.156,1.986,.064),s=tr(dr+.016,To+.016,.05,ds),o=tr(dr,To,.048,ds);for(const g of[r,s,o])g.holes.push(tr(.74,.298,.038,Jt));n.add(rs(tr(.721,.28,.036,Jt),.131,.009,.005,4),3421236);for(let g=-4;g<=4;g++)e.bar(.07*g,Jt-.092,.147,.008,g%2?.025:.046,.001,ns);for(const g of[-1,1]){const _=g<0?.617:.477;i.turn(g*qn,Jt,[[_,0],[_,.082],[_-.005,.089],[.319,.089],[.317,0]],2500134,40);for(let m=0;m<5;m++){const p=_-.012-m*.022;i.turn(g*qn,Jt,[[p,.089],[p-.003,.09],[p-.006,.089]],5263440,32)}}const a=new Rr([new fe(-1.095,-1.007),new fe(-.928,-.641),new fe(.928,-.641),new fe(1.095,-1.007)]);for(const g of[-1,1]){const _=g*qn;nr(r,_,Jt,.254),nr(s,_,Jt,.257);for(const m of[.51,.804])nr(r,g*m,-.84,.086),nr(a,g*m,-.84,.077);i.turn(_,Jt,[[.274,.137],[.264,.152],[.245,.155],[.227,.146],[.224,.139],[.224,0]],Bt,48),e.turn(_,Jt,[[.249,.153],[.247,.157],[.242,.157],[.239,.153]],ns,48);for(let m=0;m<24;m++)i.bar(1.505*g,-.384+m*.047,.146,.115,.011,.008,2697513);i.bar(1.428*g,.165,.146,.012,1.37,.007,Bt),i.bar(1.09*g,-.824,.147,.366,.018,.006,Bt,-g*1.145),i.bar(1.569*g,0,.006,.027,1.895,.012,Bt),e.bar(1.595*g,0,.113,.003,1.87,.008,4737096);for(let m=0;m<4;m++)i.bar(1.599*g,-.775+m*.04,.07,.002,.013,.087,3158064);e.bar(g*.88,1.013,.115,1.18,.004,.006,5592405),i.bar(g*1.136,1.017,.063,.382,.004,.126,Bt),i.bar(g*1.136,1.019,.066,.274,.002,.083,6579300),i.bar(g*.804,1.019,.068,.135,.002,.08,3355443),e.turn(g*1.242,-.849,[[.076,.143],[.066,.15],[.043,.15],[.04,.143]],6974058,18),i.turn(g*1.242,-.849,[[.036,.143],[.033,.151],[0,.151]],Bt,18);for(const m of[-.916,.914]){const p=g*1.491;i.turn(p,m,[[.074,.144],[.062,.153],[.001,.153]],Bt,16),e.turn(p,m,[[.049,.152],[.044,.159],[.028,.162],[0,.163]],ns,16);for(let b=0;b<2;b++)i.bar(p,m,.163,.061,.012,.003,Bt,.31*g+m+b*Math.PI/2)}}i.add(rs(r,.037,.086,.022,10),g_),i.add(rs(s,.146,.002,.0015,6),Bt),i.add(rs(a,.151,.021,.008,8),2171171),i.bar(0,1.005,.006,3.015,.01,.015,Bt),i.bar(0,-1.004,.006,3.015,.01,.015,Bt),i.bar(0,-1.014,.055,2.13,.006,.102,2434341);for(let g=-2;g<=2;g++){const _=g*.415,m=g===0?.37:Math.abs(g)===1?.219:.18;i.bar(_,-1.016,.087,m+.06,.004,.174,Bt),e.bar(_,-1.0184,.079,m,8e-4,.156,g?14342874:Ao),i.bar(_-m*.5,-1.0184,.08,.008,8e-4,.158,6250335)}for(const g of[-1,1])n.bar(g*.736,-1.0196,.089,.599,8e-4,.174,6908265);i.turn(0,-.725,[[.068,.18],[.059,.184],[0,.184]],Bt,18),e.turn(0,-.725,[[.045,.183],[.038,.188],[0,.188]],ns,18);for(let g=0;g<2;g++)i.bar(0,-.725,.1885,.053,.011,.003,Bt,.36+g*Math.PI/2);t.turn(0,0,[[.204,0],[.204,.095],[.2,.104],[.161,.104],[.153,.099],[.153,0]],Ao,40);for(let g=0;g<6;g++){const _=g*Math.PI/3;t.bar(.14*Math.cos(_),.14*Math.sin(_),.051,.045,.055,.102,Ao,_),t.bar(.18*Math.cos(_),.18*Math.sin(_),.104,.021,.036,.003,g?10066329:3487029,_)}for(const g of[-qn,qn])nr(o,g,Jt,.26);const l=new Us(o,24).translate(0,0,m_),{uv:c,position:u}=l.attributes;for(let g=0;g<u.count;g++)c.setXY(g,u.getX(g)/dr+.5,(u.getY(g)-ds)/To+.5);const h=bs([l,l.clone().rotateY(Math.PI)]),d=__();function f(g,_){return new pn({roughness:g,metalness:_,roughnessMap:d,vertexColors:!0})}return{body:new _t(i.finish(!0),f(.245,.13)),trim:new _t(e.finish(!0),f(.226,.57)),window:new _t(n.finish(!0),new pn({vertexColors:!0,transparent:!0,opacity:.31,roughness:.123,depthWrite:!1})),reel:new _t(t.finish(!0),f(.67,.05)),paper:h,roughnessMap:d}}function x_(i,e,t){const n=document.createElement("canvas");n.width=1024,n.height=512;const r=n.getContext("2d",{alpha:!1}),s=(t?[2,3]:[2,5,7]).includes(e),o=(t?[0,1,7]:[3,4,6]).includes(e),a=s?"#e7e7e7":"#060606",l=s?"#080808":"#f2f2f2";function c(b,S,M,A,E=l){r.fillStyle=E,r.fillRect(b,S,M,A)}function u(b,S,M,A,E,T=700,R=l,v="Arial,sans-serif"){r.fillStyle=R,r.font=T+" "+A+"px "+v,r.fillText(b,S,M,E)}c(0,0,1024,512,a);const h="Consolas,monospace",d=String(e+1).padStart(2,"0"),f=["UX","HF","METAL-XR","CDit","HF-S","UX-Pro","CDix","EF"][e%8],g=["90","60","100","74","60","90","74","60"][e%8];if(o){for(let b=0;b<5;b++)c(0,12*b,1024,3+b);c(0,61,1024,88),u(i.artist.toUpperCase(),22,125,65,674,900,a),u(f,730,125,52,256,800,a)}else u(i.artist.toUpperCase(),14,77,85,658,900),u("STEREO   /   "+i.year,19,119,29,400,600,l,h),u(f,701,69,60,296,800),u("HIGH FIDELITY",704,114,33,306,700),c(15,139,993,4);const _=256+(ds-Jt)*1024/dr,m=qn*1024/dr;s&&(r.fillStyle="#151515",r.beginPath(),r.roundRect(512-m-112,_-112,2*m+224,224,112),r.fill());for(const b of[-1,1]){const S=512+m*b;r.lineWidth=6,r.strokeStyle=s?"#777777":l,r.beginPath(),r.arc(S,_,101,0,Math.PI*2),r.stroke()}u(t?"B":"A",33,278,98,93,900),c(26,309,83,8),r.fillStyle=l,r.beginPath(),r.moveTo(98,291),r.lineTo(130,313),r.lineTo(98,335),r.fill(),u(g,885,273,88,124,800),u(s?"TYPE I":"TYPE II",890,319,31,125,700),u("NR   /   "+d,895,353,20,104,500,l,h);for(let b=-6;b<=6;b++)c(511+b*19,_+63,3,b%3?7:13,"#bdbdbd");c(15,403,993,7),u(t?"S T E R E O   /   "+f:i.title,17,478,54,762,700),u("C — "+d,817,478,43,173,700,l,h);const p=new Cs(n);return p.colorSpace=Xt,p.anisotropy=8,p}function M_(i){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=min(outgoingLight,vec3(3.2));
#include <opaque_fragment>`)}let li;function y_(i,e,t=!1){li??=v_();const n=new wt;n.name="SIDE A / "+i.title;const r=x_(i,e,t),s=new _t(li.paper,new pn({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:.14,roughnessMap:li.roughnessMap,roughness:.42,metalness:.03})),o=[-qn,qn].map((a,l)=>{const c=li.reel.clone();return c.position.set(a,Jt,0),c.rotation.z=(e+1)*.52+l*.4,c});n.add(li.body.clone(),li.trim.clone(),li.window.clone(),s,...o);for(const{material:a}of n.children)a.onBeforeCompile=M_;return{group:n,reels:o,label:s}}const Es=[[-1.088,-.59,1.59,.339,-.042,.226],[.333,.236,1.534,-1.419,.299,-.276],[1.752,1.175,1.6,.376,.097,-.216],[3.093,2.121,1.688,1.789,.238,.186],[4.674,2.944,1.561,2.988,.072,-.188],[5.933,3.919,1.54,7.224,.116,.164],[7.305,4.772,1.603,5.878,.144,-.28],[8.473,5.761,1.581,9.925,.036,.177],[1.844,-.94,1.604,.249,.103,-.174],[3.027,-.035,1.626,1.414,-.144,-.177],[4.421,.898,1.51,-.732,.276,-.05],[6.185,1.701,1.668,4.78,.011,-.154],[7.773,2.647,1.58,9.333,-.127,-.213],[9.15,3.591,1.594,7.962,.283,.11],[10.325,4.453,1.512,9.258,.006,-.214],[11.485,5.371,1.599,12.663,.107,.106]],Ar=7.2,tl=10.96,Bi=(i,e)=>(i%e+e)%e,S_=(i,e)=>Bi(i+e/2,e)-e/2;function b_(i,e,t){const[n,r,s,o,a,l]=Es[i],c=e*tl;t.position.set(Math.sin(n+c)*s,r+e*Ar,Math.cos(n+c)*s),t.rotation.set(a,o+c,l,"YXZ"),t.rotateX(-Math.PI*.5),t.scale.z=.74}function gc(i,e){const t=Math.min(e,2.1);return-Math.expm1(-i*t)/-Math.expm1(-i*2.1)}const E_=i=>i<8?i:Bi(i+4,8),w_=(i,e)=>e?8+Bi(i+4,8):i;function T_(){let i=0,e=0,t=null,n=null,r=0;function s(l,c){const u=c?.slot??w_(l,n?.slot>=8),[h,d]=Es[u],f=-.48,g=c?.cycle??Math.round((f-e-d)/Ar),_=i+S_(-h-g*tl-i,2*Math.PI);n={slot:u,cycle:g},t={angle:i,lift:e,toAngle:_,toLift:f-d-g*Ar},r=0}function o(){t=null,n=null,r=0}function a(l,c){r+=l,t?(c&&(r=2.1),i=xt.lerp(t.angle,t.toAngle,gc(4.32,r)),e=xt.lerp(t.lift,t.toLift,gc(3.19,r)),r>=2.1&&(t=null)):!n&&!c&&(i+=.84*l,e-=.074*l);const u=t?(t.toAngle-t.angle)*4.32*Math.exp(-4.32*r):0,h=t?(t.toLift-t.lift)*3.19*Math.exp(-3.19*r):0;return{angle:i,lift:e,turn:u,rise:h,selected:n,elapsed:r}}return{aim:s,release:o,step:a}}const _c=new fn(new N(-1.6,-1.02,-.19),new N(1.6,1.02,.19));function A_(i,e){const t=new Ha,n=new zt(43,960/900,.25,18),r=new Ze,s=new Rs,o=new Ka,a=new N;t.environment=i,t.environmentIntensity=.215,t.background=new $e(0),t.fog=new ka(0,.077);const l=new wt,c=new wt;l.position.set(.17,0,-7.42),l.rotation.set(.044,0,-.083,"ZXY"),l.add(c),l.updateMatrixWorld(),t.add(l);const u=T_(),h=new Ze,d=new Ze,f=new fn,g=new fn(new N(-1,-1,-1),new N(1,1,1)),_=new Ze,m=new Ze,p=new Ze,b=new On,S=new N(0,1,0),M=new N,A=new N(1,1,1);function E(X,le,ue,Ee){const q=new us(16777215,X);q.position.set(le,ue,Ee-7.42),q.target.position.set(0,0,-7.42),t.add(q,q.target)}E(2.1,-4,7,2),E(.8,4,-4,1),E(4.7,-1,1,-6);for(const[X,le,ue,Ee]of[[2.3,1.97,1.6,15],[-2.8,-1.2,1.1,10],[.45,3.25,-2.8,31]]){const q=new _a(16777215,Ee,5);q.position.set(X,le,ue-7.42),t.add(q)}const T=Es.map((X,le)=>{const ue=E_(le),Ee=y_(e[ue],ue,le>=8);return[Ee.group,Ee.group.clone()].map(q=>(c.add(q),{group:q,slot:le,i:ue,cycle:NaN}))});let R=0,v=null,x=null,L=null;function F(X,le){o.setFromCamera({x:X/480-1,y:1-le/450},n);let ue=1/0,Ee=null;for(const q of T)for(const J of q){const{group:pe}=J;if(!pe.visible||(s.copy(o.ray).applyMatrix4(r.copy(pe.matrixWorld).invert()),!s.intersectBox(_c,a)))continue;const ye=a.applyMatrix4(pe.matrixWorld).distanceTo(o.ray.origin);ye<ue&&(ue=ye,Ee=J)}return Ee}function U(X,le){const ue=F(X,le);return ue&&{slot:ue.slot,cycle:ue.cycle,index:ue.i}}const B=new Ze().makeScale(1/1.61,1/1.03,1/.2),z=[null,null];function O(X,le,ue,Ee,q){const J=X&&F(X.x,X.y);if(J&&!z.includes(J)){const pe=q.x<=q.y?0:1;z[pe]=J,q.setComponent(pe,0)}for(let pe=0;pe<2;pe++){const ye=z[pe];if(!ye)continue;const Me=ye===J?1:0,De=ue?Me:xt.damp(q.getComponent(pe),Me,Me?19:15,le),qe=Math.abs(De-Me)<.005?Me:De;if(q.setComponent(pe,qe),!qe&&!Me){z[pe]=null;continue}Ee[pe].multiplyMatrices(h,ye.group.matrix).invert().premultiply(B)}}function D(){x=null,L=null,u.release()}function k(X,le){x=null,u.aim(X,le??(!L&&X===R?v:null))}function K(X){return!X||X.slot===L?.slot&&X.cycle===L.cycle}function oe(){x=null}function ae(X,le,ue,Ee){if(x)return x;const{angle:q,lift:J,turn:pe,rise:ye,selected:Me,elapsed:De}=u.step(ue,Ee);L=Me,c.rotation.y=q,c.position.y=J,c.updateMatrix(),m.multiplyMatrices(n.projectionMatrix,l.matrixWorld),h.multiplyMatrices(m,c.matrix);let qe=-1/0,I=480,ie=495;for(const[Q,xe]of T.entries()){const[he,_e,ze]=Es[Q],ke=Math.floor((-J-_e)/Ar);for(const C of xe){const{group:y,i:G}=C,Y=ke+(C===xe[1]?1:0),se=_e+J+Y*Ar;if(y.visible=Math.abs(se)<5.35,!!y.visible)if(Y!==C.cycle&&(b_(Q,Y,y),y.updateMatrix(),C.cycle=Y),d.multiplyMatrices(h,y.matrix),y.visible=f.copy(_c).applyMatrix4(d).intersectsBox(g),Me)Q===Me.slot&&Y===Me.cycle&&(a.copy(y.position).applyAxisAngle(S,q),a.y+=J,a.applyMatrix4(l.matrixWorld).project(n),I=(a.x+1)*480,ie=(1-a.y)*450);else{const P=ze*Math.cos(he+q+Y*tl)-Math.abs(se+.46);P>qe&&(qe=P,R=G,v={slot:Q,cycle:Y})}}}X.setRenderTarget(le),X.render(t,n),X.setRenderTarget(null);const ne=Math.min(.013,.105/Math.max(1,Math.abs(pe)));p.compose(M.set(0,J-ye*ne,0),b.setFromAxisAngle(S,q-pe*ne),A),_.copy(m).multiply(p).multiply(r.copy(c.matrix).invert()).multiply(r.copy(m).invert());const ee={index:R,motion:Math.abs(pe)+Math.abs(ye),anchorX:I,anchorY:ie,elapsed:De};return Me&&De>=2.1&&(x=ee),ee}return{center:k,release:D,render:ae,pick:U,highlight:O,shutter:_,isCurrent:K,resize:oe}}const ir=new N;function Kt(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ir.copy(e),ir[n]=0,ir.normalize();const c=.5*o/(o+a),u=1-ir.angleTo(i)/l;return Math.sign(ir[t])===1?u*c:a/(o+a)+c+c*(1-u)}class Ns extends Kn{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new N,c=new N,u=new N(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new N,m=.5/o;for(let p=0,b=0;p<h.length;p+=3,b+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[b+0]=Kt(_,c,"z","y",s,n),f[b+1]=1-Kt(_,c,"y","z",s,t);break;case 1:_.set(-1,0,0),f[b+0]=1-Kt(_,c,"z","y",s,n),f[b+1]=1-Kt(_,c,"y","z",s,t);break;case 2:_.set(0,1,0),f[b+0]=1-Kt(_,c,"x","z",s,e),f[b+1]=Kt(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),f[b+0]=1-Kt(_,c,"x","z",s,e),f[b+1]=1-Kt(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),f[b+0]=1-Kt(_,c,"x","y",s,e),f[b+1]=1-Kt(_,c,"y","x",s,t);break;case 5:_.set(0,0,-1),f[b+0]=Kt(_,c,"x","y",s,e),f[b+1]=1-Kt(_,c,"y","x",s,t);break}}static fromJSON(e){return new Ns(e.width,e.height,e.depth,e.segments,e.radius)}}const R_={black:[2302754,.46,.16],trim:[4868423,.34,.46],dark:[1052688,.72,.08],rubber:[1381652,.71,.02],steel:[8485746,.32,.52],silver:[13814459,.29,.45],wood:[6767406,.4,.03],graphite:[3157806,.43,.22],ebony:[1973789,.47,.12],slate:[3158324,.6,.18],wire:[2170397,.46,.02],copper:[4335651,.45,.12],red:[8987933,.34,.1],cream:[12300182,.52,.1],void:[263171,.9,0]};function C_(){let i=4317638;const e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=1024,n=new Uint8Array(t*t*4);for(let s=0;s<n.length;s+=4)n[s]=255*e(),n[s+1]=255*e(),n[s+3]=e()>.996?85+170*e():0;for(let s=0;s<370;s++){let o=e()*t,a=e()*t,l=e()*Math.PI*2;const c=e()**4*153+5,u=65+145*e();for(let h=0;h<c;h+=.65){const d=Math.sin(h/c*Math.PI)*u*(.6+.4*e()),f=Math.floor(o),g=Math.floor(a);for(let _=f;_<=f+1;_++)for(let m=g;m<=g+1;m++){const p=((m&t-1)*t+(_&t-1))*4+2;n[p]=Math.max(n[p],d*(1-Math.abs(o-_))*(1-Math.abs(a-m)))}o+=.65*Math.sin(l),a+=.65*Math.cos(l),l+=(e()-.5)*.017}}const r=new Va(n,t,t);return r.wrapS=r.wrapT=gr,r.magFilter=Lt,r.minFilter=cn,r.anisotropy=4,r.generateMipmaps=!0,r.needsUpdate=!0,r}const vu=C_(),L_=`
  varying vec4 vSurface;
  uniform sampler2D patina;
  vec4 grainAt(vec3 p,vec3 w){
    return texture2D(patina,p.zy)*w.x+
           texture2D(patina,p.xz)*w.y+
           texture2D(patina,p.xy)*w.z;
  }
`,P_={plastic:`
    float stipple=smoothstep(.18,.8,fine.r*.61+grain.g*.39)-.5;
    relief+=.00021*stipple;
    gloss+=.15*stipple;
    diffuseColor.rgb*=1.+.22*stipple;
  `,wood:`
    vec3 vein=p*vec3(.39,.012,.39);
    vein.xz+=.004*sin(p.y*4.+p.xz*12.)+.0012*(age-.5);
    float fibre=grainAt(vein,w).g-.5;
    float growth=grainAt(vein*.12,w).r-.5;
    diffuseColor.rgb*=1.+vec3(.5,.62,.7)*fibre+.36*growth;
    relief+=.00018*fibre;
    gloss+=.09*fibre;
  `,metal:`
    float brush=grainAt(p*vec3(.018,.83,.018),w).g-.5;
    relief+=.000072*brush;
    gloss+=.19*brush;
    diffuseColor.rgb*=1.+.17*brush;
  `,vinyl:`
    relief+=.00010*(fine.g-.5);
    gloss+=.09*(fine.r-.5);
    diffuseColor.rgb*=1.+.14*(fine.r-.5);
  `,paper:`
    relief+=.00026*(fine.g+grain.r-1.);
    diffuseColor.rgb*=1.+.38*(grain.r-.5)+.22*(fine.g-.5);
  `};function Fs(i,e){return i.userData.textured=!0,i.customProgramCacheKey=()=>e,i.onBeforeCompile=t=>{t.uniforms.patina={value:vu},t.vertexShader=`attribute vec3 grainPosition; varying vec4 vSurface;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSurface=vec4(grainPosition,(modelMatrix*vec4(transformed,1.)).y);`),t.fragmentShader=L_+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 p=vSurface.xyz;
        vec3 area=cross(dFdx(p),dFdy(p));
        vec3 w=abs(area)*inversesqrt(max(dot(area,area),1.e-24));
        w*=w; w*=w; w/=max(dot(w,vec3(1.)),.001);
        vec4 grain=grainAt(p*.39,w);
        vec4 fine=grainAt(p*.94+vec3(.13,.41,.81),w);
        vec2 st=p.xy+p.z*vec2(.71,.51);
        float age=.5*(texture2D(patina,st*.014).r+texture2D(patina,st*.004).g);
        float scratch=grain.b*(.4+fine.g);
        float relief=-.00023*scratch;
        float gloss=.13*(age-.5)+.18*scratch;
        diffuseColor.rgb*=.84+.32*age+.12*(fine.g-.5);
        ${P_[e]}
        diffuseColor.rgb+=vec3(.107,.1,.092)*(scratch+.9*fine.a);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+gloss,.2,1.);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        // Convert the relief gradient into a surface normal in view space.
        vec3 dpX=dFdx(-vViewPosition), dpY=dFdy(-vViewPosition);
        vec3 rX=cross(dpY,normal), rY=cross(normal,dpX);
        float det=dot(dpX,rX);
        vec3 slope=rX*dFdx(relief)+rY*dFdy(relief);
        slope*=sign(det)/max(abs(det),1.e-10);
        normal=normalize(normal-slope/max(1.,length(slope)*4.));
      `).replace("#include <opaque_fragment>",`
        vec3 Nw = inverseTransformDirection(normal,viewMatrix);
        float sky = smoothstep(.1,7.6,vSurface.w);
        float rim = pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
        outgoingLight *= .68+.26*sky;
        outgoingLight += vec3(.15,.145,.14) * (rim*.48+.7*pow(max(0.,Nw.y),5.))*(.45+.7*age)*(.3+.75*sky);
        #include <opaque_fragment>
      `)},i}const Ro=new Map;function ps(i){if(Ro.has(i))return Ro.get(i);const[e,t,n]=R_[i],r=new pn({color:e,roughness:t,metalness:n});r.name=i;const s=i==="wood"?"wood":n>.4?"metal":["wire","copper","rubber"].includes(i)?"vinyl":"plastic";return i!=="void"&&Fs(r,s),Ro.set(i,r),r}function Sn(i,e,t,n=0,r=0,s=0){const o=new _t(e,typeof t=="string"?ps(t):t);return o.position.set(n,r,s),i.add(o),o}const di=new Map;function Pe(i,e,t,n,r,s,o,a,l=0){const c=[e,t,n,l].join(",");return di.has(c)||di.set(c,l>0?new Ns(e,t,n,l>.025?3:1,l):new Kn(e,t,n)),Sn(i,di.get(c),a,r,s,o)}function ct(i,e,t,n,r,s,o,a=1){const l="disc"+[r,s,a];return di.has(l)||di.set(l,new Wa(r*a,r,s,r>.04?36:16).rotateX(Math.PI/2)),Sn(i,di.get(l),o,e,t,n)}function U_(i){const e=new Map,t=new wt;i.updateMatrixWorld(!0),i.traverse(n=>{if(!n.isMesh)return;if(n.material.userData.screen){const c=new _t(n.geometry,n.material);c.name=n.parent.name,c.applyMatrix4(n.matrixWorld),t.add(c);return}const r=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();if(n.material.userData.textured){const c=n.matrix.clone();c.setPosition(n.position.clone().add(n.parent.position)),r.setAttribute("grainPosition",r.attributes.position.clone().applyMatrix4(c))}if(n.userData.control){const c=Sn(t,r.applyMatrix4(n.matrix),n.material);c.userData.control=n.userData.control,c.name=n.parent.name,c.matrixAutoUpdate=!1,c.matrix.copy(n.parent.matrixWorld),c.receiveShadow=!0;return}const s=n.material.uuid+Object.keys(n.geometry.attributes).sort().join();e.has(s)||e.set(s,{material:n.material,parts:[],regions:[],total:0}),r.applyMatrix4(n.matrixWorld),r.attributes.driverStroke?.applyMatrix3(new Xe().setFromMatrix4(n.matrixWorld));const o=e.get(s);o.parts.push(r);const a=r.getAttribute("position"),l=n.parent.name.startsWith("CRT ")?Number(n.parent.name.slice(4)):0;if(l||!["wire","copper","rubber"].includes(n.material.name)){const c=new fn().setFromBufferAttribute(a);o.regions.push({bounds:c,from:o.total,to:o.total+a.count,channel:l})}o.total+=a.count});for(const{material:n,parts:r,regions:s}of e.values()){const o=Sn(t,bs(r),n);o.userData.regions=s,o.castShadow=o.receiveShadow=!0}return di.clear(),t}const D_=new Qt,vc=new N;function I_(i,e){const{ray:t}=e;let n=1/0,r=0;for(const s of i.children){if(s.material.userData.screen||s.userData.control){if(!s.visible)continue;const a=e.intersectObject(s,!1)[0];a&&a.distance<n&&(n=a.distance,r=Number(s.name.slice(4)));continue}const o=s.geometry.attributes.position;for(const{bounds:a,from:l,to:c,channel:u}of s.userData.regions)if(t.intersectsBox(a))for(let h=l;h<c;h+=3){const{a:d,b:f,c:g}=D_.setFromAttributeAndIndices(o,h,h+1,h+2);if(!t.intersectTriangle(d,f,g,!0,vc))continue;const _=vc.distanceTo(t.origin);_<n&&(n=_,r=u)}}return r}const Ma=[["album-prev",.654],["album-next",.524],["back",.384],["prev",.15],["play",.012],["next",-.126]],ln=-.485,ms=.078,N_=(i,e=0)=>{const t=new pn({color:i,roughness:.43,metalness:.18,emissive:e});return Fs(t,"plastic"),t};function F_(i,e){const t=["album-prev","album-next","back","prev","play","next","pause","АЛЬБОМ","ТРЕК","ГРОМКОСТЬ"],n=new za({color:16774105,alphaTest:.32});if(n.color.multiplyScalar(2.4),typeof document<"u"){const r=document.createElement("canvas");r.width=384,r.height=128*t.length;const s=r.getContext("2d");s.fillStyle=s.strokeStyle="white",s.textAlign="center",s.textBaseline="middle",s.lineJoin=s.lineCap="round",s.lineWidth=12,t.forEach((o,a)=>{s.save(),s.translate(192,64+128*a),o==="album-prev"||o==="album-next"?(o==="album-next"&&s.rotate(Math.PI),s.fill(new Path2D("M0 -34 L55 28 H-55 Z"))):o==="back"?(s.stroke(new Path2D("M-87 -29 L-119 0 L-87 29 M-118 0 H-58")),s.font="bold 51px Arial",s.fillText("НАЗАД",52,3)):o==="prev"||o==="next"?(o==="next"&&s.scale(-1,1),s.fill(new Path2D("M-64 -34 H-48 V34 H-64 Z M-44 0 L8 -34 V34 Z M9 0 L61 -34 V34 Z"))):o==="play"?s.fill(new Path2D("M-25 -39 L40 0 L-25 39 Z")):o==="pause"?(s.fillRect(-33,-36,23,72),s.fillRect(10,-36,23,72)):(s.font="600 55px Arial",s.fillText(o,0,4,335)),s.restore()}),n.map=new Cs(r),n.map.anisotropy=4}return(r,s,o,a=.192,l=.064)=>{const c=new Jn(a,l),u=c.attributes.uv,h=t.indexOf(r);for(let d=0;d<u.count;d++)u.setY(d,(t.length-h-1+u.getY(d))/t.length);return Sn(i,c,n,e,s,o)}}function O_(){const i=[],e=[];for(let r=0;r<144;r++){const s=Math.PI*2*r/144,o=r%2?.089:.093,a=o*Math.cos(s),l=o*Math.sin(s);i.push(a,l,0,a,l,.048);const c=2*r,u=2*((r+1)%144);e.push(c,u,c+1,u,u+1,c+1)}const n=new Pt;return n.setAttribute("position",new ot(i,3)),n.setIndex(e),n.computeVertexNormals(),n}function B_(i,e,t,n){const r=F_(i,e);function s(a,l,c){a.userData.control={id:l,role:c,x:e}}Pe(i,n,t,.099,e,0,-.041,"graphite",.019),Pe(i,n-.033,t-.05,.019,e,0,.013,"trim",.009),Pe(i,n-.044,t-.062,.01,e,0,.021,"ebony",.005);for(const a of[-1,1]){for(const l of[.846,-.845])ct(i,e+a*.096,l,.028,.012,.008,"steel"),Pe(i,.017,.003,.001,e+a*.096,l,.0324,"dark").rotation.z=a*.64;Pe(i,.035,.003,.002,e+a*.09,.267,.027,"steel")}r("АЛЬБОМ",.783,.027,.225,.075),r("ТРЕК",.267,.027,.225,.075);for(const[a,l]of Ma){const c=a.startsWith("album-")?10957089:a==="play"?3560778:3750457;if(Pe(i,.228,.121,.011,e,l,.03,"trim",.006),Pe(i,.219,.114,.007,e,l,.036,"void",.004),s(Pe(i,.205,.101,.063,e,l,ms-.0315,N_(c),.013),a,"cap"),s(r(a,l,ms+6e-4),a,"symbol"),a==="play"){const u=r("pause",l,ms+6e-4);u.visible=!1,s(u,a,"pause")}}Pe(i,.223,.072,.013,e,-.246,.03,"trim",.006),Pe(i,.209,.061,.009,e,-.246,.037,"dark",.003);for(let a=-10;a<=10;a++){const l=a%5===0?.033:.017;Pe(i,.003,l,.002,e+a*.009,-.228-l/2,.043,"cream")}const o=new pn({color:16210740,emissive:13640712});s(Pe(i,.006,.054,.005,e,-.246,.048,o),"volume","needle"),r("ГРОМКОСТЬ",-.318,.027,.232,.078),ct(i,e,ln,.032,.113,.014,"trim"),ct(i,e,ln,.041,.107,.008,"void");for(let a=-5;a<=5;a++){const l=a*.46,c=Pe(i,.004,.013,.002,e-Math.sin(l)*.12,ln+Math.cos(l)*.12,.027,"cream");c.rotation.z=l}Sn(i,O_(),"steel",e,ln,.044),ct(i,e,ln,.097,.093,.012,"silver",.94),ct(i,e,ln,.105,.085,.007,"steel"),ct(i,e,ln,.113,.082,.011,"silver",.98),s(Pe(i,.011,.04,.003,e,ln+.061,.12,"dark",.001),"volume","notch"),s(Pe(i,.006,.031,.002,e,ln+.061,.122,o),"volume","stripe")}function z_(i){const e=i.children.filter(A=>A.userData.control),t=e[0].userData.control.x,n=e[0].matrix.clone(),r=n.clone().invert(),s=new Map(Ma.map(([A])=>[A,{depth:0,light:0,hold:0}])),o=new Rs,a=new N,l=new Ze,c=new Ze,u=new Wn(new N(0,0,1),-ms);function h(A){if(o.copy(A.ray).applyMatrix4(r),!o.intersectPlane(u,a)||Math.abs(a.x-t)>.154)return null;for(const[E,T]of Ma)if(Math.abs(a.y-T)<=.072)return E;return a.y<-.198&&a.y>-.644?"volume":null}function d(A){const E=s.get(A);E&&(E.hold=.074)}let f,g=!1,_=0;function m(A,{hover:E,down:T,playing:R,volume:v,enabled:x}){const L=Math.min(.05,Math.max(0,A));function F(O,D,k){const K=xt.damp(O,D,k,L);return Math.abs(K-D)<.003?D:K}let U=!1;for(const[O,D]of s){const k=x&&(T===O||D.hold>0);D.hold=Math.max(0,D.hold-L);const K=F(D.depth,k?1:0,k?48:26),oe=F(D.light,k?.8:x&&E===O?.45:0,29);U||=K!==D.depth||oe!==D.light,D.depth=K,D.light=oe}const B=f===void 0?v:F(f,v,32),z=F(_,x&&(E==="volume"||T==="volume")?1:0,24);if(!U&&B===f&&g===R&&z===_)return!1;f=B,g=R,_=z,l.makeTranslation(t,ln,0).multiply(c.makeRotationZ((.5-f)*4.6)).multiply(c.makeTranslation(-t,-ln,0));for(const O of e){const{id:D,role:k}=O.userData.control,K=s.get(D);K?(O.matrix.copy(n).multiply(c.makeTranslation(0,0,-.026*K.depth)),k==="cap"?O.material.emissive.copy(O.material.color).multiplyScalar(K.light+(D==="play"&&R?1.8:0)):D==="play"&&(O.visible=k==="pause"?R:!R)):k==="needle"?(O.matrix.copy(n).multiply(c.makeTranslation((f-.5)*.18,0,0)),O.material.emissiveIntensity=1+2*z):O.matrix.copy(n).multiply(l),O.matrixWorldNeedsUpdate=!0}return!0}const p=new fn(new N(t-.185,-.675,0),new N(t+.185,.765,.15)),b=new fn,S=new Ze;function M(A){return S.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse).multiply(n),b.copy(p).applyMatrix4(S)}return{pick:h,press:d,update:m,bounds:M}}const k_=Math.PI*2,rr=new pn({vertexColors:!0,roughness:.48,metalness:.38}),xu=Fs(new pn({vertexColors:!0,roughness:.83,metalness:.02}),"paper"),ya=Fs(new pn({vertexColors:!0,roughness:.35,metalness:.13}),"vinyl"),H_=new pn({vertexColors:!0,roughness:.65});function ji(i,e=56){const t=new Ps(i.map(([s,o])=>new fe(s,o)),e).rotateX(Math.PI/2),n=i.map(([,,s])=>new $e(s)),r=new Float32Array(t.attributes.position.count*3);for(let s=0;s<r.length/3;s++)n[s%i.length].toArray(r,3*s);return t.setAttribute("color",new Yt(r,3)),t}const V_=ji([[1,-.02,921101],[1,.021,2170910],[.991,.041,5854801],[.973,.048,4078905],[.937,.048,3157546],[.928,.039,1315345],[.923,.051,7367521],[.915,.054,8749176],[.903,.048,3420463],[.895,.018,1381652],[.859,.002,1512978]]),Mu=ji([[.897,.018,1184273],[.874,.018,2368288],[.861,.044,3354668],[.832,.067,4604478],[.8,.075,4736065],[.768,.065,3749425],[.739,.044,2630946],[.719,.012,1512723],[.704,.004,1315344]]);function yu(i){const e=i?7960433:3750459,t=i?9933195:5724507,n=i?5592146:2368806,r=[[.72,.01,n],[.698,.005,e]],s=i?2:5;for(let o=0;o<s;o++){const a=.657-o*.083,l=(a-.7)*.46;r.push([a+.026,l+.012,e],[a+.008,l+.021,t],[a-.005,l+.015,t],[a-.02,l-.006,n],[a-.03,l-.014,e])}return r.push([.28,-.2,n],[.22,-.235,1907480]),ji(r)}const Su=yu(!1),bu=yu(!0),Eu=ji([[.272,-.21,1052688],[.261,-.186,2696998],[.252,-.183,3683633],[.241,-.188,1579032],[.22,-.157,2368550],[.19,-.126,2763048],[.152,-.104,2697255],[.11,-.09,2499877],[.06,-.083,2236704],[0,-.081,2236704]],36);for(const i of[Su,bu,Eu,Mu]){const e=i.attributes.position,t=new ot(e.count*3,3);for(let n=0;n<e.count;n++){const r=Math.hypot(e.getX(n),e.getY(n));t.setZ(n,.024*(1-xt.smoothstep(r,.72,.874)))}i.setAttribute("driverStroke",t)}for(const i of[xu,ya]){const e=i.onBeforeCompile,t=i.customProgramCacheKey(),n=i.userData.driverGain={value:0};i.customProgramCacheKey=()=>t+"-speaker",i.onBeforeCompile=r=>{e(r),r.uniforms.driverGain=n,r.vertexShader=`uniform float driverGain; attribute vec3 driverStroke;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += driverStroke * driverGain;`)}}function G_(i){const e=i.children.map(t=>t.material.userData.driverGain).filter(Boolean);return t=>{const n=Math.round(xt.clamp(t||0,0,1)*64)/64;if(e.every(r=>r.value===n))return!1;for(const r of e)r.value=n;return!0}}const xc=ji([[1.32,0,592136],[1.28,.2,1973273],[1.04,.26,9208697],[.97,.2,1907223],[.9,.34,4471858],[.75,.48,9273716],[.47,.5,6576462],[.32,.16,1512724],[0,.14,591879]],12),Mc=ji([[1,-.08,1841430],[.93,.12,7432027],[.76,.12,3683119],[.7,.025,592136],[0,.016,394757]],12);function _n(i,e,t,n,r,s,o=1){const a=new _t(e,t);return a.position.set(n,r,s),a.scale.setScalar(o),i.add(a),a}function W_(i,e,t,n,r){let s=Math.round(r*1e5);const o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,a=[],l=[];for(let h=0;h<114;h++){const d=o()>.36,f=(d?e:t)/2-(.008+o()*.008)*n,g=((d?t:e)/2-.028*n)*(1-o()**2),_=(o()>.5?1:-1)*(d?f:g),m=(o()>.5?1:-1)*(d?g:f),p=n*(8e-4+o()**3*.0048),b=p*(1+o()*3),S=d?p:b,M=d?b:p,A=new $e(10191209).multiplyScalar(.18+o()*.62);for(const[E,T]of[[-1,-.75],[.6,-1],[1,.57],[-.65,1]])a.push(_+E*S,m+T*M,2e-4*n),l.push(A.r,A.g,A.b)}const c=new Pt,u=[];for(let h=0;h<a.length/3;h+=4)u.push(h,h+1,h+2,h,h+2,h+3);c.setAttribute("position",new ot(a,3)),c.setAttribute("color",new ot(l,3)),c.setIndex(u),c.computeVertexNormals(),_n(i,c,H_,0,0,0)}function X_({w:i,h:e,d:t,drivers:n=1,wood:r=!1}){const s=new wt;s.name=r?"Walnut monitor":"Studio cabinet";const o=e>=i,a=Math.min(i,e),l=a*(r?.047:.041),c=-a*(r?.017:.036),u=ps(r?"wood":"black"),h=((o?e:i)-2*l)/n,d=Math.min((a-2*l)*.46,h*.465),f=Math.min(t*.84,d*.27-c);Pe(s,i-l,e-l,t-f,0,0,-(t+f)/2,ps("dark"),.006*a);for(const b of[-1,1])Pe(s,l,e,t,b*(i-l)/2,0,-t/2,u,.007*a),Pe(s,i-2*l,l,t,0,b*(e-l)/2,-t/2,u,.006*a);const g=new Rr,_=i/2-l,m=e/2-l;g.moveTo(-_,-m).lineTo(-_,m).lineTo(_,m).lineTo(_,-m).closePath();for(let b=0;b<n;b++){const S=(b-(n-1)/2)*h,M=o?0:S,A=o?-S+(n===1?.16*(e-1.65*d):0):0,E=new Ss;E.absarc(M,A,.95*d,0,k_,!1),g.holes.push(E),_n(s,V_,rr,M,A,c,d),_n(s,Mu,ya,M,A,c,d),_n(s,r?bu:Su,xu,M,A,c,d),_n(s,Eu,ya,M,A,c,d);for(const T of[-1,1])for(const R of[-1,1]){const v=M+T*d*.727,x=A+R*d*.727;_n(s,Mc,rr,v,x,c,d*.094),_n(s,xc,rr,v,x,c+d*.014,d*.046)}}const p=new Us(g,28);_n(s,p,ps(r?"trim":"black"),0,0,c);for(const b of[-1,1])for(const S of[-1,1])r?_n(s,xc,rr,b*(_-.05*a),S*(m-.05*a),c,.021*a):_n(s,Mc,rr,b*(i-l)/2,S*(e/2-.121*a),0,.022*a);return W_(s,i,e,a,i*e+t),s}const Sa={title:"Кассеты",format:"Интерактив",description:"На этом канале крутятся мои любимые альбомы."};function q_({renderer:i,environment:e,canvas:t,pile:n,screen:r,ray:s,setRay:o,reduced:a,invalidate:l,exit:c}){const u=document.querySelector("#side-a"),h=document.querySelector("#control-tip");u.querySelector("h1").textContent=Sa.title,u.querySelector("p").textContent=Sa.description;const d=t.getAttribute("aria-label"),f=z_(n),g=G_(n),_=p_(),m=new Ls(1,1,Nn),p=new hn(1,1,{type:Fn,samples:2,depthTexture:m,generateMipmaps:!0,minFilter:cn}),b={value:new Ze},S={value:[new Ze,new Ze]},M={value:new fe};let A=null;const E={value:new nt(0,0,0,0)},T={value:new N(1,1,1)},R={value:new fe},v={locked:!1,signal:0,tint:[1,1,1],time:0,album:ai[0],index:0,open:0,more:0,count:7,hot:"",reduced:!1,compact:!1},x=P=>Math.min(mu(P),v.compact?4:7),L=h_(ai,l,x,xe),F=L.state;let U=!1,B=null,z,O,D=null,k=!1,K=!1,oe=0,ae="",X=0,le="",ue=.68,Ee=!0,q,J;function pe(){z||(z=ai.map(P=>{const te=new Image;return te.src=P.cover,te}),Promise.all(z.map(P=>P.decode())).then(()=>{O=z.map(f_),B=A_(e,ai),ye(),l()}).catch(()=>{u.querySelector("p").textContent="Не загрузились обложки. Обнови страницу."}))}function ye(){if(!B)return;const P=Math.min(innerWidth*.67,innerHeight*.9)*Math.min(devicePixelRatio,2),te=Math.min(80,Math.max(32,Math.ceil(P*1.35/16)));p.setSize(te*16,te*15),B.resize(),l()}window.addEventListener("resize",ye);function Me(){const P=F.album===v.index&&F.track>=0,te=[v.index,P,k,v.locked,F.track,F.loading,F.playing,F.error,F.blocked,K].join("/");if(q===te)return;q=te;let $="Нажми на кассету";K?$="Прокрути вверх, чтобы вернуться к трекам":P&&F.blocked?$="Нажми ▶ для воспроизведения":P&&F.error?$=k?"Выбери другой трек или открой альбом на YTMusic":"Аудио пока нет. Нажми на обложку для треклиста":k?$=P&&F.playing?"▶  "+v.album.tracks[F.track].title:"Нажми на трек, чтобы послушать целиком":v.locked&&($="Нажми на обложку для треклиста"),u.querySelector("small").textContent=$,!h.hidden&&le&&J&&G(J,le)}function De(){D=null,A=null,le=v.hot="",h.hidden=!0,Ee=!0,l()}function qe(){L.stop(),M.value.set(0,0),R.value.set(0,0),E.value.set(0,0,0,0),B?.release(),k=v.locked=!1,v.open=v.signal=0,v.leaving=null,ie(),De()}function I(P){P!==U&&(U=P,u.hidden=!U,t.toggleAttribute("data-music",P),t.setAttribute("aria-label",U?"Кассеты. Стрелки переключают альбомы и треки, Enter выбирает и открывает, пробел включает музыку, Esc возвращает.":d),U?(Me(),t.focus({preventScroll:!0})):qe(),De())}function ie(){oe=0,v.more=0,v.loadingMore=K=!1}function ne(P){v.index=P,v.album=ai[P],v.cover=z[P],v.tint=O[P],v.count=x(v.album)}function ee(P,te){B&&(v.leaving=!k&&v.locked&&v.signal>.4&&!a.matches?{image:v.cover,x:v.coverX,y:v.coverY}:null,ne(P),v.locked=!0,v.signal=0,B.center(P,te),L.audition(P),ie(),De())}function Q(P,te){v.locked&&P===v.index&&B?.isCurrent(te)?(k=!0,v.signal=1,ie(),De()):ee(P,te)}function xe(P){U&&!k&&v.locked&&v.index===P&&ee(Bi(P+1,ai.length))}function he(){if(!k){v.locked?qe():c();return}k=!1,F.cue||L.stop(),ie(),De()}function _e(P){P?!K&&!oe&&v.album.total>v.count&&(oe=performance.now()+540,v.loadingMore=!0):(oe=0,K=v.loadingMore=!1),l()}function ze(P){B&&ee(Bi(v.index+P,ai.length)),l()}function ke(P){if(!k){if(P!=="play")ze(P==="next"?1:-1);else if(!v.locked)ee(v.index);else{const be=Qa[v.index];L.toggle(v.index,be.track-1,be)}return}const te=F.album===v.index?F.track:-1;let $=te>=0&&te<v.count?te:0;P==="play"?F.cue&&!F.error?L.toggle(v.index,te,F.cue):L.toggle(v.index,$):((te>=0&&te<v.count||P==="prev")&&($=Bi($+(P==="next"?1:-1),v.count)),L.start(v.index,$)),_e(!1)}function C(P,te){P&&(P==="back"?he():P==="album-prev"||P==="album-next"?ze(P==="album-next"?1:-1):B&&(P==="youtube"?window.open(v.album.yt,"_blank","noopener,noreferrer"):P==="more"||P==="less"?_e(P==="more"):P.startsWith("tape")?Q(te.index,te):P==="open"?Q(v.index):P.startsWith("song")?L.toggle(v.index,+P.slice(4)):["prev","play","next"].includes(P)&&ke(P)),Ee=!0,l())}function y(P){o(P);const te=f.pick(s);if(te)return{id:te,key:te};const $=s.intersectObject(r,!1)[0]?.uv;if(!$)return{};const be=$.x*960,Re=(1-$.y)*900,ce={x:be,y:Re};if(k?v.open<1:v.open>0)return ce;const Se=_.pick(be,Re);if(Se)ce.id=Se;else if(B&&!k){const Fe=B.pick(be,Re);Fe&&(ce.id="tape"+Fe.slot,ce.picked=Fe)}return ce}function G(P,te){const $={"album-next":"Следующий альбом","album-prev":"Предыдущий альбом",back:k?"К кассетам":v.locked?"Автопрокрутка":"К телевизорам",prev:"Предыдущий трек",next:"Следующий трек",play:F.playing?"Пауза":"Воспроизвести",volume:"Громкость  "+Math.round(F.volume*100)+"%"};k||Object.assign($,{prev:"Предыдущая кассета",next:"Следующая кассета"}),h.hidden=!te,te&&(J={clientX:P.clientX,clientY:P.clientY},h.textContent=$[te],h.style.left=Math.max(8,Math.min(innerWidth-h.offsetWidth-8,P.clientX-h.offsetWidth-21))+"px",h.style.top=Math.max(8,Math.min(innerHeight-44,P.clientY-16))+"px")}t.addEventListener("pointerdown",P=>{if(!U||P.button!==0||D)return;A=null;const te=y(P);t.setPointerCapture(P.pointerId),D={...te,pointer:P.pointerId,x0:P.clientX,y0:P.clientY,last:P.clientX,v:F.volume},f.press(te.key),te.id==="seek"&&L.seek((te.x-322)/541),l()}),t.addEventListener("pointermove",P=>{if(!U||D&&D.pointer!==P.pointerId)return;const{id:te,key:$,x:be,y:Re}=y(P);if(D){const ce=P.clientX-D.x0,Se=P.clientY-D.y0;Math.hypot(ce,Se)>6&&(D.drag=!0),D.id==="volume"?(L.volume(D.v+(ce-Se)/180),G(P,"volume")):D.id==="seek"&&be!==void 0&&L.seek((be-322)/541)}else P.pointerType!=="touch"&&(A=be!==void 0&&!k?{x:be,y:Re}:null,v.hot!==te&&(Ee=!0),le=$||"",v.hot=te||"",G(P,$));l()}),t.addEventListener("pointerup",P=>{if(!U||D?.pointer!==P.pointerId)return;const te=D;D=null;const $=y(P);te.drag?te.x!==void 0&&te.id!=="seek"&&k&&Math.abs(P.clientY-te.y0)>22&&_e(P.clientY<te.y0):(te.id===$.id||te.id?.startsWith("tape"))&&(te.id==="volume"?(F.volume&&(ue=F.volume),L.volume(F.volume?0:ue),G(P,"volume")):C(te.id,te.picked)),P.pointerType==="touch"&&De(),l()}),t.addEventListener("pointercancel",()=>{U&&De()}),t.addEventListener("pointerleave",()=>{U&&!D&&De()}),window.addEventListener("blur",()=>{U&&De()}),t.addEventListener("wheel",P=>{if(!U||P.ctrlKey)return;const te=Math.abs(P.deltaY)>Math.abs(P.deltaX)?P.deltaY:P.deltaX;te&&(P.preventDefault(),y(P).key==="volume"?(L.volume(F.volume-Math.sign(te)*.055),G(P,"volume")):k&&_e(te>0))},{passive:!1});function Y(P){if(!U||P.target.closest("button")&&[" ","Enter"].includes(P.key))return!1;const te=P.key==="ArrowRight",$=P.key==="ArrowDown";if(P.key==="Escape")he();else if(P.key===" "||P.key==="Enter")P.key==="Enter"&&K?C("youtube"):P.key==="Enter"&&!k?C("open"):(f.press("play"),C("play"));else if(te||P.key==="ArrowLeft")k?C(te?"next":"prev"):ze(te?1:-1);else if($||P.key==="ArrowUp")k?_e($):ze($?1:-1);else return!1;return P.preventDefault(),!0}function se(P,te){const $=L.read(P);let be=f.update(P,{hover:le,down:D?.key,playing:$.playing,volume:$.volume,enabled:U});const Re=te&&$.full&&!a.matches?$.bass:0;if((!Re||performance.now()-X>50)&&(be=g(Re)||be,X=performance.now()),(be||$.playing||$.loading)&&l(),!U||!B)return be;v.reduced=a.matches;const ce=Math.min(innerWidth*.67,innerHeight*.89)<425;ce!==v.compact&&(ie(),v.compact=ce),v.reduced||(v.time+=P),oe&&performance.now()>=oe&&(K=!0,oe=0,v.loadingMore=!1);function Se(ve,Ce,de){return v.reduced?+Ce:Ce?Math.min(1,ve+P*de):Math.max(0,ve-P*de)}v.open=Se(v.open,k,2.1),v.more=Se(v.more,K,2.7);const Fe=v.reduced;let Ie=0;if(k)ne(v.index);else{const ve=B.render(i,p,P,Fe);Ie=ve.motion,v.locked?(v.exitProgress=Math.min(1,ve.elapsed/.1),v.exitProgress===1&&(v.leaving=null),v.signal=Fe?1:xt.clamp((ve.elapsed-.1)/.6,0,1),v.coverX=xt.clamp(ve.anchorX,246,714),v.coverY=xt.clamp(ve.anchorY-26,284,642)):ne(ve.index),b.value.copy(B.shutter)}(v.open!==+k||v.more!==+K||oe||!k&&!Fe)&&l(),Me();const Ge=[v.index,v.open,v.more,v.compact,v.hot,v.locked,v.signal,v.loadingMore,$.loading,$.playing,$.error,$.track,$.time,$.duration].join("/");(Ee||ae!==Ge||$.playing||$.loading||oe||v.locked&&!k&&!Fe)&&(_.draw(v,$),ae=Ge,Ee=!1);const H=Fe||!$.playing?0:1,me=!k&&v.open===0&&A&&!_.pick(A.x,A.y)?A:null;return B.highlight(me,P,Fe,S.value,M.value),E.value.set($.bass*H,$.mid*H,$.treble*H,$.level*H),T.value.set(...v.tint),R.value.set(Ie,v.locked?(1-v.open)*(.66+.34*v.signal):0),be}return{load:pe,show:I,key:Y,update:se,panelBounds:f.bounds,tapes:p.texture,depth:m,shutter:b,tapeBoxes:S,tapeGlow:M,overlay:_.texture,interference:E,pigment:T,sweep:R}}function yc(i,e,t,n){const r=[],s=i/2-t,o=e/2-t;function a(l,c){r.push([l*(1-n*(2*c/e)**2),c*(1-n*(2*l/i)**2)])}for(let l=0;l<4;l++){const c=l===0||l===3?1:-1,u=l<2?1:-1;for(let d=0;d<10;d++){const f=(l+d/10)*Math.PI/2;a(c*s+Math.cos(f)*t,u*o+Math.sin(f)*t)}const h=l%2===0?20:16;for(let d=0;d<h;d++){const f=1-2*d/h;l%2===0?a(c*s*f,u*e/2):a(c*i/2,u*o*f)}}return r}function Sc(i,e,t){const n=[],r=[],s=[],o=i[0].length;i.forEach((l,c)=>l.forEach(([u,h,d],f)=>{if(n.push(u,h,d),r.push(u/e+.5,h/t+.5),c){const g=f+(c-1)*o,_=(f+1)%o+(c-1)*o;s.push(g,_,g+o,_,_+o,g+o)}}));const a=new Pt;return a.setAttribute("position",new ot(n,3)),a.setAttribute("uv",new ot(r,2)),a.setIndex(s),a.computeVertexNormals(),a}let sr;function Y_(){return sr||(sr=new nn({uniforms:{patina:{value:vu}},vertexShader:`
      varying vec3 worldPos, worldNormal;
      varying vec2 vUv;
      void main(){
        vUv=uv;
        worldPos=(modelMatrix*vec4(position,1.)).xyz;
        worldNormal=normalize(vec3(vec4(normalMatrix*normal,0.)*viewMatrix));
        gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);
      }
    `,fragmentShader:`
      varying vec3 worldPos,worldNormal;
      varying vec2 vUv;
      uniform sampler2D patina;
      // Reflections of the strip lights in smoked glass, in world space.
      float panel(vec3 r,vec3 centre,vec2 size,float blur){
        centre=normalize(centre);
        vec3 side=normalize(cross(vec3(0.,1.,0.),centre));
        vec3 up=cross(centre,side);
        vec2 d=abs(vec2(dot(side,r),dot(up,r)))-size;
        return (1.-smoothstep(-blur,blur,max(d.x,d.y)))*step(0.,dot(centre,r));
      }
      void main(){
        vec2 p=2.*vUv-1.;
        vec2 st=vUv+vec2(.037,.045)*worldPos.xy;
        vec4 dust=texture2D(patina,st*1.14);
        vec2 smear=texture2D(patina,st*.029).rg-.5;
        float haze=texture2D(patina,st*.006).r-.5;
        float scratches=dust.b*dust.b+.25*dust.a;
        vec2 wet=texture2D(patina,st*vec2(.0695,.0105)).rg-.5;
        float window=texture2D(patina,st*vec2(.0135,.002)).r-.5;
        vec3 N=normalize(worldNormal+vec3((dust.rg-.5)*.012+smear*.014,0.));
        vec3 V=normalize(cameraPosition-worldPos);
        vec3 R=reflect(-V,N);
        float fr=pow(1.-clamp(dot(N,V),0.,1.),3.);
        vec2 e=abs(p);
        float edge=max(e.x+.053*e.y*e.y,e.y+.053*e.x*e.x);
        float tube=1.-.56*smoothstep(.72,1.005,edge);
        float light=.824+.122*p.y+.294*R.y+.387*haze+.098*smear.y+.038*worldPos.y+.066*wet.r+.095*window+.047*(dust.g-.5);
        vec3 col=vec3(.031,.035,.0325)*light*tube;
        float sheen=.009*max(0.,R.y+.19)+.022*pow(max(R.y,0.),3.);
        sheen+=.009*panel(R,vec3(-.25,.68,.8),vec2(.64,.23),.19);
        sheen+=.0028*panel(R,vec3(-.05,-.10,.96),vec2(.17,.28),.13);
        sheen+=.215*panel(R,vec3(-.968,.32,.117),vec2(.075,.144),.064);
        sheen+=.578*panel(R,vec3(.977,.326,.219),vec2(.085,.225),.066);
        sheen+=.041*panel(R,vec3(.83,.45,.3),vec2(.19,.39),.142);
        sheen+=.069*panel(R,vec3(-.32,.82,.39),vec2(.41,.058),.084);
        sheen+=.063*panel(R,vec3(.35,.91,-.16),vec2(.53,.07),.092);
        sheen+=.0028*panel(R,vec3(.31,-.02,.92),vec2(.038,.4),.065);
        sheen+=.074*panel(R,vec3(-.224,.677,.906),vec2(.22,.038),.08);
        sheen+=.097*panel(R,vec3(-.496,1.0,.07),vec2(.28,.11),.112);
        sheen+=.016*panel(R,vec3(-.895,.382,.424),vec2(.202,.231),.101);
        sheen+=.031*panel(R,vec3(.421,.633,.662),vec2(.302,.046),.085);
        sheen+=.0023*pow(.5+.5*window,2.)*smoothstep(.0,.4,1.-abs(p.y));
        sheen*=.94+smear.x*.28+haze*.34+dust.r*.13;
        col+=vec3(.99,1.,1.)*(sheen*(1.+fr*2.7)+.043*fr);
        col+=vec3(.162,.12,.1)*scratches;
        col*=1.-.64*smoothstep(.945,1.012,edge);
        gl_FragColor=vec4(col,1.);
      }
    `}),sr.userData.screen=!0,sr)}function j_(i,e,t,n,r,s){const o=r/1.49,a=(d,f,g,_)=>yc(n+d*o,r+d*o,f*o,g).map(([m,p])=>[m,p,_*o]);function l(d,...f){Sn(i,Sc(f,n,r),d,e,t,0)}l("ebony",a(.197,.109,.002,-.027),a(.196,.109,.002,.033),a(.18,.105,.003,.054)),l("steel",a(.18,.105,.003,.054),a(.17,.102,.003,.057),a(.162,.099,.003,.056)),l(s==="slate"?"trim":"graphite",a(.162,.099,.003,.056),a(.145,.097,.003,.06),a(.115,.097,.005,.056),a(.098,.1,.011,.051),a(.029,.16,.041,-.014),a(.019,.163,.044,-.029)),l("void",a(.019,.163,.044,-.029),a(.008,.165,.045,-.042),a(-.023,.166,.046,-.074));const c=yc(n,r,.165*o,.045),u=[];for(let d=0;d<=32;d++){const f=Math.max(8e-4,1-d/32);u.push(c.map(([g,_])=>{const m=f*g,p=f*_,b=(2*m/n)**2,S=(2*p/r)**2;return[m,p,o*(.081-.101*(b+S)-.023*(b*b+S*S))]}))}u.push(c.map(()=>[0,0,o*.081])),l("dark",a(.015,.16,.044,-.027),u[0].map(([d,f,g])=>[1.002*d,1.002*f,g-.012]));const h=Sn(i,Sc(u,n,r),Y_(),e,t,0);h.name="CRT"}const wu=new pn({color:10333816,emissive:5728829,roughness:.19});function gs(i,e,t,n,r,s=.009){ct(i,e,t,s,n,.014,"dark"),ct(i,e,t,s+.009,n*.8,.012,r,.93),ct(i,e,t,s+.016,n*.44,.004,"void")}function Tu(i,e,t,n,r,s,o){Pe(i,r,s,.018,e,t,n,"void",.009);for(let a=1;a<o;a++)Pe(i,r*.96,s/o*.43,.018,e,t+s*(a/o-.5),n+.009,"black",.002)}function Z_(i,e,t,n,r){const s=-e/2;Pe(i,e-.082,t,.043,0,n,-.022,"ebony",.017),Pe(i,e-.117,.006,.008,0,n+t*.47,0,"trim"),Tu(i,s+.15*e,n,0,e*.18,t*.75,r?7:9),gs(i,s+e*.302,n,.033,"silver"),ct(i,s+e*.361,n,.007,.044,.018,"void"),ct(i,s+e*.361,n,.028,.03,.035,"red",.88),Pe(i,e*.329,.11,.015,e*.101,n,.001,"dark",.009);for(let o=0;o<5;o++){const a=e*(o*.041-.035);Pe(i,.041,.045,.011,a,n,.013,"void",.005),Pe(i,.028,.035,.02,a,n,.019,o===0?"trim":"black",.005),Pe(i,.019,.004,.002,a,n-.036,.012,"trim")}for(let o=0;o<3;o++)gs(i,e*(.173+o*.031),n,.0175,r?"steel":"cream");Pe(i,.052,.044,.012,e*.326,n,.004,"void",.006),ct(i,e*.326,n,.013,.011,.008,wu),gs(i,e*.376,n,.047,"trim"),ct(i,e*.376,n,.032,.024,.021,"ebony")}function Au(i,e,t,n){Pe(i,n,t,.099,e,0,-.041,"graphite",.019),Pe(i,n-.037,t-.052,.019,e,0,.013,"ebony",.01),Pe(i,n-.06,t*.255,.009,e,t*.245,.022,"dark",.007);for(let r=0;r<6;r++)ct(i,e-n*.15,t*(.346-r*.041),.029,.026,.014,"trim",.79),ct(i,e-n*.15,t*(.346-r*.041),.04,.015,.022,r<3?"red":"ebony"),Pe(i,n*.19,.007,.006,e+n*.145,t*(.346-r*.041),.026,"steel");Pe(i,n*.53,t*.24,.017,e,-.046,.027,"trim",.002),Pe(i,n*.47,t*.23,.017,e,-.046,.035,"dark");for(let r=0;r<21;r++)Pe(i,r%5===0?n*.29:n*.13,.004,.004,e,-.046+(r-10)*.018,.046,"steel");Pe(i,.118,.007,.009,e,.012,.05,"red"),ct(i,e,-t*.244,.034,n*.378,.03,"dark"),ct(i,e,-t*.244,.064,n*.304,.07,"silver",.94),ct(i,e,-t*.244,.106,n*.249,.02,"silver"),ct(i,e,-t*.244,.118,n*.205,.008,"silver",.62),ct(i,e,-t*.244,.124,n*.134,.011,"silver",.71),Pe(i,.004,n*.121,.006,e,-t*.244+n*.188,.132,"dark"),Ru(i,e,t)}function Ru(i,e,t){for(let n=0;n<3;n++)gs(i,e+(n-1)*.067,-t*.396,.03,n===0?"red":"silver",.029)}function $_(i,e,t,n="black",r=!1,s=!1){const o=new wt,a=n==="wood",l=a?"black":n,c=r?.305:0,u=r?.103:.23,h=i-c-.076,d=e-u-.068,f=-c/2,g=(u-.016)*.5,_=h-.197*(d/1.687),m=d*(1.49/1.687),p=a?.52:.32;Pe(o,i*.88,e*.87,t-p,0,0,-(t+p)*.5,"ebony",.108),Pe(o,i-.018,e-.016,t*.69,0,0,-t*.345-.168,n,.062),Pe(o,i-.01,e-.01,.018,0,0,-p,"void",.006),Pe(o,i,e,p-.145,0,0,-(p+.128)*.5,l,.056);for(const S of[-1,1]){for(let M=0;M<19;M++){const A=-(t*.68+.133)+M*.032;A>=-p-.05||Pe(o,.009,e*.193,.017,S*(i*.5-.007),e*.302,A,"dark",.003)}Pe(o,.195,.037,t*.55,S*i*.345,-e*.5,-t*.42,"rubber",.014),Pe(o,.017,e-.19,.015,S*(i/2-.022),0,-.066,"black")}const b=u+.035;Pe(o,i-.014,b,.18,0,(b-e)*.5,-.106,l,.035),Pe(o,i-.014,.084,.162,0,e*.5-.049,-.098,l,.029);for(const S of[-1,1]){const M=f+S*(h*.5+.002);Pe(o,.072,e-.093,.16,M,0,-.093,l,.032)}if(j_(o,f,g,_,m,l),r){const S=(i-c)/2-.012;s?(B_(o,S,e-.032,c),Ru(o,S,e-.032)):Au(o,S,e-.032,c),Tu(o,f,-e/2+.065,-.006,h-.15,.063,3)}else Z_(o,i,u+.01,-e/2+u*.54,a);return o}function bc(i,e,t){const n=new wt;Pe(n,i,e,t,0,0,-t/2,"black",.019),Pe(n,i-.03,e-.03,.045,0,0,.008,"slate",.009),Pe(n,i*.53,e*.51,.014,-.079*i,e*.095,.034,"void",.007),Pe(n,i*.51,e*.38,.015,-.079*i,e*.099,.036,"ebony",.006),Pe(n,i*.4,e*.036,.005,-.079*i,-e*.068,.048,"trim"),Pe(n,i*.14,e*.34,.016,.346*i,e*.161,.036,"dark",.004);for(let r=0;r<8;r++)Pe(n,.043,.035,.018,i*(r*.038+.14),-e*.21,.04,"trim",.003),Pe(n,.017,.005,.006,i*(r*.038+.14),-e*.21,.05,"steel");for(let r=0;r<5;r++)Pe(n,.018,.042,.005,.309*i+r*.032,.05,.048,"steel");return Pe(n,i*.107,e-.038,.02,-i*.43,0,.033,"black",.006),Pe(n,.006,e-.036,.018,i*.209,0,.04,"trim"),Pe(n,i-.03,.006,.02,0,e*.5-.008,.023,"steel"),Pe(n,i*.108,.008,.008,-i*.43,-e*.19,.041,"trim"),ct(n,-i*.421,.032,.042,.032,.02,"silver"),ct(n,-i*.421,.032,.058,.023,.02,"black"),ct(n,-i*.39,.03,.048,.007,.01,wu),n}const K_=[[11,5,1.8821,-.9771,.709,.641,18],[12,0,-.0246,-.8023,.131,.199,9],[12,33,.6624,-1.6439,.539,.199,9],[12,11,1.59,-1.18,.131,.539,9],[12,-1,.812,-1.013,.692,.41,9],[13,-1,-3.5247,-3.8979,.981,.709,-25],[13,-1,-3.8316,-3.3838,.879,.233,-25],[13,-1,-4.2282,-3.8242,.135,.555,-25],[14,1,-2.0646,-1.1393,.457,.079,-52],[14,0,-1.1596,-.56,.097,.403,-52],[14,-1,-1.4366,-1.4105,.403,.437,-52],[15,32,3.5488,-3.3272,.64,.607,15],[15,32,3.9886,-3.3636,.1,.777,15],[15,-1,2.72,-3.1042,.131,.403,15],[16,0,-.7804,-.0238,.539,.403,6],[17,13,-3.42,-3.8,.675,.539,-31],[18,-1,-2.342,-3.4188,.743,.743,-32],[19,11,2.4236,-1.1104,.165,.233,-20],[19,6,2.6766,-1.677,.233,.267,-20],[20,15,2.8407,-3.1053,.369,.811,6],[20,15,3.9115,-3.3837,.437,.811,6],[21,-1,-1.0057,-2.574,.947,.777,-18],[22,12,1.1899,-1.6362,.199,.403,16],[22,12,1.4568,-1.7002,.301,.369,16],[23,35,.1892,-1.4819,.233,.233,4],[23,12,.104,-1.971,.505,.233,4],[24,21,-1.5072,-2.3666,.675,.505,-10],[24,21,-.93,-2.18,.267,.403,-10],[25,20,3.1508,-3.8873,.675,.233,35],[25,8,3.4267,-5.0386,.097,.063,35],[25,-1,3.222,-4.5132,.56,.33,35],[26,34,-2.794,-5.267,.403,.301,0],[26,13,-3.0587,-4.353,.675,.199,-21],[27,10,-.035,-4.67,3.005,1.815,0],[28,9,.7118,-2.7235,.981,.505,26],[28,9,1.362,-2.8804,.131,.573,26],[29,24,-1.6129,-2.5321,.437,.063,-31],[29,37,-1.787,-3.057,.177,.163,0],[29,18,-2.1763,-3.2412,.131,.437,-31],[30,24,-.7792,-2.0593,.131,.165,-51],[30,21,-.5641,-2.103,.093,.317,-18],[31,27,-.0672,-4.3623,.709,.165,-29],[31,28,.3261,-3.0039,.097,.097,-29],[31,27,.064,-3.856,.335,.267,0],[31,27,-.71,-4.1,.131,.539,-29],[33,9,.624,-1.77,.602,.496,0],[34,7,-2.777,-5.27,.437,.335,0],[35,12,.19,-1.497,.267,.233,0],[36,27,-.375,-3.927,.403,.301,0],[37,21,-1.774,-2.985,.126,.068,0]],Cu=new N(0,1,0),J_=new N(0,-1,0);function Ec(i,e,t,n){if(!i)return()=>0;const r=new N(e,n===Cu?-1:12,t),s=new Ka(r,n).intersectObject(i,!0)[0];if(!s)throw new Error(`Missing support surface at ${e}, ${t}`);const o=s.face.normal.clone().applyNormalMatrix(new Xe().getNormalMatrix(s.object.matrixWorld));return(a,l)=>s.point.y-(a*o.x+l*o.z)/o.y}function Q_(i,[e,t,n,r,s,o,a]){const l=new wt;l.userData.support={top:e,base:t,w:s,d:o},l.rotation.y=xt.degToRad(a);const c=Math.cos(l.rotation.y),u=Math.sin(l.rotation.y),h=Ec(i.children[e],n,r,Cu),d=Ec(i.children[t],n,r,J_),f=h(0,0)-d(0,0);l.position.set(n,d(0,0),r),l.name=f>.45?"Cabinet base":"Isolation pad",i.add(l);function g(m,p,b,S){const M=(p-m)*f,A=new Ns(s,M,o,1,Math.min(s*.08,o*.08,M*.29,S)),E=A.getAttribute("position");for(let T=0;T<E.count;T++){const R=c*E.getX(T)+u*E.getZ(T),v=c*E.getZ(T)-u*E.getX(T),x=m+(p-m)*(.5+E.getY(T)/M);E.setY(T,xt.lerp(d(R,v),h(R,v),x)-l.position.y)}A.computeVertexNormals(),Sn(l,A,b)}if(f<.15){g(0,1,"rubber",.012);return}const _=Math.min(.09,.022/f);if(g(0,_,"rubber",.005),g(_,1-_,f>.85?"ebony":"dark",.023),g(1-_,1,"rubber",.005),f>.85&&s>.3){const m=Math.min(.38,f*.18),p=s*.76,b=f-m;Pe(l,p,.135,.009,0,b,o*.5+.0045,"void",.004);for(let S=-2;S<=2;S++)Pe(l,p-.018,.012,.008,0,b+S*.025,o*.5+.013,"black",.002)}}function ev(i){i.updateMatrixWorld(!0);for(const e of K_)Q_(i,e)}function tv(){return U_(nv())}function nv(){const i=new wt;function e(l,c,u,h,d=0,f=0,g=0,_=1,m=1,p=1){return l.position.set(c,u,h),l.scale.set(_,m,p),l.rotation.set(...[g,d,f].map(xt.degToRad),"YXZ"),i.add(l),l}let t=0;function n(l,c,u,h,d,...f){const g=++t,_=$_(l,c,u,h,d,g===2);_.name="CRT "+g,e(_,...f)}function r(l,c,u,h,d,...f){e(X_({w:l,h:c,d:u,drivers:h,wood:d}),...f)}function s(l,c,u,h,...d){const f=new wt;Pe(f,l,c,u,0,0,-u/2,h,.032),e(f,...d)}n(2.102,1.948,1.72,"black",!1,-.82003,.91169,.5801,-9,0,0,.90676,.91828,1),n(2.17,1.86,1.62,"slate",!0,-2.95831,.92642,-1.25146,-52,0,0,.98116,.9764,.6),n(2.54,2.095,2.03,"ebony",!1,-5.33852,1.03631,-4.45609,-4,0,0,.97656,.97187,.96698),n(2.49,2.025,1.8,"graphite",!1,5.71168,1.03464,-4.42124,11,0,0,1.00291,1.00324,.98654),r(1.05,1.456,1.4,1,!1,1.09626,.70966,.17425,21,0,0,.97242,.97439,.61251),r(1.038,1.46,1.4,1,!1,2.04738,.70165,-.18365,18,0,0,.9619,.96075,.82281),r(1.02,1.45,1.41,1,!1,3.03721,.69386,-.51799,14,0,0,.95922,.95663,1),s(2.53,2.07,2.246,"dark",-2.9752,.99621,-4.83214,1,0,0,.75804,.96223,1),s(2.54,2.13,2.59,"black",3.1498,1.04094,-4.9103,5,0,0,.84891,.97713,1),s(2.35,1.948,1.91,"ebony",.69925,.7189,-1.29591,0,0,0,.87715,.73779,1),s(5.2,3.9,2.03,"dark",-.0098,1.91868,-3.7113,0,0,0,.77024,.98378,.98874),r(1.225,.7,1.12,2,!0,2.09809,1.74912,-.64084,11,-4,0,.91586,.91243,.90023),n(2.211,1.601,1.85,"graphite",!1,.89755,2.90915,-.45426,9,4,-3,.96973,.96296,1),n(1.88,1.78,1.78,"wood",!1,-3.9463,2.91602,-3.08344,-25,2,0,.92207,.91131,1),n(1.99,1.748,1.59,"wood",!1,-1.94416,2.55172,-.6378,-52,-2,10,.81131,.8,.92241),n(2.25,1.85,1.68,"black",!1,3.69637,2.834,-2.52,15,-3,-2,.95126,.94846,.93973),r(.733,1.481,1.16,2,!0,-.7892,2.50251,.40145,6,2,2,.92057,.92092,.53282),r(.85,1.15,.88,1,!1,-3.56633,4.31534,-3.50241,-31,0,0,.97899,.97556,.77069),r(.86,1.17,.82,1,!1,-2.55415,4.08578,-3.0646,-32,0,0,.98731,.9875,.99998);const o=new wt;o.name="Tuner",Pe(o,.354,1.51,1.32,0,0,-.685,"black",.026),Au(o,0,1.512,.35),e(o,2.33804,2.82355,-.92241,-20,4,0,.98756,.9876,.90127),e(bc(2.42,.352,1.83),3.34373,3.90829,-2.60578,6,-3,0,.97527,.97384,.86763),n(2.01,1.92,1.56,"ebony",!1,-1.34666,4.30144,-1.77298,-18,6,9,.84333,.80283,.98977),n(1.795,1.766,1.58,"wood",!1,1.71696,4.61633,-1.25703,16,-1,0,.98743,.9871,.61427),r(.723,1.382,1.144,2,!0,.22045,4.54381,-1.26452,4,-8,2,.94432,.9453,.79495),e(bc(2.207,.323,1.69),-1.82905,5.45387,-1.98413,-10,-1,2,1.04343,1.04328,.41796),n(1.897,1.553,1.53,"black",!1,3.73056,5.07188,-3.74716,35,-14,-2,1.04052,1.03845,1),s(1.176,1.735,1.4,"slate",-3.06594,4.99069,-4.10124,-21,-4,3,.98622,1.00621,1),s(3.17,1.862,2.01,"dark",.01918,4.77141,-3.66718,0,0,0,1.00621,.99794,1),n(1.984,1.575,1.56,"black",!1,1.04956,6.26595,-2.21028,26,-8,-1,1.00377,1.00517,.75035),n(1.962,1.635,1.431,"ebony",!1,-1.9073,6.75849,-2.58624,-31,9,2,1.03345,1.03505,.69711),r(.718,1.393,.929,2,!1,-.70374,6.24499,-1.73273,-51,-7,4,.9193,.91806,.64484),n(2.02,1.72,1.613,"graphite",!1,-.56952,8.07108,-2.98296,-29,2,6,1.01972,1.01974,.98552),s(1.528,1.832,1.185,"black",3.65,.917,-2.899),s(.712,.558,.606,"dark",.624,1.719,-1.468),s(.531,2.158,.421,"dark",-2.765,3.075,-5.052),s(.352,.248,.332,"ebony",.193,3.735,-1.316),s(.498,1.511,.409,"black",-.375,6.46,-3.708),s(.265,.636,.248,"dark",-1.785,5.527,-2.93),ev(i);const a=new wt;return a.name="Wires",iv(a,i),i.add(a),i}function iv(i,e){const t=new wt;i.add(t);function n(s,o,a="black"){const l=e.getObjectByName(s),c=l.children.filter(g=>g.material.name==="void"&&g.geometry.type==="CylinderGeometry"&&g.geometry.parameters.height===.004)[o],u=new N(0,0,1).applyQuaternion(l.quaternion),h=c.getWorldPosition(new N),d=g=>h.clone().addScaledVector(u,g);function f(g,_,m,p,b=1){const S=ct(t,0,0,0,_,m,p,b);S.position.copy(d(g)),S.quaternion.copy(l.quaternion)}f(.015,.023,.032,"steel"),f(.038,.03,.021,"trim"),f(.079,.032,.066,a),f(.117,.032,.016,a,.77);for(let g=0;g<4;g++)f(.13+g*.012,.025-g*9e-4,.008,"rubber");return f(.151,.021,.055,"rubber"),[d(.16).toArray(),d(.211).toArray()]}function r(s,o,a){const l=new $c(a.map(h=>new N(...h))),c=l.getPoint.bind(l);l.getPoint=(h,d)=>{const f=c(h,d);return f.y=Math.max(f.y,s+3e-4),f},l.arcLengthDivisions=1200;const u=new ja(l,Math.max(120,Math.ceil(l.getLength()/.028)),s,10);Sn(i,u,o)}r(.015,"wire",[...n("CRT 7",4),[-1.733,1.828,-.054],[-1.815,1.554,-.035],[-1.992,.74,-.064],[-2.143,.286,-.148],[-2.331,.068,-.263],[-2.523,.026,-.324],[-2.68,.112,-.339],...n("CRT 2",1).reverse()]),r(.018,"wire",[...n("CRT 5",0),[.565,2.218,-.044],[.533,2.118,.046],[.417,1.576,.182],[.36,.943,.253],[.351,.285,.327],[.382,.102,.382],[.53,.022,.47],[1.052,.018,.63],[2.791,.018,.656],[4.881,.018,.361],[7.94,.018,.386],[15.51,.018,.514]]),r(.016,"wire",[...n("CRT 5",4),[1.79,2.282,-.242],[1.81,2.079,-.204],[1.86,1.832,-.234],[1.977,1.728,-.332],[2.091,1.807,-.454],[2.144,2.027,-.561],[2.176,2.181,-.601],...n("Tuner",0,"red").reverse()]),r(.015,"copper",[...n("CRT 10",4,"red"),[2.469,3.825,-1.03],[2.592,3.65,-.88],[2.717,3.184,-.766],[2.791,2.43,-.669],[2.752,2.097,-.609],[2.639,1.939,-.561],[2.454,1.924,-.533],[2.321,2.047,-.533],[2.319,2.184,-.592],...n("Tuner",2).reverse()]),r(.017,"rubber",[...n("CRT 1",0),[-1.255,.115,.832],[-1.338,.065,.933],[-1.517,.019,.994],[-2.204,.017,.881],[-3.72,.017,.13],[-4.675,.017,.242],[-6.41,.017,.697],[-15.46,.017,.84]]),r(.016,"wire",[[-14.43,.016,1.657],[-2.33,.016,1.423],[-.208,.016,1.724],[.245,.016,2.32],[-2.782,.016,2.995],[-13.72,.016,3.546]]),r(.022,"rubber",[[14.01,.022,2.565],[5.02,.022,1.952],[2.12,.022,1.72],[.931,.022,2.093],[1.269,.022,2.617],[3.14,.022,3.35],[13.2,.022,4.817]]),r(.018,"wire",[...n("CRT 4",0),[5.297,.113,-3.963],[5.389,.046,-3.815],[5.656,.018,-3.64],[6.409,.018,-3.613],[7.674,.018,-3.345],[7.091,.018,-3.055],[6.908,.018,-2.803],[8.614,.018,-1.99],[15.13,.018,-1.81]]),r(.015,"wire",[...n("CRT 13",4),[-1.315,6.105,-1.827],[-1.315,5.78,-1.588],[-1.254,5.542,-1.439],[-1.182,4.59,-1.344],[-1.114,3.948,-1.24],[-1.064,3.782,-1.226],[-.914,3.623,-1.205],[-.787,3.592,-1.259],...n("CRT 9",4).reverse()]),r(.015,"rubber",[...n("CRT 11",0),[3.533,4.462,-3.017],[3.598,4.217,-2.678],[3.626,4.064,-2.38],[3.683,3.382,-2.182],[3.721,2.44,-2.013],[3.701,2.012,-1.971],[3.536,1.854,-1.96],[3.388,1.939,-2.016],...n("CRT 8",0).reverse()])}function rv(){const t=new Float32Array(524288);for(let r=0;r<512*256;r++){const s=(r%512/512-.5)*Math.PI*2,o=(Math.floor(r/512)/256-.5)*Math.PI,a=Math.cos(s)*Math.cos(o),l=Math.sin(o),c=Math.sin(s)*Math.cos(o);let u=.032+Math.max(l,0)*.1;Math.abs(a)<.66&&l>.79&&c>.31&&(u+=4.5),a<-.82&&l>.06&&l<.53&&c>.15&&c<.29&&(u+=8),a>.72&&l>-.15&&l<.49&&c>.28&&c<.46&&(u+=4.8),c<-.46&&l>.61&&l<.7&&(u+=10),t.set([u,u*.972,u*.944,1],r*4)}const n=new Va(t,512,256,en,xn);return n.mapping=vs,n.needsUpdate=!0,n}function sv(i){i.environment=rv(),i.environmentIntensity=.825,i.add(new ld(16775924,11184817,.29));const e=new us(16775666,3.28);e.position.set(8,10,3.5),e.castShadow=!0,Object.assign(e.shadow.camera,{left:-8,right:8,top:9,bottom:-7,near:.2,far:36}),e.shadow.camera.updateProjectionMatrix(),e.shadow.mapSize.set(2048,2048),e.shadow.bias=-15e-5,e.shadow.normalBias=.009,e.shadow.radius=3.1;const t=new us(15003391,1.49);t.position.set(-7,4,2.2);const n=new us(16775152,4.9);n.position.set(2,6,-6);const r=new _a(16251903,21,7);r.position.set(4.299,2.827,1.258);const s=new _a(16775146,34,10);s.position.set(-2.482,8.205,.346),i.add(e,t,n,r,s);const o=new nd({opacity:.37});o.onBeforeCompile=l=>{l.vertexShader=`varying vec3 vFloor;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloor=(modelMatrix*vec4(transformed,1.)).xyz;`),l.fragmentShader=`varying vec3 vFloor;
`+l.fragmentShader.replace("#include <tonemapping_fragment>",`
        float density=0.;
        ${ov.map(([c,u,h,d])=>`density+=exp(-dot((vFloor.xz-vec2(${c},${u}))/vec2(${h},${d}),(vFloor.xz-vec2(${c},${u}))/vec2(${h},${d}))); `).join(`
`)}
        float floorLight=(.069+.016*smoothstep(-3.,4.,vFloor.x))*(1.-gl_FragColor.a);
        floorLight*=exp(-2.49*density);
        floorLight*=1.-.39*exp(-.024*pow(abs(vFloor.x+.61),2.)-.123*pow(abs(vFloor.z+3.1),2.));
        gl_FragColor=vec4(vec3(.99,.99,1.)*floorLight,1.-smoothstep(8.,26.,-vFloor.z));
        #include <tonemapping_fragment>
      `)},o.transparent=!1,o.depthWrite=!0;const a=new _t(new Jn(125,125),o);a.receiveShadow=!0,a.rotation.x=-Math.PI/2,i.add(a)}const ov=[[-.88,-.26,1.64,1.29],[1.8,-.81,2.48,1.08],[-2.63,-1.23,1.35,1.16],[5.32,-5.13,2.2,1.42],[-5.47,-5.18,2.47,1.18],[.12,-4.22,5.1,2.3]];function av(i,e,t){const n=new hn(1,1,{type:Fn,samples:Math.min(i.capabilities.maxSamples,4),depthTexture:new Ls(1,1,Nn)}),r=new hn(1,1,{type:Fn,depthBuffer:!1}),s={color:{value:n.texture},depth:{value:n.depthTexture},size:{value:new fe},lens:{value:new fe},clips:{value:new fe(t.near,t.far)},taps:{value:28}},o=new nn({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 coord;
      void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`
      varying vec2 coord;
      uniform sampler2D color,depth;
      uniform vec2 size,lens,clips;
      uniform int taps;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      vec3 pos(vec2 p){
        float z=texture2D(depth,p).x;
        float d=clips.x*clips.y/(clips.y-z*(clips.y-clips.x));
        return vec3((p*2.-1.)*lens,-1.)*d;
      }
      float occlusion(vec3 p){
        vec2 pixel=1./size;
        vec3 dx=pos(coord+vec2(pixel.x,0.))-p;
        vec3 dx2=p-pos(coord-vec2(pixel.x,0.));
        vec3 dy=pos(coord+vec2(0.,pixel.y))-p;
        vec3 dy2=p-pos(coord-vec2(0.,pixel.y));
        vec3 normal=normalize(cross(abs(dx2.z)<abs(dx.z)?dx2:dx,abs(dy2.z)<abs(dy.z)?dy2:dy));
        float a=hash(gl_FragCoord.xy)*6.283;
        vec2 ray=vec2(cos(a),sin(a));
        float occ=0.;
        float radius=min(.52*size.y/(-2.*lens.y*p.z),88.);
        for(int i=0;i<32;i++){
          if(i>=taps)break;
          float t=(float(i)+.5)/float(taps);
          vec3 delta=pos(coord+floor((1.6+radius*t*t)*ray+.5)*pixel)-p;
          float len=length(delta);
          occ+=max(0.,dot(normal,delta)/max(len,.0001)-.087)*(1.-smoothstep(.02,.58,len));
          ray=mat2(-.73737,.67549,-.67549,-.73737)*ray;
        }
        return max(.13,exp(-5.4*occ/float(taps)));
      }
      void main(){
        vec4 raw=texture2D(color,coord);
        vec3 p=pos(coord);
        vec2 uv=coord-.5;
        float aspect=size.x/size.y;
        float shape=length(uv*vec2(min(1.42,.80*aspect),max(.84,1.28-aspect*.42)));
        float backdrop=.011+.082*exp(-6.34*shape*shape);
        vec3 base=vec3(1.,.992,.98)*backdrop;
        vec3 lit=mix(base,raw.rgb,raw.a);
        if(p.z > -29.)lit*=occlusion(p);
        lit*=1.-.57*dot(uv,uv);
        lit*=1.-(1.-smoothstep(.0,.36,coord.y))*.79*(1.-smoothstep(.64,1.41,aspect));
        lit=lit/(1.+max(lit-.14,vec3(0.))*.86);
        gl_FragColor=vec4(lit,raw.a);
      }
    `}),a=new _t(new Jn(2,2),o),l=new Ds(-1,1,1,-1,0,1);function c(u=!1,h){i.getDrawingBufferSize(s.size.value);const{x:d,y:f}=s.size.value;n.setSize(d,f),r.setSize(d,f);for(const g of[n,r])if(g.scissorTest=!!h,h){const{min:_,max:m}=h,p=Math.floor((1+_.x)*d/2),b=Math.floor((1+_.y)*f/2);g.scissor.set(p,b,Math.ceil((1+m.x)*d/2)-p,Math.ceil((1+m.y)*f/2)-b)}s.lens.value.set(1/t.projectionMatrix.elements[0],1/t.projectionMatrix.elements[5]),s.taps.value=u?10:32,i.setRenderTarget(n),i.render(e,t),i.setRenderTarget(r),i.render(a,l),i.setRenderTarget(null)}return{render:c,plate:r.texture,depth:n.depthTexture}}const lv=""+new URL("cat1-CGQFhIiZ.jpg",import.meta.url).href,cv=""+new URL("cat10-DEpASKbF.jpg",import.meta.url).href,uv=""+new URL("cat2-5Gy5D7-u.jpg",import.meta.url).href,hv=""+new URL("cat3-Bx856WjN.jpg",import.meta.url).href,fv=""+new URL("cat4-CXdrHIuD.jpg",import.meta.url).href,dv=""+new URL("cat5-C1EBJQA0.jpg",import.meta.url).href,pv=""+new URL("cat6-CrkY3fFd.jpg",import.meta.url).href,mv=""+new URL("cat7-BuGUYy06.jpg",import.meta.url).href,gv=""+new URL("cat8-DLBHUcP1.jpg",import.meta.url).href,_v=""+new URL("cat9-B9V_GMPW.jpg",import.meta.url).href,Lu=""+new URL("clay-1-kKOzhUp4.jpg",import.meta.url).href,Pu=""+new URL("clay-2-B2nU0h6I.jpg",import.meta.url).href,Uu=""+new URL("clay-3-DBFPgHcc.jpg",import.meta.url).href,Du=""+new URL("detail-1-BRsOqH5W.jpg",import.meta.url).href,Iu=""+new URL("detail-2-B02o9Upx.jpg",import.meta.url).href,Nu=""+new URL("detail-3-lv0BZc68.jpg",import.meta.url).href,vv=""+new URL("kitten0-BzYHx1tx.webm",import.meta.url).href,xv=""+new URL("kitten1-BtZDo6OF.webm",import.meta.url).href,Mv=""+new URL("kitten2-DSK2NkEK.webm",import.meta.url).href,yv=""+new URL("kitten3-BrEe1-3U.webm",import.meta.url).href,Sv=""+new URL("sketch-rough-s4A1QGG-.png",import.meta.url).href,bv=""+new URL("sketch-detail-DE5M_gdm.jpeg",import.meta.url).href,Ev=["sketch","deck","cat5","cat8","cat3","cat2","cat6","kitten0","cat4","cat7","kitten3","cat9","kitten2","cat10"],wc=Object.assign({"../media/cat1.jpg":lv,"../media/cat10.jpg":cv,"../media/cat2.jpg":uv,"../media/cat3.jpg":hv,"../media/cat4.jpg":fv,"../media/cat5.jpg":dv,"../media/cat6.jpg":pv,"../media/cat7.jpg":mv,"../media/cat8.jpg":gv,"../media/cat9.jpg":_v,"../media/clay-1.jpg":Lu,"../media/clay-2.jpg":Pu,"../media/clay-3.jpg":Uu,"../media/detail-1.jpg":Du,"../media/detail-2.jpg":Iu,"../media/detail-3.jpg":Nu,"../media/kitten0.webm":vv,"../media/kitten1.webm":xv,"../media/kitten2.webm":Mv,"../media/kitten3.webm":yv});function wv(){const i=new ad,e=[],t=Ev.map((o,a)=>{if(o==="deck")return null;if(o==="sketch")return i.load(Sv);const l=o.startsWith("kitten"),c=wc["../media/"+o+(l?".webm":".jpg")];if(!l)return i.load(c);const u=document.createElement("video");u.muted=!0,u.loop=!0,u.playsInline=!0,u.preload="auto",u.src=c;const h=new bf(u),d=i.load(wc["../media/cat"+(1+a%10)+".jpg"]);return e.push({el:u,texture:h,fallback:d,i:a}),d});function n(){for(const{el:o}of e)o.paused&&o.play().catch(()=>{})}function r(){for(const{el:o}of e)o.pause()}function s(){for(const{el:o,i:a,texture:l,fallback:c}of e)t[a]=o.readyState>=2?l:c}return{textures:t,wake:n,stop:r,sample:s,videos:e,detail:i.load(bv)}}const Tv=`
  varying vec2 tube;
  void main() {
    tube=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,Av=`
  varying vec2 tube;
  uniform sampler2D zScene,footage;
  #ifdef DECK
  uniform sampler2D tapeLayer,interfaceLayer,tapeDepth;
  uniform mat4 shutter;
  uniform mat4 tapeBoxes[2];
  uniform vec2 tapeGlow;
  uniform vec4 interference;
  uniform vec3 pigment;
  uniform vec2 sweep;
  #endif
  uniform float seconds,clockTime,format,ident,selected,focus,hovered;

  #ifdef SKETCH
  uniform sampler2D detail,storyFrame;
  uniform float reveal,story,cut;

  vec3 compareSketches(){
    // Both sheets use the same 4:3 coordinates, including the pencil guides.
    vec2 uv=tube*.5+.5;
    vec2 sheet=tube*.5*vec2(1.,(4./3.)/format)+.5;
    // Keep the table and the shadow underneath the sheet outside the tube.
    sheet=clamp(sheet,vec2(.015,.036),vec2(.985,.978));
    vec3 sketch=texture2D(footage,sheet).rgb;
    vec3 ink=texture2D(detail,sheet).rgb;
    vec2 px=max(fwidth(uv),vec2(.00001));
    vec2 d=abs(uv-vec2(reveal,.5))/px;
    vec3 paper=mix(sketch,ink,focus*smoothstep(-.55,.55,(reveal-uv.x)/px.x));
    paper=pow(clamp((paper-.88)*1.32+.88,0.,1.),vec3(2.2));

    // The divider is on the phosphor, so the bezel clips it at either end.
    float visibility=smoothstep(0.,.035,min(reveal,1.-reveal))*focus;
    float line=1.-smoothstep(.65,1.7,d.x);
    float grip=1.-smoothstep(12.,13.5,length(d));
    float marks=1.-smoothstep(.65,1.6,length(vec2(abs(d.x-2.2),max(d.y-4.,0.))));
    vec3 graphite=mix(vec3(.016,.017,.021),vec3(.95),marks);
    return mix(paper,graphite,visibility*max(line,grip));
  }
  #endif

  float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }

  void main(){
    // The photographed reflections stay under the phosphor. Only the visible
    // portion emits, leaving cables, speaker rims and bezels in front of it.
    // Resolved MSAA depth can come from an adjacent sub-pixel on tilted glass.
    float bias=max(fwidth(gl_FragCoord.z)*1.25, .000004);
    float z=texelFetch(zScene,ivec2(gl_FragCoord.xy),0).x;
    if(gl_FragCoord.z>z+bias) discard;
    bool chosen=abs(ident-selected)<.1;
    float hover=1.-step(.1,abs(ident-hovered));
    float t=seconds-.55;
    vec2 p=tube*(1.+.034*dot(tube,tube));
    vec2 a=abs(p);
    // Warm-up of a cathode ray tube. Horizontal deflection locks first.
    float hx=.014+.995*smoothstep(.0,.206,t);
    float hy=.006+1.068*smoothstep(.19,.62,t);
    float gate=1.-smoothstep(-.016,.016,max(a.x-hx,a.y-hy));
    float ignition=(1.-smoothstep(.0,.035,abs(a.y-hy)))*(1.-smoothstep(hx-.01,hx+.01,a.x));
    ignition+=exp(-a.y*25.)*(1.-smoothstep(hx-.08,hx+.02,a.x))*(1.-smoothstep(.1,.49,t));
    ignition*=smoothstep(0.,.062,t)*(1.-smoothstep(.4,.645,t));
    float lit=gate*smoothstep(0.,.13,t);
    float staticMix=1.-smoothstep(.38,1.04,t);
    float blink=1.-smoothstep(.32,.85,t);
    if(lit<.0005 && hover<=0. && ignition<=.0001)discard;
    float hz=floor(clockTime*24.);
    float drift=hash(vec2(floor(p.y*167.),hz+ident));
    vec2 st=p*.5;
    st*=vec2(min(1.,format*.75),min(1.,1.33333/format));
    st.x+=(drift-.5)*(.00083+staticMix*.023);
    st+=.5;
    #ifdef SKETCH
    float film=story*focus;
    vec3 sketch=compareSketches()*(.65+.65*focus);
    vec3 slide=texture2D(storyFrame,tube*.5+.5).rgb;
    vec3 tone=mix(sketch,1.31*pow(slide,vec3(2.2)),film);
    #elif defined(DECK)
    vec2 uv=tube*.5+.5;
    float kick=interference.x*interference.x;
    float highs=interference.z;
    float energy=interference.w;
    float bandNoise=hash(vec2(floor(uv.y*103.),hz));
    float jump=step(.992-.067*highs-.029*kick,bandNoise);
    vec2 dv=uv;
    dv.x+=jump*(drift-.53)*(.019*highs+.037*kick);
    vec3 tapes=texture2D(tapeLayer,dv).rgb;
    if(sweep.x>.035){
      float zTape=texture2D(tapeDepth,dv).r;
      vec4 last=shutter*vec4(dv*2.-1.,zTape*2.-1.,1.);
      vec2 slip=(last.xy/last.w*.5+.5-dv)*step(zTape,.99999);
      // The shutter follows the visible point on each cassette, not the HUD.
      for(int i=1;i<=9;i++){
        tapes+=texture2D(tapeLayer,dv+slip*(float(i)/9.)).rgb;
      }
      tapes*=.1;
    }
    float luma=dot(tapes,vec3(.24,.67,.09));
    float gloss=textureLod(tapeLayer,dv,4.).g;
    float rim=smoothstep(.57,2.,gloss)*.082;
    luma=pow(clamp(luma-.012,0.,2.8),1.25);
    vec3 ink=pow(pigment,vec3(2.2));
    vec3 mono=vec3(luma+rim)*mix(1.68,.37,sweep.y);
    mono+=ink*jump*(highs*.08+kick*.045)*smoothstep(.15,.55,abs(uv.x-.5))*drift;
    mono+=ink*(.002+min(luma,.51))*(.055+kick*.62+energy*.22)*sweep.y;
    if(tapeGlow.x+tapeGlow.y>0.){
      vec4 clipPoint=vec4(vec3(dv,texture2D(tapeDepth,dv).r)*2.-1.,1.);
      for(int i=0;i<2;i++){
        if(tapeGlow[i]<=0.)continue;
        vec4 local=tapeBoxes[i]*clipPoint;
        if(all(lessThanEqual(abs(local.xyz),vec3(local.w)))){
          mono+=vec3(.035)*tapeGlow[i];
        }
      }
    }
    // Keep the jacket and type on the original glass coordinates. Neither
    // motion vectors nor the music-reactive tracking noise resample the print.
    vec4 hud=texture2D(interfaceLayer,uv);
    vec3 layer=pow(hud.rgb,vec3(2.2))*1.38;
    vec3 tone=mix(mono,layer,hud.a);
    #else
    // The three guns are slightly out of register towards the corners.
    float split=(.0014+.0017*a.x)*mix(1.,.32,chosen?focus:0.)+.006*staticMix;
    vec3 data=vec3(texture2D(footage,st+vec2(split,0.)).r,
                  texture2D(footage,st).g,texture2D(footage,st-vec2(split,0.)).b);
    float luma=dot(data,vec3(.24,.67,.09));
    data=mix(vec3(luma),data,.82);
    vec3 tone=data*vec3(1.,.959,.86)+vec3(.0,.02,.048);
    tone=pow(max(tone,vec3(.0)),vec3(2.1));
    #endif
    float grain=hash(floor(st*vec2(491.,337.))+hz+ident);
    float band=fract(p.y*.54-clockTime*.14+ident*.22);
    float sync=1.+.049*exp(-pow(abs(band-.5)*9.,2.));
    float line=p.y*113.;
    float contrast=1.-smoothstep(.18,.69,fwidth(line));
    float raster=.964+contrast*(.183*cos(line*6.2831853)-.045);
    float vignette=1.-.62*smoothstep(.63,1.039,max(a.x,a.y));
    #if defined(SKETCH) || defined(DECK)
    raster=mix(1.,raster,.22);
    sync=mix(1.,sync,.15);
    vignette=1.-.55*smoothstep(.84,1.045,max(a.x,a.y));
    #endif
    vignette*=1.-.87*smoothstep(1.007,1.04,max(a.x,a.y));
    vec3 snow=vec3(.68,.87,1.)*(grain*grain*.63+drift*.066+.03);
    vec3 signal=mix(tone*.915+.008+grain*.015,snow,staticMix);
    signal*=lit*sync*raster*(.83+.24*hover+blink*.36);
    signal+=vec3(.59,.83,1.)*ignition*3.1;
    if(!chosen) signal*=1.-.65*focus;
    signal+=hover*vec3(.026,.033,.037)*(.7+.4*p.y);
    #ifdef SKETCH
    // Preserve darks and fine text while keeping the tube's edge fall-off.
    signal-=film*(.008+grain*.015)*lit*.78;
    signal*=1.-.52*cut*focus;
    lit+=.085*film*lit;
    #endif
    #ifdef DECK
    signal-=(.008+grain*.015)*lit*.85;
    lit+=.13*lit;
    #endif
    gl_FragColor=vec4(signal*vignette,lit);
  }`;function Rv(i,e,t,n){const r=new Ha,s=i.map(({screen:a,x:l,y:c,number:u},h)=>{const d=new nn({defines:u===1?{SKETCH:1}:u===2?{DECK:1}:{},vertexShader:Tv,fragmentShader:Av,uniforms:{...n,zScene:{value:e},ident:{value:u},format:{value:l/c},tapeLayer:{value:t.music.tapes},interfaceLayer:{value:t.music.overlay},interference:t.music.interference,sweep:t.music.sweep,pigment:t.music.pigment,tapeDepth:{value:t.music.depth},shutter:t.music.shutter,tapeBoxes:t.music.tapeBoxes,tapeGlow:t.music.tapeGlow,footage:{value:t.textures[h]},detail:{value:t.detail},storyFrame:{value:t.story}}}),f=new _t(a.geometry,d);return f.applyMatrix4(a.matrixWorld),r.add(f),d});function o(){t.sample(),s.forEach((a,l)=>{a.uniforms.footage.value=t.textures[l]})}return{layer:r,update:o}}const Cv=`
  uniform sampler2D studio,emission;
  uniform vec2 size,aim;
  uniform float seconds,focus,motionBlur;
  varying vec2 uv0;

  float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  vec3 diffuseGlow(vec2 uv,float lod){
    vec2 d=vec2(exp2(lod)*.62)/size;
    return (textureLod(emission,uv+d,lod).rgb+
      textureLod(emission,uv-d,lod).rgb+
      textureLod(emission,uv+vec2(-d.x,d.y),lod).rgb+
      textureLod(emission,uv+vec2(d.x,-d.y),lod).rgb)*.25;
  }
  void main(){
    vec2 uv=uv0;
    // Sample the cached studio and the image at native resolution. Only
    // the glow around a lit tube needs lower resolution copies.
    ivec2 pixel=ivec2(gl_FragCoord.xy);
    vec4 raw=texelFetch(studio,pixel,0);
    float t=seconds;
    vec3 base=raw.rgb;
    float surface=raw.a;
    float glow=smoothstep(.055,.81,t);
    float up=smoothstep(.85,1.96,t);
    vec3 scene=base*vec3(.73,.85,1.025)*(glow*.14+.51*up);
    scene+=vec3(.007,.017,.024)*(1.-surface)*up;

    vec4 signal=texelFetch(emission,pixel,0);
    scene*=1.-signal.a*.69;
    scene*=1.-focus*.27;
    // Blur in linear light. A tight halo on the frame and a wider pool on adjacent surfaces.
    float lod=clamp(log2(min(size.x,size.y*1.49)/154.),1.,4.);
    vec3 nearGlow=textureLod(emission,uv,lod).rgb;
    vec3 medium=diffuseGlow(uv,lod+1.24);
    vec3 wide=diffuseGlow(uv,lod+2.94);
    float edges=1.-signal.a*.91;
    vec3 bleed=nearGlow*.155+medium*.125+wide*.077;
    scene+=bleed*edges*(.47+min(1.25,base.g*14.))*mix(1.,.41,focus);
    scene+=wide*.056+medium*.016;
    scene+=signal.rgb;
    if(motionBlur>.005){
      vec2 shift=(uv-aim)*motionBlur*.15;
      vec3 trail=vec3(0.);
      for(int i=1;i<=7;i++){
        vec2 st=uv-shift*(float(i)/7.);
        trail+=texture2D(studio,st).rgb*.66+texture2D(emission,st).rgb;
      }
      scene=mix(scene,trail/7.,.62*motionBlur);
    }
    scene=scene/(1.+max(scene-.39,vec3(0.))*.81);
    gl_FragColor=vec4(scene,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(hash(gl_FragCoord.xy)-.5)*.021*glow;
  }`;function Lv(i,e,t,n,r){const s=av(i,e,t),o=new hn(1,1,{type:Fn,generateMipmaps:!0,minFilter:cn}),a={studio:{value:s.plate},emission:{value:o.texture},seconds:{value:0},clockTime:{value:0},selected:{value:0},hovered:{value:0},reveal:{value:0},story:{value:0},cut:{value:0},motionBlur:{value:0},focus:{value:0},size:{value:new fe},aim:{value:new fe}},l=Rv(n,s.depth,r,a),c=new nn({uniforms:a,depthTest:!1,depthWrite:!1,fragmentShader:Cv,vertexShader:`varying vec2 uv0;
      void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`}),u=new _t(new Jn(2,2),c),h=new Ds(-1,1,1,-1,0,1),d=new N;function f(g,_,m){for(const p of["seconds","clockTime","selected","hovered","motionBlur","focus","reveal","story","cut"])a[p].value=g[p];if(_||m){i.getDrawingBufferSize(a.size.value);const{x:p,y:b}=a.size.value;o.setSize(p,b);const S=!_&&g.selected===2&&g.focus===1;s.render(g.focus>0&&g.focus<1,S?r.music.panelBounds(t):null)}if(g.selected){const p=n[g.selected-1].centre;d.copy(p).project(t),a.aim.value.set(d.x*.5+.5,d.y*.5+.5)}l.update(),i.setRenderTarget(o),i.render(l.layer,t),i.setRenderTarget(null),i.render(u,h)}return f}const Fu=21.5,Pv="Сделай плавный отъезд камеры",Uv="Баран, поменяй bezier на ease-in",gt="#f2f2f2",ft="#aaaab0",Dv="#62d49a",Iv="#ff8589",tt={folder:"M1 5Q1 3 3 3H8L10 6H17Q19 6 19 8V15Q19 17 17 17H3Q1 17 1 15Z",plus:"M10 2V18M2 10H18",edit:"M16 11V16Q16 18 14 18H4Q2 18 2 16V6Q2 4 4 4H9M8 11L16 2L19 5L11 14L7 15Z",clock:"M10 5V10L14 12M10 2A8 8 0 1 1 9.99 2",boxes:"M2 2H8V8H2ZM12 2H18V8H12ZM2 12H8V18H2ZM15 12V18M12 15H18",shell:"M2 3H18V17H2ZM5 7L8 10L5 13M11 13H14",mic:"M7 10V5A3 3 0 0 1 13 5V10A3 3 0 0 1 7 10M4 10A6 6 0 0 0 16 10M10 16V19",down:"M4 8L10 14L16 8",arrow:"M10 17V3M3 10L10 3L17 10",panel:"M2 3H18V17H2ZM8 3V17",branch:"M6 8V13M6 4A2 2 0 1 0 6 8A2 2 0 1 0 6 4M6 13A2 2 0 1 0 6 17A2 2 0 1 0 6 13M8 14Q15 14 15 6M15 2A2 2 0 1 0 15 6A2 2 0 1 0 15 2",local:"M3 4H17V15H3ZM1 17H19",globe:"M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M2 10H18M10 2C5 6 5 14 10 18C15 14 15 6 10 2",search:"M14 8.5A5.5 5.5 0 1 1 3 8.5A5.5 5.5 0 1 1 14 8.5M13 13L18 18",file:"M4 3Q4 2 5 2H12L16 6V17Q16 18 15 18H5Q4 18 4 17ZM11 2V7H16M7 11H13M7 14H11",back:"M3 10H17M3 10L10 3M3 10L10 17",next:"M17 10H3M17 10L10 3M17 10L10 17",refresh:"M17 8A7 7 0 1 0 16 14M17 3V8H12",close:"M4 4L16 16M16 4L4 16",gear:"M10 7A3 3 0 1 0 10 13A3 3 0 1 0 10 7M8 1H12L13 4L16 4L19 8L17 10L19 13L16 17L13 16L12 19H8L7 16L4 17L1 13L3 10L1 8L4 4L7 4Z"},tn={message:Pv,write:.45,done:2.55,send:3.05,open:5.86,back:7.13,close:9.32},Yn={message:Uv,write:10.12,done:13.12,send:13.73,open:16.87,back:18.08},ws=[tn,Yn],nl=(i,e)=>i>=e-.095&&i<e,ba=i=>ws.some(e=>i>=e.send&&i<e.send+1.66),or=[[0,467,494,0,.1],[.36,353,588,-12],[.45,349,593,1,1.96],[2.84,856,621,35],[2.98,864,635,2,.34],[3.71,708,472,-29,1.38],[5.59,814,85,-38],[5.75,817,76,1,.48],[6.82,442,233,35],[7.01,431,233,2,.32],[7.58,471,311,9,1.02],[9.07,824,79,31],[9.2,818,77,1,.23],[9.96,389,588,46],[10.08,377,594,-2,2.93],[13.46,851,632,-26],[13.63,863,635,2,.44],[14.4,731,511,-15,1.74],[16.65,815,84,-28],[16.79,819,77,0,.44],[17.71,451,240,41],[17.93,430,233,1,.31],[18.6,398,405,17]],Nv="M0 0V17.1L4.1 13.2L7.5 20.7L10.6 19.3L7.2 12.1L13 12.1Z";function Fv(i,e){const t=or.findIndex(([_])=>_>e),[n,r,s,,o=0]=or[t<0?or.length-1:Math.max(0,t-1)],[a,l,c,u]=or[t<0?or.length-1:t],h=a===n?0:pt(e,n+o,a),d=Math.hypot(l-r,c-s)||1,f=4*h*(1-h)*u/d;i.save(),i.translate(r+(l-r)*h-(c-s)*f,s+(c-s)*h+(l-r)*f),i.shadowBlur=2,i.shadowOffsetY=1,i.shadowColor="#0007",i.lineWidth=1.2,i.lineJoin="round",i.strokeStyle="#080808",i.fillStyle="#fff";const g=new Path2D(Nv);i.stroke(g),i.shadowColor="transparent",i.fill(g),i.restore()}function Ov(i,e,t){if(t===1)return;const{box:n,icon:r,text:s}=gi(i);i.save(),i.translate(-230*t,0),n(0,0,230,In,0,"#1b1b1c"),[["edit","Новый чат"],["search","Поиск"],["clock","Автоматизации"],["boxes","Навыки"]].forEach(([o,a],l)=>{r(tt[o],42,120+39*l,gt),s(a,74,136+39*l,16)}),s("Проекты",42,326,15,ft,500),r(tt.folder,41,349),s("portfolio-crt",72,365,16,gt,500),n(31,381,187,39,10,"#ffffff14"),s("Отъезд камеры",67,406,16,gt,500),ba(e)&&n(46,396,8,8,4,"#86c2ff"),s("Свет и материалы",67,447,16,"#c7c8ce"),s("Первые эскизы",67,485,16,"#c7c8ce"),r(tt.folder,42,511),s("Работы",73,527,16),r(tt.gear,66,672),s("Настройки",96,688,16),i.restore()}function Bv(i,e,t){const{box:n,icon:r,text:s,stroke:o}=gi(i);r(tt.panel,75,66,gt),r(tt.back,112,66,ft),r(tt.next,148,66,"#626265");const a=260-61*t;s("Отъезд камеры",a,83,20,gt,600),s("portfolio-crt",a+166,82,16,ft),s("···",a+274,82,21,gt,600),r("M5 3V17L17 10Z",628,66),n(664,59,119,35,10,"#232325","#3c3c3e"),r("M3 15L14 4L18 6V16L14 18L3 7L1 9L12 16V6L1 13Z",672,67,"#50a5f2",.94,2.2),s("Открыть",698,82,15),r(tt.down,760,69,ft,.72);const l=[tn.open,tn.close,Yn.open];(t||l.some(c=>Math.abs(e-c)<.18))&&n(799,59,36,35,9,l.some(c=>nl(e,c))?"#515155":"#363638"),r(tt.globe,807,66,gt,1.04),r(tt.shell,848,66,gt),r("M2 3H18V17H2ZM12 3V17",887,66,gt),o("M230 102H960","#ffffff0a",1)}function zv({message:i,write:e,done:t},n){if(n<=e)return"";if(n>=t)return i;const r=[.94,1.34,.73,1.08,.64,1.13,.77,1,.87],s=Array.from(i,(l,c)=>l===","?4.7:l===" "?1.65:r[c%r.length]);let o=(n-e)/(t-e)*s.reduce((l,c)=>l+c,0),a=0;for(;o>0;)o-=s[a++];return i.slice(0,a)}function kv(i,e,t,n){const{box:r,text:s,icon:o,stroke:a}=gi(i),l=ws.find(p=>e>=p.write&&e<p.send),c=l?zv(l,e):"",u=n<490,h=t+n,d=h-35;r(t,543,n,126,24,"#252526","#424243"),c||s("Спросите что-нибудь",t+21,582,u?17:20,"#a0a0a3");const f=s(c,t+21,582,22);(l||e<.45)&&a("M"+(t+22+f)+" 562v24",gt,1.5),o(tt.plus,t+20,625,gt);const g=t+56+s("GPT-6.2 Astra",t+56,642,u?15:17,gt,500);o(tt.down,g+4,629,ft,.74),u||(s("Высокий",g+40,642,16,ft),o(tt.down,g+114,629,ft,.74)),o(tt.mic,h-93,625,gt);const _=ws.some(p=>nl(e,p.send))?18:20;r(d-_,635-_,2*_,2*_,_,c||ba(e)?"#fafafa":"#87878a"),ba(e)?r(d-7,628,14,14,3,"#151515"):o(tt.arrow,d-10,625,"#111",1,2.2),o(tt.local,t+18,683,ft),s("Локально",t+45,699,15,ft),o(tt.down,t+119,687,ft,.7);const m=h-(u?110:136);o(tt.branch,m,683,ft),s("main",m+26,699,15,ft),o(tt.down,m+66,687,ft,.7)}function Hv(i,e,t,n){const{box:r,text:s,icon:o,stroke:a}=gi(i),c=n<455?17:22,u=t+n;function h(m){i.font="400 "+c+'px "Segoe UI", Arial, sans-serif';const p=[""];for(const b of m.split(" ")){const S=p.length-1,M=p[S]?p[S]+" "+b:b;i.measureText(M).width>n-46?p.push(b):p[S]=M}return p}function d(m,p){if(e<m.send)return;const b=pt(e,m.send,m.send+.18);i.save(),i.globalAlpha=b;const S=h(m.message),M=40+Math.max(...S.map(E=>i.measureText(E).width)),A=u-M;i.translate(0,p+(1-b)*10-(S.length-1)*25),r(A,0,M,54+(S.length-1)*25,22,"#303031"),S.forEach((E,T)=>s(E,A+20,34+T*25,c)),i.restore()}function f(m,p,b){const S=e-p.send;if(!(S<.22)){if(i.save(),i.globalAlpha=pt(S,.22,.38),i.translate(t+4,m),o(S<1?tt.shell:tt.file,0,3,ft),s(S<1?"Читаю src/camera.js":"Изменён src/camera.js",29,19,17,ft),S<1.66)s("Думаю"+".".repeat(1+Math.floor(S*4)%3),0,67,19,"#ccc");else{const M=h(b),A=Math.floor(un((S-1.66)/.46)*b.length);let E=0;M.forEach((T,R)=>{s(T.slice(0,Math.max(0,A-E)),0,68+26*R,c,gt),E+=T.length+1}),i.translate(0,104+26*(M.length-1)),i.globalAlpha=pt(S,1.97,2.14),r(0,0,n-8,86,14,"#1f1f20","#39393b"),s("Изменён 1 файл",17,29,16,gt,500),s("Отменить",n-103,29,15,ft),a("M1 43H"+(n-9),"#353535",1),s("src/camera.js",17,70,16,gt,400,"Consolas, monospace"),s("+1",161,70,16,Dv),s("−1",190,70,16,Iv),o(tt.down,n-44,56,ft,.85)}i.restore()}}i.save(),r(t-1,110,n+2,413,0),i.clip();const g=pt(e,tn.send,tn.send+.32);i.translate(0,-320*g),g<1&&(s("Подлёт к экрану готов. По клику на «Назад»",t+4,326,21,gt),s("камера возвращается к общему плану.",t+4,358,21,gt));const _=368;i.translate(0,320-_*pt(e,Yn.send,Yn.send+.33)),d(tn,165),f(251,tn,"Готово. Добавил плавное отдаление."),d(Yn,165+_),f(251+_,Yn,"Убрал отскок. Теперь стоит ease-in."),i.restore()}function Vv(i){let e=0,t=1;for(let n=0;n<13;n++){const r=(e+t)*.5;1.26*(1-r)**2*r+3*(1-r)*r*r+r**3<i?e=r:t=r}return pt((e+t)*.5,0,1)}const Di=359;function Gv(i,e,t,n,r){if(n===0)return;const{text:s,box:o,stroke:a,icon:l}=gi(i);i.save(),i.translate((Nt-Di)*(1-n),0),o(Di,105,Nt-Di+16,In,15,"#202021","#39393b"),o(371,115,171,36,9,"#303031"),l(tt.globe,383,123,ft,.95),s("ЭЛТ",412,139,16,gt,500),l(tt.close,511,125,ft,.76),l(tt.plus,558,124,ft,.9),l("M2 8V3H7M13 3H18V8M18 12V17H13M7 17H2V12",849,123),l(tt.close,894,124,ft,.86),l(tt.back,376,165,gt,.9),l(tt.next,407,165,"#727276",.9),l(tt.refresh,440,165,gt,.9),o(474,157,369,34,10,"#161617"),l("M3 6H17M3 14H17M7 3V9M13 11V17",486,165,ft,.85),s("localhost:4186",513,180,16),l("M3 3H17V14H10L5 18V14H3Z",857,165,ft,.95),s("···",893,180,22),a("M359 202H960","#3b3b3d",1);const c=e-r.back,u=un(c/1.26),h=1-(1-u)*Math.cos(3.5*Math.PI*u),d=r===tn?un(h):Vv(un(c/1.76)),f=Nt-Di-12,g=491,_=g*t[0].naturalWidth/t[0].naturalHeight;o(Di+6,203,f,g,7,"#161617"),i.clip(),el(i,t,d,Di+6+(f-_)/2,203,_,g),c<0&&(o(383,218,101,36,9,nl(e,r.back)?"#38393a":"#191a1bd9","#4f4f4f"),l(tt.back,393,227,gt,.9),s("Назад",421,242,15)),i.restore()}function Wv(i,e,t,n){const r=t<Yn.open?tn:Yn,s=pt(t,r.open,r.open+.36)*(r===tn?1-pt(t,tn.close,tn.close+.34):1),o=256-214*s,a=642-343*s;i.fillStyle="#171718",i.fillRect(0,0,Nt,In),i.save();const l=n?0:ws.reduce((c,u)=>c+pt(t,u.write,u.write+.85)-pt(t,u.done-.55,u.done+.29),0);i.translate(570,562),i.scale(1+.12*l,1+.12*l),i.translate(-570,-562),Ov(i,t,s),Bv(i,t,s),Hv(i,t,o,a),kv(i,t,o,a),Gv(i,t,e,s,r),i.restore(),n||Fv(i,t)}const pr=[["Как я придумываю концепции","Обычно я просто беру листок и начинаю что-то черкать. Иногда получается что-то интересное, иногда беру второй листок."],["Проверяю идею","Дальше переношу свои каракули в Blender или After Effects. Иногда уже на этом этапе приходится идти за третьим листком."],["Залипаю в деталях","Тут я могу два часа возиться с мелочью, которую вряд ли кто-то заметит. Но я-то замечу."],["Пробую в движении","Что тут захочется потыкать? А если потянуть? Обычно в этот момент у меня появляется ещё пара идей."],["Собираю сайт","Рутинную вёрстку отдаю нейронке. А потом ещё долго объясняю ей, что именно мне не нравится :D"]],Xv=["Эскизы","Форма","Детали","Движение","Вёрстка"],qv={title:pr[0][0],format:pr.length+" слайдов",description:"На первом слайде я рисую телевизоры, на последнем ругаюсь с нейронкой."},_s=["Стекло","Динамик","Тюнер"],ss=_s.length-1,Yv=5e3,Tc="portfolio-crt:scroll-cue";let Ea=!1;function jv(){if(Ea)return!1;Ea=!0;try{if(sessionStorage.getItem(Tc)==="1")return!1;sessionStorage.setItem(Tc,"1")}catch{}return!0}function Zv(i,e,t,n,r,s,o){const a=document.querySelector("#concept"),l=a.querySelector("output"),c=a.querySelector("h1"),u=a.querySelector("p"),h=a.querySelector(".hint-text"),d=a.querySelector("#scroll-cue"),f=i.getAttribute("aria-label"),g=Xv.map((X,le)=>{const ue=document.createElement("button");return ue.type="button",ue.setAttribute("aria-label",le+1+". "+X),ue.title=X,ue.onclick=()=>O(le+1),a.querySelector("nav").append(ue),ue}),_=a.querySelector("#take");let m=1,p=0,b=0,S=!1,M=0,A=null,E=!1,T=-1/0,R=-1/0,v=0,x=-1,L;function F(){clearTimeout(L),d.removeAttribute("data-visible"),!(Ea||a.hidden||document.hidden||m===5||A)&&(L=setTimeout(()=>{a.hidden||document.hidden||!jv()||(d.setAttribute("data-visible","on"),L=setTimeout(()=>d.setAttribute("data-visible","fading"),5e3))},Yv))}addEventListener("visibilitychange",F);function U(X){if(m===5)return;const le=m===3?Math.round(un(X)*ss)/ss:un(X);le!==p&&(le===0||le===1)&&(R=performance.now()),p=le,t()}function B(X){S=X,X&&(M=performance.now()),_.dataset.playing=String(X),_.setAttribute("aria-label",X?"Пауза":"Воспроизвести"),_.title=_.getAttribute("aria-label")+" · Пробел",t()}function z(){p>=1&&(b=p=0),B(!S)}_.onclick=z;function O(X,le=!1){X<1||X>pr.length||(m=X,F(),v=0,x=-1,a.dataset.page=String(X),c.textContent=pr[X-1][0],u.textContent=pr[X-1][1],l.textContent="0"+X+" / 05",g.forEach((ue,Ee)=>{ue.style.removeProperty("--progress"),Ee+1===X?ue.setAttribute("aria-current","step"):ue.removeAttribute("aria-current")}),b=p=le&&X!==5?1:0,_.hidden=X!==5,B(X===5&&!n.matches),s.load(X),s.load(X+1),e.story=X===1?0:1,e.reveal=X===1?b:1,t())}function D(X,le=1){a.hidden=!X,i.toggleAttribute("data-concept",X),i.setAttribute("aria-label",X?"Стрелки вверх и вниз управляют кадром. Влево и вправо переключают слайды. Esc возвращает.":f),X?i.setAttribute("aria-describedby","concept"):i.removeAttribute("aria-describedby"),A=null,E=!1,T=R=-1/0,S=!1,X?O(le):F()}function k(X){const le=document.hidden?0:Math.min(250,Math.max(0,X-M));if(M=X,a.hidden){e.focus||(e.reveal=e.story=e.cut=0);return}if(S&&s.ready(5)){if(b=p=un(p+le/(Fu*1e3)),b===1){B(!1),o();return}t()}else{const J=m===3?65:A?32:94;b=p+(b-p)*Math.exp(-le/J),(n.matches||Math.abs(b-p)<.001)&&(b=p),b!==p&&t()}m===1?e.reveal=b:s.draw(m,b,n.matches),v=n.matches?1:un(v+le/180),e.cut=1-pt(v,0,1),v<1&&t();const ue=Math.round(b*1e3);ue!==x&&(g[m-1].style.setProperty("--progress",ue/10+"%"),x=ue);const Ee=Math.round(b*ss);m===3&&g[2].style.setProperty("--ticks",(Ee+1)*100/_s.length+"%");const q=m===5?S?"Пауза":p===0?"Смотреть":"Продолжить":m===3?_s[Ee]+" · "+(Ee+1)+" / "+_s.length:"";h.textContent!==q&&(h.textContent=q)}function K(X,le){if(F(),m===5){X<0&&le&&O(4,!0);return}if(m===3){if(!le)return;const ue=p+Math.sign(X)/ss;ue<0||ue>1?O(m+Math.sign(X),X<0):U(ue);return}p===1&&X>0||p===0&&X<0?Math.abs(b-p)<.04&&(le||performance.now()-R>480)&&(R=performance.now(),O(m+Math.sign(X),X<0)):U(p+X)}addEventListener("wheel",X=>{if(a.hidden||X.ctrlKey||X.metaKey||!X.deltaY)return;X.preventDefault();const le=X.deltaMode===1?32:X.deltaMode===2?innerHeight:1,ue=X.deltaY*le/620,Ee=X.timeStamp-T>150;T=X.timeStamp,K(Math.sign(ue)*Math.min(.25,Math.abs(ue)),Ee)},{passive:!1});function oe(X){if(a.hidden)return!1;switch(X.key){case"ArrowDown":K(.2,!0);break;case"ArrowUp":K(-.2,!0);break;case"ArrowRight":case"PageDown":O(m+1);break;case"ArrowLeft":case"PageUp":O(m-1);break;case"Home":O(1);break;case"End":m!==5&&O(5);break;case" ":if(X.target.closest("button"))return!1;m===5?z():O(m+1);break;default:return!1}return X.preventDefault(),!0}a.querySelector(".hint-text").onclick=()=>{m===5&&z()},i.addEventListener("pointerdown",X=>{a.hidden||!X.isPrimary||X.button!==0||(E=!1,A={id:X.pointerId,x:X.clientX,y:X.clientY,start:p,page:m},F(),i.setPointerCapture(X.pointerId))}),i.addEventListener("pointermove",X=>{if(A?.id!==X.pointerId||A.page!==m)return;const le=X.clientX-A.x,ue=A.y-X.clientY;if(!(!E&&Math.hypot(le,ue)<5)){if(E=!0,A.axis??=Math.abs(le)>Math.abs(ue)?"x":"y",m===5){A.axis==="y"&&ue<-40&&O(4,!0);return}if(A.axis==="x"){const Ee=r({clientX:X.clientX,clientY:innerHeight/2});U(Ee??+(X.clientX>innerWidth/2))}else m===3?!A.committed&&Math.abs(ue)>36&&(A.committed=!0,K(ue,!0)):A.start===1&&ue>40?O(m+1):A.start===0&&ue<-40?O(m-1,!0):U(A.start+ue/Math.min(360,innerHeight*.43))}}),i.addEventListener("lostpointercapture",()=>{A=null,F()});function ae(X){if(a.hidden)return!1;if(E)return!0;const le=r(X);return le===void 0?!1:(m===5?z():U(le<.035?0:le>.965?1:le),!0)}return{show:D,update:k,key:oe,click:ae}}const $v=""+new URL("flight-00-BR9TGiNu.jpg",import.meta.url).href,Kv=""+new URL("flight-01-bwdfCpXq.jpg",import.meta.url).href,Jv=""+new URL("flight-02-qA5WqF7s.jpg",import.meta.url).href,Qv=""+new URL("flight-03-IVm0KSuA.jpg",import.meta.url).href,ex=""+new URL("flight-04-H9v-8Epm.jpg",import.meta.url).href,tx=""+new URL("flight-05-tLlhVEZR.jpg",import.meta.url).href,nx=""+new URL("flight-06-DMq89fDo.jpg",import.meta.url).href,ix=""+new URL("flight-07-2AtVNsxM.jpg",import.meta.url).href,rx=""+new URL("flight-08-rWL30MGJ.jpg",import.meta.url).href,sx=""+new URL("flight-09-BucOQeUr.jpg",import.meta.url).href,ox=""+new URL("flight-10-CXyu0Vpe.jpg",import.meta.url).href,ax=""+new URL("flight-11-BufQs8We.jpg",import.meta.url).href,lx=""+new URL("flight-12-BGm-tmnT.jpg",import.meta.url).href,cx=""+new URL("flight-13-DkaYPCL6.jpg",import.meta.url).href,ux=""+new URL("flight-14-CbQINpGk.jpg",import.meta.url).href,hx=""+new URL("flight-15-Kim9-VdM.jpg",import.meta.url).href,fx=""+new URL("flight-16-BiqvHFHk.jpg",import.meta.url).href,dx=""+new URL("flight-17-S2uDRGMj.jpg",import.meta.url).href,px=""+new URL("flight-18-B_Vo94pt.jpg",import.meta.url).href,mx=""+new URL("flight-19-muw2FFqp.jpg",import.meta.url).href,gx=""+new URL("flight-20-Dg6-eGZS.jpg",import.meta.url).href,_x=""+new URL("flight-21-BhXn0xjE.jpg",import.meta.url).href,vx=""+new URL("flight-22-Ckxa_CSl.jpg",import.meta.url).href,xx=""+new URL("flight-23-KiJzpoUN.jpg",import.meta.url).href,Mx=""+new URL("power-00-VkVKJct2.jpg",import.meta.url).href,yx=""+new URL("power-01-2LSB7oEN.jpg",import.meta.url).href,Sx=""+new URL("power-02-ChmPj9cS.jpg",import.meta.url).href,bx=""+new URL("power-03-BZqOmVQ7.jpg",import.meta.url).href,Ex=""+new URL("power-04-hE5KV77M.jpg",import.meta.url).href,wx=""+new URL("power-05-B3rkOHQe.jpg",import.meta.url).href,Tx=""+new URL("power-06-DOKcnU_H.jpg",import.meta.url).href,Ax=""+new URL("power-07-DVMyd-cc.jpg",import.meta.url).href,Rx=""+new URL("power-08-Bz2zGYqk.jpg",import.meta.url).href,Cx=""+new URL("power-09-BMNff5Z6.jpg",import.meta.url).href,Lx=""+new URL("power-10-OkBP8u_s.jpg",import.meta.url).href,Px=""+new URL("power-11-BkWE5xZ1.jpg",import.meta.url).href,Ux=""+new URL("power-12-CNuo97ie.jpg",import.meta.url).href,Dx=""+new URL("power-13-CgPwSKL8.jpg",import.meta.url).href,Ix=""+new URL("power-14-DbNSbXL_.jpg",import.meta.url).href,Nx=""+new URL("power-15-D0W6Daqu.jpg",import.meta.url).href,Fx=""+new URL("power-16-BH793zsu.jpg",import.meta.url).href,Ox=""+new URL("power-17-D1y74SgZ.jpg",import.meta.url).href,Ac=Object.assign({"../media/clay-1.jpg":Lu,"../media/clay-2.jpg":Pu,"../media/clay-3.jpg":Uu,"../media/detail-1.jpg":Du,"../media/detail-2.jpg":Iu,"../media/detail-3.jpg":Nu,"../media/sequence/flight-00.jpg":$v,"../media/sequence/flight-01.jpg":Kv,"../media/sequence/flight-02.jpg":Jv,"../media/sequence/flight-03.jpg":Qv,"../media/sequence/flight-04.jpg":ex,"../media/sequence/flight-05.jpg":tx,"../media/sequence/flight-06.jpg":nx,"../media/sequence/flight-07.jpg":ix,"../media/sequence/flight-08.jpg":rx,"../media/sequence/flight-09.jpg":sx,"../media/sequence/flight-10.jpg":ox,"../media/sequence/flight-11.jpg":ax,"../media/sequence/flight-12.jpg":lx,"../media/sequence/flight-13.jpg":cx,"../media/sequence/flight-14.jpg":ux,"../media/sequence/flight-15.jpg":hx,"../media/sequence/flight-16.jpg":fx,"../media/sequence/flight-17.jpg":dx,"../media/sequence/flight-18.jpg":px,"../media/sequence/flight-19.jpg":mx,"../media/sequence/flight-20.jpg":gx,"../media/sequence/flight-21.jpg":_x,"../media/sequence/flight-22.jpg":vx,"../media/sequence/flight-23.jpg":xx,"../media/sequence/power-00.jpg":Mx,"../media/sequence/power-01.jpg":yx,"../media/sequence/power-02.jpg":Sx,"../media/sequence/power-03.jpg":bx,"../media/sequence/power-04.jpg":Ex,"../media/sequence/power-05.jpg":wx,"../media/sequence/power-06.jpg":Tx,"../media/sequence/power-07.jpg":Ax,"../media/sequence/power-08.jpg":Rx,"../media/sequence/power-09.jpg":Cx,"../media/sequence/power-10.jpg":Lx,"../media/sequence/power-11.jpg":Px,"../media/sequence/power-12.jpg":Ux,"../media/sequence/power-13.jpg":Dx,"../media/sequence/power-14.jpg":Ix,"../media/sequence/power-15.jpg":Nx,"../media/sequence/power-16.jpg":Fx,"../media/sequence/power-17.jpg":Ox});function Bx(i,e,t){const{box:n,icon:r,text:s,stroke:o}=gi(i);el(i,e,.5*(pt(t,.09,.38)+pt(t,.56,.86)),0,32,Nt,710),n(0,0,Nt,66,0,"#262626"),n(0,66,Nt,33,0,"#373737"),n(93,39,73,27,6,"#414141"),s("Layout",105,58,14,"#fff",600),s("Modeling     Sculpting     UV Editing     Texture Paint     Shading     Animation     Rendering",184,58,14,"#c7c7c7"),n(66,69,143,26,6,"#252525"),s("Object Mode    ⌄",77,88,15),s("View      Select      Add      Object",230,88,15),s("User Perspective",103,129,15),s("(1) Collection  |  "+(t<.35?"CRT":t<.78?"Speakers":"Cables"),103,150,14,"#d7d7d7"),["M2 2H18V18H2Z M11 11L21 16L17 17L16 21Z","M10 1V19M1 10H19M7 4L10 1L13 4M7 16L10 19L13 16M4 7L1 10L4 13M16 7L19 10L16 13","M18 10A8 8 0 1 1 10 2L8 5M10 2L7 0","M2 10V18H10M4 16L18 2M12 2H18V8","M1 5L10 1L19 5V15L10 19L1 15ZM10 19V9L1 5M10 9L19 5"].forEach((c,u)=>{const h=114+39*u;n(52,h,35,35,5,u?"#333436df":"#477ba7"),r(c,59,h+7,"#eee")});for(const[c,u,h,d]of[[864,130,"Z","#62a8ff"],[837,170,"Y","#84c131"],[890,177,"X","#f25870"]])o("M862 158L"+c+" "+u,d,3),n(c-11,u-11,22,22,11,d),s(h,c-5,u+5,14,"#162236",700);["#909090","#ddd","#747474","#4e4e4e"].forEach((c,u)=>{u===1&&n(810,69,25,26,4,"#467cae"),n(789+u*25,74,16,16,8,c,"#bbb")}),n(0,694,Nt,74,0,"#2d2d2d"),o("M0 694H960","#121212");for(let c=0;c<38;c++){const u=34+c*24;o("M"+u+" 694v"+(c%5?7:13),"#666",1),c%5===0&&s(String(c*5),u-7,723,13,"#c8c8c8")}const l=111+t*730;n(l-21,696,42,24,5,"#457cae"),s(String(16+Math.round(152*t)),l-12,713,13),o("M"+l+" 719v45","#588fc1")}function zx(i,e,t){const n=pt(t,.1,.4)+pt(t,.6,.9),r=In*4/3;e.forEach((s,o)=>{const a=Math.round(Nt*(o-n));a<=-Nt||a>=Nt||(i.save(),i.beginPath(),i.rect(a,0,Nt,In),i.clip(),i.drawImage(s,a+(Nt-r)/2,0,r,In),i.restore())})}function kx(i){const e=document.createElement("canvas");e.width=1440,e.height=1152;const t=e.getContext("2d",{alpha:!1});t.scale(e.width/Nt,e.height/In);const n=new Cs(e);n.generateMipmaps=!1,n.minFilter=Lt;const r=["clay","detail","power","flight"],s=[];let o="";function a(c){if(c<2||c>5||s[c])return;const u=r[c-2],h=s[c]={},d=Object.keys(Ac).filter(f=>f.includes("/"+u+"-")).sort();Promise.all(d.map(f=>{const g=new Image;return g.src=Ac[f],g.decode().then(()=>g)})).then(f=>{h.frames=f,i()}).catch(f=>{h.error=f,i()})}function l(c,u,h){if(c<2)return;a(c),a(c+1);const{frames:d,error:f}=s[c],g=[c,u,h,d?.length,!!f].join("/");o!==g&&(o=g,t.fillStyle="#16171b",t.fillRect(0,0,Nt,In),d?.length?c===2?Bx(t,d,u):c===3?zx(t,d,u):c===4?el(t,d,u,-32,0,1024,In):Wv(t,d,u*Fu,h):gi(t).text(f?"Ошибка загрузки":"Загрузка…",414,384,22),n.needsUpdate=!0)}return{texture:n,load:a,draw:l,ready:c=>!!s[c]?.frames?.length}}const mr=new N(0,.81,6.9),Co=new On().setFromEuler(new dn(.3,0,0,"YXZ")),wa=new N,Rc=new On;function Hx(i){return i.updateMatrixWorld(!0),i.children.filter(e=>e.material.userData.screen).map(e=>{e.geometry.computeBoundingBox();const{x:t,y:n}=e.geometry.boundingBox.getSize(new N).multiply(e.scale),r=e.getWorldPosition(new N),s=e.getWorldQuaternion(new On),o=new N(0,0,1).applyQuaternion(s),a=Number(e.name.slice(4)),l=Math.max(t*.74,n*.94)*(a===14?.55:1),c=r.clone().addScaledVector(o,l);return a===8&&(c.x+=.37,s.setFromRotationMatrix(new Ze().lookAt(c,r,new N(0,1,0)))),{number:a,screen:e,centre:r,rotation:s,close:c,distance:l,x:t,y:n}})}const Vx=450/.7,Ou=i=>1-(1-i)**5;function Gx(i,e,t){const n=xt.smoothstep(t,0,1),r=wa.copy(mr).lerp(i.close,e),s=mr.distanceTo(i.centre)/r.distanceTo(i.centre),o=s>1.00001?(s**n-1)/(s-1):n;return{focus:e*(1-o),aim:Ou(e)*(1-n*n)}}function Wx(i,e,t,n=0,r=Ou(n)){i.aspect=e;const s=378/810/Math.min(1,e/1.49);let o=s;if(i.position.copy(mr),i.quaternion.copy(Co),t&&n>0){const{distance:a,centre:l,close:c,rotation:u,x:h,y:d}=t;i.position.lerp(c,n),o=xt.lerp(s,Math.max(d/.851,h/(e*(t.number===2?.665:.86)))/(2*a),n),wa.subVectors(l,mr).normalize();const f=new N(0,0,-1).applyQuaternion(Co);Rc.setFromUnitVectors(f,wa).multiply(Co),i.quaternion.slerp(Rc,r);const g=n*a/(n*a+(1-n)*mr.distanceTo(l));i.quaternion.slerp(u,g)}if(i.fov=xt.radToDeg(2*Math.atan(o)),i.updateProjectionMatrix(),t?.number===2&&e<1.6){if(e>.8&&e<=1.5){const a=i.projectionMatrix.elements,l=1-.115*n;a[0]*=l,a[5]*=l,a[9]-=.089*n}i.projectionMatrix.elements[8]+=n*.154*(1-xt.smoothstep(e,1.22,1.6)),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}i.updateMatrixWorld(!0)}const Ta=document.querySelector("main"),Et=document.createElement("canvas"),Ts=Et.getContext("webgl2",{alpha:!1,antialias:!1}),an=matchMedia("(prefers-reduced-motion: reduce)"),Xx=document.querySelector("#return");Ts&&Ts.getExtension("EXT_color_buffer_float")?qx():Ta.querySelector("img").hidden=!1;function qx(){const i=new jg({canvas:Et,context:Ts});i.shadowMap.enabled=!0,i.shadowMap.type=Ra,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,i.setClearColor(0,0);const e=new Ha,t=new zt(50,1,.065,82),n=tv();e.add(n),sv(e);const r=Hx(n),s=wv(),o=kx(T);s.story=o.texture;const a=new URLSearchParams(location.search).get("concept");let l=/^[1-5]$/.test(a)?Number(a):1;const c=new Ka,u=new fe,h=document.querySelector("#channel"),d=matchMedia("(any-hover:hover) and (any-pointer:fine)"),f={seconds:0,clockTime:0,focus:0,motionBlur:0,hovered:0,selected:0,reveal:0,story:0,cut:0};let g=0,_=!0,m=null,p=null,b=0,S=0;Et.setAttribute("aria-label","Выбери телевизор. Стрелки переключают экраны, Enter приближает, Esc возвращает, пробел повторяет включение.");const M=Zv(Et,f,T,an,D=>(F(D),c.intersectObject(r[0].screen,!1)[0]?.uv.x),o,()=>x(0)),A=q_({renderer:i,environment:e.environment,canvas:Et,pile:n,screen:r[1].screen,ray:c,setRay:F,reduced:an,invalidate:T,exit:()=>x(0)});s.music=A;const E=Lv(i,e,t,r,s);function T(){!g&&!document.hidden&&(g=requestAnimationFrame(L))}function R(D){Xx.hidden=!D,D||(M.show(!1),A.show(!1))}function v(){f.focus>0&&(_=!0),Object.assign(f,{seconds:0,selected:0,focus:0,motionBlur:0}),B(0),R(!1),m=null,p=null,S=0,an.matches?s.stop():s.wake(),T()}function x(D){if(D===f.selected||p?.to===0)return;D&&(f.selected=D),D===2&&A.load(),D===1&&o.load(Math.max(2,l));const k=D?1:0;p={from:f.focus,to:k,start:performance.now(),duration:an.matches?0:Math.max(100,Math.abs(k-f.focus)*(D?380:Vx))},B(0),R(!!D),f.seconds=3,S=3,an.matches||s.wake(),T()}function L(D){g=0,m===null&&(m=b=D);const k=Math.max(0,D-b)/1e3;S+=k,b=D,f.seconds=an.matches?3:Math.min(3,S),f.clockTime=an.matches?42:S;let K;if(p){const ae=p,X=ae.duration?xt.clamp((D-ae.start)/ae.duration,0,1):1;if(ae.to)f.focus=xt.lerp(ae.from,1,1-(1-X)**3),f.motionBlur=X<1?Math.sin(Math.PI*X)**1.5:0;else{const le=Gx(r[f.selected-1],ae.from,X);f.focus=le.focus,K=le.aim,f.motionBlur=0}_=!0,X===1&&(p=null,ae.to?f.selected===2?A.show(!0):f.selected===1&&(M.show(!0,l),l=1):f.selected=0)}if(_){const ae=innerWidth*innerHeight,X=p?91e4:f.selected?4194304:265e4,le=Math.min(devicePixelRatio*1.23,2,Math.sqrt(X/ae));if(i.getPixelRatio()!==le&&i.setPixelRatio(le),(Et.width!==Math.floor(innerWidth*le)||Et.height!==Math.floor(innerHeight*le))&&i.setSize(innerWidth,innerHeight,!1),Wx(t,innerWidth/innerHeight,r[f.selected-1],f.focus,K),f.selected===1&&matchMedia("(max-aspect-ratio:8/5),(max-width:980px)").matches){const ue=innerWidth/innerHeight,Ee=ue>1&&innerHeight<=460?48:ue>.9?120:222,q=ue<=.9?74:36,J=Math.min(.851*innerHeight,.86*innerWidth*r[0].y/r[0].x),pe=Math.max(innerHeight*.44,innerHeight-Ee-q),ye=xt.lerp(1,Math.min(1,pe/J),f.focus),Me=Math.max(0,Ee-(innerHeight-J*ye)/2),De=t.projectionMatrix.elements;De[0]*=ye,De[5]*=ye,De[9]-=f.focus*2*Me/innerHeight,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}}M.update(D);const oe=A.update(Math.min(.18,k),!f.selected);E(f,_,oe),_=!1,(p||f.seconds<3)&&T()}function F(D){u.set(2*D.clientX/innerWidth-1,1-2*D.clientY/innerHeight),c.setFromCamera(u,t)}function U(D){return F(D),I_(n,c)}function B(D,k=!1){if(D!==f.hovered){if(f.hovered=D,D){const{title:K,format:oe,description:ae}=D===1?qv:D===2?Sa:{title:"Тут пока коты"},X="Канал "+String(D).padStart(2,"0");h.querySelector("small").textContent=oe?X+" · "+oe:X,h.querySelector("strong").textContent=K;const le=h.querySelector("p");if(le.textContent=ae||"",ae&&!an.matches&&!k){const ue=ae.split(" ").map((Ee,q)=>{const J=document.createElement("span");return J.textContent=Ee+" ",J.style.animationDelay=80+q*40+"ms",J});le.replaceChildren(...ue)}}h.toggleAttribute("data-visible",!!D),h.setAttribute("aria-hidden",String(!D)),T()}}Et.tabIndex=0;let z=0;Et.addEventListener("pointermove",D=>{f.selected||p||!d.matches||D.pointerType!=="mouse"||f.seconds<.5||(cancelAnimationFrame(z),z=requestAnimationFrame(()=>{!f.selected&&!p&&f.seconds>=.5&&B(U(D))}))});function O(){cancelAnimationFrame(z),B(0)}Et.addEventListener("pointerleave",O),Et.addEventListener("blur",O),addEventListener("blur",O),Et.addEventListener("click",D=>{if(f.selected===2||M.click(D))return;if(f.selected||p){x(0);return}const k=U(D);k&&x(k)}),document.querySelector("#back").onclick=()=>x(0),addEventListener("keydown",D=>{D.repeat||D.metaKey||D.ctrlKey||D.altKey||A.key(D)||M.key(D)||(D.key==="Escape"&&x(0),D.key===" "&&!D.target.closest("button")&&(D.preventDefault(),v()),D.target===Et&&!f.selected&&(D.key==="ArrowRight"&&B(f.hovered%r.length+1,!0),D.key==="ArrowLeft"&&B(f.hovered>1?f.hovered-1:r.length,!0),D.key==="Enter"&&x(f.hovered||1)))}),addEventListener("resize",()=>{_=!0,T()}),an.addEventListener("change",v),Et.addEventListener("webglcontextlost",D=>{D.preventDefault(),Et.hidden=!0,Ta.querySelector("img").hidden=!1}),Et.addEventListener("webglcontextrestored",()=>location.reload()),document.addEventListener("visibilitychange",()=>{document.hidden?(s.stop(),cancelAnimationFrame(g),g=0):(b=performance.now(),an.matches||s.wake(),T())}),ou.onLoad=T;for(const{el:D}of s.videos){let k=function(){!an.matches&&!D.paused&&T(),D.requestVideoFrameCallback(k)};D.requestVideoFrameCallback?D.requestVideoFrameCallback(k):D.addEventListener("timeupdate",T),D.addEventListener("loadeddata",T)}Ta.append(Et),v(),cancelAnimationFrame(g),L(performance.now()),Ts.finish(),m=null,a!==null?x(1):new URLSearchParams(location.search).get("channel")==="2"&&x(2)}
