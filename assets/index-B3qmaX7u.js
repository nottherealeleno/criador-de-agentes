(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},n=`attached`,r=`detached`,i=1e3,a=1001,o=1002,s=1003,c=1004,l=1005,u=1006,d=1007,f=1008,p=1009,m=1010,h=1011,g=1012,_=1013,v=1014,y=1015,b=1016,x=1017,S=1018,C=1020,w=35902,T=35899,E=1021,D=1022,O=1023,k=1026,A=1027,ee=1028,te=1029,j=1030,M=1031,ne=1033,N=33776,re=33777,ie=33778,ae=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,P=36285,lt=36286,ut=2300,dt=2301,F=2302,ft=2303,pt=2400,mt=2401,ht=2402,gt=3200,_t=`srgb`,vt=`srgb-linear`,yt=`linear`,bt=`srgb`,xt=7680,St=35044,Ct=35048,wt=2e3;function Tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function en(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tn(){let e=en(`canvas`);return e.style.display=`block`,e}var nn={};function rn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function an(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function on(...e){let t=e.join(` `);t in nn||(nn[t]=!0,I(...e))}function sn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var cn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},un=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dn=1234567,fn=Math.PI/180,pn=180/Math.PI;function mn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(un[e&255]+un[e>>8&255]+un[e>>16&255]+un[e>>24&255]+`-`+un[t&255]+un[t>>8&255]+`-`+un[t>>16&15|64]+un[t>>24&255]+`-`+un[n&63|128]+un[n>>8&255]+`-`+un[n>>16&255]+un[n>>24&255]+un[r&255]+un[r>>8&255]+un[r>>16&255]+un[r>>24&255]).toLowerCase()}function hn(e,t,n){return Math.max(t,Math.min(n,e))}function gn(e,t){return(e%t+t)%t}function _n(e,t,n){return(1-n)*e+n*t}function vn(e){return 2**Math.floor(Math.log2(e))}function yn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function bn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function xn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Sn={DEG2RAD:fn,RAD2DEG:pn,generateUUID:mn,clamp:hn,euclideanModulo:gn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:_n,damp:function(e,t,n,r){return _n(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(gn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(dn=e);let t=dn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*fn},radToDeg:function(e){return e*pn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:vn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:xn,denormalize:bn},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=hn(this.x,e.x,t.x),this.y=hn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=hn(this.x,e,t),this.y=hn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=hn(this.x,e.x,t.x),this.y=hn(this.y,e.y,t.y),this.z=hn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=hn(this.x,e,t),this.y=hn(this.y,e,t),this.z=hn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wn.copy(this).projectOnVector(e),this.sub(wn)}reflect(e){return this.sub(wn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wn=new z,Tn=new Cn,En=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return on(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(er.makeScale(e,t)),this}rotate(e){return on(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(er.makeRotation(-e)),this}translate(e,t){return on(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},er=new En,tr=new En().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nr=new En().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),rr=function(){let e={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ar(e.r),e.g=ar(e.g),e.b=ar(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function ir(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ar(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var or,sr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=en(`canvas`)),or.width=e.width,or.height=e.height;let t=or.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=en(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ir(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ir(t[e]/255)*255):t[e]=ir(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},cr=0,lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ur(r[t].image)):e.push(ur(r[t]))}else e=ur(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ur(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?sr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var dr=0,fr=new z,pr=class e extends ln{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=a,i=a,o=u,s=f,c=O,l=p,d=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=mn(),this.name=``,this.source=new lr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new En,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fr).x}get height(){return this.source.getSize(fr).y}get depth(){return this.source.getSize(fr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case i:e.x-=Math.floor(e.x);break;case a:e.x=e.x<0?0:1;break;case o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case i:e.y-=Math.floor(e.y);break;case a:e.y=e.y<0?0:1;break;case o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pr.DEFAULT_IMAGE=null,pr.DEFAULT_MAPPING=300,pr.DEFAULT_ANISOTROPY=1;var mr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=hn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=hn(this.x,e.x,t.x),this.y=hn(this.y,e.y,t.y),this.z=hn(this.z,e.z,t.z),this.w=hn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=hn(this.x,e,t),this.y=hn(this.y,e,t),this.z=hn(this.z,e,t),this.w=hn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hr=class extends ln{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:u,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mr(0,0,e,t),this.scissorTest=!1,this.viewport=new mr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new pr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:u,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},gr=class extends hr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends pr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},vr=class extends pr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/br.setFromMatrixColumn(e,0).length(),i=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sr,e,Cr)}lookAt(e,t,n){let r=this.elements;return Er.subVectors(e,t),Er.lengthSq()===0&&(Er.z=1),Er.normalize(),wr.crossVectors(n,Er),wr.lengthSq()===0&&(Math.abs(n.z)===1?Er.x+=1e-4:Er.z+=1e-4,Er.normalize(),wr.crossVectors(n,Er)),wr.normalize(),Tr.crossVectors(Er,wr),r[0]=wr.x,r[4]=Tr.x,r[8]=Er.x,r[1]=wr.y,r[5]=Tr.y,r[9]=Er.y,r[2]=wr.z,r[6]=Tr.z,r[10]=Er.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*te+c*N,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*te+f*N,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*te+g*N,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*te+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=br.set(r[0],r[1],r[2]).length(),o=br.set(r[4],r[5],r[6]).length(),s=br.set(r[8],r[9],r[10]).length();i<0&&(a=-a),xr.copy(this);let c=1/a,l=1/o,u=1/s;return xr.elements[0]*=c,xr.elements[1]*=c,xr.elements[2]*=c,xr.elements[4]*=l,xr.elements[5]*=l,xr.elements[6]*=l,xr.elements[8]*=u,xr.elements[9]*=u,xr.elements[10]*=u,t.setFromRotationMatrix(xr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new z,xr=new yr,Sr=new z(0,0,0),Cr=new z(1,1,1),wr=new z,Tr=new z,Er=new z,ei=new yr,ti=new Cn,ni=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-hn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(hn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(hn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ei.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ei,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ti.setFromEuler(this),this.setFromQuaternion(ti,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER=`XYZ`;var ri=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ii=0,ai=new z,oi=new Cn,si=new yr,ci=new z,li=new z,ui=new z,di=new Cn,fi=new z(1,0,0),pi=new z(0,1,0),mi=new z(0,0,1),hi={type:`added`},gi={type:`removed`},_i={type:`childadded`,child:null},vi={type:`childremoved`,child:null},yi=!0,bi=!0,xi=class e extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ii++}),this.uuid=mn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new ni,r=new Cn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yr},normalMatrix:{value:new En}}),this.matrix=new yr,this.matrixWorld=new yr,this.matrixAutoUpdate=yi,this.matrixWorldAutoUpdate=bi,this.matrixWorldNeedsUpdate=!1,this.layers=new ri,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(fi,e)}rotateY(e){return this.rotateOnAxis(pi,e)}rotateZ(e){return this.rotateOnAxis(mi,e)}translateOnAxis(e,t){return ai.copy(e).applyQuaternion(this.quaternion),this.position.add(ai.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fi,e)}translateY(e){return this.translateOnAxis(pi,e)}translateZ(e){return this.translateOnAxis(mi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ci.copy(e):ci.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(li,ci,this.up):si.lookAt(ci,li,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),oi.setFromRotationMatrix(si),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,e,ui),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,di,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bi=e}};xi.DEFAULT_UP=new z(0,1,0);var Si=class extends xi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ci={type:`move`},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ti={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ei={h:0,s:0,l:0},ea={h:0,s:0,l:0};function ta(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=rr.workingColorSpace){return this.r=e,this.g=t,this.b=n,rr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=rr.workingColorSpace){if(e=gn(e,1),t=hn(t,0,1),n=hn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ta(i,r,e+1/3),this.g=ta(i,r,e),this.b=ta(i,r,e-1/3)}return rr.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Ti[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return rr.workingToColorSpace(na.copy(this),e),Math.round(hn(na.r*255,0,255))*65536+Math.round(hn(na.g*255,0,255))*256+Math.round(hn(na.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rr.workingColorSpace){rr.workingToColorSpace(na.copy(this),t);let n=na.r,r=na.g,i=na.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=rr.workingColorSpace){return rr.workingToColorSpace(na.copy(this),t),e.r=na.r,e.g=na.g,e.b=na.b,e}getStyle(e=_t){rr.workingToColorSpace(na.copy(this),e);let t=na.r,n=na.g,r=na.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(ea),Ei.s===0&&(Ei.h=ea.h),ea.s===0&&(ea.h=Ei.h);let n=_n(Ei.h,ea.h,t),r=_n(Ei.s,ea.s,t),i=_n(Ei.l,ea.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},na=new B;B.NAMES=Ti;var ra=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new B(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ia=class extends xi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},aa=new z,oa=new z,sa=new z,ca=new z,la=new z,ua=new z,da=new z,fa=new z,pa=new z,ma=new z,ha=new mr,ga=new mr,_a=new mr,va=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),aa.subVectors(e,t),r.cross(aa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){aa.subVectors(r,t),oa.subVectors(n,t),sa.subVectors(e,t);let a=aa.dot(aa),o=aa.dot(oa),s=aa.dot(sa),c=oa.dot(oa),l=oa.dot(sa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ca)!==null&&ca.x>=0&&ca.y>=0&&ca.x+ca.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ca)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ca.x),s.addScaledVector(a,ca.y),s.addScaledVector(o,ca.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ha.setScalar(0),ga.setScalar(0),_a.setScalar(0),ha.fromBufferAttribute(e,t),ga.fromBufferAttribute(e,n),_a.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ha,i.x),a.addScaledVector(ga,i.y),a.addScaledVector(_a,i.z),a}static isFrontFacing(e,t,n,r){return aa.subVectors(n,t),oa.subVectors(e,t),aa.cross(oa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return aa.subVectors(this.c,this.b),oa.subVectors(this.a,this.b),aa.cross(oa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;la.subVectors(r,n),ua.subVectors(i,n),fa.subVectors(e,n);let s=la.dot(fa),c=ua.dot(fa);if(s<=0&&c<=0)return t.copy(n);pa.subVectors(e,r);let l=la.dot(pa),u=ua.dot(pa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(la,a);ma.subVectors(e,i);let f=la.dot(ma),p=ua.dot(ma);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ua,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return da.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(da,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(la,a).addScaledVector(ua,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ya=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xa):xa.fromBufferAttribute(r,t),xa.applyMatrix4(e.matrixWorld),this.expandByPoint(xa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,xa),xa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(no),ro.subVectors(this.max,no),Ca.subVectors(e.a,no),wa.subVectors(e.b,no),Ta.subVectors(e.c,no),!so(oo,Ca,wa,Ta,ro)))return!1;Ea.subVectors(wa,Ca),eo.subVectors(Ta,wa),to.subVectors(Ca,Ta);let t=[0,-Ea.z,Ea.y,0,-eo.z,eo.y,0,-to.z,to.y,Ea.z,0,-Ea.x,eo.z,0,-eo.x,to.z,0,-to.x,-Ea.y,Ea.x,0,-eo.y,eo.x,0,-to.y,to.x,0];return so(t,Ca,wa,Ta,ro)?(io.crossVectors(Ea,eo),t=[io.x,io.y,io.z],so(t,Ca,wa,Ta,ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ba)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ba=[new z,new z,new z,new z,new z,new z,new z,new z],xa=new z,Sa=new ya,Ca=new z,wa=new z,Ta=new z,Ea=new z,eo=new z,to=new z,no=new z,ro=new z,io=new z,ao=new z,oo=[1,0,0,0,1,0,0,0,1];function so(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ao.fromArray(e,a);let o=i.x*Math.abs(ao.x)+i.y*Math.abs(ao.y)+i.z*Math.abs(ao.z),s=t.dot(ao),c=n.dot(ao),l=r.dot(ao);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var co=new z,lo=new R,uo=0,fo=class extends ln{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=St,this.updateRanges=[],this.gpuType=y,this.version=0,this._normalizationScale=e===void 0?void 0:yn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXYZ(t,co.x,co.y,co.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix4(e),this.setXYZ(t,co.x,co.y,co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyNormalMatrix(e),this.setXYZ(t,co.x,co.y,co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.transformDirection(e),this.setXYZ(t,co.x,co.y,co.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.array):Math.round(e*t)}},po=class extends fo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mo=class extends fo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ho=class extends fo{constructor(e,t,n){super(new Float32Array(e),t,n)}},go=new ya,_o=new z,vo=new z,yo=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?go.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_o,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(vo)),this.expandByPoint(_o.copy(e.center).sub(vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bo=0,xo=new yr,So=new xi,Co=new z,wo=new ya,To=new ya,Eo=new z,es=new z,ts=new z,ns=class e extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=mn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tt(e)?mo:po)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new En().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xo.makeRotationFromQuaternion(e),this.applyMatrix4(xo),this}rotateX(e){return xo.makeRotationX(e),this.applyMatrix4(xo),this}rotateY(e){return xo.makeRotationY(e),this.applyMatrix4(xo),this}rotateZ(e){return xo.makeRotationZ(e),this.applyMatrix4(xo),this}translate(e,t,n){return xo.makeTranslation(e,t,n),this.applyMatrix4(xo),this}scale(e,t,n){return xo.makeScale(e,t,n),this.applyMatrix4(xo),this}lookAt(e){return So.lookAt(e),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ho(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ya);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wo.setFromBufferAttribute(n),this.morphTargetsRelative?(es.addVectors(this.boundingBox.min,wo.min),ts.addVectors(this.boundingBox.max,wo.max),this.boundingBox.expandByPoint(es),this.boundingBox.expandByPoint(ts)):(this.boundingBox.expandByPoint(wo.min),this.boundingBox.expandByPoint(wo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(wo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];To.setFromBufferAttribute(n),this.morphTargetsRelative?(es.addVectors(wo.min,To.min),ts.addVectors(wo.max,To.max),wo.expandByPoint(es),wo.expandByPoint(ts)):(wo.expandByPoint(To.min),wo.expandByPoint(To.max))}wo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Eo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Eo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Eo.fromBufferAttribute(a,t),o&&(Co.fromBufferAttribute(e,t),Eo.add(Co)),r=Math.max(r,n.distanceToSquared(Eo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Eo.fromBufferAttribute(e,t),Eo.normalize(),e.setXYZ(t,Eo.x,Eo.y,Eo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fo(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},rs=new z,is=new z,as=new En,os=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rs.subVectors(n,t).cross(is.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||as.getNormalMatrix(e),r=this.coplanarPoint(rs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ss=0,cs=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=mn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new B().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new os().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ls=new z,us=new z,ds=new z,fs=new z,ps=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){us.copy(e).add(t).multiplyScalar(.5),ds.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(us);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ds),o=fs.dot(this.direction),s=-fs.dot(ds),c=fs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(us).addScaledVector(ds,d),f}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),r=ls.dot(ls)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,j;if(y>=b&&y>=x?(w=s,D=u,A=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ms=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new B(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hs=new yr,gs=new ps,_s=new yo,vs=new z,ys=new z,bs=new z,xs=new z,Ss=new z,Cs=new z,ws=new z,Ts=new R,Es=new R,ec=new R,tc=new mr,nc=new mr,rc=new z,ic=new z,ac=class extends xi{constructor(e=new ns,t=new ms){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){nc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(tc.fromBufferAttribute(a[e],t),o?nc.addScaledVector(tc,r):nc.addScaledVector(tc.sub(n),r))}n.add(nc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(i),gs.copy(e.ray).recast(e.near),_s.containsPoint(gs.origin)===!1&&(gs.intersectSphere(_s,vs)===null||gs.origin.distanceToSquared(vs)>(e.far-e.near)**2)||(hs.copy(i).invert(),gs.copy(e.ray).applyMatrix4(hs),(n.boundingBox===null||gs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=sc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=sc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=sc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=sc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ic.copy(s),ic.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ic);return c<n.near||c>n.far?null:{distance:c,point:ic.clone(),object:e}}function sc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ys),e.getVertexAttribute(`position`,c,bs),e.getVertexAttribute(`position`,l,xs);let u=oc(e,t,n,r,ys,bs,xs,rc);if(u){let t=new z;va.getBarycoord(rc,ys,bs,xs,t),i&&(e.getVertexAttribute(`uv`,s,Ts),e.getVertexAttribute(`uv`,c,Es),e.getVertexAttribute(`uv`,l,ec),u.uv=new R().addScaledVector(Ts,t.x).addScaledVector(Es,t.y).addScaledVector(ec,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ts),e.getVertexAttribute(`uv1`,c,Es),e.getVertexAttribute(`uv1`,l,ec),u.uv1=new R().addScaledVector(Ts,t.x).addScaledVector(Es,t.y).addScaledVector(ec,t.z)),o&&(e.getVertexAttribute(`normal`,s,Ss),e.getVertexAttribute(`normal`,c,Cs),e.getVertexAttribute(`normal`,l,ws),u.normal=new z().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};va.getNormal(ys,bs,xs,n.normal),u.face=n,u.barycoord=t}return u}var cc=new mr,lc=new mr,uc=new mr,dc=new mr,fc=new mr,pc=new z,mc=new yo,hc=new yr,gc=new ps,_c=class extends ac{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=n,this.bindMatrix=new yr,this.bindMatrixInverse=new yr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ya),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingBox.expandByPoint(pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingSphere.expandByPoint(pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(r),e.ray.intersectsSphere(mc)!==!1&&(hc.copy(r).invert(),gc.copy(e.ray).applyMatrix4(hc),this.boundingBox===null||gc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,gc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(fc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,fc),n.x=fc.x,n.y=fc.y,n.z=fc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():I(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;lc.fromBufferAttribute(r.attributes.skinIndex,e),uc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(cc.copy(t),t.set(0,0,0,0)):(cc.set(t.x,t.y,t.z,1),t.set(0,0,0)),cc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=uc.getComponent(e);if(r!==0){let i=lc.getComponent(e);dc.copy(cc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(dc,r)}}return t.isVector4&&(t.w=cc.w),t.applyMatrix4(this.bindMatrixInverse)}},vc=class extends xi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},yc=class extends pr{constructor(e=null,t=1,n=1,r,i,a,o,c,l=s,u=s,d,f){super(null,a,o,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bc=new yr,xc=new yr,Sc=class e{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){I(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new yr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new yr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:xc;bc.multiplyMatrices(i,t[r]),bc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yc(t,e,e,O,y);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(I(`Skeleton: No bone found with UUID:`,r),i=new vc),this.bones.push(i),this.boneInverses.push(new yr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Cc=new yo,wc=new R(.5,.5),Tc=new z,Ec=class{constructor(e=new os,t=new os,n=new os,r=new os,i=new os,a=new os){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cc)}intersectsSprite(e){return Cc.center.set(0,0,0),Cc.radius=.7071067811865476+wc.distanceTo(e.center),Cc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Tc.x=r.normal.x>0?e.max.x:e.min.x,Tc.y=r.normal.y>0?e.max.y:e.min.y,Tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},el=new yr,tl=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];el.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ec),n[e].setFromProjectionMatrix(el,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ec),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nl=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new B(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rl=new yr,il=new ps,al=new yo,ol=new z,sl=class extends xi{constructor(e=new ns,t=new nl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),al.radius+=i,e.ray.intersectsSphere(al)===!1)return;rl.copy(r).invert(),il.copy(e.ray).applyMatrix4(rl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ol.fromBufferAttribute(l,n),cl(ol,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ol.fromBufferAttribute(l,a),cl(ol,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cl(e,t,n,r,i,a,o){let s=il.distanceSqToPoint(e);if(s<n){let n=new z;il.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ll=class extends pr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ul=class extends pr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dl=class extends pr{constructor(e,t,n=v,r,i,a,o=s,c=s,l,u=k,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fl=class extends dl{constructor(e,t=v,n=301,r,i,a=s,o=s,c,l=k){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pl=class extends pr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ml=class e extends ns{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ho(c,3)),this.setAttribute(`normal`,new ho(l,3)),this.setAttribute(`uv`,new ho(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hl=class e extends ns{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ho(a,3)),this.setAttribute(`normal`,new ho(o,3)),this.setAttribute(`uv`,new ho(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gl=class e extends ns{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ho(u,3)),this.setAttribute(`normal`,new ho(d,3)),this.setAttribute(`uv`,new ho(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_l=class e extends ns{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new ho(i,3)),this.setAttribute(`normal`,new ho(i.slice(),3)),this.setAttribute(`uv`,new ho(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},vl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new yr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(hn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(hn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yl=class extends vl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends yl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function xl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Sl=new z,Cl=new z,wl=new xl,Tl=new xl,El=new xl,eu=class extends vl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Cl.subVectors(r[0],r[1]).add(r[0]),c=Cl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Sl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Sl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),wl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Tl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),El.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(wl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Tl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),El.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(wl.calc(s),Tl.calc(s),El.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function nu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ru(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var iu=class extends vl{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ru(e,r.x,i.x,a.x,o.x),ru(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},au=class extends vl{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ru(e,r.x,i.x,a.x,o.x),ru(e,r.y,i.y,a.y,o.y),ru(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ou=class extends vl{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends vl{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cu=class extends vl{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(nu(e,r.x,i.x,a.x),nu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lu=class extends vl{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(nu(e,r.x,i.x,a.x),nu(e,r.y,i.y,a.y),nu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=class extends vl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(tu(o,s.x,c.x,l.x,u.x),tu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},du=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:eu,CubicBezierCurve:iu,CubicBezierCurve3:au,EllipseCurve:yl,LineCurve:ou,LineCurve3:su,QuadraticBezierCurve:cu,QuadraticBezierCurve3:lu,SplineCurve:uu}),fu=class extends vl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new du[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new du[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},pu=class extends fu{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ou(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new cu(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new iu(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new uu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new yl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mu=class extends pu{constructor(e){super(e),this.uuid=mn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new pu().fromJSON(n))}return this}};function hu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=gu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Cu(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return vu(a,o,n,s,c,l,0),o}function gu(e,t,n,r,i){let a;if(i===bd(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_d(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_d(i/r|0,e[i],e[i+1],a);return a&&ld(a,a.next)&&(vd(a),a=a.next),a}function _u(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ld(n,n.next)||cd(n.prev,n,n.next)===0)){if(vd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function vu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&td(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?bu(e,r,i,a):yu(e))t.push(c.i,e.i,l.i),vd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=xu(_u(e),t),vu(e,t,n,r,i,a,2)):o===2&&Su(e,t,n,r,i,a):vu(_u(e),t,n,r,i,a,1);break}}}function yu(e){let t=e.prev,n=e,r=e.next;if(cd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&od(i,s,a,c,o,l,m.x,m.y)&&cd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(cd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=rd(p,m,t,n,r),v=rd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&od(s,u,c,d,l,f,y.x,y.y)&&cd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&od(s,u,c,d,l,f,b.x,b.y)&&cd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&od(s,u,c,d,l,f,y.x,y.y)&&cd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&od(s,u,c,d,l,f,b.x,b.y)&&cd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function xu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ld(r,i)&&ud(r,n,n.next,i)&&md(r,i)&&md(i,r)&&(t.push(r.i,n.i,i.i),vd(n),vd(n.next),n=e=i),n=n.next}while(n!==e);return _u(n)}function Su(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&sd(o,e)){let s=gd(o,e);o=_u(o,o.next),s=_u(s,s.next),vu(o,t,n,r,i,a,0),vu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Cu(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=gu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(id(o))}i.sort(wu);for(let e=0;e<i.length;e++)n=Tu(i[e],n);return n}function wu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Tu(e,t){let n=Eu(e,t);if(!n)return t;let r=gd(n,e);return _u(r,r.next),_u(n,n.next)}function Eu(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ld(e,n))return n;do{if(ld(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ad(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);md(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ed(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ed(e,t){return cd(e.prev,e,t.prev)<0&&cd(t.next,e,e.next)<0}function td(e,t,n,r){let i=e;do i.z===0&&(i.z=rd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,nd(i)}function nd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function rd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function id(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ad(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function od(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ad(e,t,n,r,i,a,o,s)}function sd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!pd(e,t)&&(md(e,t)&&md(t,e)&&hd(e,t)&&(cd(e.prev,e,t.prev)||cd(e,t.prev,t))||ld(e,t)&&cd(e.prev,e,e.next)>0&&cd(t.prev,t,t.next)>0)}function cd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ld(e,t){return e.x===t.x&&e.y===t.y}function ud(e,t,n,r){let i=fd(cd(e,t,n)),a=fd(cd(e,t,r)),o=fd(cd(n,r,e)),s=fd(cd(n,r,t));return!!(i!==a&&o!==s||i===0&&dd(e,n,t)||a===0&&dd(e,r,t)||o===0&&dd(n,e,r)||s===0&&dd(n,t,r))}function dd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function fd(e){return e>0?1:e<0?-1:0}function pd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ud(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function md(e,t){return cd(e.prev,e,e.next)<0?cd(e,t,e.next)>=0&&cd(e,e.prev,t)>=0:cd(e,t,e.prev)<0||cd(e,e.next,t)<0}function hd(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function gd(e,t){let n=yd(e.i,e.x,e.y),r=yd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _d(e,t,n,r){let i=yd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function vd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function yd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bd(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var xd=class{static triangulate(e,t,n=2){return hu(e,t,n)}},Sd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Cd(e),wd(n,e);let a=e.length;t.forEach(Cd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wd(n,t[e]);let o=xd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Cd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Td=class e extends ns{constructor(e=new mu([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ho(r,3)),this.setAttribute(`uv`,new ho(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Ed:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new z,b=new z,x=new z}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Sd.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Sd.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||L(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],j,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=A(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let ne;if(p===0)ne=Sd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=Sd.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ef(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new du[i.type]().fromJSON(i)),new e(r,t.options)}},Ed={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}};function ef(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var tf=class e extends _l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},nf=class e extends ns{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=hn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new ho(a,3)),this.setAttribute(`uv`,new ho(o,2)),this.setAttribute(`normal`,new ho(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},rf=class e extends ns{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ho(p,3)),this.setAttribute(`normal`,new ho(m,3)),this.setAttribute(`uv`,new ho(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},af=class e extends ns{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ho(p,3)),this.setAttribute(`normal`,new ho(m,3)),this.setAttribute(`uv`,new ho(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},of=class e extends ns{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ho(c,3)),this.setAttribute(`normal`,new ho(l,3)),this.setAttribute(`uv`,new ho(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},sf=class e extends ns{constructor(e=new lu(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new ho(u,3)),this.setAttribute(`normal`,new ho(d,3)),this.setAttribute(`uv`,new ho(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new du[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function cf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(uf(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(uf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function lf(e){let t={};for(let n=0;n<e.length;n++){let r=cf(e[n]);for(let e in r)t[e]=r[e]}return t}function uf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function df(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ff(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rr.workingColorSpace}var pf={clone:cf,merge:lf},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gf=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cf(e.uniforms),this.uniformsGroups=df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new B().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new mr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new En().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new yr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_f=class extends gf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vf=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new B(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yf=class extends vf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new R(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new B(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new B(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new B(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return hn(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return on(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){on(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},bf=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xf=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Cf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var wf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Tf=class extends wf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pt,endingEnd:pt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case mt:i=e,o=2*t-n;break;case ht:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case mt:a=e,s=2*n-t;break;case ht:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ef=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ep=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tp=class extends wf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ip(n,t,g,y,r);i[p]=np(x,o,_,b,m)}return i}};function np(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function rp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ip(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=np(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=rp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ap=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Sf(t,this.TimeBufferType),this.values=Sf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sf(e.times,Array),values:Sf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Cf(e.settings)&&(n.settings={inTangents:Sf(e.settings.inTangents,Array),outTangents:Sf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ut:t=this.InterpolantFactoryMethodDiscrete;break;case dt:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ut;case this.InterpolantFactoryMethodLinear:return dt;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Cf(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Cf(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Cf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function op(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function sp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ap.prototype.ValueTypeName=``,ap.prototype.TimeBufferType=Float32Array,ap.prototype.ValueBufferType=Float32Array,ap.prototype.DefaultInterpolation=dt;var cp=class extends ap{constructor(e,t,n){super(e,t,n)}};cp.prototype.ValueTypeName=`bool`,cp.prototype.ValueBufferType=Array,cp.prototype.DefaultInterpolation=ut,cp.prototype.InterpolantFactoryMethodLinear=void 0,cp.prototype.InterpolantFactoryMethodSmooth=void 0;var lp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}};lp.prototype.ValueTypeName=`color`;var up=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}};up.prototype.ValueTypeName=`number`;var dp=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},fp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new dp(this.times,this.values,this.getValueSize(),e)}};fp.prototype.ValueTypeName=`quaternion`,fp.prototype.InterpolantFactoryMethodSmooth=void 0;var pp=class extends ap{constructor(e,t,n){super(e,t,n)}};pp.prototype.ValueTypeName=`string`,pp.prototype.ValueBufferType=Array,pp.prototype.DefaultInterpolation=ut,pp.prototype.InterpolantFactoryMethodLinear=void 0,pp.prototype.InterpolantFactoryMethodSmooth=void 0;var mp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}};mp.prototype.ValueTypeName=`vector`;var hp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(gp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!gp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function gp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var _p=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},vp=class{constructor(e){this.manager=e===void 0?_p:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var yp=new WeakMap,bp=class extends vp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=hp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=yp.get(a);e===void 0&&(e=[],yp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=en(`img`);function s(){l(),t&&t(this);let n=yp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}yp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),hp.remove(`image:${e}`);let n=yp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}yp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},xp=class extends vp{constructor(e){super(e)}load(e,t,n,r){let i=new pr,a=new bp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Sp=class extends xi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new B(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cp=class extends Sp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wp=new yr,Tp=new z,Ep=new z,em=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=p,this.map=null,this.mapPass=null,this.matrix=new yr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ec,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new mr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tp),Ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ep),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tm=new z,nm=new Cn,rm=new z,im=class extends xi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new yr,this.projectionMatrix=new yr,this.projectionMatrixInverse=new yr,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tm,nm,rm),rm.x===1&&rm.y===1&&rm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tm,nm,rm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tm,nm,rm),rm.x===1&&rm.y===1&&rm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tm,nm,rm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},am=new z,om=new R,sm=new R,cm=class extends im{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pn*2*Math.atan(Math.tan(fn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){am.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(am.x,am.y).multiplyScalar(-e/am.z),am.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(am.x,am.y).multiplyScalar(-e/am.z)}getViewSize(e,t){return this.getViewBounds(e,om,sm),t.subVectors(sm,om)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lm=class extends em{constructor(){super(new cm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},um=class extends Sp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.target=new xi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new lm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},dm=class extends em{constructor(){super(new cm(90,1,.5,500)),this.isPointLightShadow=!0}},fm=class extends Sp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new dm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pm=class extends im{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mm=-90,hm=1,gm=class extends xi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cm(mm,hm,e,t);r.layers=this.layers,this.add(r);let i=new cm(mm,hm,e,t);i.layers=this.layers,this.add(i);let a=new cm(mm,hm,e,t);a.layers=this.layers,this.add(a);let o=new cm(mm,hm,e,t);o.layers=this.layers,this.add(o);let s=new cm(mm,hm,e,t);s.layers=this.layers,this.add(s);let c=new cm(mm,hm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_m=class extends cm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ym.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ym(){this._document.hidden===!1&&this.reset()}var bm=RegExp(`[\\[\\]\\.:\\/]`,`g`),xm=`[^\\[\\]\\.:\\/]`,Sm=`((?:WC+[\\/:])*)`.replace(`WC`,xm),Cm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xm),wm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xm),Tm=RegExp(`^`+Sm+`([^\\[\\]:\\/]+)?`+Cm+wm+`$`),Em=[`material`,`materials`,`bones`,`map`],eh=[`__proto__`,`constructor`,`prototype`],th=class{constructor(e,t,n){let r=n||nh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bm,``)}static parseTrackName(e){let t=Tm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Em.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(eh.includes(r)||eh.includes(n.objectIndex)||eh.includes(i)||eh.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nh.Composite=th,nh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nh.prototype.GetterByBindingType=[nh.prototype._getValue_direct,nh.prototype._getValue_array,nh.prototype._getValue_arrayElement,nh.prototype._getValue_toArray],nh.prototype.SetterByBindingTypeAndVersioning=[[nh.prototype._setValue_direct,nh.prototype._setValue_direct_setNeedsUpdate,nh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nh.prototype._setValue_array,nh.prototype._setValue_array_setNeedsUpdate,nh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nh.prototype._setValue_arrayElement,nh.prototype._setValue_arrayElement_setNeedsUpdate,nh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nh.prototype._setValue_fromArray,nh.prototype._setValue_fromArray_setNeedsUpdate,nh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=hn(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(hn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var ih=class extends ln{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},ah=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function oh(e){Math.abs(e)>65504&&I(`DataUtils.toHalfFloat(): Value out of range.`),e=hn(e,-65504,65504),ah.floatView[0]=e;let t=ah.uint32View[0],n=t>>23&511;return ah.baseTable[n]+((t&8388607)>>ah.shiftTable[n])}function sh(e){let t=e>>10;return ah.uint32View[0]=ah.mantissaTable[ah.offsetTable[t]+(e&1023)]+ah.exponentTable[t],ah.floatView[0]}var ch=class{static toHalfFloat(e){return oh(e)}static fromHalfFloat(e){return sh(e)}};function lh(e,t,n,r){let i=uh(r);switch(n){case E:return e*t;case ee:case te:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case D:return e*t*3/i.components*i.byteLength;case O:case ne:return e*t*4/i.components*i.byteLength;case N:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case P:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function uh(e){switch(e){case p:case m:return{byteLength:1,components:1};case g:case h:case b:return{byteLength:2,components:1};case x:case S:return{byteLength:2,components:4};case v:case _:case y:return{byteLength:4,components:1};case w:case T:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function dh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var ph={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},mh=class extends gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ll(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ml(5,5,5),i=new gf({name:`CubemapFromEquirect`,uniforms:cf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ac(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=u),new gm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gm(1,10,null),this._boxMesh=new ac(new ml(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=yh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gh(e,t,n){return new mh(e,{minFilter:f,generateMipmaps:t,type:b,colorSpace:vt,depthBuffer:n})}function _h(e,t,n){return new gf({name:e,uniforms:t,vertexShader:ph.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function vh(e){return _h(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function yh(e){return _h(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bh=256,xh=256,Sh=512,Ch=class{constructor(e){this._cubeMapGenerator=new hh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(vn(6/i),16),bh),o=Math.min(2*a,xh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gh(a,!1,!1),n.texture.minFilter=u);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wh());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vn(n),xh),Sh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function wh(){return _h(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var V={common:{diffuse:{value:new B(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new En}},envmap:{envMap:{value:null},envMapRotation:{value:new En},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new En}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new En}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new En},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new En},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new En},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new En}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new En}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new En}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new B(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0},uvTransform:{value:new En}},sprite:{diffuse:{value:new B(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}}},Th={basic:{uniforms:lf([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:ph.meshbasic_vert,fragmentShader:ph.meshbasic_frag},lambert:{uniforms:lf([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:ph.meshlambert_vert,fragmentShader:ph.meshlambert_frag},phong:{uniforms:lf([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ph.meshphong_vert,fragmentShader:ph.meshphong_frag},standard:{uniforms:lf([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ph.meshphysical_vert,fragmentShader:ph.meshphysical_frag},toon:{uniforms:lf([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new B(0)}}]),vertexShader:ph.meshtoon_vert,fragmentShader:ph.meshtoon_frag},matcap:{uniforms:lf([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:ph.meshmatcap_vert,fragmentShader:ph.meshmatcap_frag},points:{uniforms:lf([V.points,V.fog]),vertexShader:ph.points_vert,fragmentShader:ph.points_frag},dashed:{uniforms:lf([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ph.linedashed_vert,fragmentShader:ph.linedashed_frag},depth:{uniforms:lf([V.common,V.displacementmap]),vertexShader:ph.depth_vert,fragmentShader:ph.depth_frag},normal:{uniforms:lf([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:ph.meshnormal_vert,fragmentShader:ph.meshnormal_frag},sprite:{uniforms:lf([V.sprite,V.fog]),vertexShader:ph.sprite_vert,fragmentShader:ph.sprite_frag},background:{uniforms:{uvTransform:{value:new En},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ph.background_vert,fragmentShader:ph.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new En}},vertexShader:ph.backgroundCube_vert,fragmentShader:ph.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ph.cube_vert,fragmentShader:ph.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ph.equirect_vert,fragmentShader:ph.equirect_frag},distance:{uniforms:lf([V.common,V.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ph.distance_vert,fragmentShader:ph.distance_frag},shadow:{uniforms:lf([V.lights,V.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:ph.shadow_vert,fragmentShader:ph.shadow_frag}};Th.physical={uniforms:lf([Th.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new En},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new En},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new En},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new En},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new En},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new En},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new En},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new En},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new En},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new En},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new En},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new En},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new En}}]),vertexShader:ph.meshphysical_vert,fragmentShader:ph.meshphysical_frag};var Eh={r:0,b:0,g:0},eg=new yr,tg=new En;tg.set(-1,0,0,0,1,0,0,0,1);function ng(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Ch(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Eh,ff(e)),n.buffers.color.setClear(Eh.r,Eh.g,Eh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ac(new ml(1,1,1),new gf({name:`BackgroundCubeMaterial`,uniforms:cf(Th.backgroundCube.uniforms),vertexShader:Th.backgroundCube.vertexShader,fragmentShader:Th.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tg),l.material.toneMapped=rr.getTransfer(i.colorSpace)!==bt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ac(new rf(2,2),new gf({name:`BackgroundMaterial`,uniforms:cf(Th.background.uniforms),vertexShader:Th.background.vertexShader,fragmentShader:Th.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=rr.getTransfer(i.colorSpace)!==bt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function rg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ig(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ag(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function og(e){let t=this,n=null,r=0,i=!1,a=!1,o=new os,s=new En,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sg=256,cg=3,lg=20,ug=256,dg=16,fg=3,pg=new z,mg=new B,hg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=pg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(mg));let h=new gm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sg,vn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?sg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gh(e,!1,!1),n=Math.log2(e)-cg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gg(),this._integrationMaterial=_g());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/dg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-fg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ug*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function gg(){return _h(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ug}u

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
	`)}function _g(){return _h(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dg}},`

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
	`)}function vg(){return _h(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lg}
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
	`)}function yg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new mh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new hg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new hg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&on(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?mo:po)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function wg(e,t,n){let r=new WeakMap,i=new mr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _r(h,p,m,u);g.type=y,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new R(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Eg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function e_(e,t,n,r,i,a){let o=new gr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ns;u.setAttribute(`position`,new ho([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ho([0,2,0,0,2,0],2));let d=new _f({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ac(u,d),p=new pm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],x=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,x=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new gr(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}),c=new gr(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new dl(t,n),a===!0&&(l.format=A,l.type=C)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},rr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Eg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var t_=new pr,n_=new dl(1,1),r_=new fl(1),i_=new _r,a_=new vr,o_=new ll,s_=[],c_=[],l_=new Float32Array(16),u_=new Float32Array(9),d_=new Float32Array(4);function f_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=s_[i];if(a===void 0&&(a=new Float32Array(i),s_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function p_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function m_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function h_(e,t){let n=c_[t];n===void 0&&(n=new Int32Array(t),c_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function g_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2fv(this.addr,t),m_(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(p_(n,t))return;e.uniform3fv(this.addr,t),m_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4fv(this.addr,t),m_(n,t)}}function b_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;d_.set(r),e.uniformMatrix2fv(this.addr,!1,d_),m_(n,r)}}function x_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;u_.set(r),e.uniformMatrix3fv(this.addr,!1,u_),m_(n,r)}}function S_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;l_.set(r),e.uniformMatrix4fv(this.addr,!1,l_),m_(n,r)}}function C_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2iv(this.addr,t),m_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p_(n,t))return;e.uniform3iv(this.addr,t),m_(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4iv(this.addr,t),m_(n,t)}}function e1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2uiv(this.addr,t),m_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p_(n,t))return;e.uniform3uiv(this.addr,t),m_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4uiv(this.addr,t),m_(n,t)}}function i1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?i1(n_):t_,n.setTexture2D(t||a,i)}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||a_,i)}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?i1(r_):o_,n.setTextureCube(t||a,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||i_,i)}function l1(e){switch(e){case 5126:return g_;case 35664:return __;case 35665:return v_;case 35666:return y_;case 35674:return b_;case 35675:return x_;case 35676:return S_;case 5124:case 35670:return C_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return E_;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return c1}}function u1(e,t){e.uniform1fv(this.addr,t)}function d1(e,t){let n=f_(t,this.size,2);e.uniform2fv(this.addr,n)}function f1(e,t){let n=f_(t,this.size,3);e.uniform3fv(this.addr,n)}function p1(e,t){let n=f_(t,this.size,4);e.uniform4fv(this.addr,n)}function m1(e,t){let n=f_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function h1(e,t){let n=f_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function g1(e,t){let n=f_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _1(e,t){e.uniform1iv(this.addr,t)}function v1(e,t){e.uniform2iv(this.addr,t)}function y1(e,t){e.uniform3iv(this.addr,t)}function b1(e,t){e.uniform4iv(this.addr,t)}function x1(e,t){e.uniform1uiv(this.addr,t)}function S1(e,t){e.uniform2uiv(this.addr,t)}function C1(e,t){e.uniform3uiv(this.addr,t)}function w1(e,t){e.uniform4uiv(this.addr,t)}function T1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i),o;p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?i1(n_):t_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function E1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i);p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||a_,a[e])}function e0(e,t,n){let r=this.cache,i=t.length,a=h_(n,i),o;p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?i1(r_):o_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function t0(e,t,n){let r=this.cache,i=t.length,a=h_(n,i);p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||i_,a[e])}function n0(e){switch(e){case 5126:return u1;case 35664:return d1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return h1;case 35676:return g1;case 5124:case 35670:return _1;case 35667:case 35671:return v1;case 35668:case 35672:return y1;case 35669:case 35673:return b1;case 5125:return x1;case 36294:return S1;case 36295:return C1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return t0}}var r0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l1(t.type)}},i0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n0(t.type)}},a0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},o0=/(\w+)(\])?(\[|\.)?/g;function s0(e,t){e.seq.push(t),e.map[t.id]=t}function c0(e,t,n){let r=e.name,i=r.length;for(o0.lastIndex=0;;){let a=o0.exec(r),o=o0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){s0(n,l===void 0?new r0(s,e,t):new i0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new a0(s),s0(n,e)),n=e}}}var l0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);c0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function u0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var d0=37297,f0=0;function p0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var m0=new En;function h0(e){rr._getMatrix(m0,rr.workingColorSpace,e);let t=`mat3( ${m0.elements.map(e=>e.toFixed(4))} )`;switch(rr.getTransfer(e)){case yt:return[t,`LinearTransferOETF`];case bt:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function g0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+p0(e.getShaderSource(t),r)}return i}var _0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},v0=new z;function y0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function b0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function x0(e){return e!==``}function S0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function T0(e){return e.replace(w0,E0)}function E0(e,t){let n=ph[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return T0(n)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tv(e){return e.replace(ev,nv)}function nv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function rv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var iv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},av={302:`ENVMAP_MODE_REFRACTION`},ov={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return iv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:av[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ov[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(x0).join(`
`),p=y0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x0).join(`
`)).length>0&&(g+=`
`)):(h=[rv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(x0).join(`
`),g=[rv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ph.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_0[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ph.colorspace_pars_fragment,function(e,t){let n=h0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(rr.getLuminanceCoefficients(v0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${v0.x.toFixed(4)}, ${v0.y.toFixed(4)}, ${v0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(x0).join(`
`)),o=T0(o),o=S0(o,n),o=C0(o,n),s=T0(s),s=S0(s,n),s=C0(s,n),o=tv(o),s=tv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=u0(i,i.VERTEX_SHADER,v),x=u0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=g0(i,b,`vertex`),n=g0(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new l0(i,m),w=b0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,d0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var cv=0,lv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uv(e),t.set(e,n)),n}},uv=class{constructor(e){this.id=cv++,this.code=e,this.usedTimes=0}};function dv(e,t,n,r,i,a){let o=new ri,s=new lv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Th[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:rr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&rr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&rr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Th[t];n=pf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new sv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function fv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function pv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||pv),r.length>1&&r.sort(t||mv),i.length>1&&i.sort(t||mv)}}}function gv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new hv,e.set(t,[i])):n>=r.length?(i=new hv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _v(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new B};break;case`SpotLight`:n={position:new z,direction:new z,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function vv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var yv=0;function bv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xv(e){let t=new _v,n=vv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new yr,o=new yr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(bv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=yv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Sv(e){let t=new xv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Cv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sv(e),t.set(n,[a])):r>=i.length?(a=new Sv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`,Ev=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ey=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],ty=new yr,ny=new z,ry=new z;function iy(e,t,n){let r=new Ec,i=new R,a=new R,o=new mr,c=new bf,l=new xf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new gf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:wv,fragmentShader:Tv}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new ns;g.setAttribute(`position`,new fo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ac(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,d=t.length;l<d;l++){let d=t[l],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new gr(i.x,i.y,{format:j,type:b,minFilter:u,magFilter:u,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new dl(i.x,i.y,y),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=k,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s}else d.isPointLight?(p.map=new mh(i.x),p.map.depthTexture=new fl(i.x,v)):(p.map=new gr(i.x,i.y),p.map.depthTexture=new dl(i.x,i.y,v)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=k,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=u,p.map.depthTexture.magFilter=u):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ny.setFromMatrixPosition(d.matrixWorld),e.position.copy(ny),ry.copy(e.position),ry.add(Ev[t]),e.up.copy(ey[t]),e.lookAt(ry),e.updateMatrixWorld(),n.makeTranslation(-ny.x,-ny.y,-ny.z),ty.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ty,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(l,d,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new gr(i.x,i.y,{format:j,type:b}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ay(e,t){let n=new function(){let t=!1,n=new mr,r=null,i=new mr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=cn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),A=ee>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new mr().fromArray(ne),ie=new mr().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function oy(e,t,n,r,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):en(`canvas`)}function D(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yt:rr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}function le(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[i]:e.REPEAT,[a]:e.CLAMP_TO_EDGE,[o]:e.MIRRORED_REPEAT},he={[s]:e.NEAREST,[c]:e.NEAREST_MIPMAP_NEAREST,[l]:e.NEAREST_MIPMAP_LINEAR,[u]:e.LINEAR,[d]:e.LINEAR_MIPMAP_NEAREST,[f]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,i){let a=i.magFilter,o=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((a!==1003||o!==1003&&o!==1004)&&on(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),a=s,o=o!==1003&&o!==1006&&i.mipmaps.length>0?c:s),e.texParameteri(n,e.TEXTURE_WRAP_S,me[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[o]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,p.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=de(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ve(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=rr.getPrimaries(rr.workingColorSpace),r=i.colorSpace===``?null:rr.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=D(i.image,!1,p.maxTextureSize);r=rt(i,r);let u=m.convert(i.format,i.colorSpace),d=m.convert(i.type),f=te(i.internalFormat,u,d,i.normalized,i.colorSpace,i.isVideoTexture);_e(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,x=M(i,r);if(i.isDepthTexture)f=j(i.format===A,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,null));else if(i.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height),y&&be(i,r,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(y){if(i.layerUpdates.size>0){let r=lh(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,u,d,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,r.width,r.height,r.depth),y){if(i.layerUpdates.size>0){let t=lh(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,d,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,r.width,r.height,r.depth,0,u,d,r.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)):n.texImage3D(e.TEXTURE_3D,0,f,r.width,r.height,r.depth,0,u,d,r.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,f,t,i,0,u,d,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),b.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=it(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);i.generateMipmaps=!1}else if(_){if(v){let t=it(r);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,r)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,r);O(i)&&i.mipmapsAutoUpdate===!0&&k(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function Se(t,i,a){if(i.image.length!==6)return;let o=ve(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=rr.getPrimaries(rr.workingColorSpace),r=i.colorSpace===``?null:rr.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(i.image[e],!0,p.maxCubemapSize):f[e]=d?i.image[e].image:i.image[e],f[e]=rt(i,f[e]);let h=f[0],g=m.convert(i.format,i.colorSpace),_=m.convert(i.type),v=te(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=M(i,h),C;if(_e(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=j(i.format===A,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=it(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(i)&&i.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function Ce(t,i,a,o,s,c){let l=m.convert(a.format,a.colorSpace),u=m.convert(a.type),d=te(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),p=r.get(a);if(p.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),nt(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,p.__webglTexture,0,tt(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,p.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let l=s.__webglTexture,u=tt(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)nt(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)nt(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(rr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ie),ne(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,h.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&nt(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=m.convert(r.format,r.colorSpace),o=m.convert(r.type),c=te(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),we(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),_e(l,o),Ce(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),O(o)&&k(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),_e(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&et.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function sy(e,t){return{convert:function(n,r=``){let i,a=rr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`,uy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gf({vertexShader:cy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ac(new rf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dy=class extends ln{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,m=null,h=typeof XRWebGLBinding<`u`,g=new uy,_={},y=t.getContextAttributes(),b=null,x=null,S=[],w=[],T=new R,E=null,D=null,ee=new cm;ee.viewport=new mr;let te=new cm;te.viewport=new mr;let j=[ee,te],M=new _m,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new wi,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new wi,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new wi,S[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<S.length;e++){let t=w[e];t!==null&&(w[e]=null,S[e].disconnect(t))}ne=null,N=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?A:k,a=y.stencil?C:v);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new gr(d.textureWidth,d.textureHeight,{format:O,type:p,depthTexture:new dl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new gr(f.framebufferWidth,f.framebufferHeight,{format:O,type:p,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),M.near=te.near=ee.near=t,M.far=te.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(e){return _[e]};let ce=null,le=new dh;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=j[n];o===void 0&&(o=new cm,o.layers.enable(n),o.viewport=new mr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new pl,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=w[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},fy=new yr,py=new En;py.set(-1,0,0,0,1,0,0,0,1);function my(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(py),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ff(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function hy(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_y=null;function vy(){return _y===null&&(_y=new yc(gy,16,16,j,b),_y.name=`DFG_LUT`,_y.minFilter=u,_y.magFilter=u,_y.wrapS=a,_y.wrapT=a,_y.generateMipmaps=!1,_y.needsUpdate=!0),_y}var yy=class{constructor(e={}){let{canvas:t=tn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=p}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let _=m,y=new Set([ne,M,te]),w=new Set([p,v,g,C,x,S]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],ee=[],j=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=_t;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new mr,me=new mr,he=null,ge=new B(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new mr(0,0,ve,ye),we=new mr(0,0,ve,ye),Te=!1,Ee=new Ec,et=new tl,tt=!1,nt=!1,rt=new yr,it=new z,at=new mr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,pt,mt,ht,gt,vt,yt,bt,xt,St,Ct,Tt,Et,en,nn,an,on,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),L(`WebGLRenderer: `+e.message),e}function dn(){ut=new bg(P),ut.init(),cn=new sy(P,ut),dt=new ag(P,ut,e,cn),F=new ay(P,ut),dt.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ft=new Cg(P),pt=new fv,mt=new oy(P,ut,F,pt,dt,cn,ft),ht=new yg(N),gt=new fh(P),ln=new rg(P,gt),vt=new xg(P,gt,ft,ln),yt=new Tg(P,vt,gt,ln,ft),nn=new wg(P,dt,mt),Tt=new og(pt),bt=new dv(N,ht,ut,dt,ln,Tt),xt=new my(N,pt),St=new gv,Ct=new Cv(ut),en=new ng(N,ht,F,yt,h,s),Et=new iy(N,yt,dt),un=new hy(P,ft,dt,F),an=new ig(P,ut,ft),on=new Sg(P,ut,ft),ft.programs=bt.programs,N.capabilities=dt,N.extensions=ut,N.properties=pt,N.renderLists=St,N.shadowMap=Et,N.state=F,N.info=ft}_!==1009&&(j=new e_(_,t.width,t.height,o,r,i));let fn=new dy(N,P);this.xr=fn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){fn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=y.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),j!==null&&j.dispose(),en.dispose(),St.dispose(),Ct.dispose(),mt.dispose(),pt.dispose(),ht.dispose(),yt.dispose(),vt.dispose(),ln.dispose(),un.dispose(),bt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,bn),xn.stop()};function pn(e){e.preventDefault(),rn(`WebGLRenderer: Context Lost.`),re=!0}function mn(){rn(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;dn(),ft.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function hn(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=pt.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),pt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ar(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ln.setup(i,r,s,n,c);let h,g=an;if(c!==null&&(h=gt.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=pt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _n(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),k=Ct.get(n),k.init(t),ee.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ie!==null&&ie.updateLights(k.state.lightsArray),nt=this.localClippingEnabled,(tt=Tt.init(this.clippingPlanes,nt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),ie!==null&&Et.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),k=ee.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=pt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new dh;xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?xn.stop():xn.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=j!==null&&(ue===null||n)&&j.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),k=Ct.get(e,ee.length),k.init(t),k.state.textureUnits=mt.getTextureUnits(),ee.push(k),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,wt,t.reversedDepth),nt=this.localClippingEnabled,tt=Tt.init(this.clippingPlanes,nt),O=St.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,N.sortObjects)}Sn(e,t,0,N.sortObjects),O.finish(),ie!==null&&ie.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(xe,Se),(st=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&en.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Tt.beginShadows();let i=k.state.shadowsArray;if(Et.render(i,e,t),tt===!0&&Tt.endShadows(),(r&&j.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);st&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];R(O,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),st&&en.render(e),R(O,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&j.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ln.resetDefaultState(),de=-1,fe=null,ee.pop(),ee.length>0?(k=ee[ee.length-1],mt.setTextureUnits(k.state.textureUnits),tt===!0&&Tt.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,ie!==null&&ie.renderEnd()};function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=yt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,at.z,s,t)}}else a.visible&&O.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function R(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),tt===!0&&Tt.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new gr(1,1,{generateMipmaps:!0,type:e?b:p,minFilter:f,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rr.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&en.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),tt===!0&&Tt.setGlobalState(N.clippingPlanes,r),wn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),N.toneMapping=u}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ot);let r=pt.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=bt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=pt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=l0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=pt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ar(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:rr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=pt.get(r),y=k.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?tr(r,t,i,s,h):er(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,mt),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,mt),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,mt),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,mt)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,mt),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,mt),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,mt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&nn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=vy()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&or(O,T),a&&r.fog===!0&&xt.refreshFogUniforms(O,a),xt.refreshMaterialUniforms(O,r,be,ye,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}l0.upload(P,nr(v),O,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(l0.upload(P,nr(v),O,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,S),un.bind(n,S)}}return S}function or(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=pt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),pt.get(e.texture).__webglTexture=t,pt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=pt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=pt.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,pt.get(e.texture).__webglTexture,pt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&pt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=pt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?pt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=pt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=pt.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=pt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function sr(e){let t=pt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await sn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=pt.get(e),r=pt.get(t),h=pt.get(n.__renderTarget),g=pt.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||pt.has(e)){let n=pt.get(e),r=pt.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){pt.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rr._getDrawingBufferColorSpace(e),t.unpackColorSpace=rr._getUnpackColorSpace()}},by={type:`change`},xy={type:`start`},Sy={type:`end`},Cy=new ps,wy=new os,Ty=Math.cos(70*Sn.DEG2RAD),Ey=new z,e2=2*Math.PI,t2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},n2=1e-6,r2=class extends ih{constructor(n,r=null){super(n,r),this.state=t2.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:e.ROTATE,MIDDLE:e.DOLLY,RIGHT:e.PAN},this.touches={ONE:t.ROTATE,TWO:t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Cn,this._lastTargetPosition=new z,this._quat=new Cn().setFromUnitVectors(n.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rh,this._sphericalDelta=new rh,this._scale=1,this._panOffset=new z,this._rotateStart=new R,this._rotateEnd=new R,this._rotateDelta=new R,this._panStart=new R,this._panEnd=new R,this._panDelta=new R,this._dollyStart=new R,this._dollyEnd=new R,this._dollyDelta=new R,this._dollyDirection=new z,this._mouse=new R,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=a2.bind(this),this._onPointerDown=i2.bind(this),this._onPointerUp=o2.bind(this),this._onContextMenu=p2.bind(this),this._onMouseWheel=l2.bind(this),this._onKeyDown=u2.bind(this),this._onTouchStart=d2.bind(this),this._onTouchMove=f2.bind(this),this._onMouseDown=s2.bind(this),this._onMouseMove=c2.bind(this),this._interceptControlDown=m2.bind(this),this._interceptControlUp=h2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=t2.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(by),this.update(),this.state=t2.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Ey.copy(t).sub(this.target),Ey.applyQuaternion(this._quat),this._spherical.setFromVector3(Ey),this.autoRotate&&this.state===t2.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=e2:n>Math.PI&&(n-=e2),r<-Math.PI?r+=e2:r>Math.PI&&(r-=e2),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Ey.setFromSpherical(this._spherical),Ey.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ey),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Ey.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new z(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new z(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Ey.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Cy.origin.copy(this.object.position),Cy.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cy.direction))<Ty?this.object.lookAt(this.target):(wy.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cy.intersectPlane(wy,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>n2||8*(1-this._lastQuaternion.dot(this.object.quaternion))>n2||this._lastTargetPosition.distanceToSquared(this.target)>n2?(this.dispatchEvent(by),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?e2/60/60*this.autoRotateSpeed:e2/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ey.setFromMatrixColumn(t,0),Ey.multiplyScalar(-e),this._panOffset.add(Ey)}_panUp(e,t){this.screenSpacePanning===!0?Ey.setFromMatrixColumn(t,1):(Ey.setFromMatrixColumn(t,0),Ey.crossVectors(this.object.up,Ey)),Ey.multiplyScalar(e),this._panOffset.add(Ey)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ey.copy(r).sub(this.target);let i=Ey.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(e2*this._rotateDelta.x/t.clientHeight),this._rotateUp(e2*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(e2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-e2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(e2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-e2*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(e2*this._rotateDelta.x/t.clientHeight),this._rotateUp(e2*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new R,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function i2(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function a2(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function o2(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Sy),this.state=t2.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function s2(t){let n;switch(t.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=t2.DOLLY;break;case e.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=t2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=t2.ROTATE}break;case e.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=t2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=t2.PAN}break;default:this.state=t2.NONE}this.state!==t2.NONE&&this.dispatchEvent(xy)}function c2(e){switch(this.state){case t2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case t2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case t2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function l2(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===t2.NONE&&(e.preventDefault(),this.dispatchEvent(xy),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Sy))}function u2(e){this.enabled!==!1&&this._handleKeyDown(e)}function d2(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case t.ROTATE:if(this.enableRotate===!1){this.state=t2.NONE;break}this._handleTouchStartRotate(e),this.state=t2.TOUCH_ROTATE;break;case t.PAN:if(this.enablePan===!1){this.state=t2.NONE;break}this._handleTouchStartPan(e),this.state=t2.TOUCH_PAN;break;default:this.state=t2.NONE}break;case 2:switch(this.touches.TWO){case t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=t2.TOUCH_DOLLY_PAN;break;case t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=t2.TOUCH_DOLLY_ROTATE;break;default:this.state=t2.NONE}break;default:this.state=t2.NONE}this.state!==t2.NONE&&this.dispatchEvent(xy)}function f2(e){switch(this._trackPointer(e),this.state){case t2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case t2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case t2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case t2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=t2.NONE}}function p2(e){this.enabled!==!1&&e.preventDefault()}function m2(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function h2(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var g2={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},_2=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},v2=new pm(-1,1,1,-1,0,1),y2=new class extends ns{constructor(){super(),this.setAttribute(`position`,new ho([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ho([0,2,0,0,2,0],2))}},b2=class{constructor(e){this._mesh=new ac(y2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,v2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},x2=class extends _2{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pf.clone(e.uniforms),this.material=new gf({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new b2(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},S2=class extends _2{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},C2=class extends _2{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},w2=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new R);this._width=n.width,this._height=n.height,t=new gr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:b}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new x2(g2),this.copyPass.material.blending=0,this.timer=new vm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}S2!==void 0&&(r instanceof S2?n=!0:r instanceof C2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new R);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},T2=class extends _2{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new B}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},E2=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,e4=`varying vec2 v;uniform sampler2D tDepth;uniform mat4 uPI;uniform vec2 uR;vec3 pos(vec2 u){float d=texture2D(tDepth,u).r;vec4 p=uPI*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}`,t4=class extends _2{constructor(e){super(),this.camera=e;let t={depthTest:!1,depthWrite:!1,vertexShader:E2},n={type:p,depthBuffer:!1};this.a=new gr(4,4,n),this.b=new gr(4,4,n),this.m1=new gf({...t,uniforms:{tDepth:{value:null},uPI:{value:new yr},uP:{value:new yr},uR:{value:new R},uRaio:{value:.11}},fragmentShader:`${e4}uniform mat4 uP;uniform float uRaio;
void main(){float d=texture2D(tDepth,v).r;if(d>=.99999){gl_FragColor=vec4(1.);return;}vec3 p=pos(v);vec2 e=1./uR;vec3 dx1=pos(v+vec2(e.x,0.))-p,dx2=p-pos(v-vec2(e.x,0.)),dy1=pos(v+vec2(0.,e.y))-p,dy2=p-pos(v-vec2(0.,e.y));vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
float r0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831;float oc=0.;const int N=14;for(int i=0;i<N;i++){float fi=(float(i)+.5)/float(N),a=r0+float(i)*2.39996,rr=uRaio*fi;vec2 off=vec2(cos(a),sin(a))*rr*vec2(uP[0][0],uP[1][1])*.5/(-p.z);vec3 s=pos(v+off)-p;float l=length(s);float c=max(0.,dot(n,s)/max(l,1e-4)-.09-.004/max(l,.004));oc+=c*smoothstep(uRaio*1.6,0.,l);}
gl_FragColor=vec4(vec3(clamp(1.-oc/float(N)*2.1,0.,1.)),1.);}`}),this.m2=new gf({...t,uniforms:{t:{value:null},tDepth:{value:null},uPI:{value:new yr},uR:{value:new R},uD:{value:new R}},fragmentShader:`${e4}uniform sampler2D t;uniform vec2 uD;void main(){float z=pos(v).z,s=0.,w=0.;for(int i=-3;i<=3;i++){vec2 u=v+uD*float(i)/uR;float k=exp(-float(i*i)*.12)*exp(-abs(pos(u).z-z)*28.);s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`}),this.m3=new gf({...t,uniforms:{t:{value:null},tDiffuse:{value:null},uF:{value:.85}},fragmentShader:`varying vec2 v;uniform sampler2D t,tDiffuse;uniform float uF;void main(){vec4 c=texture2D(tDiffuse,v);float a=mix(1.,texture2D(t,v).r,uF);gl_FragColor=vec4(c.rgb*mix(vec3(a),vec3(1.),clamp(dot(c.rgb,vec3(.33))*.35,0.,.6)*(1.-a)),c.a);}`}),this.q=new b2}setSize(e,t){let n=Math.max(2,e>>1),r=Math.max(2,t>>1);this.a.setSize(n,r),this.b.setSize(n,r)}render(e,t,n){let r=n.depthTexture,i=this.m1.uniforms,a=this.m2.uniforms;i.tDepth.value=a.tDepth.value=r,i.uP.value.copy(this.camera.projectionMatrix),i.uPI.value.copy(this.camera.projectionMatrixInverse),a.uPI.value.copy(this.camera.projectionMatrixInverse),i.uR.value.set(this.a.width,this.a.height),a.uR.value.copy(i.uR.value);let o=(t,n)=>{this.q.material=t,e.setRenderTarget(n),this.q.render(e)};o(this.m1,this.a),a.t.value=this.a.texture,a.uD.value.set(1,0),o(this.m2,this.b),a.t.value=this.b.texture,a.uD.value.set(0,1),o(this.m2,this.a),this.m3.uniforms.t.value=this.a.texture,this.m3.uniforms.tDiffuse.value=n.texture,o(this.m3,this.renderToScreen?null:t)}},n4={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new B(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},r4=class e extends _2{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new R(256,256):new R(e.x,e.y),this.clearColor=new B(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gr(i,a,{type:b,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new gr(i,a,{type:b,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new gr(i,a,{type:b,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=n4;this.highPassUniforms=pf.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gf({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pf.clone(g2.uniforms),this.blendMaterial=new gf({uniforms:this.copyUniforms,vertexShader:g2.vertexShader,fragmentShader:g2.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new B,this._oldClearAlpha=1,this._basic=new ms,this._fsQuad=new b2(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new gf({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new R(.5,.5)},direction:{value:new R(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new gf({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};r4.BlurDirectionX=new R(1,0),r4.BlurDirectionY=new R(0,1);var i4={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},a4=class extends _2{constructor(){super(),this.isOutputPass=!0,this.uniforms=pf.clone(i4.uniforms),this.material=new _f({name:i4.name,uniforms:this.uniforms,vertexShader:i4.vertexShader,fragmentShader:i4.fragmentShader}),this._fsQuad=new b2(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rr.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},o4=`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float rd(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*rd(p);p=p*2.03+7.1;a*=.5;}return s/.9375;}
`,s4=(e,t,n)=>{let r=e=>e-Math.floor(e);e=r(e*.1031),t=r(t*.1031),n=r(n*.1031);let i=e*(n+31.32)+t*(t+31.32)+n*(e+31.32);return r((e+t+2*i)*(n+i))},c4={value:null};{let e=new Uint16Array(64**3),t=e=>e<32?e:e-64;for(let n=0,r=0;n<64;n++)for(let i=0;i<64;i++)for(let a=0;a<64;a++)e[r++]=ch.toHalfFloat(s4(t(a),t(i),t(n)));let n=c4.value=new vr(e,64,64,64);n.format=ee,n.type=b,n.minFilter=n.magFilter=u,n.wrapS=n.wrapT=n.wrapR=i,n.needsUpdate=!0}var l4=`uniform sampler3D tRuido;
`+o4.replace(/float rd\(vec3 x\)\{.*\}\n/,`float rd(vec3 x){vec3 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(tRuido,(i+f+.5)/64.,0.).r;}
`);ph.lights_fragment_begin=ph.lights_fragment_begin.replaceAll(`RE_Direct( directLight,`,`if ( directLight.visible ) RE_Direct( directLight,`);var u4={original:{nome:`Original`},tecido:{nome:`Tecido`,r:.92,b:.5},couro:{nome:`Couro`,r:.5,b:1.4},tecnico:{nome:`Técnico`,r:.62,b:.8},la:{nome:`Lã`,r:1,b:2.2},vinil:{nome:`Vinil`,r:.2,b:.1}};function d4(e,t,n){let r=e.op||{},i=r.dupla||!0,a=new yf({map:t||null,normalMap:n||null,roughness:r.rough??.88,metalness:r.metal??0,side:i?2:0,specularIntensity:.6});e.alfa&&(r.oculos?(a.transparent=!0,a.depthWrite=!0):(a.alphaTest=.45,a.alphaToCoverage=!0));let o=e.media||[[.5,.5,.5]],s=e=>new z(...e),c=a.userData.u={uCor:{value:[0,1,2,3].map(()=>new B(1,1,1))},uUsa:{value:[0,0,0,0]},uMed:{value:[0,1,2,3].map(e=>s(o[e]||o[0]))},uFx:{value:new mr},uSem:{value:0},uLiso:{value:+!!r.liso},uTrama:{value:.5},uCorte:{value:new mr(0,0,0,1e6)}};return a.userData.rough0=a.roughness,a.onBeforeCompile=n=>{Object.assign(n.uniforms,c,{tRuido:c4});let i=!!e.zona;n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRst;${i?`attribute float zona;varying float vZ;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRst=position;${i?`vZ=zona;`:``}`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
${l4}
varying vec3 vRst;${i?`varying float vZ;`:``}uniform vec3 uCor[4];uniform float uUsa[4];uniform vec3 uMed[4];uniform vec4 uFx;uniform float uSem,uLiso,uTrama;uniform vec4 uCorte;float gSg=0.;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        if(dot(vRst,uCorte.xyz)>uCorte.w) discard;
        int zz=${i?`int(vZ+.5)`:`0`}; vec3 cM=uMed[zz],cN=uCor[zz]; float usa=uUsa[zz];
        float lum=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),lM=max(.004,dot(cM,vec3(.2126,.7152,.0722)));
        ${t?`float rel=mix(clamp(pow(lum/lM,.85),.12,2.2),1.,uLiso*.75);`:`float rel=1.;`}
        diffuseColor.rgb=mix(diffuseColor.rgb,cN*rel,usa);
        vec3 q=vRst+uSem*13.7;
        // desgaste
        if(uFx.z>0.){float dg=uFx.z*smoothstep(.42,.75,fb(q*vec3(1.6,.9,1.6))); float gr=dot(diffuseColor.rgb,vec3(.33)); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(gr),diffuseColor.rgb,.45)*1.35+.018,dg*.75);
        diffuseColor.rgb*=1.-uFx.z*.35*smoothstep(.55,.35,fb(q*3.1+4.));}
        // sujeira: mais forte perto do chão
        if(uFx.y>0.){float bx=smoothstep(-1.,-8.,vRst.y)*.45; float sj=clamp(uFx.y*1.5*smoothstep(.62-bx-uFx.y*.25,.8-bx*.5,fb(q*1.3+9.)+.12*rd(q*9.)),0.,1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.042,.030)*(.7+.6*rd(q*5.)),sj*.82);}
        // sangue
        float sg=0.; if(uFx.x>0.){float n1=fb(q*vec3(.95,.6,.95)+31.),n2=fb(q*vec3(4.,2.6,4.)+3.),pg=smoothstep(.80,.84,rd(q*7.5))*step(.45,n1+uFx.x*.2); float lim=.74-uFx.x*.32; sg=smoothstep(lim,lim+.05,n1*.8+n2*.2); sg=max(sg,smoothstep(lim-.02,lim+.02,fb(q*vec3(2.4,.34,2.4)+17.))*.8*uFx.x); sg=max(sg,pg*uFx.x); sg*=smoothstep(0.,.12,uFx.x);
          diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.085,.004,.003),vec3(.16,.006,.004),n2)*(.75+.5*lum/lM),sg*.93);} gSg=sg;
        // rasgos
        if(uFx.w>0.){float rg=fb(q*vec3(1.5,3.6,1.5)+53.)*.75+.25*rd(q*vec3(14.,5.,14.)); float lm=.90-uFx.w*.24; if(rg>lm) discard; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.5+.03,smoothstep(lm-.035,lm,rg)*.7);}
      `).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.34,gSg*.8);roughnessFactor=clamp(roughnessFactor+(rd(vRst*3.)-.5)*.12,.05,1.);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {vec3 g=vRst*${r.oculos?`0.`:`26.`};float e=.35;float n0=rd(g);vec3 dn=vec3(rd(g+vec3(e,0,0))-n0,rd(g+vec3(0,e,0))-n0,rd(g+vec3(0,0,e))-n0);float fd=1.-smoothstep(.02,.12,length(fwidth(vRst)));normal=normalize(normal-dn*uTrama*.42*fd);}`)},a.customProgramCacheKey=()=>`tec`+!!e.zona+!!t+!!r.oculos,a}function f4(e,t){let n=e.userData.u;for(let e=0;e<4;e++){let r=t.cores?.[e];n.uUsa.value[e]=+!!r,r&&n.uCor.value[e].set(r)}n.uFx.value.set(t.sangue||0,t.sujeira||0,t.desgaste||0,t.rasgo||0),n.uSem.value=t.semente||0;let r=u4[t.tipo||`original`];e.roughness=r.r??e.userData.rough0,n.uTrama.value=r.b??.55,e.clearcoat=0,e.specularIntensity=t.tipo===`vinil`?1:t.tipo===`couro`?.8:.6}function p4(e,t,n,r=null,i=!1){let a=new yf({map:t,normalMap:n||null,roughness:.7,side:2,specularIntensity:.3});n?a.normalScale.set(.8,.8):t&&(a.bumpMap=t,a.bumpScale=Math.min(9,.55/Math.max(.05,e.media?.[0]?.[0]??.3))),r&&(a.transparent=!0,a.depthWrite=!1);let o=a.userData.u=r?.userData.u||{uCor:{value:new B},uPonta:{value:new B},uPt:{value:new mr(0,0,0,0)},uMed:{value:new z(...e.media?.[0]||[.1,.1,.1])},uCorte:{value:new mr(0,0,0,1e6)},uFaixaY:{value:new R(0,1)}};return a.onBeforeCompile=t=>{Object.assign(t.uniforms,o,{tRuido:c4}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRst;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRst=position;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
${l4}
varying vec3 vRst;uniform vec3 uCor,uPonta,uMed;uniform vec4 uPt,uCorte;uniform vec2 uFaixaY;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        if(dot(vRst,uCorte.xyz)>uCorte.w) discard;
        float lum=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),lM=max(.003,dot(uMed,vec3(.2126,.7152,.0722))); float rel=clamp(pow(lum/lM,1.05),.10,2.4);rel*=.78+.44*rd(vRst*vec3(52.,2.2,52.));
        float alt=1.-clamp((vRst.y-uFaixaY.x)/(uFaixaY.y-uFaixaY.x),0.,1.); float mx=uPt.x*smoothstep(1.-uPt.y-.18,1.-uPt.y+.22,alt+(rd(vRst*vec3(9.,1.,9.))-.5)*.25);
        float mc=uPt.z*smoothstep(.62,.66,rd(vec3(vRst.x*4.2+3.,vRst.z*1.4,1.))); // mechas
        float gz=rd(vRst*vec3(115.,3.,115.))*.6+.4*rd(vRst*vec3(5.,1.,5.));float gris=clamp(uPt.w*.45+uPt.w*.75*smoothstep(.72-.5*uPt.w,1.-.35*uPt.w,gz),0.,1.);
        diffuseColor.rgb=mix(mix(mix(uCor,uPonta,max(mx,mc)),vec3(.40,.39,.375),gris)*rel,diffuseColor.rgb,0.);`).replace(`#include <alphatest_fragment>`,i?``:e.alfa?r?`if(diffuseColor.a>=.5||diffuseColor.a<.03)discard;diffuseColor.a*=1.7;`:`if(diffuseColor.a<.5)discard;diffuseColor.a=1.;`:`diffuseColor.a=1.;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(.6-rel*.4)*.35,.5,.95);`)},a.customProgramCacheKey=()=>`cab`+!!n+!!e.alfa+!!r+i,a}function m4(e,t){let n=new yf({map:e.cor.texture,normalMap:t,roughness:.56,normalScale:new R(.55,.55),specularIntensity:.5,emissive:0xffffff,emissiveMap:e.luz.texture,emissiveIntensity:0,sheen:.12,sheenRoughness:.5,sheenColor:new B(`#7a3a2c`)}),r=n.userData.u={uSuor:{value:0},uPoro:{value:1},uCorte:{value:new mr(0,0,0,1e6)}};return n.onBeforeCompile=e=>{Object.assign(e.uniforms,r,{tRuido:c4}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 canon;varying vec3 vCan;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCan=canon;`);let t=ph.lights_physical_pars_fragment.replace(`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );`,`{float nl=dot(geometryNormal,directLight.direction);vec3 w=vec3(.26,.13,.10);vec3 sss=pow(clamp((vec3(nl)+w)/(1.+w),0.,1.),vec3(1.25))*directLight.color;reflectedLight.directDiffuse+=sss*diffuseBRDF*(1.-F);}`);e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${l4}
varying vec3 vCan;uniform float uSuor,uPoro;`).replace(`#include <lights_physical_pars_fragment>`,t).replace(`#include <map_fragment>`,`vec4 tx=texture2D(map,vMapUv);diffuseColor.rgb*=mix(pow((tx.rgb+.055)/1.055,vec3(2.4)),tx.rgb/12.92,vec3(lessThanEqual(tx.rgb,vec3(.04045))));float roupaInt=1.-tx.a;{float lp=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(vec3(lp),diffuseColor.rgb,mix(.82,1.18,smoothstep(.04,.45,lp)));diffuseColor.rgb*=mix(1.12,.58,smoothstep(.05,.7,lp));}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=roughness;float zonaT=smoothstep(.9,.3,length((vCan-vec3(0.,7.2,1.35))*vec3(1.,.55,1.)));roughnessFactor=mix(roughnessFactor,.46,zonaT*.6)+(rd(vCan*9.)-.5)*.04;float lab=smoothstep(.34,.18,length((vCan-vec3(0.,6.62,1.5))*vec3(.75,1.5,1.)));roughnessFactor=mix(roughnessFactor,.34,lab*.7);float gt=smoothstep(.70,.74,rd(vCan*14.));roughnessFactor=mix(roughnessFactor,.16+.2*(1.-gt),uSuor*(.45+.55*gt));roughnessFactor=mix(roughnessFactor,.9,roupaInt);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {vec3 g=vCan*38.;float e=.4;float n0=rd(g);vec3 dn=vec3(rd(g+vec3(e,0,0))-n0,rd(g+vec3(0,e,0))-n0,rd(g+vec3(0,0,e))-n0);float fd=1.-smoothstep(.006,.035,length(fwidth(vCan)));normal=normalize(normal-dn*uPoro*.09*fd);}`)},n.customProgramCacheKey=()=>`pele`,n}var h4=e=>()=>(e=Math.imul(e^e>>>15,1|e),(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296),g4=512,H=g4/2,_4=(e,t,n)=>{e.lineWidth=t,e.strokeStyle=n,e.lineCap=e.lineJoin=`round`},v4=(e,t,n=-Math.PI/2)=>Array.from({length:e},(r,i)=>[H+Math.cos(n+i*2*Math.PI/e)*t,H+Math.sin(n+i*2*Math.PI/e)*t]),y4=(e,t,n)=>{e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),n&&e.closePath(),e.stroke()},b4=(e,t,n=H,r=H)=>{e.beginPath(),e.arc(n,r,t,0,7),e.stroke()},x4=(e,t,n,r=1,i=.25,a=H,o=H)=>{let s=h4(r);e.fillStyle=n,e.beginPath();for(let n=0;n<=40;n++){let c=n/40*6.283,l=t*(1+(Math.sin(c*3+r)+Math.sin(c*5+r*2)+s()-.5)*i*.4);e.lineTo(a+Math.cos(c)*l,o+Math.sin(c)*l)}e.fill()},S4=(e,t,n,r,i,a)=>{let o=h4(a);_4(e,n,r),e.beginPath(),t.forEach(([n,r],a)=>{if(!a)return e.moveTo(n,r);let[s,c]=t[a-1];for(let t=1;t<=8;t++)e.lineTo(s+(n-s)*t/8+(o()-.5)*i,c+(r-c)*t/8+(o()-.5)*i)}),e.stroke()},C4=(e,t,n=1,r=3)=>{e.filter=`blur(7px)`,S4(e,t,44*n,`rgba(150,60,50,.35)`,4,r),e.filter=`blur(2px)`,S4(e,t,21*n,`rgba(196,128,112,.9)`,5,r),e.save(),e.translate(4,5),S4(e,t,9*n,`rgba(96,36,30,.75)`,5,r),e.restore(),e.save(),e.translate(-3,-3),S4(e,t,7*n,`rgba(244,205,188,.9)`,5,r),e.restore(),e.filter=`none`},w4=(e,t,n,r=H,i=`serif`)=>{e.font=`${n}px ${i}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,H,r)},T4={sangue:e=>{e.beginPath(),e.moveTo(H,60),e.bezierCurveTo(296,160,384,220,384,316),e.bezierCurveTo(384,396,326,446,H,446),e.bezierCurveTo(186,446,128,396,128,316),e.bezierCurveTo(128,220,216,160,H,60),e.stroke(),y4(e,[[H,150],[H,400]]);for(let t of[-1,1])e.beginPath(),e.moveTo(H,250),e.quadraticCurveTo(H+t*60,270,H+t*72,340),e.stroke(),e.beginPath(),e.moveTo(H,320),e.quadraticCurveTo(H+t*34,334,H+t*40,384),e.stroke(),y4(e,[[H+t*170,180],[H+t*206,300],[H+t*170,420]])},morte:e=>{e.beginPath();for(let t=0;t<=260;t++){let n=t/260*6.283*3.4,r=14+t*.72;e.lineTo(H+Math.cos(n)*r,H+Math.sin(n)*r)}e.stroke();for(let t=0;t<7;t++){let n=t/7*6.283+.4;e.beginPath(),e.moveTo(H+Math.cos(n)*204,H+Math.sin(n)*204),e.quadraticCurveTo(H+Math.cos(n+.2)*222,H+Math.sin(n+.2)*222,H+Math.cos(n+.12)*246,H+Math.sin(n+.12)*246),e.stroke()}},conhecimento:e=>{b4(e,226),b4(e,196),y4(e,v4(3,196),1),y4(e,v4(3,196,Math.PI/2),1),e.beginPath(),e.moveTo(164,H),e.quadraticCurveTo(H,178,348,H),e.quadraticCurveTo(H,334,164,H),e.stroke(),b4(e,24);for(let t=0;t<24;t++){let n=t/24*6.283;y4(e,[[H+Math.cos(n)*204,H+Math.sin(n)*204],[H+Math.cos(n)*219,H+Math.sin(n)*219]])}},energia:e=>{y4(e,[[306,34],[182,236],[270,236],[206,478],[360,210],[266,210],[306,34]]);for(let[t,n,r]of[[-1,120,60],[1,390,-60]])y4(e,[[H+t*100,n],[H+t*164,n+r*.5],[H+t*138,n+r],[H+t*214,n+r*1.8]]);y4(e,[[60,330],[118,300],[104,360],[160,372]]),y4(e,[[452,180],[396,206],[410,150],[350,142]])},medo:e=>{b4(e,150);for(let t=0;t<9;t++){let n=t/9*6.283-1.57;y4(e,[[H+Math.cos(n)*172,H+Math.sin(n)*172],[H+Math.cos(n+(t%2?.06:-.06))*206,H+Math.sin(n)*206],[H+Math.cos(n)*246,H+Math.sin(n)*246]])}e.beginPath(),e.ellipse(H,H,46,118,0,0,7),e.fill(),y4(e,[[110,H],[198,H]]),y4(e,[[402,H],[314,H]])},ordem:e=>{b4(e,222),b4(e,120),y4(e,v4(5,222),1),y4(e,v4(5,222).map((e,t,n)=>n[t*2%5]),1),e.beginPath(),e.moveTo(182,H),e.quadraticCurveTo(H,194,330,H),e.quadraticCurveTo(H,318,182,H),e.stroke(),e.beginPath(),e.arc(H,H,19,0,7),e.fill()}},E4=e=>t=>{_4(t,13,`#fff`),t.fillStyle=`#fff`,T4[e](t)},e3=(e,t,n=1,r=6)=>{let i=h4(t);_4(e,11,`#fff`);for(let t=0;t<r;t++)for(let a=0;a<n;a++){let o=g4*(a+.5)/n,s=g4*(t+.5)/r,c=g4/r*.36;y4(e,[[o,s-c],[o,s+c]]);for(let t=0;t<2+i()*2;t++){let t=s-c+i()*2*c,n=i()>.5?1:-1;y4(e,[[o,t],[o+n*c*.8,t+(i()-.5)*c*1.2]])}i()>.7&&b4(e,c*.3,o+c*.6,s)}},t3={corte:{nome:`Corte diagonal`,grupo:`Cicatriz`,f:e=>C4(e,[[110,90],[230,240],[400,430]])},corte_v:{nome:`Corte vertical`,grupo:`Cicatriz`,f:e=>C4(e,[[250,30],[262,250],[246,482]],.9,8)},garras:{nome:`Três garras`,grupo:`Cicatriz`,f:e=>[0,1,2].forEach(t=>C4(e,[[90+t*120,60],[130+t*118,250],[140+t*112,450]],.8,t+4))},sutura:{nome:`Suturada`,grupo:`Cicatriz`,f:e=>{C4(e,[[60,270],[250,250],[452,262]],.8,5);for(let t=0;t<9;t++)_4(e,6,`rgba(28,18,18,.95)`),y4(e,[[90+t*41,218+t%2*6],[98+t*41,300]])}},tiro:{nome:`Marca de tiro`,grupo:`Cicatriz`,f:e=>{e.filter=`blur(8px)`,x4(e,120,`rgba(140,60,50,.45)`,4),e.filter=`blur(2px)`,x4(e,66,`rgba(206,146,130,.95)`,2,.4),x4(e,32,`rgba(96,42,36,.9)`,7,.5),e.filter=`none`}},queimadura:{nome:`Queimadura`,grupo:`Cicatriz`,f:e=>{let t=h4(8);e.filter=`blur(6px)`,x4(e,200,`rgba(150,66,54,.75)`,5,.55),e.filter=`blur(3px)`;for(let n=0;n<70;n++){let r=t()*6.283,i=Math.sqrt(t())*180;x4(e,10+t()*24,t()>.5?`rgba(214,150,128,.7)`:`rgba(110,38,34,.6)`,n,.6,H+Math.cos(r)*i,H+Math.sin(r)*i)}e.filter=`none`}},aberto:{nome:`Corte aberto`,grupo:`Ferimento`,f:e=>{let t=[[90,200],[250,256],[430,300]];e.filter=`blur(12px)`,S4(e,t,100,`rgba(120,16,20,.55)`,6,2),e.filter=`blur(1.5px)`,S4(e,t,34,`rgba(120,6,8,1)`,12,2),S4(e,t,14,`rgba(40,0,2,1)`,10,2);let n=h4(5);for(let t=0;t<6;t++){let r=120+t*55;_4(e,9+n()*8,`rgba(110,4,6,.95)`),y4(e,[[r,215+t*16],[r+n()*8,260+t*14+n()*190]])}e.filter=`none`}},mordida:{nome:`Mordida`,grupo:`Ferimento`,f:e=>{e.filter=`blur(10px)`,x4(e,180,`rgba(110,20,40,.5)`,3),e.filter=`blur(1.5px)`;for(let t of[-1,1])for(let n=0;n<8;n++){let r=(n/7-.5)*2.2;x4(e,20,`rgba(100,4,8,1)`,n+3,.6,H+Math.sin(r)*150,H+t*Math.cos(r)*130),x4(e,9,`rgba(24,0,2,1)`,n+9,.5,H+Math.sin(r)*150,H+t*Math.cos(r)*130)}e.filter=`none`}},hematoma:{nome:`Hematoma`,grupo:`Ferimento`,f:e=>{e.filter=`blur(26px)`,x4(e,160,`rgba(120,110,40,.45)`,2,.5),x4(e,118,`rgba(66,26,70,.75)`,6,.6),x4(e,58,`rgba(110,16,40,.75)`,9,.6,276,242),e.filter=`none`}},arranhoes:{nome:`Arranhões`,grupo:`Ferimento`,f:e=>{let t=h4(21);e.filter=`blur(1.5px)`;for(let n=0;n<16;n++){let r=60+t()*300,i=60+t()*300;S4(e,[[r,i],[r+60+t()*60,i+50+t()*90]],3+t()*5,`rgba(140,16,16,.85)`,3,n+1)}e.filter=`none`}},respingos:{nome:`Respingos de sangue`,grupo:`Ferimento`,f:e=>{let t=h4(77);for(let n=0;n<90;n++){let r=t()*6.283,i=t()*235;x4(e,3+t()**3*26,`rgba(96,3,5,.95)`,n,.4,H+Math.cos(r)*i,H+Math.sin(r)*i)}}},curativo:{nome:`Curativo`,grupo:`Ferimento`,f:e=>{e.save(),e.translate(H,H),e.rotate(-.35),e.shadowColor=`rgba(0,0,0,.5)`,e.shadowBlur=10,e.fillStyle=`#cdb497`,e.beginPath(),e.roundRect(-210,-66,420,132,60),e.fill(),e.shadowBlur=0,e.fillStyle=`#ddc8ac`,e.fillRect(-70,-60,140,120),e.fillStyle=`rgba(120,10,10,.5)`,e.beginPath(),e.ellipse(6,4,34,24,0,0,7),e.fill(),e.fillStyle=`rgba(90,66,46,.45)`;for(let t=0;t<24;t++){let n=t<12?-1:1;e.beginPath(),e.arc(n*(100+t%4*26),-34+Math.floor(t/4)%3*34,4,0,7),e.fill()}e.restore()}},pinta:{nome:`Pinta`,grupo:`Sinal de nascença`,f:e=>{e.filter=`blur(3px)`,x4(e,46,`rgba(58,30,20,.95)`,3,.3),e.filter=`none`}},nascenca:{nome:`Mancha de nascença`,grupo:`Sinal de nascença`,f:e=>{e.filter=`blur(6px)`,x4(e,150,`rgba(120,54,44,.62)`,12,.9),x4(e,60,`rgba(120,54,44,.5)`,4,.8,386,316),e.filter=`none`}},vitiligo:{nome:`Vitiligo`,grupo:`Sinal de nascença`,f:e=>{e.filter=`blur(4px)`,x4(e,170,`rgba(243,214,196,.9)`,9,1),x4(e,50,`rgba(243,214,196,.9)`,5,.9,86,376),x4(e,38,`rgba(243,214,196,.9)`,6,.9,426,116),e.filter=`none`}},t_ordem:{nome:`Sinal da Ordem`,grupo:`Tatuagem`,cor:`#16181c`,op:.86,f:E4(`ordem`)},t_runas:{nome:`Coluna de runas`,grupo:`Tatuagem`,cor:`#16181c`,op:.86,f:e=>e3(e,31,1,6)},t_manga:{nome:`Escrita fechada`,grupo:`Tatuagem`,cor:`#16181c`,op:.86,f:e=>e3(e,5,5,6)},t_tribal:{nome:`Lâminas`,grupo:`Tatuagem`,cor:`#16181c`,op:.88,f:e=>{e.fillStyle=`#fff`;for(let t of[-1,1])for(let n=0;n<4;n++)e.beginPath(),e.moveTo(H,60+n*80),e.quadraticCurveTo(H+t*(210-n*26),40+n*90,H+t*(190-n*34),190+n*76),e.quadraticCurveTo(H+t*(120-n*18),100+n*92,H,118+n*90),e.fill()}},t_olho:{nome:`Olho vigilante`,grupo:`Tatuagem`,cor:`#16181c`,op:.86,f:e=>{_4(e,12,`#fff`),e.fillStyle=`#fff`,e.beginPath(),e.moveTo(50,H),e.quadraticCurveTo(H,80,462,H),e.quadraticCurveTo(H,432,50,H),e.stroke(),b4(e,78),e.beginPath(),e.arc(H,H,36,0,7),e.fill();for(let t=0;t<9;t++){let n=-2.6+t*.26;y4(e,[[H+Math.cos(n)*190,H+Math.sin(n)*190+40],[H+Math.cos(n)*230,H+Math.sin(n)*236+30]])}}},t_serpente:{nome:`Serpente`,grupo:`Tatuagem`,cor:`#16181c`,op:.86,f:e=>{for(let[t,n]of[[44,`#fff`]]){_4(e,t,n),e.beginPath();for(let t=0;t<=80;t++){let n=t/80;e.lineTo(H+Math.sin(n*10)*(140-n*60),50+n*400)}e.stroke()}e.globalCompositeOperation=`destination-out`,_4(e,5,`#000`);for(let t=3;t<78;t+=3){let n=t/80,r=H+Math.sin(n*10)*(140-n*60),i=50+n*400;y4(e,[[r-16,i-8],[r,i+6],[r+16,i-8]])}e.globalCompositeOperation=`source-over`}},t_codigo:{nome:`Código de arquivo`,grupo:`Tatuagem`,cor:`#16181c`,op:.86,f:e=>{let t=h4(3);e.fillStyle=`#fff`;let n=60;for(;n<440;){let r=3+t()*13;e.fillRect(n,140,r,170),n+=r+4+t()*12}w4(e,`C.R.I.S. 0451`,58,356,`monospace`)}},s_sangue:{nome:`Símbolo de Sangue`,grupo:`Paranormal`,el:`sangue`,cor:`#5d0408`,op:.95,em:.28,f:E4(`sangue`)},s_morte:{nome:`Símbolo de Morte`,grupo:`Paranormal`,el:`morte`,cor:`#070709`,op:.97,f:E4(`morte`)},s_conhecimento:{nome:`Símbolo de Conhecimento`,grupo:`Paranormal`,el:`conhecimento`,cor:`#e0a030`,op:.95,em:1.5,f:E4(`conhecimento`)},s_energia:{nome:`Símbolo de Energia`,grupo:`Paranormal`,el:`energia`,cor:`#a450ff`,op:.95,em:2.2,f:E4(`energia`)},s_medo:{nome:`Símbolo de Medo`,grupo:`Paranormal`,el:`medo`,cor:`#e9ebee`,op:.95,em:.25,f:E4(`medo`)},s_ritual:{nome:`Círculo de ritual`,grupo:`Paranormal`,cor:`#4c0508`,op:.95,em:.2,f:e=>{_4(e,9,`#fff`),b4(e,236),b4(e,176),y4(e,v4(7,176).map((e,t,n)=>n[t*3%7]),1);let t=h4(9);for(let n=0;n<14;n++){let r=n/14*6.283;e.save(),e.translate(H+Math.cos(r)*206,H+Math.sin(r)*206),e.rotate(r+1.57),y4(e,[[0,-16],[0,16]]),y4(e,[[0,-16+t()*18],[12,t()*18-9]]),t()>.5&&y4(e,[[0,6],[-12,14]]),e.restore()}}}},n3=new Map;function r3(e){let t=document.createElement(`canvas`);t.width=t.height=g4;let n=t.getContext(`2d`);return t3[e].f(n),t}function i3(e){let t=t3[e.tipo];if(!n3.has(e.tipo)){let t=new ul(r3(e.tipo));t.colorSpace=``,t.premultiplyAlpha=!0,t.anisotropy=4,n3.set(e.tipo,t)}return{textura:n3.get(e.tipo),cor:t.cor?e.cor||t.cor:null,op:(e.op??1)*(t.op??1),em:t.em||0}}var a3=new z;function o3(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;a3.copy(t),a3[r]=0,a3.normalize();let l=.5*o/(o+s),u=1-a3.angleTo(e)/c;return Math.sign(a3[n])===1?u*l:s/(o+s)+l+l*(1-u)}var s3=class e extends ml{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=o3(m,c,`z`,`y`,i,n),f[a+1]=1-o3(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-o3(m,c,`z`,`y`,i,n),f[a+1]=1-o3(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-o3(m,c,`x`,`z`,i,e),f[a+1]=o3(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-o3(m,c,`x`,`z`,i,e),f[a+1]=1-o3(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-o3(m,c,`x`,`y`,i,e),f[a+1]=1-o3(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=o3(m,c,`x`,`y`,i,e),f[a+1]=1-o3(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function c3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ns;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=l3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=l3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function l3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?y:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new fo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var u3={metal:[.92,.4,`#3a3c40`],aco:[1,.24,`#a9adb1`],polimero:[0,.62,`#1c1d1f`],madeira:[0,.55,`#5a3820`],couro:[0,.5,`#33231a`],pano:[0,.95,`#3b3d36`],borracha:[0,.82,`#141415`],papel:[0,.92,`#cfc6ae`],latao:[1,.34,`#a88548`],osso:[0,.6,`#c4b697`],ceramica:[0,.3,`#ddd8cc`]};function U(e,t,n={}){let[r,i,a]=u3[e]||u3.metal,o=new vf({color:t||a,metalness:n.metal??r,roughness:n.rough??i,map:n.map||null,side:n.dupla?2:0,emissive:n.brilho||0,emissiveIntensity:n.brilhoI??1,emissiveMap:n.brilhoMap||null});o.userData.u={uSgE:{value:0},uDgE:{value:.25}};let s=e===`madeira`?1:e===`couro`||e===`pano`?2:r>.5?3:0;return o.onBeforeCompile=e=>{Object.assign(e.uniforms,o.userData.u,{tRuido:c4}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRst;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRst=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${l4}
varying vec3 vRst;uniform float uSgE,uDgE;float gN,gS=0.;`).replace(`#include <map_fragment>`,`#include <map_fragment>
gN=fb(vRst*2.6);${s===1?`float vv=fb(vRst*vec3(7.,2.2,1.1)*1.6);diffuseColor.rgb*=.55+.95*smoothstep(.25,.75,vv);`:s===2?`diffuseColor.rgb*=.72+.5*gN+.16*rd(vRst*22.);`:`diffuseColor.rgb*=.86+.26*gN;`}
      {float w=uDgE*smoothstep(.55,.8,fb(vRst*vec3(5.,3.,5.)+8.));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*${r>.5?`1.8+.03`:`.6+.02`},w);}
      if(uSgE>0.){float n=fb(vRst*vec3(1.7,.9,1.7)+3.)*.8+.2*rd(vRst*9.);float l=.75-.36*uSgE;gS=smoothstep(l,l+.05,n)*smoothstep(0.,.1,uSgE);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.005,.004),gS*.95);}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(gN-.5)*.35+(rd(vRst*17.)-.5)*.08,.08,1.);roughnessFactor=mix(roughnessFactor,.3,gS);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor*=1.-gS;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${s===2?`{vec3 g=vRst*20.;float e=.4,n0=rd(g);vec3 dn=vec3(rd(g+vec3(e,0,0))-n0,rd(g+vec3(0,e,0))-n0,rd(g+vec3(0,0,e))-n0);normal=normalize(normal-dn*.35*(1.-smoothstep(.02,.1,length(fwidth(vRst)))));}`:``}`)},o.customProgramCacheKey=()=>`of`+s+(r>.5),o}var d3=(e,t=2)=>new ms({color:new B(e).multiplyScalar(t)}),f3=(e=`#9fb0b5`,t=.3)=>new yf({color:e,roughness:.06,metalness:0,transparent:!0,opacity:t,specularIntensity:1,clearcoat:1}),p3=(e,t,[n=0,r=0,i=0]=[],[a=0,o=0,s=0]=[])=>{let c=new ac(e,t);return c.position.set(n,r,i),c.rotation.set(a,o,s),c},W=(e,t,n,r,i,a,o=.03)=>p3(new s3(t,n,r,2,Math.min(o,t/2.02,n/2.02,r/2.02)),e,i,a),G=(e,t,n,r=`z`,i,a=t,o=20,s=!1)=>{let c=new gl(a,t,n,o,1,s);return r===`z`&&c.rotateX(Math.PI/2),r===`x`&&c.rotateZ(Math.PI/2),p3(c,e,i)},m3=(e,t,n,r=[1,1,1])=>{let i=new af(t,24,16);return i.scale(...r),p3(i,e,n)},h3=(e,t,n,r,i,a=Math.PI*2)=>p3(new of(t,n,10,36,a),e,r,i),g3=(e,t,n,r,i=28)=>p3(new nf(t.map(e=>new R(...e)),i),e,n,r),_3=(e,t,n,r=.03,i=[],a,o)=>{let s=new mu(t.map(e=>new R(...e)));for(let e of i)s.holes.push(new pu(e.map(e=>new R(...e))));let c=Math.min(r,n/2.1),l=new Td(s,{depth:n-2*c,bevelEnabled:c>0,bevelSize:c*.8,bevelThickness:c,bevelOffset:-c*.8,bevelSegments:2,curveSegments:10});return l.translate(0,0,-(n-2*c)/2),l.rotateY(-Math.PI/2),p3(l,e,a,o)},v3=(e,t,n,r=!1,i=48)=>p3(new sf(new eu(t.map(e=>e.isVector3?e:new z(...e)),r,`centripetal`),i,n,8,r),e),y3=(e,t,n,r,i)=>p3(new rf(t,n),e,r,i),K=(...e)=>{let t=new Si;return t.add(...e.flat(9).filter(Boolean)),t},q=(e,[t=0,n=0,r=0]=[],[i=0,a=0,o=0]=[],s=1)=>{let c=new Si;return c.add(e),c.position.set(t,n,r),c.rotation.set(i,a,o),c.scale.setScalar(s),c};function b3(e,t,n,r=!1){let i=[],a=[],o=t.length;t.forEach(([e,a,s],c)=>{let l=t[Math.max(0,c-1)],u=t[Math.min(o-1,c+1)],d=u[0]-l[0],f=u[1]-l[1],p=Math.hypot(d,f)||1;d/=p,f/=p;let m=f,h=-d,g=n*(c===o-1?.15:1),_=s,v=r?[[_,0],[0,g],[-_,0],[0,-g]]:[[_,0],[_*.1,g],[-_,g*.8],[-_,-g*.8],[_*.1,-g]];for(let[t,n]of v)i.push(n,a+h*t,e+m*t)});let s=r?4:5;for(let e=0;e<o-1;e++)for(let t=0;t<s;t++){let n=e*s+t,r=e*s+(t+1)%s,i=n+s,o=r+s;a.push(n,r,i,r,o,i)}for(let e=1;e<s-1;e++)a.push(0,e+1,e),a.push((o-1)*s,(o-1)*s+e,(o-1)*s+e+1);let c=new ns;return c.setAttribute(`position`,new ho(i,3)),c.setIndex(a),(c=c.toNonIndexed()).computeVertexNormals(),e.side=2,new ac(c,e)}function x3(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new ul(r);return i.colorSpace=_t,i.anisotropy=8,i}function S3(e){e.updateMatrixWorld(!0);let t=new Map;e.traverse(e=>{if(!e.isMesh)return;let n=e.geometry.clone();n.index&&(n=n.toNonIndexed());for(let e of Object.keys(n.attributes))[`position`,`normal`,`uv`].includes(e)||n.deleteAttribute(e);if(n.attributes.uv||n.setAttribute(`uv`,new fo(new Float32Array(n.attributes.position.count*2),2)),n.applyMatrix4(e.matrixWorld),e.matrixWorld.determinant()<0){let e=n.attributes.position.array;for(let t of Object.values(n.attributes)){let n=t.itemSize,r=t.array;for(let t=0;t<e.length/9;t++)for(let e=0;e<n;e++){let i=(t*3+1)*n+e,a=(t*3+2)*n+e,o=r[i];r[i]=r[a],r[a]=o}}}t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),e.geometry.dispose()});let n=new Si;for(let[e,r]of t){let t=new ac(c3(r,!1),e);t.castShadow=!e.transparent&&!e.isMeshBasicMaterial,t.receiveShadow=!0,t.frustumCulled=!1,e.transparent&&(t.renderOrder=3),n.add(t),r.forEach(e=>e.dispose())}return n}var C3=Math.PI,w3=(e,t)=>Array.from({length:e},(n,r)=>t(r,r/(e-1||1)));function T3(e,t={}){let n=new vf({color:e,roughness:t.r??.85,metalness:t.m??0,map:t.map||null,side:2,shadowSide:0}),r=t.junta||[0,0,0,0],i=n.userData.u={uA:{value:new mr(t.e??1.3,t.s??0,t.n??.6,t.rv??.35)},uB:{value:new mr(t.suja||0,t.descasca||0,t.b??.18,+!!t.dupla)},uJ:{value:new mr(r[0],r[1],r[2],r[3]||0)}};return n.onBeforeCompile=e=>{Object.assign(e.uniforms,i,{tRuido:c4}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW,vNw;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;vNw=normalize(mat3(modelMatrix)*normal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${l4}
varying vec3 vW,vNw;uniform vec4 uA,uB,uJ;float gJ=0.,gM=0.;`).replace(`#include <map_fragment>`,`#include <map_fragment>
      if(uB.w<.5&&!gl_FrontFacing)discard;
      vec3 aN=abs(vNw);vec2 q=aN.y>.6?vW.xz:(aN.x>aN.z?vW.zy:vW.xy);gM=fb(vW*uA.x+uA.y);float fino=rd(vW*38.)*.6+rd(vW*90.)*.4;
      diffuseColor.rgb*=mix(1.,.45+1.1*gM,uA.z)*(.93+.14*fino);float fw=length(fwidth(q))*.7;vec3 pC=vec3(q.x*5.,q.y*.35,1.);float hh=0.;
      if(uJ.x>0.){vec2 u=q/uJ.xy;if(uJ.w>0.)u.x+=floor(u.y)*.37;vec2 f=abs(fract(u)-.5);vec2 b=(.5-f)*uJ.xy;float d=min(b.x,b.y);gJ=smoothstep(uJ.z+fw,uJ.z,d);hh=h13(vec3(floor(u),3.));diffuseColor.rgb*=(.84+.3*hh)*(1.-.72*gJ);}
      if(uJ.w>0.)diffuseColor.rgb*=.75+.5*fb(vec3(q.x*1.2+hh*9.,q.y*22.,hh));
      if(uB.x>0.){float sj=smoothstep(.42,.72,fb(vW*vec3(.8,.35,.8)+4.)+uB.x*.2);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.34,.28,.22),sj*uB.x);float es=smoothstep(.62,.80,fb(pC));diffuseColor.rgb*=1.-es*.55*uB.x;}
      if(uB.y>0.){float dc=smoothstep(.56,.575,fb(vW*1.1+17.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.185,.165)*(.6+.8*gM),dc);}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(gM-.5)*uA.w+gJ*.3,.05,1.);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{vec3 g=vW*24.;float n0=rd(g);vec3 dn=vec3(rd(g+vec3(.4,0,0))-n0,rd(g+vec3(0,.4,0))-n0,rd(g+vec3(0,0,.4))-n0);normal=normalize(normal-(viewMatrix*vec4(dn,0.)).xyz*uB.z);}`)},n.customProgramCacheKey=()=>`sup`,n}var E3=(e,t,n=12,r)=>x3(1024,1024,i=>{i.clearRect(0,0,1024,1024),i.save(),i.scale(2,2),i.lineWidth=n,i.lineCap=i.lineJoin=`round`,i.strokeStyle=i.fillStyle=t,r&&(i.save(),i.translate(256,256),i.scale(.8,.8),i.translate(-256,-256)),T4[e](i),r&&(i.restore(),i.lineWidth=n*.7,i.beginPath(),i.arc(256,256,236,0,7),i.stroke(),i.beginPath(),i.arc(256,256,220,0,7),i.stroke()),i.restore()}),e6=(e,t,n,r,i,a)=>{let o=[y3(r,e,n,[0,0,0],[-C3/2,0,0]),y3(i,e,t,[0,t/2,-n/2]),y3(i,e,t,[0,t/2,n/2],[0,C3,0]),y3(i,n,t,[-e/2,t/2,0],[0,C3/2,0]),y3(i,n,t,[e/2,t/2,0],[0,-C3/2,0])];return a&&o.push(y3(a,e,n,[0,t,0],[C3/2,0,0])),o},t6=(e,t,n,r)=>{let i=new fm(e,t,n,1.6);return i.position.set(...r),i},n6=(e,t,n,r,i=.7,a=.8)=>{let o=new um(e,t,0,i,a,1.5);return o.position.set(...n),o.target.position.set(...r),[o,o.target]},r6,i6=(e,t,n,r=[6,3,6])=>{let i=new ns,a=new Float32Array(e*3);for(let t=0;t<e;t++)a[t*3]=(Math.random()-.5)*r[0],a[t*3+1]=Math.random()*r[1],a[t*3+2]=(Math.random()-.5)*r[2];i.setAttribute(`position`,new fo(a,3));let o=new sl(i,new nl({map:r6||=x3(32,32,e=>{let t=e.createRadialGradient(16,16,0,16,16,16);t.addColorStop(0,`#fff`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,32,32)}),color:t,size:.012,transparent:!0,opacity:n,depthWrite:!1}));return o.userData.mover=e=>{o.rotation.y=e*.01,o.position.y=Math.sin(e*.2)*.05},o},a6=(e,t=2)=>d3(e,t),o6=(e=`#cfc6ae`)=>T3(e,{n:.3,r:.95}),s6=(e,t,n,r,i,a=4)=>q(K(W(e,.46,.33*a,.6,[0,.165*a,0],[],.01),w3(a,n=>K(W(e,.42,.29,.02,[0,.17+n*.33,.305],[],.008),W(t,.12,.02,.03,[0,.22+n*.33,.325],[],.006),W(o6(),.1,.05,.005,[0,.28+n*.33,.317],[],.002)))),[n,0,r],[0,i,0]),c6=(e,t,n,r,i)=>K(W(e,n,.05,i,[0,r,0],[],.01),[-1,1].flatMap(e=>[-1,1].map(a=>W(t,.05,r,.05,[e*(n/2-.06),r/2,a*(i/2-.06)],[],.008)))),l6=(e,t)=>K(W(e,.44,.04,.44,[0,.46,0],[],.01),W(e,.42,.2,.03,[0,.88,-.2],[],.01),[-1,1].flatMap(e=>[W(t,.035,.46,.035,[e*.19,.23,.19],[],.006),W(t,.035,.98,.035,[e*.19,.49,-.2],[],.006)])),u6=(e,t,n,r,i,a=`x`,o=.05)=>K(G(e,o,i,a,[t,n,r]),w3(Math.floor(i/1.2),s=>{let c=-i/2+.6+s*1.2;return G(e,o*1.35,.06,a,a===`x`?[t+c,n,r]:a===`y`?[t,n+c,r]:[t,n,r+c])})),d6={estudio(e){let t=T3(`#34363a`,{n:.12,b:.03,r:.9,rv:.1}),n=g3(t,[[0,0],[3.2,0],[4.2,.12],[4.9,.55],[5.3,1.3],[5.4,2.4],[5.4,5]],[0,0,0],[],72);t.userData.u.uB.value.w=1,n.receiveShadow=!0;let r=new ac(new hl(3.3,64),T3(`#34363a`,{n:.12,b:.03,r:.82,rv:.1}));return r.rotation.x=-C3/2,r.position.y=.001,r.receiveShadow=!0,e.add(n,r,n6(`#dfe6ee`,34,[0,4.6,1.5],[0,1.4,-5],1,1)[0]),{fundo:`#1c1d20`,nevoa:[`#1c1d20`,40,60]}},ordem(e){let t=T3(`#6f716f`,{junta:[1.6,1.25,.008],n:.7,suja:.5,r:.9}),n=T3(`#4a4b4b`,{junta:[2,2,.006],n:.6,r:.42,rv:.5}),r=T3(`#3b3e41`,{r:.45,m:.8,n:.5}),i=T3(`#1d1f21`,{r:.6,m:.5}),a=T3(`#4a1013`,{r:.9,n:.5}),o=T3(`#2a2b2b`,{n:.6}),s=a6(`#ffe9cc`,3.2),c=a6(`#c4161b`,2.2),l=new vf({map:E3(`ordem`,`#b9ad92`,9,1),transparent:!0,roughness:.5,metalness:.3,polygonOffset:!0,polygonOffsetFactor:-2}),u=new vf({map:E3(`ordem`,`#b9ad92`,14,1),transparent:!0,roughness:.6,metalness:.5}),d=K(W(r,2.3,3.1,.22,[0,1.55,0],[],.03),W(i,1.86,2.76,.1,[0,1.42,.1],[],.02),W(r,.03,2.76,.12,[0,1.42,.11],[],.005),[-1,1].map(e=>K(W(r,.72,.9,.05,[e*.47,2.05,.16],[],.03),W(r,.72,.9,.05,[e*.47,.85,.16],[],.03),W(r,.06,.5,.1,[e*.12,1.4,.2],[],.02))),w3(12,e=>G(r,.035,.06,`z`,[(e%2?1:-1)*1.07,.3+Math.floor(e/2)*.5,.13])),W(c,.5,.05,.04,[0,2.95,.13],[],.01)),f=e=>K(W(a,.95,2.5,.02,[e*2.5,2.05,-3.93],[],.004),y3(u,.8,.8,[e*2.5,2.4,-3.915]),W(i,1.05,.05,.06,[e*2.5,3.32,-3.92],[],.01)),p=S3(K(e6(9,4,8,n,t,o),q(d,[0,0,-3.9]),f(1),f(-1),u6(r,0,3.72,-3.6,8.8),u6(r,0,3.55,-3.42,8.8,`x`,.035),u6(r,-4.2,2,-3.6,4,`y`,.06),u6(r,-4.3,3.6,0,7.6,`z`,.07),[-1,1].map(e=>K(W(t,.5,4,.5,[e*3.7,2,-3.7],[],.02),W(t,.5,4,.5,[e*4.25,2,-.8],[],.02),W(t,.5,4,.5,[e*4.25,2,2.2],[],.02))),[-2.4,0,2.4].map(e=>K(W(i,.3,.07,1.7,[e,3.9,-1.2],[],.02),W(s,.2,.02,1.55,[e,3.86,-1.2],[],.005))),[-1,1].map(e=>w3(3,t=>q(K(W(r,.5,1.95,.5,[0,.975,0],[],.015),W(i,.44,1.82,.02,[0,.98,.255],[],.01),w3(4,e=>W(r,.26,.015,.02,[0,1.6+e*.05,.268],[],.004)),W(r,.03,.14,.04,[.16,1,.27],[],.006)),[e*4.2,0,-2.75+t*.52],[0,-e*C3/2,0]))),y3(l,3.6,3.6,[0,.006,0],[-C3/2,0,0])));return e.add(p,t6(`#ffe3c2`,16,8,[-2.4,3.3,-1.7]),t6(`#ffe3c2`,16,8,[2.4,3.3,-1.7]),t6(`#ffe9d2`,9,7,[0,3.3,-1.7]),t6(`#ff2a2a`,1.4,3,[0,2.9,-3.3])),{fundo:`#0c0d0e`,nevoa:[`#101112`,7,18]}},investigacao(e){let t=T3(`#38423a`,{junta:[.62,9,.003],n:.7,suja:.5}),n=T3(`#4a3120`,{junta:[1.7,.16,.003,1],r:.5,rv:.4}),r=T3(`#3a2416`,{n:.7,r:.5,e:4}),i=T3(`#39453d`,{r:.5,m:.6,n:.5}),a=T3(`#18191a`,{r:.5,m:.6}),o=T3(`#8a653f`,{e:14,n:.7}),s=T3(`#8a6d38`,{r:.35,m:.9}),c=a6(`#ffcf8a`,5),l=T3(`#2a2a26`),u=21,d=()=>(u=u*16807%0x7fffffff)/0x7fffffff,f=w3(6,e=>x3(200,150,(t,n,r)=>{let i=t.createLinearGradient(0,0,0,r);if(i.addColorStop(0,[`#6d6f6a`,`#4a4d50`,`#7c7264`][e%3]),i.addColorStop(1,`#141414`),t.fillStyle=i,t.fillRect(0,0,n,r),t.fillStyle=`rgba(8,8,8,.85)`,e%2)t.beginPath(),t.arc(100,62,26,0,7),t.fill(),t.beginPath(),t.ellipse(100,150,52,58,0,C3,0),t.fill();else for(let e=0;e<6;e++)t.fillRect(e*36,60+d()*40,26,100);e===4&&(t.strokeStyle=`#a01418`,t.lineWidth=7,t.beginPath(),t.arc(100,70,46,0,7),t.stroke())})).map(e=>new vf({map:e,roughness:.4})),p=new vf({map:x3(256,340,(e,t,n)=>{e.fillStyle=`#d4cab0`,e.fillRect(0,0,t,n),e.fillStyle=`#2b2620`,e.font=`700 20px Georgia`,e.fillText(`ORDO REALITAS`,24,40);for(let t=0;t<15;t++)e.fillRect(24,64+t*16,120+d()*90,t%5==2?11:4)}),roughness:.9}),m=T3(`#8e1014`,{r:.8}),h=new vf({roughness:.9,map:x3(512,400,(e,t,n)=>{e.fillStyle=`#b9ae8e`,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(60,70,60,.6)`;for(let r=0;r<26;r++){e.lineWidth=1+d()*4,e.beginPath(),e.moveTo(d()*t,d()*n);for(let r=0;r<4;r++)e.lineTo(d()*t,d()*n);e.stroke()}e.strokeStyle=`#a01418`,e.lineWidth=6,e.beginPath(),e.arc(310,170,44,0,7),e.stroke()})}),g=[],_=K(W(r,3.5,1.95,.06,[0,0,0],[],.015),W(o,3.36,1.81,.02,[0,0,.03],[],.004),y3(h,1.15,.86,[.15,.12,.045],[0,0,.02]),w3(17,e=>{let t=-1.5+e%6*.6+(d()-.5)*.16,n=.6-Math.floor(e/6)*.56+(d()-.5)*.14;if(Math.abs(t-.15)<.62&&Math.abs(n-.12)<.5)return null;let r=e%3;return g.push([t,n+.1]),K(y3(r?f[e%6]:p,r?.34:.27,r?.26:.36,[t,n,.048+e*6e-4],[0,0,(d()-.5)*.24]),m3(m,.014,[t,n+.1,.06]))}),[[.3,.16],[-.1,.3]].map(e=>(g.push(e),m3(m,.016,[e[0],e[1],.06])))),v=w3(13,e=>{let t=g[e%g.length],n=g[(e*5+3)%g.length];return v3(m,[[t[0],t[1],.066],[(t[0]+n[0])/2,(t[1]+n[1])/2-.02,.07],[n[0],n[1],.066]],.0035,!1,6)}),y=K(G(s,.09,.02,`y`,[0,.01,0]),G(s,.012,.34,`y`,[0,.18,0]),q(G(T3(`#1f4a36`,{r:.25,n:.2}),.07,.3,`x`,[0,0,0]),[0,.36,.03]),G(c,.03,.24,`x`,[0,.325,.03])),b=(e,t,n,r)=>q(K(W(T3(`#8a6f4c`,{n:.5}),.42,.28,.32,[0,.14,0],[],.01),W(T3(`#7b6243`),.44,.07,.34,[0,.29,0],[],.008),y3(o6(),.16,.1,[0,.15,.162])),[e,t,n],[0,r,0]),x=S3(K(e6(8,3.3,7,n,t,l),e6(7.98,.5,6.98,null,r).slice(1),q(K(_,v),[0,1.75,-3.44]),q(K(c6(r,r,1.9,.76,.85),W(r,.5,.6,.75,[.65,.42,0],[],.01),q(y,[-.6,.785,-.15]),w3(7,e=>q(W(T3([`#a98a55`,`#93784a`,`#b49763`][e%3],{n:.4}),.26,.012,.34),[.25+e%3*.03,.795+e*.013,.02],[0,d()*.5,0])),y3(p,.24,.32,[-.15,.789,.15],[-C3/2,0,.2]),G(T3(`#c9c3b4`,{r:.4}),.04,.09,`y`,[.72,.83,.2]),W(a,.3,.1,.2,[.62,.84,-.2],[.1,.4,0],.02)),[-2.35,0,-2.45],[0,.35,0]),q(l6(r,r),[-2.55,0,-1.55],[0,2.7,0]),s6(i,s,2.3,-3.1,0),s6(i,s,2.78,-3.1,0),s6(i,s,3.26,-3.1,0,3),b(3.25,1,-3.1,.1),b(2.4,1.33,-3.1,-.15),b(3.3,0,-2.2,.5),b(3.4,.33,-2.25,.3),b(-3.5,0,-1.2,.2),[0,1,2].map(e=>q(K(W(r,.9,.04,.28,[0,.5+e*.45,0],[],.008),w3(15,t=>W(T3([`#4a1416`,`#2a3630`,`#3a2a1a`,`#22262c`][t%4],{n:.4}),.045,.24+d()*.08,.2,[-.38+t*.054,.66+e*.45,0],[],.004))),[-3.8,0,1],[0,C3/2,0])),G(a,.006,.5,`y`,[0,3.05,-1.3]),g3(T3(`#26302b`,{r:.4,m:.5,dupla:1}),[[.03,.16],[.05,.14],[.2,.03],[.23,0]],[0,2.72,-1.3]),m3(c,.045,[0,2.75,-1.3])));return e.add(x,t6(`#ffbe73`,11,8,[0,2.2,-1.5]),t6(`#ffc27d`,1.4,2.6,[-2.9,1.2,-2.4]),i6(160,`#ffdca8`,.35)),{fundo:`#0d0c0a`,nevoa:[`#14110d`,7,17],poeira:1}},laboratorio(e){let t=T3(`#b4bbb8`,{junta:[.3,.3,.004],n:.25,suja:.35,r:.3,rv:.2,b:.03}),n=T3(`#7d8583`,{junta:[.6,.6,.003],n:.35,r:.3,rv:.4,b:.03}),r=T3(`#9aa0a2`,{r:.32,m:.9,n:.35,b:.03}),i=T3(`#25292b`,{r:.5,m:.5}),a=T3(`#8b9190`,{junta:[1.2,.6,.006],n:.3}),o=a6(`#e8f4ff`,3.4),s=f3(`#9fc0bd`,.16),c=a6(`#a80f16`,1.1),l=a6(`#5fa877`,1.4),u=T3(`#4a0d10`,{r:.3,n:.6}),d=e=>new ms({map:x3(320,200,(t,n,r)=>{t.fillStyle=`#07100c`,t.fillRect(0,0,n,r),t.strokeStyle=`#7fc597`,t.lineWidth=3,t.beginPath();for(let r=0;r<n;r+=4)t.lineTo(r,100+Math.sin(r*.09+e)*20*(r%80<20?2.6:.4));t.stroke(),t.fillStyle=`#7fc597`,t.font=`16px Courier New`,t.fillText([`MEMBRANA 47%`,`AMOSTRA 03`,`CONTENÇÃO`][e%3],14,26);for(let e=0;e<6;e++)t.fillRect(14+e*50,186-e*37%40,28,e*37%40)})}),f=K(G(r,.55,.35,`y`,[0,.175,0],.52),G(r,.52,.3,`y`,[0,2.35,0],.55),G(s,.46,1.9,`y`,[0,1.25,0],.46,36),G(c,.035,1.8,`y`,[0,1.25,-.3]),w3(5,e=>h3(r,.475,.014,[0,.5+e*.4,0],[C3/2,0,0])),m3(u,.17,[0,1.35,0],[1,1.5,.9]),w3(9,e=>v3(u,[[0,1.25,0],[Math.cos(e*.7)*.16,1-e*.02,Math.sin(e*.7)*.16],[Math.cos(e*.7+.8)*.22,.6+e%3*.1,Math.sin(e*.7+.8)*.22]],.013,!1,14)),w3(3,e=>v3(i,[[Math.cos(e)*.4,2.5,Math.sin(e)*.4],[Math.cos(e)*.7,2.9,Math.sin(e)*.5],[Math.cos(e)*.9,3.3,-.3]],.035))),p=e=>K(W(r,e,.04,.7,[0,.9,0],[],.008),W(i,e-.08,.74,.6,[0,.48,0],[],.01),w3(Math.round(e/.6),t=>K(W(r,.54,.68,.02,[-e/2+.32+t*.6,.48,.31],[],.008),W(i,.2,.02,.03,[-e/2+.32+t*.6,.74,.33],[],.004)))),m=(e,t,n,r=.16)=>K(G(s,.045,r,`y`,[e,.92+r/2,t]),G(a6(n,.7),.036,r*.6,`y`,[e,.93+r*.3,t])),h=(e,t,n,r=0)=>q(K(W(i,.52,.36,.04,[0,.3,0],[],.015),y3(d(n),.48,.31,[0,.3,.022]),W(i,.05,.2,.05,[0,.08,-.02]),W(i,.22,.02,.16,[0,.01,0])),[e,.92,t],[0,r,0]),g=new vf({roughness:.5,map:x3(512,320,(e,t,n)=>{e.fillStyle=`#c9c4b4`,e.fillRect(0,0,t,n),e.fillStyle=`#7d1417`,e.fillRect(0,0,t,92),e.fillStyle=`#eee7d8`,e.font=`700 52px Arial Narrow, Arial`,e.textAlign=`center`,e.fillText(`ÁREA DE CONTENÇÃO`,t/2,64),e.fillStyle=`#1d1b18`,e.font=`30px Arial Narrow, Arial`,e.fillText(`Exposição paranormal ativa`,t/2,156),e.fillText(`Uso obrigatório de proteção`,t/2,204),e.save(),e.translate(t/2-38,222),e.scale(.15,.15),e.lineWidth=22,e.strokeStyle=e.fillStyle=`#1d1b18`,T4.ordem(e),e.restore()})}),_=S3(K(e6(9,3.4,8,n,t,a),q(f,[-2.4,0,-2.9]),q(f.clone(),[2.5,0,-2.9]),q(K(p(2.4),h(-.8,-.1,0,.15),h(-.2,-.12,1,-.05),m(.35,.1,`#a80f16`),m(.5,-.05,`#4c7f8a`,.22),m(.65,.12,`#b8892f`,.12),W(r,.3,.2,.24,[1,1.02,0],[],.02)),[0,0,-3.55]),q(p(3),[4.1,0,0],[0,-C3/2,0]),q(h(0,0,2),[4.1,0,.4],[0,-C3/2,0]),q(K(w3(8,e=>m(-.9+e*.22,0,[`#a80f16`,`#4c7f8a`,`#6a3a8a`,`#b8892f`][e%4],.12+e%3*.05))),[4.1,0,-.6],[0,-C3/2,0]),y3(g,.95,.6,[0,2.45,-3.97]),[-2.2,0,2.2].map(e=>K(W(r,.34,.05,1.8,[e,3.37,-.8],[],.01),W(o,.28,.02,1.7,[e,3.34,-.8],[],.005))),u6(r,0,3.15,-3.85,8.8,`x`,.05),u6(r,0,3,-3.88,8.8,`x`,.03),q(K(W(r,.7,.04,1.95,[0,.85,0],[],.02),W(i,.6,.07,1.8,[0,.9,0],[],.03),[-1,1].flatMap(e=>[-1,1].map(t=>G(r,.02,.8,`y`,[e*.3,.42,t*.85])))),[-3.7,0,.2]),m3(l,.02,[.95,1.14,-3.42])));return e.add(_,t6(`#e6f2ff`,6,8,[-2.2,3.1,-.8]),t6(`#e6f2ff`,6,8,[2.2,3.1,-.8]),t6(`#ff2f2f`,1.6,2.4,[-2.4,1.3,-2.2]),t6(`#ff2f2f`,1.6,2.4,[2.5,1.3,-2.2])),{fundo:`#15191a`,nevoa:[`#1b2122`,8,20]}},abandonado(e){let t=T3(`#5d6156`,{suja:1,descasca:1,n:.7}),n=T3(`#2f241b`,{junta:[1.4,.17,.006,1],suja:.8,r:.85}),r=T3(`#2c1f15`,{e:4,n:.8,suja:.6}),i=T3(`#4b4843`,{n:.8,suja:.6}),a=T3(`#2c2a26`,{suja:1,descasca:1}),o=T3(`#3a2219`,{r:.9,m:.4,n:.9}),s=T3(`#46433a`,{n:.8,dupla:1,suja:.8}),c=a6(`#8fb0d8`,.9),l=5,u=()=>(l=l*16807%0x7fffffff)/0x7fffffff,d=new vf({map:E3(`sangue`,`#4e0709`,20,1),transparent:!0,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-2}),f=new vf({transparent:!0,roughness:.9,map:x3(512,256,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle=`rgba(20,14,12,.85)`,e.font=`italic 700 58px Georgia`,e.fillText(`ele ainda`,60,100),e.fillText(`está aqui`,130,180),e.strokeStyle=`rgba(20,14,12,.7)`,e.lineWidth=5;for(let t=0;t<9;t++)e.beginPath(),e.moveTo(20+t*12,200),e.lineTo(24+t*12,246),e.stroke()})}),p=K(y3(c,1.25,1.5,[0,0,-.06]),[-1,1].map(e=>W(r,.1,1.7,.14,[e*.66,0,0],[],.01)),[-1,1].map(e=>W(r,1.42,.1,.14,[0,e*.8,0],[],.01)),W(r,.05,1.6,.06,[0,0,0]),W(r,1.3,.05,.06,[0,.1,0]),[[.5,.35,.2],[-.2,-.3,-.15],[.1,-.62,.06]].map(([e,t,n])=>W(r,1.7,.17,.03,[e*.2,t,.1],[0,0,n],.006))),m=S3(K(e6(7.5,3.2,7,n,t,a),q(p,[-1.9,1.75,-3.44]),y3(d,1.5,1.5,[1.35,1.75,-3.485]),y3(f,1.5,.75,[-3.74,1.6,-1],[0,C3/2,0]),q(l6(r,r),[2.4,.2,-1.7],[1.45,.5,.3]),q(c6(r,r,1.3,.7,.7),[2.6,0,-2.75],[0,-.2,0]),q(l6(o,o),[-2.7,0,-2.2],[0,.8,0]),w3(46,e=>q(W(e%3?i:r,.05+u()*.22,.03+u()*.1,.05+u()*.2,[0,0,0],[],.008),[(u()-.5)*6.8,.03,-3.3+u()*u()*4.5],[u()*.5,u()*3,u()*.5])).filter((e,t)=>t!==0),w3(5,e=>q(W(r,.14,2.2-e*.2,.04),[3.3-e*.15,.9,-3+e*.16],[-.5,0,.1*e])),w3(3,e=>v3(o,[[-1+e*.4,3.2,-1.5],[-.9+e*.35,2.5-e*.2,-1.45],[-.95+e*.4,2.2-e*.3,-1.5]],.008)),y3(o6(`#8f866c`),.22,.3,[-1.2,.008,-1.6],[-C3/2,0,.6]),y3(o6(`#8f866c`),.22,.3,[1.5,.008,-1.3],[-C3/2,0,1.6]),q(y3(s,1,2,[0,0,0]),[-2.95,1.65,-3.36],[0,.1,.04]),W(o,.9,.5,.2,[3.5,.3,.4],[0,C3/2,0],.04),w3(7,e=>G(o,.05,.5,`y`,[3.5,.3,.06+e*.11]))));return e.add(m,...n6(`#8fb4e6`,60,[-2.6,2.6,-5.2],[-.3,0,.6],.5,.5),t6(`#8fb0dc`,7,7,[-1.6,2.3,-2.2]),t6(`#d0904a`,4,5,[2.3,1,-2]),i6(260,`#b9c8dd`,.4)),{fundo:`#07090b`,nevoa:[`#0c1013`,4.5,13]}},paranormal(e,t){let n=t.elemento&&T4[t.elemento]&&t.elemento!==`ordem`?t.elemento:`sangue`,r={sangue:[`#1a0406`,`#c4141b`,`#2a0d0e`,`#3a1213`],morte:[`#0c0d0e`,`#9a9d9f`,`#1b1c1d`,`#232425`],conhecimento:[`#120d04`,`#e0a030`,`#2a2114`,`#3a2c18`],energia:[`#0c0616`,`#9a3dff`,`#1a1226`,`#241a36`],medo:[`#c9ccd2`,`#101114`,`#a4a7ad`,`#b6b9bf`]}[n],i=n===`medo`,a=T3(r[2],{n:.9,r:.85,e:2.4,b:.3}),o=T3(r[3],{n:.8,r:.4,rv:.6,e:1.2}),s=a6(r[1],i?.3:n===`morte`?.35:1.7),c=77,l=()=>(c=c*16807%0x7fffffff)/0x7fffffff,u=()=>{let e=new tf(1,1),t=e.attributes.position,n=new Map;for(let e=0;e<t.count;e++){let r=[t.getX(e),t.getY(e),t.getZ(e)].map(e=>e.toFixed(2)).join();n.has(r)||n.set(r,.72+l()*.5);let i=n.get(r);t.setXYZ(e,t.getX(e)*i,t.getY(e)*i,t.getZ(e)*i)}return e.computeVertexNormals(),new ac(e,a)},d=new ms({map:E3(n,r[1],9,1),transparent:!0,opacity:i?.85:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});i||d.color.multiplyScalar(n===`morte`?.5:1.5);let f=new ac(new hl(7,72),o);f.rotation.x=-C3/2,f.receiveShadow=!0;let p=y3(d,4.4,4.4,[0,.006,0],[-C3/2,0,0]),m=y3(d.clone(),4.6,4.6,[0,2.6,-5.4]);m.material.opacity=i?.5:.34;let h=w3(26,e=>{let t=u(),n=l()*6.28,r=2.9+l()*3.2,i=.08+l()**2*.5;return t.scale.set(i,i*(.7+l()),i),t.position.set(Math.cos(n)*r,.3+l()*3.6,Math.sin(n)*r),t.userData={y:t.position.y,v:.2+l()*.4,f:l()*6},t.castShadow=!1,t}),g=S3(K(w3(9,e=>{let t=-C3*.95+e/8*C3*.9,n=4.4+l()*.5,r=2+l()*2.6;return q(K(W(a,.5+l()*.3,r,.34,[0,r/2-.1,0],[],.05),w3(5,e=>W(s,.035+l()*.14,.02,.02,[(l()-.5)*.2,r*(.25+e*.14),.18],[0,0,l()*2],.004))),[Math.cos(t)*n,0,Math.sin(t)*n],[(l()-.5)*.16,-t+C3/2+C3,(l()-.5)*.16])}),w3(34,e=>{let t=u(),n=l()*6.28,r=2.6+l()*3.4,i=.05+l()*.18;return t.scale.setScalar(i),t.position.set(Math.cos(n)*r,i*.3,Math.sin(n)*r),t})));return e.add(f,p,m,g,...h,t6(r[1],i?0:n===`morte`?1.2:7,7,[0,.5,-2.6]),t6(r[1],i?0:n===`morte`?.6:3,6,[2.6,1.2,1]),i6(260,r[1],.55)),{fundo:r[0],nevoa:[r[0],i?3.5:4,i?10:13],animar:e=>{for(let t of h)t.position.y=t.userData.y+Math.sin(e*t.userData.v+t.userData.f)*.09,t.rotation.y=e*t.userData.v*.2+t.userData.f;m.rotation.z=e*.02}}},escuro(e){let t=new ac(new hl(8,64),T3(`#111214`,{r:.32,rv:.5,n:.7,e:.8}));return t.rotation.x=-C3/2,t.receiveShadow=!0,e.add(t,...n6(`#8fa6c0`,26,[-1.6,3.6,-4],[0,0,-.6],.5,1),i6(140,`#c9d2dc`,.3)),{fundo:`#050506`,nevoa:[`#050506`,3.6,9]}}},f6={estudio:{nome:`Estúdio neutro`,luz:`estudio`},ordem:{nome:`Instalação da Ordem`,luz:`arquivo`},investigacao:{nome:`Sala de investigação`,luz:`arquivo`},laboratorio:{nome:`Laboratório`,luz:`laboratorio`},abandonado:{nome:`Ambiente abandonado`,luz:`luar`},paranormal:{nome:`Influência paranormal`,luz:`ritual`},escuro:{nome:`Escuridão`,luz:`dramatica`}},p6={estudio:{nome:`Estúdio`,ceu:`#8e98a3`,chao:`#2a2522`,amb:.4,vinheta:.4,luzes:[{cor:`#fff1e2`,i:2.15,p:[2.2,3.4,3.2],sombra:3},{cor:`#9fb7cf`,i:1,p:[-3.2,2,2.2]},{cor:`#dfe9f5`,i:2,p:[-1.8,3,-3]},{cor:`#c7d3e0`,i:1.4,p:[2.4,2.4,-2.8]}],envI:.6},arquivo:{nome:`Arquivo`,ceu:`#75685a`,chao:`#1e1712`,amb:.35,vinheta:.55,luzes:[{cor:`#ffe9d2`,i:2.6,p:[1.8,3.3,2.7],sombra:4},{cor:`#8ea2b4`,i:.95,p:[-3.2,1.8,2.2]},{cor:`#ffc98c`,i:2,p:[-1.6,2.8,-2.6]}],envI:.5,env:{base:`#0e0b08`,paineis:[{p:[4,4,4],t:[3,3],cor:`#ffeedd`,i:4},{p:[-5,2,-3],t:[1,4],cor:`#ffc080`,i:3}]}},laboratorio:{nome:`Laboratório`,ceu:`#c4d2d8`,chao:`#4a5254`,amb:.6,vinheta:.35,luzes:[{cor:`#eef6ff`,i:2.2,p:[1.4,3.8,2.8],sombra:5},{cor:`#cfe2ee`,i:1.2,p:[-3,2.6,2.4]},{cor:`#ff5a52`,i:.9,p:[-2.4,1.5,-2.6]},{cor:`#dcecf7`,i:1.6,p:[2.2,3,-2.6]}],envI:.75,env:{base:`#1a2022`,paineis:[{p:[0,6,2],t:[6,4],cor:`#eef6ff`,i:3},{p:[4,4,4],t:[3,3],cor:`#fff`,i:5},{p:[-5,2,-3],t:[1,5],cor:`#9db4c8`,i:4}]}},dramatica:{nome:`Dramática`,ceu:`#2a2d33`,chao:`#0a0a0b`,amb:.28,vinheta:.75,luzes:[{cor:`#ffe6cc`,i:3.4,p:[3.1,2.7,1.2],sombra:2},{cor:`#6f8fb4`,i:2.2,p:[-2.6,2.4,-2.4]}],envI:.2},interrogatorio:{nome:`Interrogatório`,ceu:`#3a3832`,chao:`#0c0b0a`,amb:.14,vinheta:.8,luzes:[{cor:`#fff0d4`,i:4.6,p:[.25,4.4,.75],ang:.42,pen:.5,sombra:2},{cor:`#8fa3b5`,i:.7,p:[-2.6,1.4,2.4]},{cor:`#c9d4de`,i:1,p:[1.6,2.4,-3]}],envI:.2},luar:{nome:`Luar`,ceu:`#3d5068`,chao:`#12100d`,amb:.5,vinheta:.65,luzes:[{cor:`#a9c6ef`,i:2.6,p:[-2.6,3.3,2],sombra:4},{cor:`#8fb4e6`,i:3,p:[-1.6,2.8,-3]},{cor:`#d9a877`,i:1.3,p:[3,1.2,1.6]}],envI:.4,env:{base:`#070b10`,paineis:[{p:[-4,4,3],t:[3,3],cor:`#9fc0ee`,i:4},{p:[-4,3,-4],t:[2,4],cor:`#8fb4e6`,i:4}]}},alarme:{nome:`Alarme`,ceu:`#4a1a1a`,chao:`#120606`,amb:.2,vinheta:.7,luzes:[{cor:`#ff3a30`,i:3.4,p:[2.6,2.8,2.2],sombra:3},{cor:`#b9c9d6`,i:1.3,p:[-2.8,2.4,2.4]},{cor:`#ff2a22`,i:3.2,p:[-1.8,2.8,-2.6]}],envI:.3,env:{base:`#120404`,paineis:[{p:[4,3,3],t:[3,3],cor:`#ff4a3a`,i:3},{p:[-5,2,3],t:[1,4],cor:`#c4d2dc`,i:3}]}},ritual:{nome:`Ritual`,ceu:`#2c2428`,chao:`#3a1512`,amb:.25,vinheta:.65,luzes:[{cor:`#ffd2a8`,i:2.2,p:[1.9,2.7,2.6],sombra:3},{cor:`#ff5a3a`,i:1.5,p:[-1.4,.25,2],ty:1.2,ang:.9},{cor:`#ff3a34`,i:2.4,p:[-2.2,2,-2.6]},{cor:`#b9c6d6`,i:1.4,p:[2.4,2.8,-2.6]}],envI:.35}};function m6(e){if(e.userData.rec)return;e.userData.rec=1;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRec;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vRec=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRec;`).replace(`void main() {`,`void main() {
if(vRec.y>.03&&dot(vRec.xz,normalize(cameraPosition.xz))>1.15)discard;`)},e.customProgramCacheKey=()=>`rec`+(n?n():``)}function h6(e,t,n){let r=(d6[e]||d6.estudio)(t,n);t.traverse(t=>{t.isMesh&&(t.receiveShadow=!0,t.castShadow=!1,[].concat(t.material).some(e=>e.transparent)||(t.renderOrder=1),e!==`estudio`&&(Array.isArray(t.material)?t.material:[t.material]).forEach(m6))});let i=[];t.traverse(e=>{e.userData.mover&&i.push(e.userData.mover)});let a=r.animar;return r.animar=(e,t)=>{a?.(e,t),i.forEach(t=>t(e))},r}var g6={corpo:[`Corpo inteiro`,.5,1],busto:[`Meio corpo`,.73,.5],rosto:[`Rosto`,.925,.19],maos:[`Cintura e mãos`,.52,.42],pes:[`Pernas e calçado`,.16,.42]},_6={uniforms:{tDiffuse:{value:null},uT:{value:0},uV:{value:.5},uG:{value:.035},uAb:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;uniform float uT,uV,uG,uAb;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 d=v-.5;float r=dot(d,d);vec4 c=texture2D(tDiffuse,v);if(uAb>0.){float s=step(.985,h(vec2(floor(v.y*70.),floor(uT*9.))))*.012*uAb;c.r=texture2D(tDiffuse,v+d*r*.03*uAb+vec2(s,0.)).r;c.b=texture2D(tDiffuse,v-d*r*.03*uAb-vec2(s,0.)).b;}c.rgb*=1.-uV*smoothstep(.12,.62,r*1.35);c.rgb+=(h(v*917.+fract(uT))-.5)*uG*(1.-c.rgb*.6);gl_FragColor=c;}`},v6={alta:{px:[1,2],am:4,ao:1,so:2048,br:1},media:{px:[.88,1.3],am:4,ao:1,so:1024,br:.5},leve:{px:[.75,1],am:2,ao:0,so:1024,br:.5}},y6=class{constructor(e){this.tela=e;let t=this.r=new yy({canvas:e,antialias:!1,alpha:!0,powerPreference:`high-performance`});t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,this.ativo=!0,this.nq=0,t.shadowMap.type=1,t.toneMapping=4,t.toneMappingExposure=1,t.setClearColor(0,0),this.cena=new ia,this.cam=new cm(28,1,.05,60),this.cam.position.set(.7,1.35,5),this.ctl=new r2(this.cam,e),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.08,minDistance:.45,maxDistance:9,maxPolarAngle:Math.PI*.56,minPolarAngle:.25,zoomSpeed:.8,rotateSpeed:.75,panSpeed:.6}),this.alvo=new z(0,.9,0),this.ctl.target.copy(this.alvo),this.palcoG=new Si,this.luzG=new Si,this.cena.add(this.palcoG,this.luzG),this.pmrem=new hg(t),this.altura=1.75,this.desloc=0,this.giro=0,this.qual=`alta`,this.temAO=!0;let n=new gr(4,4,{type:b,samples:4,depthTexture:new dl(4,4,v)});this.comp=new w2(t,n);{let e=this.comp.renderTarget1;e.samples=0,e.depthTexture.dispose(),e.depthTexture=null,e.depthBuffer=!1}this.comp.addPass(new T2(this.cena,this.cam)),this.ao=new t4(this.cam),this.comp.addPass(this.ao),this.bloom=new r4(new R(4,4),.42,.5,1.7);{let e=this.bloom.materialHighPassFilter;e.fragmentShader=e.fragmentShader.replace(`float v = luminance`,`texel.rgb *= min( 1.0, 6.0 / max( max( texel.r, max( texel.g, texel.b ) ), 1e-4 ) ); float v = luminance`)}{let e=this.bloom.setSize.bind(this.bloom);this.bloom.setSize=(t,n)=>{let r=v6[this.qual].br;e(Math.max(32,t*r),Math.max(32,n*r))}}this.comp.addPass(this.bloom),this.comp.addPass(new a4),this.fim=new x2(_6),this.comp.addPass(this.fim),this.quadros=[]}qualidade(e,t){if(e===this.qual)return;this.qual=e;let n=v6[e],r=this.comp.renderTarget2;r.samples!==n.am&&(r.samples=n.am,r.dispose()),t||(this.luzG.traverse(e=>{e.castShadow&&e.shadow.mapSize.x!==n.so&&(e.shadow.mapSize.set(n.so,n.so),e.shadow.map?.dispose(),e.shadow.map=null)}),this.w&&this.redimensionar(this.w,this.h))}renderizar(e){let t=this.comp;t.writeBuffer=t.renderTarget1,t.readBuffer=t.renderTarget2,this.ao.enabled=!!v6[this.qual].ao,t.render(e)}redimensionar(e,t){if(!e||!t)return;this.w=e,this.h=t;let n=devicePixelRatio||1,r=v6[this.qual].px,i=n>1.4?Math.min(n,r[1]):n*r[0];this.r.setPixelRatio(i),this.r.setSize(e,t,!1),this.comp.setPixelRatio(1),this.comp.setSize(Math.floor(e*i),Math.floor(t*i)),this.cam.aspect=e/t,this.aplicarDesloc()}aplicarDesloc(e=this.deslocX||0,t=this.deslocY||0){this.deslocX=e,this.deslocY=t,e||t?this.cam.setViewOffset(this.w,this.h,e,t,this.w,this.h):this.cam.clearViewOffset(),this.cam.updateProjectionMatrix()}enquadrar(e,t=this.w,n=this.h,r,i){let[,a,o]=g6[e],s=this.altura,c=s*a,l=Math.max(.24,s*o*1.16),u=e===`corpo`?1.05:l*.8,d=this.cam.fov*Math.PI/180,f=e=>2*e*Math.tan(d/2),p=Math.max(l/f(1)*(this.h/n),u/(f(1)*this.cam.aspect)*(this.w/t))+(e===`rosto`?.12:0),m=this.cam.position.clone().sub(this.ctl.target),h=i??Math.atan2(m.x,m.z),g=e===`rosto`?.03:.06;this.voo={t:new z(0,c,0),p:new z(Math.sin(h)*Math.cos(g)*p,c+Math.sin(g)*p,Math.cos(h)*Math.cos(g)*p)},this.enq=e,r&&(this.ctl.target.copy(this.voo.t),this.cam.position.copy(this.voo.p),this.voo=null,this.ctl.update())}vista(e){let t=this.cam.position.clone().sub(this.ctl.target),n=Math.hypot(t.x,t.z);this.voo={t:this.ctl.target.clone(),p:new z(Math.sin(e)*n+this.ctl.target.x,this.cam.position.y,Math.cos(e)*n+this.ctl.target.z),orb:1,a:e,r:n,y:this.cam.position.y}}zoom(e){let t=this.cam.position.clone().sub(this.ctl.target).multiplyScalar(e),n=Sn.clamp(t.length(),.45,9);this.voo={t:this.ctl.target.clone(),p:this.ctl.target.clone().add(t.setLength(n))}}montar(e){let t=e.id+`|`+(e.elemento||``);t!==this.chCena&&(this.chCena=t,this.palcoG.traverse(e=>{e.geometry?.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>{e.map?.dispose(),e.dispose()})}),this.palcoG.clear(),this.cen=h6(e.id,this.palcoG,e)),this.iluminar(e)}async montarSuave(e){let t=e.id+`|`+(e.elemento||``);if(t===this.chCena)return this.espera=null,this.iluminar(e);let n=this.espera={},r=new Si,i=h6(e.id,r,e);this.palcoG.visible=!1,this.cena.add(r),this.equilibrar(),this.r.setRenderTarget(this.comp.renderTarget1);let a=this.r.compileAsync(this.cena,this.cam);if(this.r.setRenderTarget(null),this.cena.remove(r),this.palcoG.visible=!0,this.equilibrar(),await Promise.race([a.catch(()=>0),new Promise(e=>setTimeout(e,15e3))]),this.espera!==n)return this.descartar(r);this.descartar(this.palcoG),this.cena.remove(this.palcoG),this.palcoG=r,this.cena.add(r),this.cen=i,this.chCena=t,this.iluminar(e)}descartar(e){e.traverse(e=>{e.geometry?.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>{e.map?.dispose(),e.dispose()})}),e.clear()}equilibrar(){this.extras||=[];for(let e of this.extras)e.removeFromParent();this.extras.length=0;let e=0,t=0;this.cena.traverseVisible(n=>{n.isSpotLight?e++:n.isPointLight&&t++});let n=(e,t)=>(e<=t[0]?t[0]:e<=t[1]?t[1]:e)-e;this.cofre||={s:Array.from({length:8},()=>new um(0,0)),p:Array.from({length:8},()=>new fm(0,0))};let r=e=>{this.cena.add(e),this.extras.push(e)};for(let t=n(e,[5,7]);t>0;t--)r(this.cofre.s[t]);for(let e=n(t,[4,7]);e>0;e--)r(this.cofre.p[e])}iluminar(e){this.r.shadowMap.needsUpdate=!0;let t=p6[e.luz]||p6.estudio,n=e.intensidade??1;this.luzG.traverse(e=>{e.shadow?.map?.dispose(),e.dispose?.()}),this.luzG.clear(),this.luzG.rotation.y=e.giroLuz||0;let r=e.luz===`ritual`&&{morte:[`#c9ccd0`,`#aab0b8`],conhecimento:[`#ffb340`,`#ffc561`],energia:[`#9a4dff`,`#5fb7ff`],medo:[`#f2f4f8`,`#dfe5ee`]}[e.elemento],i=0;for(let e of t.luzes){let t=r&&/^#ff[35]/.test(e.cor)?{...e,cor:r[i++%2]}:e,a=new um(t.cor,t.i*n*10,0,t.ang||.6,t.pen??.7,1.6);if(a.position.set(...t.p),a.target.position.set(0,t.ty??1.05,0),t.sombra){a.castShadow=!0;{let e=v6[this.qual].so;a.shadow.mapSize.set(e,e)}a.shadow.camera.near=.8,a.shadow.camera.far=12,a.shadow.bias=-25e-5,a.shadow.normalBias=.012,a.shadow.radius=t.sombra}this.luzG.add(a,a.target)}let a=new Cp(t.ceu,t.chao,(t.amb??.3)*n);this.luzG.add(a),this.ambiente(t,n),this.r.toneMappingExposure=t.exp??1,this.bloom.strength=t.bloom??.35,this.cena.fog=this.cen?.nevoa?new ra(this.cen.nevoa[0],this.cen.nevoa[1],this.cen.nevoa[2]):null,this.fim.uniforms.uAb.value=e.distorcao||0,this.cena.background=this.cen?.fundo?new B(this.cen.fundo):new B(`#0b0c0d`),this.fim.uniforms.uV.value=t.vinheta??.55,this.cen?.luz?.(t,n),this.equilibrar()}ambiente(e,t){let n=e.nome+t;if(n===this.chAmb)return;this.chAmb=n;let r=new ia,i=new ac(new af(10,24,12),new ms({color:new B(e.env?.base||`#0c0d0f`),side:1}));r.add(i);for(let t of e.env?.paineis||[{p:[4,4,4],t:[3,3],cor:`#fff`,i:5},{p:[-5,2,-3],t:[1,5],cor:`#9db4c8`,i:4}]){let e=new ac(new rf(...t.t),new ms({color:new B(t.cor).multiplyScalar(t.i),side:2}));e.position.set(...t.p),e.lookAt(0,1,0),r.add(e)}this.envRT?.dispose(),this.envRT=this.pmrem.fromScene(r,.03),this.cena.environment=this.envRT.texture,this.cena.environmentIntensity=(e.envI??.6)*t,r.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})}quadro(e){if(this.t=(this.t||0)+e,this.voo){let t=1-Math.exp(-e*6);if(this.voo.orb){let e=this.cam.position.clone().sub(this.ctl.target),n=Math.atan2(e.x,e.z),r=this.voo.a-n;r=Math.atan2(Math.sin(r),Math.cos(r)),n+=r*t,this.cam.position.set(Math.sin(n)*this.voo.r+this.ctl.target.x,this.voo.y,Math.cos(n)*this.voo.r+this.ctl.target.z),Math.abs(r)<.002&&(this.voo=null)}else this.ctl.target.lerp(this.voo.t,t),this.cam.position.lerp(this.voo.p,t),this.cam.position.distanceTo(this.voo.p)<.002&&(this.voo=null)}this.ctl.autoRotate=this.giro!==0,this.ctl.autoRotateSpeed=this.giro,this.ctl.update(e),this.cen?.animar?.(this.t,e),this.fim.uniforms.uT.value=this.t%100,(!e||this.ativo||this.nq++%3==0)&&(this.r.shadowMap.needsUpdate=!0),this.renderizar(e)}desenhar(e,t,n,r){let i=this.qual;this.qualidade(`alta`,!0),this.r.shadowMap.needsUpdate=!0;let a=this.r.getPixelRatio(),o=this.comp.passes[0].camera;this.r.setPixelRatio(1),this.r.setSize(t,n,!1),this.comp.setPixelRatio(1),this.comp.setSize(t,n),this.comp.passes[0].camera=e,this.ao.camera=e,this.renderizar(0),r.drawImage(this.tela,0,0),this.comp.passes[0].camera=o,this.ao.camera=o,this.r.setPixelRatio(a),this.qualidade(i,!0),this.redimensionar(this.w,this.h)}async capturar({w:e,h:t,transparente:n,recorte:r}){this.cam.view&&{...this.cam.view},this.cam.aspect;let i=this.cena.background,a=this.cena.fog,o=this.cam.clone();o.clearViewOffset(),o.aspect=e/t,r&&(o.position.copy(r.p),o.lookAt(r.t)),o.updateProjectionMatrix(),o.updateMatrixWorld();let s=document.createElement(`canvas`);s.width=e,s.height=t;let c=s.getContext(`2d`);if(n){let n=this.palcoG.visible;this.palcoG.visible=!1,this.cena.background=null,this.cena.fog=null;let r=new gr(e,t,{type:b,samples:4}),s=new gr(e,t);this.r.shadowMap.needsUpdate=!0,this.r.setRenderTarget(r),this.r.setClearColor(0,0),this.r.clear(),this.r.render(this.cena,o);let l=new ac(new rf(2,2),new gf({uniforms:{t:{value:r.texture},toneMappingExposure:{value:this.r.toneMappingExposure}},depthTest:!1,blending:0,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D t;
        vec3 rr(vec3 c){vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;return a/b;}uniform float toneMappingExposure;
        void main(){vec4 c=texture2D(t,v);float a=clamp(c.a,0.,1.);vec3 k=a>0.?c.rgb/a:vec3(0.);k*=toneMappingExposure/.6;k=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*k;k=rr(k);k=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*k;k=clamp(k,0.,1.);k=mix(1.055*pow(k,vec3(1./2.4))-.055,k*12.92,vec3(lessThanEqual(k,vec3(.0031308))));gl_FragColor=vec4(k,a);}`}));l.frustumCulled=!1;let u=new ia;u.add(l),this.r.setRenderTarget(s),this.r.clear(),this.r.render(u,new im);let d=new Uint8Array(e*t*4);this.r.readRenderTargetPixels(s,0,0,e,t,d),this.r.setRenderTarget(null);let f=c.createImageData(e,t);for(let n=0;n<t;n++)f.data.set(d.subarray((t-1-n)*e*4,(t-n)*e*4),n*e*4);c.putImageData(f,0,0),r.dispose(),s.dispose(),l.geometry.dispose(),l.material.dispose(),this.palcoG.visible=n,this.cena.background=i,this.cena.fog=a}else this.desenhar(o,e,t,c);return s}},b6={Float32Array,Uint8Array,Uint16Array,Uint32Array,Int16Array};function x6(e,t,n,{p:r,m:i,q:a,d:o,b:s}){let c=new b6[t](n),l=n/r,u=n;for(let n=0;n<r;n++){let d=0,f=i[n],p=t===`Int16Array`?32767:1/0,m=-p;for(let t=0;t<l;t++){let i=n*l+t,h=e[i];s>1&&(h+=e[u+i]*256),s>2&&(h+=e[2*u+i]*65536),s>3&&(h+=e[3*u+i]*16777216),o&&(h=h&1?-(h+1)/2:h/2,d=h+=d),c[t*r+n]=Math.min(p,Math.max(m,(h+f)*a))}}return c}function S6(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));for(let[r,[i,a,o,s]]of Object.entries(n.blocos))n[r]=s?x6(new Uint8Array(e,4+t+a,o*s.b),i,o,s):new b6[i](e,4+t+a,o);if(n.w&&n.w.length<n.ref.length){let e=n.w,t=new Int16Array(n.ref.length);for(let r=0,i=0;r<t.length;r+=3,i+=2)t[r]=e[i],t[r+1]=e[i+1],t[r+2]=n.ew-e[i]-e[i+1];n.w=t}return n}var C6=new Map,w6=`./acervo/`;async function T6(e,t){let n=await fetch(w6+e+`.bin`);if(!n.ok)throw Error(`Arquivo do acervo indisponível: `+e);let r=n.body;if(t){let e=0;r=r.pipeThrough(new TransformStream({transform(n,r){e+=n.length,t(e),r.enqueue(n)}}))}let i,a=await new Response(r).arrayBuffer(),o=new Uint8Array(a);return i=o[0]===31&&o[1]===139?await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():a,S6(i)}function E6(e){if(!C6.has(e)){let t=T6(e);C6.set(e,t),t.catch(()=>C6.delete(e))}return C6.get(e)}async function eb(e){return createImageBitmap(new Blob([e],{type:`image/webp`}),{imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`})}var tb=13380,nb=class{constructor(e){this.d=e,this.base=e.base,this.n=this.base.length/3,this.pos=new Float32Array(this.base),this.alvos=new Map(e.alvos.map(e=>[e[0],e])),this.ossos=e.ossos.map(([e,t,n,r],i)=>({nome:e,pai:t,cab:n,cauda:r,i})),this.io=Object.fromEntries(this.ossos.map(e=>[e.nome,e.i])),this.cab=this.ossos.map(()=>new z),this.cauda=this.ossos.map(()=>new z),this.bones=this.ossos.map(e=>{let t=new vc;return t.name=e.nome,t}),this.ossos.forEach(e=>{e.pai>=0&&this.bones[e.pai].add(this.bones[e.i])}),this.raiz=this.bones[0],this.esqueleto=new Sc(this.bones,this.ossos.map(()=>new yr)),this.dom=new Uint8Array(this.n);for(let t=0;t<this.n;t++)this.dom[t]=e.si[t*4];this.grupoOsso=this.ossos.map(e=>/^(spine|root|pelvis|breast)/.test(e.nome)?`tronco`:/^(head|neck|eye)/.test(e.nome)?`cabeca`:/^(upperleg|lowerleg|foot|toe)/.test(e.nome)?`perna`:/clavicle|shoulder/.test(e.nome)?`ombro`:`braco`)}somar(e,t,n){let r=this.alvos.get(t);if(!r||Math.abs(n)<1e-4)return;let{ti:i,td:a,passo:o}=this.d,s=n*o;for(let t=r[1],n=r[1]+r[2];t<n;t++){let n=i[t]*3,r=t*3;e[n]+=a[r]*s,e[n+1]+=a[r+1]*s,e[n+2]+=a[r+2]*s}}deformar(e,t={}){let n=this.pos;n.set(this.base);let r=Math.max(0,Math.min(1,(e.idade-25)/65)),i=[[`young`,1-r],[`old`,r]],a=[[`male`,e.genero],[`female`,1-e.genero]],o=e=>[[`min`,Math.max(0,1-2*e)],[`average`,1-Math.abs(2*e-1)],[`max`,Math.max(0,2*e-1)]],s=[[`caucasian`,e.etnia.c],[`african`,e.etnia.a],[`asian`,e.etnia.s]],c=s.reduce((e,t)=>e+t[1],0)||1;for(let[t,r]of a)for(let[a,l]of i){let i=r*l;if(i<1e-4)continue;for(let[e,r]of s)this.somar(n,`m|${e}|${t}|${a}`,i*r/c);for(let[r,s]of o(e.musculo))for(let[c,l]of o(e.peso))this.somar(n,`m|${t}|${a}|${r}muscle|${c}weight`,i*s*l);let u=o(e.altura);if(this.somar(n,`m|${t}|${a}|minheight`,i*u[0][1]),this.somar(n,`m|${t}|${a}|maxheight`,i*u[2][1]),this.somar(n,`m|${t}|${a}|ideal`,i*e.ideal),t===`female`){let t=o(e.busto);this.somar(n,`m|female|${a}|mincup`,i*t[0][1]),this.somar(n,`m|female|${a}|maxcup`,i*t[2][1])}}for(let[t,r]of Object.entries(e.det||{})){if(!r)continue;let e=rb[t];e&&this.somar(n,r<0?e[0]:e[1],Math.abs(r))}for(let[e,r]of Object.entries(t))this.somar(n,`x|`+e,r);let l=(e,t)=>{let r=0,i=0,a=0;for(let t of e)r+=n[t*3],i+=n[t*3+1],a+=n[t*3+2];t.set(r/e.length,i/e.length,a/e.length)};this.ossos.forEach((e,t)=>{l(e.cab,this.cab[t]),l(e.cauda,this.cauda[t])}),this.ossos.forEach((e,t)=>{let n=this.bones[t];n.position.copy(this.cab[t]),e.pai>=0&&n.position.sub(this.cab[e.pai]),this.esqueleto.boneInverses[t].makeTranslation(-this.cab[t].x,-this.cab[t].y,-this.cab[t].z)});let u=1e9,d=-1e9;for(let e=0;e<tb;e++){let t=n[e*3+1];t<u&&(u=t),t>d&&(d=t)}return this.chao=u,this.topo=d,this.altura=d-u,n}medir(e,t=.35,n=[`tronco`,`perna`],r=[]){let i={x:0,zf:-9,zt:9},a=this.pos;for(let r=0;r<tb;r++)Math.abs(a[r*3+1]-e)>t||!n.includes(this.grupoOsso[this.dom[r]])||(i.x=Math.max(i.x,Math.abs(a[r*3])),i.zf=Math.max(i.zf,a[r*3+2]),i.zt=Math.min(i.zt,a[r*3+2]));return i}},J=(e,t=`decr`,n=`incr`)=>[`${e}-${t}`,`${e}-${n}`],rb={ombros:J(`measure-shoulder-dist`),vshape:J(`torso-vshape`),peitoral:J(`torso-muscle-pectoral`),dorsal:J(`torso-muscle-dorsi`),caixa:J(`torso-scale-depth`),tronco:J(`torso-scale-horiz`),cintura:J(`measure-waist-circ`),barriga:J(`stomach-pregnant`),abdomen:J(`stomach-tone`,`incr`,`decr`),quadril:J(`measure-hips-circ`),gluteos:J(`buttocks-volume`),bracoMus:J(`upperarm-muscle`),bracoGor:J(`upperarm-fat`),antebraco:J(`lowerarm-muscle`),coxa:J(`upperleg-muscle`),panturrilha:J(`lowerleg-muscle`),bracoComp:J(`measure-upperarm-length`),pernaAlta:J(`upperlegs-height`),pernaBaixa:J(`lowerlegs-height`),maos:J(`hand-scale`),pes:J(`foot-scale`),pescocoGr:J(`measure-neck-circ`),pescocoAlt:J(`neck-scale-vert`),papada:J(`neck-double`),oval:[``,`head-oval`],redondo:[``,`head-round`],quadrado:[``,`head-square`],retangular:[``,`head-rectangular`],triangular:[``,`head-triangular`],triangInv:[``,`head-invertedtriangular`],diamante:[``,`head-diamond`],cabecaTam:J(`head-scale-horiz`),cabecaAlt:J(`head-scale-vert`),rostoGordo:J(`head-fat`),rugas:J(`head-age`),testaAlt:J(`forehead-scale-vert`),testaArco:J(`forehead-nubian`),temporas:J(`forehead-temple`),sobrAlt:[`eyebrows-trans-down`,`eyebrows-trans-up`],sobrAng:[`eyebrows-angle-down`,`eyebrows-angle-up`],olhoTam:J(`eye-scale`),olhoAbert:J(`eye-height2`),olhoCantoExt:[`eye-corner2-down`,`eye-corner2-up`],olhoCantoInt:[`eye-corner1-down`,`eye-corner1-up`],epicanto:[`eye-epicanthus-out`,`eye-epicanthus-in`],palpebra:[`eye-eyefold-up`,`eye-eyefold-down`],olheira:J(`eye-bag`),olhoAlt:[`eye-trans-down`,`eye-trans-up`],narizTam:J(`nose-volume`),narizLarg:J(`nose-scale-horiz`),narizComp:J(`nose-scale-vert`),narizProj:J(`nose-scale-depth`),narizCurva:[`nose-curve-concave`,`nose-curve-convex`],narizGiba:J(`nose-hump`),narizPonta:[`nose-point-down`,`nose-point-up`],narinas:J(`nose-nostrils-width`),narizPontaLarg:J(`nose-point-width`),narizGrego:J(`nose-greek`),bocaLarg:J(`mouth-scale-horiz`),labioSup:J(`mouth-upperlip-volume`),labioInf:J(`mouth-lowerlip-volume`),bocaCantos:[`mouth-angles-down`,`mouth-angles-up`],cupido:J(`mouth-cupidsbow`),bocaAlt:[`mouth-trans-down`,`mouth-trans-up`],linhasRiso:[`mouth-laugh-lines-in`,`mouth-laugh-lines-out`],queixoLarg:J(`chin-width`),queixoAlt:J(`chin-height`),queixoProj:J(`chin-prominent`),queixoFuro:J(`chin-cleft`),mandibula:J(`chin-bones`),prognat:J(`chin-prognathism`),bochecha:J(`cheek-volume`),malar:J(`cheek-bones`),malarFundo:J(`cheek-inner`),orelhaTam:J(`ear-scale`),orelhaAbano:J(`ear-wing`),orelhaPonta:[`ear-shape-round`,`ear-shape-pointed`],lobulo:J(`ear-lobe`)};function ib(e,t){let n=t.ref.length/3,r=t.vmap.length,i=new ns,{si:a,sw:o}=e.d,s=new Uint8Array(n*4),c=new Float32Array(n*4);for(let e=0;e<n;e++){let n=new Map,r=0;for(let i=0;i<3;i++){let s=t.ref[e*3+i],c=Math.max(0,t.w[e*3+i]/t.ew);if(c)for(let e=0;e<4;e++){let t=o[s*4+e];t&&(n.set(a[s*4+e],(n.get(a[s*4+e])||0)+t*c),r+=t*c)}}r||n.set(a[t.ref[e*3]*4],1);let i=[...n].sort((e,t)=>t[1]-e[1]).slice(0,4),l=i.reduce((e,t)=>e+t[1],0);i.forEach(([t,n],r)=>{s[e*4+r]=t,c[e*4+r]=n/l})}let l=new Uint8Array(r*4),u=new Float32Array(r*4);for(let e=0;e<r;e++){let n=t.vmap[e]*4;for(let t=0;t<4;t++)l[e*4+t]=s[n+t],u[e*4+t]=c[n+t]}return i.setAttribute(`position`,new fo(new Float32Array(r*3),3)),i.setAttribute(`normal`,new fo(new Float32Array(r*3),3)),i.setAttribute(`uv`,new fo(t.uv,2)),i.setAttribute(`skinIndex`,new fo(l,4)),i.setAttribute(`skinWeight`,new fo(u,4)),t.zona&&i.setAttribute(`zona`,new fo(Float32Array.from(t.zona),1)),i.setIndex(new fo(t.idx.slice(),1)),i.userData={pc:t,np:n,p:new Float32Array(n*3),n:new Float32Array(n*3),triP:Uint32Array.from(t.idx,e=>t.vmap[e])},i}function ab(e,t,n=0,r=null){let{pc:i,np:a,p:o,triP:s,n:c}=t.userData,l=e.pos,u=[1,1,1];[`x`,`y`,`z`].forEach((e,t)=>{let n=i.esc?.[e];n&&(u[t]=Math.abs(l[n[0]*3+t]-l[n[1]*3+t])/n[2])});let d=1/i.ew,f=i.dm/32767,{ref:p,w:m,d:h}=i;for(let e=0;e<a;e++){let t=e*3,n=p[t]*3,r=p[t+1]*3,i=p[t+2]*3,a=m[t]*d,s=m[t+1]*d,c=m[t+2]*d;for(let e=0;e<3;e++)o[t+e]=a*l[n+e]+s*l[r+e]+c*l[i+e]+h[t+e]*f*u[e]}if(ob(o,s,c),n)for(let e=0;e<o.length;e++)o[e]+=c[e]*n;if(r){for(let e=0;e<a;e++){let t=r.ref[e],n=r.peso[t];if(!n)continue;let i=e*3,a=t*3,s=o[i]-l[a],c=o[i+1]-l[a+1],u=o[i+2]-l[a+2],d=s*r.n[a]+c*r.n[a+1]+u*r.n[a+2],f=(Math.min(d,.035)-d)*n;o[i]+=r.n[a]*f,o[i+1]+=r.n[a+1]*f,o[i+2]+=r.n[a+2]*f}ob(o,s,c)}sb(t,i.vmap)}function ob(e,t,n){n.fill(0);for(let r=0;r<t.length;r+=3){let i=t[r]*3,a=t[r+1]*3,o=t[r+2]*3,s=e[a]-e[i],c=e[a+1]-e[i+1],l=e[a+2]-e[i+2],u=e[o]-e[i],d=e[o+1]-e[i+1],f=e[o+2]-e[i+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;n[i]+=p,n[i+1]+=m,n[i+2]+=h,n[a]+=p,n[a+1]+=m,n[a+2]+=h,n[o]+=p,n[o+1]+=m,n[o+2]+=h}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2])||1;n[e]/=t,n[e+1]/=t,n[e+2]/=t}}function sb(e,t){let{p:n,n:r}=e.userData,i=e.attributes.position.array,a=e.attributes.normal.array;for(let e=0;e<t.length;e++){let o=e*3,s=t[e]*3;i[o]=n[s],i[o+1]=n[s+1],i[o+2]=n[s+2],a[o]=r[s],a[o+1]=r[s+1],a[o+2]=r[s+2]}e.attributes.position.needsUpdate=e.attributes.normal.needsUpdate=!0,e.boundingSphere=null}function cb(e){let t=e.d,n=t.vmap.length,r=new ns,i=new Uint8Array(n*4),a=new Float32Array(n*4),o=new Float32Array(n*3);for(let e=0;e<n;e++){let n=t.vmap[e];for(let r=0;r<4;r++)i[e*4+r]=t.si[n*4+r],a[e*4+r]=t.sw[n*4+r]/255;for(let r=0;r<3;r++)o[e*3+r]=t.base[n*3+r]}return r.setAttribute(`position`,new fo(new Float32Array(n*3),3)),r.setAttribute(`normal`,new fo(new Float32Array(n*3),3)),r.setAttribute(`uv`,new fo(t.uv,2)),r.setAttribute(`skinIndex`,new fo(i,4)),r.setAttribute(`skinWeight`,new fo(a,4)),r.setAttribute(`canon`,new fo(o,3)),r.setIndex(new fo(t.idx.slice(),1)),r.userData={p:e.pos.subarray(0,40140),n:new Float32Array(40140),triP:Uint32Array.from(t.idx,e=>t.vmap[e])},r}function lb(e,t){let n=t.userData;ob(n.p,n.triP,n.n),sb(t,e.d.vmap)}function ub(e,t,n){let r=e.userData.cheio??=e.index.array.slice(),i=n,a=e.index.array,o=0;for(let e=0;e<r.length;e+=3){let n=i[r[e]],s=i[r[e+1]],c=i[r[e+2]];t[n]&&t[s]&&t[c]||(a[o++]=r[e],a[o++]=r[e+1],a[o++]=r[e+2])}e.setDrawRange(0,o),e.index.needsUpdate=!0}var db=e=>(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4,fb={african_female_middleage:[100,61,45],african_female_old:[93,48,29],african_female_young:[94,55,43],african_male_middleage:[103,65,46],african_male_old:[111,65,39],african_male_young:[103,65,46],asian_female_middleage:[221,181,146],asian_female_old:[209,156,117],asian_female_young:[204,160,124],asian_male_middleage:[222,181,149],asian_male_old:[205,148,110],asian_male_young:[211,172,144],caucasian_female_middleage:[214,171,142],caucasian_female_old:[231,195,166],caucasian_female_young:[205,160,130],caucasian_male_middleage:[217,175,144],caucasian_male_old:[241,199,161],caucasian_male_young:[236,187,152]},pb=[`#f3d9c4`,`#ecc7a6`,`#e0b08a`,`#cf9a72`,`#bb845c`,`#a26c47`,`#875637`,`#6d432c`,`#543223`,`#3d251b`,`#2b1a14`,`#9aa3a0`],mb={rosto:`Rosto`,maos:`Mãos e braços`,peito:`Tronco`,corpo:`Corpo todo`},hb=[`nenhum`,`sangue`,`morte`,`conhecimento`,`energia`,`medo`],gb={testa:[`Testa`,[0,7.9,1.5],.7],bochecha_e:[`Bochecha esquerda`,[.62,6.85,1.25],.62],bochecha_d:[`Bochecha direita`,[-.62,6.85,1.25],.62],olho_e:[`Olho esquerdo`,[.4,7.3,1.45],.95],olho_d:[`Olho direito`,[-.4,7.3,1.45],.95],nariz:[`Nariz`,[0,7.05,1.65],.5],boca:[`Boca`,[.12,6.62,1.58],.6],queixo:[`Queixo`,[0,6.32,1.5],.55],pescoco:[`Pescoço`,[0,5.7,.7],.8],pescoco_e:[`Pescoço, lado esquerdo`,[.6,5.95,.25],.8],nuca:[`Nuca`,[0,5.9,-.6],.8],peito:[`Peito`,[0,4.4,1.35],2.1],peito_e:[`Peito esquerdo`,[.85,4.4,1.35],1.2],abdomen:[`Abdômen`,[0,2.3,1.45],1.7],costas:[`Costas`,[0,4,-1.1],2.9],lombar:[`Lombar`,[0,2,-.8],1.7],ombro_e:[`Ombro esquerdo`,[2.25,4.9,.1],1.05],ombro_d:[`Ombro direito`,[-2.25,4.9,.1],1.05],braco_e:[`Antebraço esquerdo`,[4.1,3.2,1],1],braco_d:[`Antebraço direito`,[-4.1,3.2,1],1],mao_e:[`Mão esquerda`,[4.75,2.2,2.35],.62],mao_d:[`Mão direita`,[-4.75,2.2,2.35],.62],coxa_e:[`Coxa esquerda`,[1.4,-1.9,1.1],1.3],coxa_d:[`Coxa direita`,[-1.4,-1.9,1.1],1.3]},_b=`attribute vec3 canon;attribute vec3 cnor;varying vec3 vP,vN;varying vec2 vU;uniform vec2 uD;void main(){vP=canon;vN=cnor;vU=uv;gl_Position=vec4(uv*2.-1.+uD,0.,1.);}`,vb=`precision highp float;varying vec2 vU;uniform sampler2D tA,tB;uniform float uMix,uLuz;uniform vec3 uTA,uTB,uRubor;uniform vec4 uP;
vec3 L(vec3 c){return mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,vec3(lessThanEqual(c,vec3(.04045))));}vec3 S(vec3 c){return mix(1.055*pow(max(c,0.),vec3(1./2.4))-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));}
void main(){if(uLuz>.5){gl_FragColor=vec4(0.,0.,0.,1.);return;}vec3 a=L(texture2D(tA,vU).rgb)*uTA,b=L(texture2D(tB,vU).rgb)*uTB;gl_FragColor=vec4(S(mix(a,b,uMix)),1.);}`,yb=`precision highp float;varying vec3 vP,vN;${o4}
uniform float uLuz,uSardas,uPalor,uElem,uInt,uTempo,uIntima,uOlheira,uSangueP,uSujeiraP,uTemTop,uBarba,uRasp;uniform vec3 uCorPelo;uniform vec4 uReg;uniform vec3 uCorInt;
float fio(vec3 p,float e){float n=abs(fb(p)-.5);return smoothstep(e,0.,n);}
float pinta(vec3 p){vec3 i=floor(p);vec3 c=vec3(h13(i),h13(i+17.),h13(i+31.))*.5+.25;float t=h13(i+53.);return step(.35,t)*smoothstep(.14+.24*t,.05,length(fract(p)-c));}
float glifo(vec2 p){vec2 i=floor(p),f=fract(p);float h=h13(vec3(i,3.)),k=h13(vec3(i,9.));if(h<.18)return 0.;vec2 c=f-.5;float d=1.;d=min(d,abs(length(c)-.26)-.0);if(k>.4)d=min(d,max(abs(c.x),abs(c.y)-.36));if(k<.65)d=min(d,max(abs(c.y+(h-.5)*.4),abs(c.x)-.3));if(h>.6)d=min(d,max(abs(c.x+c.y)*.7,length(c)-.34));if(h<.45)d=min(d,length(c)-.05);return smoothstep(.055,.02,d);}
void main(){vec3 cor=vec3(0.);float a=0.;vec3 lz=vec3(0.);
 float rosto=smoothstep(5.7,6.3,vP.y),maos=smoothstep(2.9,4.6,abs(vP.x)),tor=smoothstep(3.2,1.,length((vP-vec3(0.,3.8,.6))*vec3(1.,.8,.8)))*step(vP.y,6.);
 if(uSardas>0.){float m=smoothstep(1.1,.3,length((vP-vec3(0.,7.,1.4))*vec3(.8,1.2,1.)))+.35*smoothstep(1.6,2.4,abs(vP.x))*step(4.,vP.y);float s=max(pinta(vP*15.),pinta(vP*24.+5.)*.8)*(.3+.7*rd(vP*5.));a=s*m*uSardas*1.1;cor=vec3(.36,.17,.09);}
 if(uOlheira>0.){float o=min(length((vP-vec3(.36,7.02,1.25))*vec3(1.,1.7,.8)),length((vP-vec3(-.36,7.02,1.25))*vec3(1.,1.7,.8)));float m=smoothstep(.42,.05,o)*uOlheira*.6;cor=mix(cor,vec3(.22,.08,.12),m/(m+a+1e-4));a=max(a,m);}
 // pelos raspados: barba por fazer e couro cabeludo
 if((uBarba>0.||uRasp>0.)&&vP.y>5.6&&abs(vP.x)<1.1){float y=vP.y,z=vP.z,x=abs(vP.x),gr=(rd(vP*3.)-.5)*.1;
  float yl=mix(7.3,6.68,smoothstep(.45,1.15,z))+gr;float jw=smoothstep(yl+.12,yl-.14,y)*smoothstep(5.95,6.3,y+gr)*smoothstep(.22,.5,z+max(0.,6.4-y)*.9);
  float bg=smoothstep(.36,.22,x+gr)*smoothstep(6.83,6.75,y+x*.25)*smoothstep(6.58,6.64,y)*smoothstep(1.25,1.4,z);
  float labio=length(vec2(x/.33,(y-6.57)/.105));float mb=max(jw*mix(1.,.55,smoothstep(.26,.5,x)*smoothstep(6.45,6.75,y)),bg)*mix(1.,smoothstep(.85,1.15,labio),step(1.2,z));
  float hl=z>1.?7.98:z>.62?mix(7.42,7.98,(z-.62)/.38):z>.45?mix(6.98,7.42,(z-.45)/.17):mix(6.3,6.98,smoothstep(-.1,.45,z));float mr=smoothstep(hl-.07+gr,hl+.12+gr,y)*(1.-smoothstep(.80,.84,x)*step(y,7.45)*step(z,.62));
  float g=.72+.34*(rd(vP*44.)-.5)+.14*(rd(vP*21.+4.)-.5);float s=clamp(max(mb*uBarba,mr*uRasp)*g*1.15,0.,.93);cor=mix(cor,uCorPelo,s/(s+a*(1.-s)+1e-4));a=s+a*(1.-s);}
 if(uSujeiraP>0.){float s=smoothstep(.75-.35*uSujeiraP,.95-.3*uSujeiraP,fb(vP*1.7+5.)+.15*rd(vP*11.))*uSujeiraP*.75;cor=mix(cor,vec3(.10,.075,.055),s);a=max(a,s);}
 if(uSangueP>0.){float n=fb(vP*vec3(1.2,.8,1.2)+22.)*.8+.2*rd(vP*7.);float lim=.78-.36*uSangueP;float s=smoothstep(lim,lim+.04,n);s=max(s,smoothstep(.83,.87,rd(vP*8.+2.))*step(.4,n)*uSangueP);cor=mix(cor,vec3(.30,.015,.012),s);a=max(a,s*.92);}
 float M=clamp(max(max(uReg.x*rosto,uReg.y*maos),max(uReg.z*tor,uReg.w)),0.,1.)*uInt;
 if(uElem>.5&&M>.001){vec3 c2=vec3(0.);float a2=0.;
  if(uElem<1.5){ // SANGUE: rede de veias saltadas, carne avermelhada
    float v=max(fio(vP*1.15+3.,.030),max(fio(vP*2.3+9.,.034)*.85,fio(vP*4.6+1.,.05)*.5));v*=smoothstep(.95,.25,1.-M+.35*fb(vP*1.1));c2=mix(vec3(.42,.02,.03),vec3(.26,.0,.02),v);a2=max(v*.95,.30*M*fb(vP*1.4+2.));lz=vec3(.9,.02,.01)*v*v*M*.55;}
  else if(uElem<2.5){ // MORTE: lodo negro escorrendo e espirais
    float ext=maos*uReg.y+rosto*uReg.x*.8+tor*uReg.z+uReg.w;float n=fb(vP*vec3(1.6,.55,1.6)+4.);vec2 e=vec2(atan(vP.x,vP.y-7.2),length(vP.xy-vec2(0.,7.2)));float esp=abs(fract(e.x/6.283+e.y*.55+fb(vP)*.4)-.5);float l=smoothstep(1.05-.75*M,1.15-.75*M,n+.55*ext*M);float w=smoothstep(.055,.02,esp)*smoothstep(.35,.6,M);c2=vec3(.018,.017,.02);a2=max(l*.97,w*.8*M);c2=mix(vec3(.30,.31,.30),c2,step(.02,a2));a2=max(a2,.42*M);}
  else if(uElem<3.5){ // CONHECIMENTO: escrita dourada em faixas
    vec2 p=abs(vN.z)>.55?vP.xy:vP.zy;p=abs(vP.x)>2.6?vec2(vP.z*1.2,(abs(vP.x)-vP.y)*.7):p;float esc=rosto>.5?5.2:3.4;vec2 g=p*esc;float faixa=step(.36,h13(vec3(floor(g.y),0.,5.)));float t=glifo(g)*faixa;float ln=smoothstep(.05,.0,abs(fract(g.y)-.02))*.5*step(.8,h13(vec3(floor(g.y),7.,5.)));t=max(t,ln)*smoothstep(.15,.55,M*(.6+.8*fb(vP*1.2)));c2=vec3(.55,.36,.08);a2=t*.95;lz=vec3(1.,.62,.16)*t*M*1.1;}
  else if(uElem<4.5){ // ENERGIA: descargas fractais
    vec3 q=vP*1.25+vec3(fb(vP*2.),fb(vP*2.+7.),fb(vP*2.+3.))*1.3;float v=max(fio(q,.012),max(fio(q*2.4+4.,.014)*.8,fio(q*5.+2.,.02)*.45));v*=smoothstep(.75,.2,1.-M+.45*fb(vP*.9+6.));float h=rd(vP*1.8);vec3 cc=mix(vec3(.62,.12,1.),vec3(.1,.75,1.),smoothstep(.45,.62,h));c2=mix(vec3(.2,.05,.3),cc,v);a2=max(v,.18*M);lz=cc*v*M*2.2;}
  else { // MEDO: porcelana pálida e rachada
    float v=max(fio(vP*1.05+11.,.010),fio(vP*2.1+5.,.010)*.9);float vz=smoothstep(.70-.12*M,.73-.12*M,fb(vP*1.5+30.));c2=mix(vec3(.80,.80,.82),vec3(.0,.0,.008),max(v,vz));a2=max(max(v,vz),.78*M);}
  a=max(a*(1.-a2),a2);cor=mix(cor,c2,a2/max(a,.001));}
 // roupa íntima, sempre presente
 float cx=abs(vP.x);float bot=smoothstep(1.32,1.24,vP.y)*smoothstep(-1.62,-1.54,vP.y)*step(cx,3.2);float topo=uTemTop*step(vP.y,4.95)*step(2.75,vP.y)*step(cx,mix(1.75,2.05,smoothstep(3.2,4.5,vP.y)));topo*=1.-step(3.95,vP.y)*step(cx,.62+ (vP.y-3.95)*.25)*step(0.,vP.z)*smoothstep(3.95,4.1,vP.y);topo=max(topo,uTemTop*step(vP.y,5.35)*step(4.5,vP.y)*smoothstep(.36,.30,abs(cx-1.18)));
 float ri=max(bot,topo);if(ri>.01){vec3 ci=uCorInt*(.85+.25*rd(vP*vec3(40.,3.,40.)));ci*=1.-.45*max(smoothstep(.05,.02,abs(vP.y-1.2)),smoothstep(.05,.02,abs(vP.y+1.48)));if(uLuz>.5){gl_FragColor=vec4(0.,0.,0.,ri);return;}gl_FragColor=vec4(ci,ri);return;}
 if(uLuz>.5){gl_FragColor=vec4(sqrt(lz*.4),1.);return;}
 if(uPalor>0.&&a<.01){gl_FragColor=vec4(.78,.80,.80,uPalor*.35);return;}
 gl_FragColor=vec4(cor,a);}`,bb=`precision highp float;varying vec3 vP,vN;uniform sampler2D tD;uniform mat4 uM;uniform vec3 uNor,uCorD;uniform float uOp,uTinge,uLuz,uEm;
void main(){vec3 l=(uM*vec4(vP,1.)).xyz;if(any(greaterThan(abs(l),vec3(1.)))||dot(normalize(vN),uNor)<.12)discard;vec4 t=texture2D(tD,l.xy*.5+.5);float a=t.a*uOp*smoothstep(1.,.7,abs(l.z));vec3 c=mix(t.rgb/max(t.a,.001),uCorD,uTinge);
 float iy=vP.y;if(iy<1.24&&iy>-1.54&&abs(vP.x)<3.2)a=0.;
 if(uLuz>.5){gl_FragColor=vec4(sqrt(c*uEm*.5),a);return;}gl_FragColor=vec4(c,a);}`,xb=class{constructor(e,t){this.r=e;let n=e=>{let t=new gr(e,e,{depthBuffer:!1,generateMipmaps:!0,minFilter:f,magFilter:u});return t.texture.anisotropy=8,t.texture.colorSpace=``,t};this.cor=n(2048),this.luz=n(1024),this.cam=new im,this.tex=new Map,this.temLuz=!1;let r=t.d,i=r.vmap.length,a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(tb*3),c=r.base,l=r.idx;for(let e=0;e<l.length;e+=3){let[t,n,i]=[r.vmap[l[e]]*3,r.vmap[l[e+1]]*3,r.vmap[l[e+2]]*3],a=[c[n]-c[t],c[n+1]-c[t+1],c[n+2]-c[t+2]],o=[c[i]-c[t],c[i+1]-c[t+1],c[i+2]-c[t+2]],u=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]];for(let e of[t,n,i])for(let t=0;t<3;t++)s[e+t]+=u[t]}for(let e=0;e<i;e++)for(let t=0;t<3;t++)a[e*3+t]=c[r.vmap[e]*3+t],o[e*3+t]=s[r.vmap[e]*3+t];this.nb=s,this.B=c;let d=this.geo=new ns;d.setAttribute(`position`,new fo(a,3)),d.setAttribute(`canon`,new fo(a,3)),d.setAttribute(`cnor`,new fo(o,3)),d.setAttribute(`uv`,new fo(r.uv,2)),d.setIndex(new fo(r.idx,1));let p={depthTest:!1,depthWrite:!1};this.mBase=new gf({...p,vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:vb,uniforms:{tA:{value:null},tB:{value:null},uMix:{value:0},uTA:{value:new z(1,1,1)},uTB:{value:new z(1,1,1)},uLuz:{value:0}}});let m={transparent:!0,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,side:2},h=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,{value:t}]));this.mCorpo=new gf({...p,...m,vertexShader:_b,fragmentShader:yb,uniforms:h({uD:new R,uLuz:0,uSardas:0,uPalor:0,uElem:0,uInt:0,uTempo:0,uIntima:1,uOlheira:0,uSangueP:0,uSujeiraP:0,uTemTop:0,uBarba:0,uRasp:0,uCorPelo:new B,uReg:new mr,uCorInt:new B(`#1b1c1f`)})}),this.mDec=new gf({...p,...m,vertexShader:_b,fragmentShader:bb,uniforms:h({uD:new R,tD:null,uM:new yr,uNor:new z,uCorD:new B,uOp:1,uTinge:0,uLuz:0,uEm:0})}),this.quad=new ac(new rf(2,2),this.mBase),this.malha=new ac(d,this.mCorpo),this.quad.frustumCulled=this.malha.frustumCulled=!1}textura(e){return this.tex.has(e)||this.tex.set(e,new Promise((t,n)=>new xp().load(`${w6}pele_${e}.webp`,e=>{e.colorSpace=``,t(e)},void 0,()=>{this.tex.delete(e),n(Error(`Textura de pele indisponível`))}))),this.tex.get(e)}ancora(e){let[,t]=gb[e],n=1e9,r=0;for(let e=0;e<tb;e++){let i=(this.B[e*3]-t[0])**2+(this.B[e*3+1]-t[1])**2+(this.B[e*3+2]-t[2])**2;i<n&&(n=i,r=e)}return{v:r,p:new z(...this.B.subarray(r*3,r*3+3)),n:new z(...this.nb.subarray(r*3,r*3+3)).normalize()}}async compor(e,t){let n=this.vez=(this.vez||0)+1,r=e.genero>=.5?`male`:`female`,i=new B(e.tom),a=i.r*.3+i.g*.6+i.b*.1<.11?`african`:e.etnia.s>e.etnia.c&&e.etnia.s>e.etnia.a?`asian`:`caucasian`,o=e.idade<38?[`young`,`young`,0]:e.idade<58?[`young`,`middleage`,(e.idade-38)/20]:[`middleage`,`old`,Math.min(1,(e.idade-58)/18)],s=o.slice(0,2).map(e=>`${a}_${r}_${e}`),[c,l]=await Promise.all(s.map(e=>this.textura(e)));if(n!==this.vez)return;let u=this.mBase.uniforms;u.tA.value=c,u.tB.value=l,u.uMix.value=o[2],s.forEach((e,t)=>{let n=fb[e].map(db);(t?u.uTB:u.uTA).value.set(i.r/n[0],i.g/n[1],i.b/n[2])});let d=this.mCorpo.uniforms,f=this.r,p=e.para||{};d.uSardas.value=e.sardas||0,d.uPalor.value=e.palidez||0,d.uOlheira.value=e.olheiras||0,d.uSangueP.value=e.sanguePele||0,d.uSujeiraP.value=e.sujeiraPele||0,d.uBarba.value=e.barbaFeita||0,d.uRasp.value=e.raspado||0,d.uCorPelo.value.set(e.corPelo||`#231811`).convertLinearToSRGB(),d.uElem.value=Math.max(0,hb.indexOf(p.elemento)),d.uInt.value=p.intensidade||0;let m=p.regioes||[];d.uReg.value.set(...[`rosto`,`maos`,`peito`,`corpo`].map(e=>+!!m.includes(e))),d.uTemTop.value=+(e.genero<.62||e.busto>.62),d.uCorInt.value.set(e.corIntima||`#1b1c1f`).convertLinearToSRGB();let h=f.getRenderTarget(),g=f.autoClear;f.autoClear=!1,this.temLuz=[1,3,4].includes(d.uElem.value)&&d.uInt.value>0||t.some(e=>e.em>0);for(let[e,n]of this.temLuz?[[this.cor,0],[this.luz,1]]:[[this.cor,0]]){f.setRenderTarget(e),u.uLuz.value=d.uLuz.value=this.mDec.uniforms.uLuz.value=n,f.render(this.quad,this.cam);let r=3/e.width;-r,-r,this.malha.material=this.mCorpo,d.uD.value.set(0,0),f.render(this.malha,this.cam),this.malha.material=this.mDec;let i=this.mDec.uniforms;for(let e of t){if(n&&!(e.em>0))continue;let t=this.ancora(e.lugar),r=t.n,a=new z().crossVectors(new z(0,1,0),r).normalize();a.lengthSq()<.5&&a.set(1,0,0);let o=new z().crossVectors(r,a),s=Math.cos(e.giro||0),c=Math.sin(e.giro||0),l=a.clone().multiplyScalar(s).addScaledVector(o,c),u=o.clone().multiplyScalar(s).addScaledVector(a,-c),d=gb[e.lugar][2]*(e.tam||1)*.5,p=new yr().makeBasis(l.multiplyScalar(d*(e.espelho?-1:1)),u.multiplyScalar(d),r.clone().multiplyScalar(Math.max(.45,d*.9)));p.setPosition(t.p),i.uM.value.copy(p).invert(),i.uNor.value.copy(r),i.tD.value=e.textura,i.uOp.value=e.op??1,i.uTinge.value=+!!e.cor,e.cor&&i.uCorD.value.set(e.cor).convertLinearToSRGB(),i.uEm.value=e.em||0,i.uD.value.set(0,0),f.render(this.malha,this.cam)}}f.setRenderTarget(h),f.autoClear=g}},Sb=[[.2935,.7015],[.7065,.2965]],Cb=.118,wb={normal:`Normais`,sangue:`Injetados`,negros:`Totalmente negros`,dourados:`Escrita dourada`,energia:`Descarga violeta`,brancos:`Vazios`,fenda:`Pupila em fenda`,dilatado:`Pupila dilatada`};function Tb(e,t,n,r,i=`normal`){let a=e.getContext(`2d`,{willReadFrequently:!1}),o=t.getContext(`2d`),s=e.width,c=t.width;a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),o.fillStyle=`#000`,o.fillRect(0,0,c,c);let l=0;return a.save(),a.translate(0,s),a.scale(1,-1),a.drawImage(n,0,0,s,s),a.restore(),Sb.forEach(([e,t],n)=>{let u=e*s,d=t*s,f=Cb*s,p=(n===0?r.d:r.e)||`#5b4a35`,m=(e,t)=>{a.fillStyle=t,a.beginPath(),a.arc(u,d,e,0,7),a.fill()};a.save(),a.globalCompositeOperation=`source-atop`;let h=a.createRadialGradient(u,d,f,u,d,f*2.6);h.addColorStop(0,`rgba(236,232,226,.35)`),h.addColorStop(1,`rgba(210,190,184,.05)`),m(f*2.4,h),a.globalCompositeOperation=`color`,m(f,p),a.globalCompositeOperation=`multiply`,a.globalAlpha=.62,m(f,p),a.globalAlpha=1,a.globalCompositeOperation=`screen`;let g=a.createRadialGradient(u,d,f*.3,u,d,f*.8);g.addColorStop(0,p),g.addColorStop(1,`rgba(0,0,0,0)`),a.globalAlpha=.4,m(f,g),a.globalAlpha=1,a.globalCompositeOperation=`source-atop`;let _=a.createRadialGradient(u,d,f*.72,u,d,f*1.06);_.addColorStop(0,`rgba(0,0,0,0)`),_.addColorStop(.75,`rgba(8,6,6,.8)`),_.addColorStop(1,`rgba(8,6,6,0)`),m(f*1.06,_),m(f*.33,`#040404`);let v=(e,t,n)=>{a.strokeStyle=e;for(let e=0;e<t;e++){let r=e/t*6.283+Math.sin(e*7.1)*.2,i=f*1.08;for(a.lineWidth=n*(1+Math.sin(e*3.3)*.5),a.beginPath(),a.moveTo(u+Math.cos(r)*i,d+Math.sin(r)*i);i<f*2.3;)i+=f*.13,r+=Math.sin(e*12.9+i)*.07,a.lineTo(u+Math.cos(r)*i,d+Math.sin(r)*i);a.stroke()}},y=e*c,b=t*c,x=Cb*c,S=(e,t)=>{o.fillStyle=t,o.beginPath(),o.arc(y,b,e,0,7),o.fill()};if(i===`sangue`){a.globalAlpha=.5,m(f*2.5,`#7d0a0a`),a.globalAlpha=1,v(`rgba(110,0,0,.9)`,34,3.2),m(f,`#3a0002`);let e=a.createRadialGradient(u,d,f*.2,u,d,f);e.addColorStop(0,`#c30b0b`),e.addColorStop(1,`#2a0001`),m(f*.95,e),m(f*.26,`#000`);let t=o.createRadialGradient(y,b,x*.25,y,b,x);t.addColorStop(0,`#b10808`),t.addColorStop(1,`#000`),S(x,t),l=.5}if(i===`negros`&&(m(f*2.8,`#050506`),a.globalAlpha=.3,m(f*.9,`#141416`),a.globalAlpha=1),i===`dourados`){m(f,`#3a2404`),o.strokeStyle=a.strokeStyle=`#ffcf6a`,a.lineWidth=5;for(let e of[.9,.62])a.beginPath(),a.arc(u,d,f*e,0,7),a.stroke(),o.lineWidth=2.5,o.beginPath(),o.arc(y,b,x*e,0,7),o.stroke();for(let e=0;e<12;e++){let t=e/12*6.283,n=Math.cos(t),r=Math.sin(t),i=e%3?.74:.5;a.beginPath(),a.moveTo(u+n*f*.9,d+r*f*.9),a.lineTo(u+n*f*i,d+r*f*i),a.stroke(),o.beginPath(),o.moveTo(y+n*x*.9,b+r*x*.9),o.lineTo(y+n*x*i,b+r*x*i),o.stroke()}m(f*.3,`#000`),l=2.2}if(i===`energia`){m(f*2.6,`rgba(24,8,40,.75)`),v(`rgba(170,90,255,.9)`,18,3);let e=a.createRadialGradient(u,d,f*.1,u,d,f);e.addColorStop(0,`#f2e6ff`),e.addColorStop(.4,`#a24dff`),e.addColorStop(1,`#1d0838`),m(f,e);let t=o.createRadialGradient(y,b,0,y,b,x);t.addColorStop(0,`#e9d4ff`),t.addColorStop(.45,`#7a2cf0`),t.addColorStop(1,`#000`),S(x,t),l=2}i===`brancos`&&(m(f*2.8,`#d9dadd`),a.globalAlpha=.25,m(f,`#a9adb5`),a.globalAlpha=1,S(x*2.4,`#26282c`),l=.5),i===`fenda`&&(m(f*.36,p),a.globalAlpha=.8,m(f*.5,p),a.globalAlpha=1,a.fillStyle=`#030303`,a.save(),a.translate(u,d),a.rotate(0),a.beginPath(),a.ellipse(0,0,f*.13,f*.8,0,0,7),a.fill(),a.restore()),i===`dilatado`&&m(f*.74,`#030303`),a.restore()}),l}var Eb=(e=0,t=0,n=0)=>new z(e,t,n),e8=()=>new Cn,t8=Math.PI/180,n8=(e,t)=>{let n=e.clone().normalize(),r=t.clone().addScaledVector(n,-t.dot(n)).normalize();return new yr().makeBasis(n,r,Eb().crossVectors(n,r))},r8=(e,t,n,r)=>e8().setFromRotationMatrix(n8(n,r).multiply(n8(e,t).transpose())),i8=(e,t,n)=>e8().setFromEuler(new ni(e*t8,t*t8,n*t8,`YXZ`)),a8={solta:[.12,.18,.24,.3,.36],punho:[.75,1.3,1.35,1.35,1.35],aberta:[-.15,-.2,-.18,-.18,-.15],segura:[.62,.98,1.02,1.05,1.08],gatilho:[.55,.55,1.02,1.05,1.08],pinca:[.42,.62,.55,.42,.35],aponta:[.6,-.1,1.25,1.3,1.3],livro:[.55,.38,.38,.4,.42],bolso:[.2,.3,.35,.4,.4],garra:[.2,.55,.5,.5,.55],plana:[.05,.06,.06,.08,.1]},o8=(e=.1,t=-.15,n=.15,r=`solta`)=>({em:`coxa`,p:[e,t,n],cot:[.35,-.1,-1],dedos:[.03,-1,.12],palma:[-1,-.05,-.1],mao:r}),s8={neutra:{nome:`Neutra`,grupo:`Básicas`,E:o8(.35,.1,.05),D:o8(.35,.1,.05),pes:[[1.05,0,6],[1.05,0,6]]},relaxada:{nome:`Relaxada`,grupo:`Básicas`,quadril:{x:.22,inc:3.5},col:[1,3,-4],cab:[2,-9,2],E:o8(.16,0,.2),D:o8(.3,.1,.1),pes:[[.95,0,6],[1.35,.5,22]]},cruzados:{nome:`Braços cruzados`,grupo:`Básicas`,livres:1,col:[-3,0,0],cab:[4,0,0],ombros:.1,E:{em:`peito`,p:[-.95,-1.18,.52],cot:[1,-.75,.1],dedos:[-1,.28,-.12],palma:[.05,-.25,-1],mao:`plana`},D:{em:`peito`,p:[-.72,-.92,.95],cot:[1,-.75,.1],dedos:[-1,.05,-.38],palma:[-.3,-.35,-1],mao:`solta`},pes:[[1.1,0,10],[1.1,.1,12]]},bolsos:{nome:`Mãos nos bolsos`,grupo:`Básicas`,livres:1,col:[2,0,0],cab:[5,8,0],quadril:{x:.12,inc:2},E:{em:`quadril`,p:[-.06,-.28,.42],cot:[1,.1,-.85],dedos:[-.22,-1,.3],palma:[-.75,-.1,-.65],mao:`bolso`},D:{em:`quadril`,p:[-.06,-.28,.42],cot:[1,.1,-.85],dedos:[-.22,-1,.3],palma:[-.75,-.1,-.65],mao:`bolso`},pes:[[1,0,8],[1.3,.35,18]]},confiante:{nome:`Mão na cintura`,grupo:`Básicas`,quadril:{x:-.2,inc:-3},col:[-3,0,3],cab:[-2,10,2],livres:`E`,E:{em:`cintura`,p:[.06,-.1,.3],cot:[1,.2,-.35],dedos:[-.75,-.45,.6],palma:[-.75,-.2,-.6],mao:`solta`},D:o8(.32,.1,.1),pes:[[1.45,.3,20],[1,0,6]]},caminhando:{nome:`Caminhando`,grupo:`Básicas`,col:[4,6,0],cab:[0,-6,0],y:-.28,E:{em:`coxa`,p:[.25,.35,1.75],cot:[.3,-.4,-1],dedos:[-.1,-.85,.6],palma:[-1,-.1,-.1],mao:`solta`},D:{em:`coxa`,p:[.35,.2,-1.25],cot:[.5,0,-1],dedos:[.05,-1,-.3],palma:[-1,0,0],mao:`solta`},pes:[[.75,-2.1,4,.65,38],[.75,1.9,6,.1,-14]]},arma:{nome:`Arma em guarda`,grupo:`Combate`,item:`arma`,varia:`guarda`,col:[4,12,0],cab:[2,-10,0],y:-.22,pes:[[1.35,.95,12],[1.35,-.7,34]],E:o8(.3),D:o8(.3)},mirar:{nome:`Mirando`,grupo:`Combate`,item:`arma`,varia:`mira`,col:[6,18,0],cab:[3,-17,0],y:-.32,pes:[[1.3,1.2,8],[1.4,-1,38]],E:o8(.3),D:o8(.3)},combate:{nome:`Posição de combate`,grupo:`Combate`,varia:`luta`,col:[10,22,0],cab:[4,-20,0],y:-.55,ombros:.25,pes:[[1.35,1.25,10],[1.55,-1.1,42]],E:{em:`ombro`,p:[-.25,.12,2.7],cot:[.55,-1,0],dedos:[-.25,.75,.6],palma:[-.75,-.1,-.6],mao:`punho`},D:{em:`ombro`,p:[-.75,.1,1.75],cot:[.7,-1,0],dedos:[-.4,.85,.4],palma:[-.75,-.2,-.6],mao:`punho`}},alerta:{nome:`Alerta`,grupo:`Combate`,col:[6,-14,0],cab:[2,38,0],y:-.4,ombros:.2,E:{em:`coxa`,p:[.75,.75,.7],cot:[.7,0,-1],dedos:[.35,-.7,.75],palma:[-.4,-.9,0],mao:`garra`},D:{em:`quadril`,p:[.42,.15,.15],cot:[.9,.3,-.8],dedos:[-.1,-1,.15],palma:[-1,0,0],mao:`garra`},pes:[[1.5,.7,24],[1.5,-.6,26]]},lanterna:{nome:`Com lanterna`,grupo:`Investigação`,item:`lanterna`,varia:`lanterna`,col:[5,-8,0],cab:[6,4,0],y:-.18,pes:[[1.15,.7,8],[1.25,-.5,24]],E:o8(.35,.3,.3),D:o8(.35,.3,.3)},documento:{nome:`Lendo documento`,grupo:`Investigação`,item:`papel`,varia:`leitura`,col:[5,0,0],cab:[24,3,0],pes:[[1.05,0,8],[1.2,.4,16]],E:o8(.3),D:o8(.3)},investigar:{nome:`Examinando o chão`,grupo:`Investigação`,livres:`E`,col:[24,8,0],cab:[20,-8,0],y:-4.15,z:-.35,E:{em:`chao`,p:[1.15,.62,3.1],cot:[.7,.25,-.4],dedos:[-.1,-.62,.8],palma:[-.1,-.8,-.6],mao:`pinca`},D:{em:`joelho`,p:[-.15,.42,-.15],cot:[1,.1,-.5],dedos:[-.35,-.45,.85],palma:[-.1,-1,-.25],mao:`solta`},pes:[[1.05,-1.5,4,1.15,62],[1.55,1.25,14]],joelhos:[[.35,0,1],[.5,.1,1]]},pensativo:{nome:`Pensativo`,grupo:`Investigação`,livres:1,quadril:{x:.15,inc:2},col:[5,0,0],cab:[9,7,3],D:{em:`rosto`,p:[-.13,-.58,.12],cot:[.55,-1,.3],dedos:[-.45,.85,-.25],palma:[-.1,.25,-1],mao:`pinca`},E:{em:`peito`,p:[-1.1,-1.5,.75],cot:[1,-.7,0],dedos:[-1,.12,-.1],palma:[-.05,.15,-1],mao:`plana`},pes:[[.95,0,6],[1.3,.4,18]]},radio:{nome:`No comunicador`,grupo:`Investigação`,livres:`E`,col:[3,-6,0],cab:[9,16,4],E:{em:`orelha`,p:[.12,-.05,.25],cot:[.75,-1,.35],dedos:[-.15,.9,-.35],palma:[-1,.05,-.1],mao:`pinca`},D:o8(.35,.2,.3),pes:[[1.05,.1,8],[1.2,0,14]]},ferido:{nome:`Ferido`,grupo:`Dramáticas`,livres:`D`,quadril:{x:-.3,inc:-6},col:[22,-8,-9],cab:[16,6,-6],y:-.75,D:{em:`barriga`,p:[.32,-.05,.2],cot:[1,-.3,-.3],dedos:[-1,-.1,.12],palma:[.05,0,-1],mao:`plana`},E:{em:`coxa`,p:[.45,.35,.75],cot:[.5,0,-1],dedos:[.05,-1,.15],palma:[-.9,0,-.4],mao:`solta`},pes:[[1.35,.9,18],[1,-.35,14]]},ritual:{nome:`Conduzindo ritual`,grupo:`Dramáticas`,varia:`ritual`,livres:`E`,col:[-9,0,0],cab:[-13,0,0],E:{em:`ombro`,p:[1.75,.85,1.95],cot:[.65,-1,-.1],dedos:[.45,.72,.5],palma:[-.35,.8,.1],mao:`garra`},D:{em:`ombro`,p:[1.75,.85,1.95],cot:[.65,-1,-.1],dedos:[.45,.72,.5],palma:[-.35,.8,.1],mao:`garra`},pes:[[1.25,.1,10],[1.25,0,10]]},invocar:{nome:`Invocando`,grupo:`Dramáticas`,livres:`E`,col:[7,14,0],cab:[6,-10,0],y:-.35,E:{em:`ombro`,p:[.1,-.05,4.35],cot:[.6,-1,0],dedos:[0,.75,.65],palma:[0,-.55,.85],mao:`garra`},D:{em:`quadril`,p:[.55,.75,-.2],cot:[.6,.1,-1],dedos:[.1,-.6,.8],palma:[-.6,.6,.3],mao:`garra`},pes:[[1.25,1.2,8],[1.45,-1,36]]},rendido:{nome:`Ajoelhado`,grupo:`Dramáticas`,col:[12,0,0],cab:[22,0,0],y:-4.55,E:{em:`joelho`,p:[-.2,.45,-.75],cot:[1,.1,-.8],dedos:[-.2,-.5,.85],palma:[0,-1,-.1],mao:`solta`},D:{em:`joelho`,p:[-.2,.45,-.75],cot:[1,.1,-.8],dedos:[-.2,-.5,.85],palma:[0,-1,-.1],mao:`solta`},pes:[[1.1,-3.2,0,.45,105],[1.1,-3.2,0,.45,105]],joelhos:[[.18,-.6,1],[.18,-.6,1]]}},c8={guarda:{pistola:{D:{em:`peito`,p:[-.1,-1.5,2.6],cot:[.7,-1,-.1],dedos:[-.15,-.45,.9],palma:[-1,0,-.12],mao:`gatilho`},apoio:1},longa:{D:{em:`peito`,p:[.55,-1.2,1.55],cot:[1,-.75,-.4],dedos:[-.62,-.4,.72],palma:[-.72,0,-.62],mao:`gatilho`},apoio:1},lamina:{D:{em:`peito`,p:[.6,-.85,2.4],cot:[.8,-1,0],dedos:[-.25,.1,1],palma:[-1,-.15,-.2],mao:`segura`},E:{em:`peito`,p:[.65,-.6,1.95],cot:[.6,-1,0],dedos:[-.4,.75,.4],palma:[-.6,-.1,.6],mao:`solta`}},haste:{D:{em:`peito`,p:[.95,-.7,1.5],cot:[1,-.7,-.3],dedos:[-.1,.15,1],palma:[-1,0,-.1],mao:`segura`},apoio:1}},mira:{pistola:{D:{em:`peito`,p:[-.32,1.5,4],cot:[.6,-1,0],dedos:[-.13,.04,1],palma:[-1,0,-.12],mao:`gatilho`,mira:1},apoio:1},longa:{D:{em:`peito`,p:[.42,.72,2.05],cot:[1,-.55,-.1],dedos:[-.12,0,1],palma:[-1,-.05,-.12],mao:`gatilho`,mira:1},apoio:1},lamina:{D:{em:`ombro`,p:[.7,1.15,.9],cot:[1,-.3,-.2],dedos:[-.15,.55,.8],palma:[-1,0,0],mao:`segura`},E:{em:`ombro`,p:[-.1,-.5,3],cot:[.6,-1,0],dedos:[-.2,.8,.5],palma:[-.3,-.2,.9],mao:`garra`}},haste:{D:{em:`ombro`,p:[.75,.1,1.3],cot:[1,-.3,-.2],dedos:[-.25,.5,.75],palma:[-1,0,0],mao:`segura`},apoio:1}}};c8.luta={lamina:c8.guarda.lamina,haste:c8.mira.haste,pistola:c8.guarda.pistola,longa:c8.guarda.longa};var l8={em:`ombro`,p:[.3,.75,1.35],cot:[.75,-1,.1],dedos:[-.1,.92,.3],palma:[-1,0,0],mao:`segura`,inverte:1},u8={em:`peito`,p:[1.75,-2.05,1.9],cot:[1,-.55,-.1],dedos:[-.75,.35,.5],palma:[-.45,0,-1],mao:`punho`},d8={D:{em:`peito`,p:[1.3,-.95,2.2],cot:[.8,-1,-.1],dedos:[-.2,.4,.9],palma:[-.55,.75,-.3],mao:`pinca`},E:{em:`peito`,p:[1.3,-.95,2.2],cot:[.8,-1,-.1],dedos:[-.2,.4,.9],palma:[-.55,.75,-.3],mao:`pinca`}},f8=class{constructor(e){this.c=e,this.W=e.ossos.map(e8),this.P=e.ossos.map(()=>Eb()),this.alvo=e.ossos.map(e8),this.alvoRaiz=Eb(),this.maos={}}i(e){return this.c.io[e]}quadroMao(e){let{cab:t}=this.c,n=t[this.i(`wrist.`+e)],r=t[this.i(`finger3-1.`+e)].clone().sub(n).normalize(),i=t[this.i(`finger2-1.`+e)].clone().sub(t[this.i(`finger5-1.`+e)]);return i.addScaledVector(r,-i.dot(r)).normalize(),{f:r,a:i,p:e===`L`?Eb().crossVectors(r,i):Eb().crossVectors(i,r)}}resolver(e,t,n=0,r={}){let i=this.c,a=this.W,o=this.P,s=i.io,c=s8[e]||s8.neutra,l=i.altura/17,u=i.cab,d=i8(0,0,c.quadril?.inc||0),f=Eb((c.quadril?.x||0)*l,(c.y||0)*l,(c.z||0)*l);i.ossos.forEach((e,t)=>{a[t].identity()}),a[0].copy(d),o[0].copy(u[0]).add(f);let p=c.col||[0,0,0],m=[`spine05`,`spine04`,`spine03`,`spine02`,`spine01`],h=[.1,.3,.55,.82,1];m.forEach((e,t)=>{let n=(c.quadril?.inc||0)*(1-h[t]*1.25);a[s[e]].copy(i8(p[0]*h[t],p[1]*h[t],(p[2]+0)*h[t]+n))});let g=c.cab||[0,0,0],_=r.cabeca||[0,0];[`neck01`,`neck02`,`neck03`,`head`].forEach((e,t)=>{let n=[.25,.45,.7,1][t],r=i8((p[0]*.35+g[0]+_[0])*n,(g[1]+_[1])*n,g[2]*n);a[s[e]].copy(i8(p[0]*(1-n)*.6,p[1],p[2]*(1-n*.7))).multiply(r)});let v=e=>{let t=i.ossos[s[e]];if(t.pai<0)return o[0];let n=v(i.ossos[t.pai].nome);return o[s[e]].copy(u[t.i]).sub(u[t.pai]).applyQuaternion(a[t.pai]).add(n)};[`breast.L`,`breast.R`].forEach(e=>{s[e]!==void 0&&a[s[e]].copy(a[s.spine02])});let y=r.olhos||[0,0];for(let e of[`eye.L`,`eye.R`])a[s[e]].copy(a[s.head]).multiply(i8(y[0],y[1],0));[`L`,`R`].forEach((e,t)=>{let n=e===`L`?1:-1;for(let t of[`pelvis`])a[s[`${t}.${e}`]].copy(a[0]);let r=v(`upperleg01.`+e).clone(),o=u[s[`foot.`+e]],d=u[s[`lowerleg01.`+e]],f=u[s[`upperleg01.`+e]],p=c.pes?.[t]||[1.1,0,6],m=Eb(n*p[0]*l*(i.quadrilFator||1),o.y+(p[3]||0)*l*1,o.z+p[1]*l);p[4]>0&&(m.y+=Math.sin(p[4]*t8)*0);let h=c.joelhos?.[t],g=h?Eb(n*h[0],h[1],h[2]):Eb(n*(.12+Math.sin((p[2]||0)*t8)*.9),0,1),_=this.ik(f,d,o,Eb(0,0,1),r,m,g);for(let t of[`upperleg01`,`upperleg02`])a[s[`${t}.${e}`]].copy(_.q1);for(let t of[`lowerleg01`,`lowerleg02`])a[s[`${t}.${e}`]].copy(_.q2);a[s[`foot.`+e]].copy(i8(0,n*(p[2]||0),0)).multiply(i8(p[4]||0,0,0)),a[s[`toe1-1.`+e]].copy(i8(0,n*(p[2]||0),0)).multiply(i8(p[4]>0?0:(p[4]||0)*.5,0,0)),this[`K`+e]=_.K}),this.med||={};let b={E:c.E,D:c.D},x=null,S=t.D?.classe,C=t.E?.classe;if(this.guardar=[],this.inverter={},this.leitura=c.varia===`leitura`,c.varia&&c8[c.varia]){let e=c8[c.varia][S]||(S||c.varia===`luta`?null:c8[c.varia].pistola);e&&(e.D&&(b.D=e.D),e.E&&!t.E&&(b.E=e.E),e.E&&t.E&&[`lamina`].includes(C)&&(b.E={...c8.guarda.lamina.D,p:[1.35,-.55,2.2]},b.D={...c8.guarda.lamina.D,p:[1.25,-1.35,2.1]}),e.apoio&&t.D?.apoio&&!t.E&&(x=t.D),!t.D&&c.item===`arma`&&(b.D={...e.D,mao:`punho`}))}if([`guarda`,`mira`,`luta`].includes(c.varia)){let e=c8[c.varia];C===`escudo`?(b.E=u8,S===`lamina`?b.D=c8.mira.lamina.D:S&&(b.D={...b.D,p:[c.varia===`mira`?.75:1.45,b.D.p[1]+(c.varia===`mira`?0:.35),b.D.p[2]-(c.varia===`mira`?0:.3)]})):C===`pistola`?(b.E=S===C?{...e[C].D,p:[e[C].D.p[0]+.85,e[C].D.p[1],e[C].D.p[2]-.2]}:e[C].D,S===C&&(b.D=b.E)):C===`lamina`&&S?S!==`lamina`&&(b.E={...e.lamina.D,p:[1.35,-.9,2]}):C===`lanterna`?b.E=l8:C===`lamina`&&(b.E=e.lamina.D,b.D=e.lamina.E)}c.varia===`lanterna`&&(C===`lanterna`?b.E=l8:b.D=l8,C===`lanterna`&&S===`pistola`&&(b.D={em:`peito`,p:[.1,.1,3.4],cot:[.7,-1,0],dedos:[-.1,0,1],palma:[-1,0,-.1],mao:`gatilho`})),c.varia===`leitura`&&(C&&C!==`papel`||(b.E=d8.E),S&&S!==`papel`||(b.D=d8.D)),c.varia===`ritual`&&t.D&&(b.D=S===`papel`?{em:`peito`,p:[.75,-1,2.2],cot:[.7,-1,-.1],dedos:[-.25,.12,1],palma:[-.15,1,0],mao:`segura`}:{em:`ombro`,p:[1.1,.55,2.3],cot:[.65,-1,-.1],dedos:[-.1,.35,1],palma:[-1,.2,0],mao:`segura`});let w={L:c.livres===1||c.livres===`E`,R:c.livres===1||c.livres===`D`},T=(e,r)=>{let i=e===`L`?1:-1,o=b[r],u=t[r];w[e]&&u&&this.guardar.push(r);let d=u&&!w[e];d&&u.solta&&o.em===`coxa`&&(o={...u.solta,mao:`solta`}),this.inverter[r]=!!o.inverte&&u?.classe===`lanterna`;let f=this.ancora(o.em,i,n,e),p=o.em===`chao`||o.em===`joelho`?e8():a[s[f.o]],m=f.p.add(Eb(i*o.p[0],o.p[1],o.p[2]).multiplyScalar(l).applyQuaternion(p)),h=e=>Eb(i*e[0],e[1],e[2]).applyQuaternion(o.mira?i8(0,0,0):p).normalize(),g=h(o.dedos),_=h(o.palma),v=a8[o.mao];d&&[`solta`,`garra`,`punho`,`bolso`,`plana`,`aberta`].includes(o.mao)&&(v=a8[u.empunha||`segura`]),this.braco(e,i,m,Eb(i*o.cot[0],o.cot[1],o.cot[2]).applyQuaternion(a[s.spine02]),g,_,v,c.ombros||0)};if(T(`R`,`D`),x){let e=this.quadroMao(`R`),t=v(`wrist.R`).clone(),n=a[s[`wrist.R`]],r=this.centroMao(`R`),i=new yr().makeBasis(e.a.clone().cross(e.f).normalize(),e.a,e.f),o=e8().setFromRotationMatrix(i),l=Eb(...x.apoio.p).applyQuaternion(o).add(r.sub(u[s[`wrist.R`]])).applyQuaternion(n).add(t),d=Eb(0,0,1).applyQuaternion(o).applyQuaternion(n),f=Eb(0,1,0).applyQuaternion(o).applyQuaternion(n),p=Eb().crossVectors(f,d),m=x.classe===`pistola`,h=m?d.clone().multiplyScalar(.9).addScaledVector(p,-.5).addScaledVector(f,-.12):x.classe===`haste`?p.clone().multiplyScalar(-1).addScaledVector(f,.1):p.clone().multiplyScalar(-.55).addScaledVector(d,.7).addScaledVector(f,.35),g=m?p.clone().multiplyScalar(-1).addScaledVector(d,-.35):x.classe===`haste`?d.clone().multiplyScalar(-1):f.clone().addScaledVector(p,-.25);h.normalize(),g.normalize();let _=this.palmaRel(`L`,h,g),y=l.sub(_);this.braco(`L`,1,y,Eb(.75,-1,0).applyQuaternion(a[s.spine02]),h,g,a8.segura.map(e=>e*(m?.92:.8)),c.ombros||0)}else T(`L`,`E`);return i.ossos.forEach((e,t)=>{e.pai<0?this.alvo[t].copy(a[t]):this.alvo[t].copy(a[e.pai]).invert().multiply(a[t])}),this.alvoRaiz.copy(o[0]),this}centroMao(e){let{cab:t}=this.c,n=this.quadroMao(e),r=t[this.i(`wrist.`+e)],i=t[this.i(`finger3-1.`+e)],a=t[this.i(`finger2-1.`+e)].clone().add(t[this.i(`finger5-1.`+e)]).multiplyScalar(.5),o=i.distanceTo(r);return r.clone().lerp(a,.92).addScaledVector(n.p,o*.36)}palmaRel(e,t,n){let r=this.quadroMao(e),i=r8(r.f,r.p,t,n);return this.centroMao(e).sub(this.c.cab[this.i(`wrist.`+e)]).applyQuaternion(i)}ancora(e,t,n,r){let i=this.c,a=i.cab,o=i.io,s=this.P,c=this.W,l=this.medidas,u=(e,t)=>{let n=Eb().copy(t).sub(a[o[e]]).applyQuaternion(c[o[e]]),r=i.ossos[o[e]],l=Eb(),u=e=>{let t=i.ossos[e];return t.pai<0?s[0].clone():a[e].clone().sub(a[t.pai]).applyQuaternion(c[t.pai]).add(u(t.pai))};return l=u(r.i),{p:n.add(l),o:e}},d=a[o[`upperleg01.L`]].y,f=a[o[`upperarm01.L`]].distanceTo(a[o[`lowerarm01.L`]])+a[o[`lowerarm01.L`]].distanceTo(a[o[`wrist.L`]]);switch(e){case`coxa`:{let e=a[o[`upperarm01.`+r]];return u(`root`,Eb(t*Math.max(l.quadril+n*.7+.12,Math.abs(e.x)+.1),e.y-f*.955,.05))}case`quadril`:return u(`root`,Eb(t*(l.quadril+n*.6),d+.75*i.altura/17,.1));case`cintura`:return u(`root`,Eb(t*(l.cintura+n+.25),a[o.spine04].y+.1,0));case`barriga`:return u(`spine04`,Eb(0,a[o.spine03].y-.25,l.barriga+n));case`peito`:return u(`spine02`,Eb(0,a[o.spine02].y+1.75*i.altura/17,l.peito+n*.8));case`ombro`:return u(`spine01`,a[o[`upperarm01.`+r]].clone());case`rosto`:return u(`head`,Eb(0,a[o[`eye.L`]].y-.55,a[o[`eye.L`]].z+.4));case`orelha`:return u(`head`,Eb(t*.95*i.altura/17,a[o[`eye.L`]].y-.1,0));case`chao`:return{p:Eb(0,i.chao,0),o:`root`};case`joelho`:return{p:this[`K`+r].clone(),o:`root`}}return u(`spine02`,Eb())}ik(e,t,n,r,i,a,o){let s=e.distanceTo(t),c=t.distanceTo(n),l=a.clone().sub(i),u=Math.min(l.length(),(s+c)*.9985);l.normalize();let d=i.clone().addScaledVector(l,u),f=Eb().crossVectors(o,l).normalize(),p=Math.acos(Sn.clamp((s*s+u*u-c*c)/(2*s*u),-1,1)),m=Eb().crossVectors(l,f).normalize(),h=i.clone().addScaledVector(l,Math.cos(p)*s).addScaledVector(m,Math.sin(p)*s),g=Eb().crossVectors(r,n.clone().sub(e)).normalize();return{q1:r8(t.clone().sub(e),g,h.clone().sub(i),f),q2:r8(n.clone().sub(t),g,d.clone().sub(h),f),K:h,T:d}}braco(e,t,n,r,i,a,o,s){let c=this.c,l=this.W,u=c.io,d=c.cab,f=t=>u[`${t}.${e}`],p=l[u.spine01],m=e=>{let t=c.ossos[e];return t.pai<0?this.P[0].clone():d[e].clone().sub(d[t.pai]).applyQuaternion(l[t.pai]).add(m(t.pai))};l[f(`clavicle`)].copy(p),l[f(`shoulder01`)].copy(p);let h=m(f(`upperarm01`)),g=n.clone().sub(h).normalize().clone().applyQuaternion(p.clone().invert()),_=Math.max(0,g.y+.25)*22+s*14,v=Math.max(0,g.z)*12+Math.max(0,-t*g.x)*14,y=p.clone().multiply(i8(0,-t*v,t*_));l[f(`clavicle`)].copy(y),l[f(`shoulder01`)].copy(y),h=m(f(`upperarm01`));let b=d[f(`upperarm01`)],x=d[f(`lowerarm01`)],S=d[f(`wrist`)],C=b.clone().lerp(S,.5),w=this.ik(b,x,S,x.clone().sub(C),h,n,r);l[f(`upperarm01`)].copy(p.clone().slerp(w.q1,.93)),l[f(`upperarm01`)].copy(w.q1),l[f(`upperarm02`)].copy(w.q1),l[f(`lowerarm01`)].copy(w.q2);let T=this.quadroMao(e),E=r8(T.f,T.p,i,a),D=w.q2.clone().invert().multiply(E),O=S.clone().sub(x).normalize(),k=O.clone().multiplyScalar(Eb(D.x,D.y,D.z).dot(O)),A=new Cn(k.x,k.y,k.z,D.w).normalize();A.w<0&&(A.x*=-1,A.y*=-1,A.z*=-1,A.w*=-1),l[f(`lowerarm01`)].copy(w.q2).multiply(e8().slerp(A,.22)),l[f(`lowerarm02`)].copy(w.q2).multiply(e8().slerp(A,.62)),l[f(`wrist`)].copy(E);for(let e=1;e<=4;e++)l[f(`metacarpal`+e)].copy(E);let ee=Eb().crossVectors(T.f,T.p).normalize();for(let e=1;e<=5;e++){let t=o[e-1];if(e===1){let e=d[f(`finger1-2`)].clone().sub(d[f(`finger1-1`)]).normalize(),n=T.p.clone().multiplyScalar(.75).addScaledVector(T.a,-.65),r=Eb().crossVectors(e,n).normalize();[.35,.8,1.35].forEach((e,n)=>l[f(`finger1-${n+1}`)].copy(E).multiply(e8().setFromAxisAngle(r,t*e)))}else{let n=0;[.95,1.15,.75].forEach((r,i)=>{n+=t*r,l[f(`finger${e}-${i+1}`)].copy(E).multiply(e8().setFromAxisAngle(ee,n))})}}}aplicar(e){let t=this.c.bones,n=0;return this.alvo.forEach((r,i)=>{e>=1?t[i].quaternion.copy(r):(t[i].quaternion.slerp(r,e),n=Math.max(n,1-Math.abs(t[i].quaternion.dot(r))))}),e>=1?t[0].position.copy(this.alvoRaiz):(t[0].position.lerp(this.alvoRaiz,e),n=Math.max(n,t[0].position.distanceTo(this.alvoRaiz)*.02)),n}},p8={neutra:[`Neutra`,{}],seria:[`Séria`,{"eyebrows-left-down":.45,"eyebrows-right-down":.45,"mouth-compression":.4,"mouth-depression":.15}],confiante:[`Confiante`,{"mouth-corner-puller":.55,"eyebrows-left-extern-up":.45,"eye-left-slit":.15,"eye-right-slit":.25}],assustada:[`Assustada`,{"eyebrows-left-inner-up":.9,"eyebrows-right-inner-up":.9,"eyebrows-left-up":.6,"eyebrows-right-up":.6,"eye-left-opened-up":.9,"eye-right-opened-up":.9,"mouth-open":.35,"mouth-retraction":.5}],irritada:[`Irritada`,{"eyebrows-left-down":1,"eyebrows-right-down":1,"nose-left-elevation":.5,"nose-right-elevation":.5,"nose-compression":.4,"eye-left-slit":.3,"eye-right-slit":.3,"mouth-upward-retraction":.35,"mouth-depression":.2}],cansada:[`Cansada`,{"eye-left-closure":.34,"eye-right-closure":.34,"eyebrows-left-inner-up":.45,"eyebrows-right-inner-up":.45,"mouth-depression":.35}],desconfiada:[`Desconfiada`,{"eye-left-slit":.55,"eye-right-slit":.35,"eyebrows-left-down":.75,"eyebrows-right-extern-up":.8,"mouth-pursing":.25,"mouth-depression":.2}],triste:[`Triste`,{"eyebrows-left-inner-up":1,"eyebrows-right-inner-up":1,"eye-left-closure":.18,"eye-right-closure":.18,"mouth-depression":.6}],dor:[`Com dor`,{"eye-left-closure":.6,"eye-right-closure":.45,"eyebrows-left-down":.7,"eyebrows-right-down":.7,"eyebrows-left-inner-up":.5,"eyebrows-right-inner-up":.5,"mouth-retraction":.7,"mouth-open":.2,"nose-compression":.4}],grito:[`Gritando`,{"mouth-open":1,"eyebrows-left-down":.8,"eyebrows-right-down":.8,"nose-left-elevation":.6,"nose-right-elevation":.6,"neck-platysma":.7}],transe:[`Em transe`,{"eye-left-opened-up":.5,"eye-right-opened-up":.5,"mouth-open":.18}],sorriso:[`Sorrindo`,{"mouth-corner-puller":.95,"mouth-elevation":.2,"eye-left-slit":.2,"eye-right-slit":.2}],fechados:[`Olhos fechados`,{"eye-left-closure":1,"eye-right-closure":1}]},m8=Math.PI,h8=(e,t)=>Array.from({length:e},(n,r)=>t(r,r/(e-1||1))),g8=(e,t,n,r,i,a=.1)=>_3(e,[[t-.05,i],[t-.05,r],[t+.06,r-.08],[n-.08,r-.08],[n+.06,r+.06],[n+.06,i]],a,.02,[[[t+.02,i-.02],[n-.01,i-.02],[n-.01,r+.06],[n-.1,r],[t+.08,r],[t+.02,r+.05]]]),_8=(e,t,n)=>_3(e,[[t,n],[t+.07,n],[t+.12,n-.17],[t+.15,n-.26],[t+.08,n-.22],[t+.03,n-.1]],.07,.015),v8=(e,t,n,r,i=.2)=>K(W(e,i*.75,.06,n-t,[0,r,(t+n)/2],[],.01),h8(Math.round((n-t)/.1),n=>W(e,i,.05,.055,[0,r+.045,t+.05+n*.1],[],.008))),y8=(e,t)=>{let n=U(`polimero`,`#121314`),r=f3(`#7d2a26`,.35);return K(W(n,.3,.09,.62,[0,t,e],[],.02),_3(n,[[e-.28,t],[e-.28,t+.36],[e-.2,t+.42],[e+.2,t+.42],[e+.28,t+.36],[e+.28,t]],.34,.04,[[[e-.4,t+.06],[e-.4,t+.06],[e-.4,t+.07]]]),G(n,.16,.08,`z`,[0,t+.22,e+.31]),G(r,.13,.01,`z`,[0,t+.22,e+.355]),G(d3(`#c21a12`,.8),.1,.01,`z`,[0,t+.22,e-.286]),G(n,.06,.1,`x`,[.2,t+.2,e]))},b8=(e,t,n,r,i,a,o=`#8e1a1c`)=>{e.save(),e.translate(n,r),e.rotate(a),e.globalAlpha=.78,e.strokeStyle=e.fillStyle=o,e.lineWidth=i*.09,e.font=`800 ${i}px Arial Narrow, Arial`,e.textAlign=`center`,e.textBaseline=`middle`;let s=e.measureText(t).width;e.strokeRect(-s/2-i*.3,-i*.72,s+i*.6,i*1.44),e.fillText(t,0,i*.05),e.restore()},x8=(e,t,n,r,i,a)=>{e.save(),e.translate(n-i/2,r-i/2),e.scale(i/512,i/512),e.lineWidth=14,e.lineCap=e.lineJoin=`round`,e.strokeStyle=e.fillStyle=a,T4[t](e),e.restore()};function S8(e={},t=`#d5ccb4`){return x3(724,1024,(n,r,i)=>{n.fillStyle=t,n.fillRect(0,0,r,i);let a=n.createRadialGradient(r/2,i/2,200,r/2,i/2,720);a.addColorStop(0,`rgba(120,90,40,0)`),a.addColorStop(1,`rgba(90,60,20,.42)`),n.fillStyle=a,n.fillRect(0,0,r,i),x8(n,`ordem`,100,100,110,`#2a2622`),n.fillStyle=`#231f1b`,n.font=`700 40px Georgia`,n.fillText(`ORDO REALITAS`,180,92),n.font=`22px Georgia`,n.fillText(`Relatório de ocorrência paranormal`,180,128),n.fillRect(50,175,r-100,3);let o=7,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<24;e++){let t=220+e*27,i=(e%6==5?.4:.86+s()*.14)*(r-110);e%7==3&&(n.fillStyle=`#15120f`,n.fillRect(55+s()*200,t-3,200+s()*150,20)),n.fillStyle=`rgba(45,38,30,.62)`;let a=55;for(;a<55+i;){let e=14+s()*62;n.fillRect(a,t+4,Math.min(e,55+i-a),7),a+=e+9}}b8(n,`CONFIDENCIAL`,r*.62,i*.87,50,-.16),n.fillStyle=`#231f1b`,n.font=`italic 26px Georgia`,n.fillText((e.codinome||e.nome||``).slice(0,26),60,i-60)})}var C8={em:`coxa`,p:[.42,.1,.3],cot:[.4,-.1,-1],dedos:[.03,-1,.12],palma:[-1,-.05,-.1]},w8={em:`peito`,p:[.62,-1.1,2.15],cot:[.6,-1,-.1],dedos:[-.3,.25,1],palma:[-1,0,-.3]},T8={em:`coxa`,p:[1.05,2.1,1.7],cot:[.4,-.4,-1],dedos:[-.15,.02,1],palma:[-1,0,-.15]},E8=(e,t,n,r,i,a,o={})=>({slot:`mao`,sub:e,nome:t,classe:n,f:r,zonas:i,cor:a,...o}),ex={pistola:E8(`Armas de fogo`,`Pistola`,`pistola`,function([e=`#26282b`,t=`#17181a`]=[]){let n=U(`metal`,e,{rough:.36}),r=U(`polimero`,t),i=U(`metal`,`#0b0b0c`,{rough:.7}),a=U(`aco`,`#8c9094`);return K(_3(n,[[-.66,.5],[-.68,.62],[-.62,.82],[-.56,.85],[1.26,.85],[1.33,.78],[1.33,.5]],.26,.04),h8(7,e=>W(i,.268,.24,.022,[0,.68,-.55+e*.055],[.12,0,0],.004)),W(a,.12,.05,.42,[.075,.825,.3],[],.015),G(i,.075,.06,`z`,[0,.68,1.325]),G(a,.062,.3,`z`,[0,.68,1.22]),G(i,.044,.02,`z`,[0,.68,1.372]),W(i,.1,.07,.07,[0,.885,-.55],[],.01),W(i,.05,.075,.09,[0,.885,1.2],[],.01),_3(r,[[-.68,.5],[1.24,.5],[1.24,.38],[.9,.34],[.3,.32],[-.4,.32],[-.62,.4]],.24,.03),_3(r,[[-.3,.4],[.27,.4],[.22,.12],[.12,-.3],[.03,-.82],[-.52,-.82],[-.5,-.6],[-.34,-.1],[-.42,.2]],.27,.06),h8(6,e=>W(i,.278,.03,.36,[0,-.12-e*.1,-.13-e*.03],[-.2,0,0],.008)),W(r,.29,.07,.62,[0,-.85,-.24],[],.02),g8(r,.26,.82,.02,.36),_8(i,.42,.32),W(i,.29,.06,.16,[0,.46,-.2],[],.01))},[`Metal`,`Armação`],[`#26282b`,`#17181a`],{empunha:`gatilho`,apoio:{p:[0,-.12,.12]}}),revolver:E8(`Armas de fogo`,`Revólver`,`pistola`,function([e=`#6f7479`,t=`#4d2c17`]=[]){let n=U(`aco`,e,{rough:.3}),r=U(`madeira`,t),i=U(`metal`,`#0c0c0d`,{rough:.7}),a=U(`latao`);return K(G(n,.1,1.35,`z`,[0,.74,1.05]),G(i,.058,.02,`z`,[0,.74,1.732]),W(n,.13,.14,1,[0,.6,.88],[],.03),W(n,.06,.07,1.25,[0,.86,1.02],[],.01),_3(n,[[1.5,.88],[1.66,.88],[1.62,1],[1.55,.99]],.04,.01),G(n,.235,.46,`z`,[0,.62,.16]),h8(6,e=>{let t=e/6*m8*2;return K(G(i,.055,.47,`z`,[Math.cos(t)*.236,.62+Math.sin(t)*.236,.23]),G(a,.052,.012,`z`,[Math.cos(t+.52)*.15,.62+Math.sin(t+.52)*.15,-.076]))}),_3(n,[[-.36,.42],[-.4,.7],[-.16,.92],[.44,.93],[.44,.4],[.4,.3],[-.24,.28]],.2,.03,[[[-.07,.4],[-.07,.85],[.39,.85],[.39,.4]]]),_3(n,[[-.36,.72],[-.54,.92],[-.6,.87],[-.5,.74],[-.4,.6]],.08,.02),g8(n,.02,.52,0,.34,.09),_8(i,.2,.3),_3(r,[[-.36,.5],[-.1,.34],[.06,.2],[.05,-.1],[.02,-.45],[-.02,-.72],[-.2,-.82],[-.52,-.74],[-.54,-.5],[-.4,-.12],[-.42,.2],[-.5,.42]],.29,.1),G(a,.04,.3,`x`,[0,-.15,-.15]))},[`Metal`,`Cabo`],[`#6f7479`,`#4d2c17`],{empunha:`gatilho`,apoio:{p:[0,-.12,.1]}}),submetralhadora:E8(`Armas de fogo`,`Submetralhadora`,`longa`,function([e=`#1f2123`,t=`#161718`]=[]){let n=U(`metal`,e,{rough:.45}),r=U(`polimero`,t),i=U(`metal`,`#0b0b0c`,{rough:.7});return K(G(n,.19,2.4,`z`,[0,.74,.25],.19,18),_3(n,[[-.95,.34],[-.95,.72],[1.2,.72],[1.2,.34],[.5,.28]],.27,.05),_3(r,[[-.26,.36],[.2,.36],[.16,.02],[.03,-.42],[0,-.78],[-.38,-.78],[-.34,-.35],[-.24,0]],.25,.08),g8(r,.2,.6,.03,.34),_8(i,.33,.3),_3(i,[[.68,.36],[.98,.36],[1,0],[1.12,-.55],[1.3,-1.02],[1.02,-1.12],[.82,-.6],[.7,-.05]],.16,.03),_3(r,[[1.15,.5],[1.2,.92],[2.2,.9],[2.28,.74],[2.25,.46],[1.7,.4]],.34,.09),G(n,.07,.5,`z`,[0,.72,2.5]),h3(n,.13,.025,[0,.98,2.2]),G(n,.1,.2,`z`,[0,.72,2.68]),G(i,.06,.02,`z`,[0,.72,2.79]),G(n,.09,.18,`x`,[0,.98,-.7]),[-1,1].map(e=>W(n,.04,.09,1.3,[e*.13,.66,-1.55],[],.015)),W(r,.3,.95,.1,[0,.4,-2.2],[],.04),W(n,.28,.1,.3,[0,.66,-1],[],.02),G(i,.03,.16,`x`,[-.2,.9,1.35]))},[`Metal`,`Polímero`],[`#1f2123`,`#161718`],{empunha:`gatilho`,apoio:{p:[0,.42,1.75]},so:`D`}),escopeta:E8(`Armas de fogo`,`Escopeta`,`longa`,function([e=`#2b2c2e`,t=`#5b3519`]=[]){let n=U(`metal`,e,{rough:.36}),r=U(`madeira`,t),i=U(`metal`,`#0b0b0c`,{rough:.7});return K(G(n,.115,4.5,`z`,[0,.78,3.2]),G(i,.09,.02,`z`,[0,.78,5.455]),G(n,.1,3.3,`z`,[0,.53,2.6]),G(n,.115,.14,`z`,[0,.53,4.3]),m3(U(`latao`),.035,[0,.92,5.3]),_3(n,[[-.42,.36],[-.5,.7],[-.34,.92],[1.05,.92],[1.05,.38],[.7,.32]],.3,.06),W(i,.02,.17,.5,[.156,.74,.42],[],.005),_3(r,[[1.75,.44],[1.7,.6],[1.78,.72],[2.95,.72],[3.02,.6],[2.96,.4],[2.4,.34]],.34,.13),h8(8,e=>W(i,.345,.035,.03,[0,.5,1.95+e*.12],[],.005)),g8(n,.1,.62,.02,.36),_8(i,.28,.32),_3(r,[[-.4,.76],[-.36,.4],[.05,.34],[.02,.08],[-.25,-.02],[-.7,-.04],[-1.6,-.2],[-3.05,-.48],[-3.12,.4],[-2.2,.54],[-1.1,.52],[-.75,.58]],.27,.11),W(U(`borracha`),.29,.92,.12,[0,-.04,-3.12],[-.07,0,0],.04))},[`Metal`,`Madeira`],[`#2b2c2e`,`#5b3519`],{empunha:`gatilho`,apoio:{p:[0,.38,2.35]},so:`D`}),fuzil:E8(`Armas de fogo`,`Fuzil de assalto`,`longa`,function([e=`#232527`,t=`#1a1b1d`]=[]){let n=U(`metal`,e,{rough:.5}),r=U(`polimero`,t),i=U(`metal`,`#0c0c0d`,{rough:.65});return K(_3(n,[[-1.1,.5],[-1.1,.92],[1.15,.92],[1.15,.5]],.32,.05),_3(n,[[-.95,.3],[-1.05,.52],[1.12,.52],[1.12,.3],[.62,.26],[.4,.3]],.28,.04),W(i,.02,.2,.55,[.165,.74,.4],[],.005),W(n,.06,.07,.3,[.19,.66,-.1],[],.01),_3(r,[[-.26,.36],[.2,.36],[.16,.05],[.02,-.42],[-.04,-.8],[-.4,-.8],[-.36,-.4],[-.25,0]],.25,.08),g8(n,.2,.64,.04,.32),_8(i,.34,.28),_3(r,[[.66,.32],[1.12,.32],[1.12,.1],[1.17,-.4],[1.3,-.95],[.86,-1.05],[.72,-.5],[.66,0]],.2,.04),h8(5,e=>W(i,.21,.03,.4,[0,-.12-e*.17,.93+e*e*.012],[.14,0,0],.006)),G(r,.2,2.4,`z`,[0,.71,2.36],.2,8),h8(7,e=>K(W(i,.43,.1,.2,[0,.71,1.45+e*.3],[],.03))),v8(i,-1,3.5,.94),G(n,.075,1.3,`z`,[0,.71,4.15]),G(i,.115,.42,`z`,[0,.71,4.92]),h8(4,e=>W(n,.24,.03,.05,[0,.71,4.8+e*.08],[],.005)),_3(n,[[3.62,.85],[3.95,.85],[3.82,1.2],[3.72,1.2]],.07,.02),G(n,.115,1.15,`z`,[0,.7,-1.65]),_3(r,[[-1.5,.88],[-1.5,.5],[-2.05,.38],[-2.62,-.02],[-2.82,-.02],[-2.82,.9]],.26,.06),W(U(`borracha`),.28,.96,.1,[0,.44,-2.86],[],.04),y8(.2,1.02),G(i,.035,.5,`x`,[0,.4,-.55]))},[`Metal`,`Polímero`],[`#232527`,`#1a1b1d`],{empunha:`gatilho`,apoio:{p:[0,.42,2.1]},so:`D`}),precisao:E8(`Armas de fogo`,`Fuzil de precisão`,`longa`,function([e=`#1e2022`,t=`#373a2f`]=[]){let n=U(`metal`,e,{rough:.42}),r=U(`polimero`,t),i=U(`metal`,`#0b0b0c`,{rough:.7});return K(_3(r,[[-.35,.3],[-.4,.62],[2.7,.66],[3,.56],[2.9,.4],[1.4,.3],[.7,.26]],.34,.09),_3(r,[[-.3,.42],[.18,.42],[.14,.05],[0,-.5],[-.06,-.76],[-.42,-.74],[-.36,-.2],[-.8,.06],[-1.5,-.02],[-2.9,-.3],[-2.95,.56],[-1.6,.6]],.27,.1,[[[-.75,.4],[-.95,.16],[-1.7,.1],[-1.9,.38]]]),W(U(`borracha`),.29,.9,.12,[0,.13,-2.98],[],.04),W(r,.24,.2,.9,[0,.72,-2.1],[],.06),G(n,.15,2.1,`z`,[0,.76,.55]),G(n,.085,4.4,`z`,[0,.76,3.7],.07),G(i,.13,.5,`z`,[0,.76,6.05]),G(i,.055,.02,`z`,[0,.76,6.31]),g8(n,.18,.64,.04,.32),_8(i,.34,.28),_3(i,[[.8,.3],[1.32,.3],[1.32,-.2],[.84,-.16]],.22,.03),G(n,.04,.42,`x`,[.32,.7,-.2]),m3(n,.075,[.54,.66,-.2]),G(i,.13,1.7,`z`,[0,1.28,.45]),G(i,.13,.5,`z`,[0,1.28,1.5],.22),G(i,.22,.4,`z`,[0,1.28,1.93]),G(i,.17,.4,`z`,[0,1.28,-.55]),G(f3(`#4a3a78`,.75),.19,.01,`z`,[0,1.28,2.135]),G(f3(`#24303a`,.8),.14,.01,`z`,[0,1.28,-.755]),G(i,.09,.22,`y`,[0,1.46,.5]),G(i,.09,.2,`x`,[.18,1.28,.5]),[0,1].map(e=>W(i,.26,.4,.14,[0,1.05,.05+e*.95],[],.03)),[-1,1].map(e=>q(G(n,.045,1.6,`z`,[0,0,-.8]),[e*.12,.42,2.8],[0,e*.06,0])))},[`Metal`,`Coronha`],[`#1e2022`,`#373a2f`],{empunha:`gatilho`,apoio:{p:[0,.34,2]},so:`D`}),faca:E8(`Armas brancas`,`Faca tática`,`lamina`,function([e=`#8f9396`,t=`#17181a`]=[]){let n=U(`aco`,e),r=U(`borracha`,t),i=U(`metal`,`#222326`);return K(b3(n,h8(9,(e,t)=>[0+t*t*.1,.55+t*1.75,e===8?.01:t>.7?.17*(1-(t-.7)/.32)+.01:.17]),.035),h8(6,e=>W(i,.05,.05,.06,[0,.75+e*.09,-.15],[.5,0,0],.005)),W(i,.16,.08,.56,[0,.5,0],[],.03),_3(r,[[-.17,.46],[.17,.46],[.13,.2],[.17,-.05],[.12,-.3],[.18,-.62],[-.18,-.62],[-.14,-.2]],.2,.07),G(i,.06,.22,`x`,[0,-.5,0]))},[`Lâmina`,`Cabo`],[`#8f9396`,`#17181a`]),machete:E8(`Armas brancas`,`Facão`,`lamina`,function([e=`#686c6e`,t=`#2a1d14`]=[]){let n=U(`aco`,e,{rough:.42}),r=U(`madeira`,t),i=U(`latao`,`#6b5a39`);return K(b3(n,h8(12,(e,t)=>[.02+t*t*.2,.5+t*4.3,e===11?.05:.2+t*.16]),.028),_3(r,[[-.2,.55],[.2,.55],[.16,.1],[.2,-.3],[.3,-.72],[-.05,-.8],[-.18,-.5],[-.16,0]],.22,.07),h8(3,e=>G(i,.045,.235,`x`,[0,.35-e*.38,0])))},[`Lâmina`,`Cabo`],[`#686c6e`,`#2a1d14`]),katana:E8(`Armas brancas`,`Katana`,`lamina`,function([e=`#b4b8bb`,t=`#121214`,n=`#5c0f13`]=[]){let r=U(`aco`,e,{rough:.16}),i=U(`couro`,t),a=U(`pano`,n),o=U(`latao`,`#50422a`,{rough:.5}),s=e=>-.55*e*e;return K(b3(r,h8(20,(e,t)=>[s(t),.72+t*6.9,e===19?.01:t>.93?.15*(1-(t-.93)/.09)+.02:.15-t*.03]),.038),g3(o,[[0,.58],[.38,.58],[.4,.62],[.38,.66],[0,.66]]),G(o,.13,.14,`y`,[0,.74,0]),g3(i,[[0,-1.75],[.14,-1.72],[.15,-1.2],[.13,-.5],[.15,.3],[.155,.58],[0,.58]]),h8(13,e=>K(W(a,.3,.05,.33,[0,.42-e*.165,0],[.55,0,0],.02),W(a,.3,.05,.33,[0,.42-e*.165,0],[-.55,0,0],.02))),G(o,.155,.12,`y`,[0,-1.72,0]))},[`Lâmina`,`Cabo`,`Trançado`],[`#b4b8bb`,`#121214`,`#5c0f13`]),machado:E8(`Armas brancas`,`Machado`,`lamina`,function([e=`#7e8285`,t=`#6a4524`,n=`#7a1114`]=[]){let r=U(`aco`,e,{rough:.4}),i=U(`madeira`,t),a=U(`metal`,n,{metal:.2,rough:.5});return K(_3(i,[[-.14,-1.7],[.22,-1.8],[.2,-1.3],[.12,0],[.13,2],[.14,3.75],[-.12,3.75],[-.12,2],[-.13,0]],.2,.08),_3(a,[[-.55,3.15],[-.55,3.6],[.2,3.72],[.62,3.9],[.62,2.85],[.2,3.1]],.26,.05),_3(r,[[.6,3.92],[1,4.12],[1.12,3.5],[1,2.6],[.6,2.83]],.08,.035),W(r,.28,.5,.12,[0,3.37,-.58],[],.03))},[`Fio`,`Cabo`,`Cabeça`],[`#7e8285`,`#6a4524`,`#7a1114`]),taco:E8(`Armas brancas`,`Taco com arame`,`lamina`,function([e=`#7a5630`,t=`#2a1a12`]=[]){let n=U(`madeira`,e),r=U(`couro`,t),i=U(`metal`,`#6a6d70`,{rough:.45});return K(g3(n,[[0,-1],[.2,-.98],[.2,-.86],[.13,-.75],[.125,.8],[.18,2.4],[.31,4],[.33,5.2],[.27,5.55],[0,5.62]]),G(r,.145,1.55,`y`,[0,.02,0],.14),v3(i,h8(90,(e,t)=>{let n=t*5*m8*2,r=.3+.03*t;return[Math.cos(n)*r,3.6+t*1.7,Math.sin(n)*r]}),.022,!1,260),h8(34,e=>{let t=e/34,n=t*5*m8*2;return q(G(i,.014,.24,`z`),[Math.cos(n)*.33,3.6+t*1.7,Math.sin(n)*.33],[e,e*2,0])}))},[`Madeira`,`Empunhadura`],[`#7a5630`,`#2a1a12`]),marreta:E8(`Armas brancas`,`Marreta`,`haste`,function([e=`#4a4d50`,t=`#6e4a28`]=[]){let n=U(`metal`,e,{rough:.55}),r=U(`madeira`,t),i=U(`borracha`,`#151515`);return K(G(r,.14,6.6,`y`,[0,1.6,0],.12),G(i,.16,1.5,`y`,[0,-.6,0],.15),W(n,.62,.62,1.5,[0,4.75,0],[],.1),[-1,1].map(e=>G(n,.33,.22,`z`,[0,4.75,e*.78],.33,8)))},[`Cabeça`,`Cabo`],[`#4a4d50`,`#6e4a28`],{apoio:{p:[0,1.5,0]},so:`D`}),lanca:E8(`Armas brancas`,`Lança`,`haste`,function([e=`#80858a`,t=`#33261b`]=[]){let n=U(`aco`,e,{rough:.3}),r=U(`madeira`,t),i=U(`pano`,`#5d1013`);return K(G(r,.125,13.4,`y`,[0,.2,0],.115),b3(n,h8(10,(e,t)=>[0,6.9+t*2,e===9?.006:.06+Math.sin(Math.min(1,t*1.6+.1)*m8*.62)*.2*(1-t*.5)]),.05,!0),G(n,.15,.5,`y`,[0,6.75,0],.1),G(i,.15,.8,`y`,[0,6.1,0]),h8(3,e=>q(W(i,.02,.9,.14,[0,-.45,0],[],.008),[0,5.9,-.14+e*.05],[.2+e*.12,e*.9,0])),G(n,.13,.3,`y`,[0,-6.6,0],.15))},[`Ponta`,`Haste`],[`#80858a`,`#33261b`],{apoio:{p:[0,2,0]},solta:T8,so:`D`}),escudo:E8(`Proteção`,`Escudo balístico`,`escudo`,function([e=`#1c1e20`,t=`#c9cbc7`]=[],n){let r=U(`polimero`,e,{rough:.55}),i=U(`metal`,`#34373a`),a=f3(`#8ea3a8`,.35),o=n?.lado===`E`?1:-1,s=4.6,c=8.4,l=5.5,u=(e,t,n,r,i=0)=>{let a=new gl(l+i,l+i,t,28,1,!0,-e/2/l,e/l);return a.translate(0,r,-5.5),a.rotateY(o*m8/2),n.side=2,new ac(a,n)},d=new vf({map:x3(1024,256,(e,n,r)=>{e.clearRect(0,0,n,r),e.fillStyle=t,e.textAlign=`center`,e.font=`700 150px Arial Narrow, Arial`,e.fillText(`ORDEM`,n/2,175)}),transparent:!0,roughness:.8,side:2}),f=K(u(s,c*.6,r,-8.4*.2),u(s,c*.13,r,c*.435),u(s*.2,c*.28,r,c*.235).rotateY(0),u(s*.62,c*.27,a,c*.235,.01),[-1,1].map(e=>{let t=new gl(l,l,c*.28,6,1,!0,e*s*.405/l-s*.095/l,s*.19/l);return t.translate(0,c*.235,-5.5),t.rotateY(o*m8/2),new ac(t,r)}),u(s*.62,.1,i,c*.1,.04),u(s*.62,.1,i,c*.37,.04),u(s*.5,s*.125,d,-1.008,.02));return f.children[2].visible=!1,f.remove(f.children[2]),K(q(f,[o*1.3,0,0]),G(U(`borracha`),.12,1.3,`y`,[0,0,0]),[-1,1].map(e=>W(i,1.25,.12,.16,[o*.62,e*.62,0],[],.03)),W(i,.1,1.6,.5,[o*1.2,0,0],[],.04))},[`Corpo`,`Inscrição`],[`#1c1e20`,`#c9cbc7`],{empunha:`punho`,so:`E`,nivel:`mao`}),adaga:E8(`Ritual`,`Adaga ritual`,`lamina`,function([e=`#74787c`,t=`#c4b697`,n=`#7c0b10`]=[]){let r=U(`aco`,e,{rough:.34}),i=U(`osso`,t),a=U(`latao`,`#6d5426`,{rough:.5}),o=U(`ceramica`,n,{rough:.1,brilho:n,brilhoI:.35});return K(b3(r,h8(26,(e,t)=>[Math.sin(t*13)*.1*(1-t*.6),.62+t*2.5,e===25?.006:.19*(1-t*.75)]),.045,!0),[-1,1].map(e=>v3(a,[[0,.55,0],[0,.6,e*.28],[0,.8,e*.5],[0,.74,e*.62]],.055)),m3(a,.15,[0,.55,0],[.8,.8,1]),[-1,1].map(e=>m3(o,.07,[e*.1,.56,0])),g3(i,[[0,-.66],[.1,-.62],[.13,-.4],[.09,-.2],[.12,0],[.1,.22],[.14,.45],[0,.5]]),h8(4,e=>h3(a,.115,.018,[0,-.5+e*.28,0],[m8/2,0,0])),m3(o,.12,[0,-.76,0]),h3(a,.1,.03,[0,-.68,0],[m8/2,0,0]))},[`Lâmina`,`Cabo`,`Pedra`],[`#74787c`,`#c4b697`,`#7c0b10`]),foice:E8(`Ritual`,`Foice de colheita`,`lamina`,function([e=`#6f7376`,t=`#3a2618`]=[]){let n=U(`aco`,e,{rough:.4}),r=U(`madeira`,t),i=U(`metal`,`#2c2d2f`);return K(G(r,.12,1.6,`y`,[0,-.1,0],.13),G(i,.15,.22,`y`,[0,.75,0]),b3(n,h8(22,(e,t)=>{let n=-2.75+t*3.6;return[.95+Math.cos(n)*1.05,1.62-Math.sin(n)*-1+.45-.35,e===21?.008:.17*(1-t*.75)+.01]}),.035))},[`Lâmina`,`Cabo`],[`#6f7376`,`#3a2618`]),cajado:E8(`Ritual`,`Cajado ritual`,`haste`,function([e=`#2a1d15`,t=`#6b0d11`]=[]){let n=U(`madeira`,e),r=U(`metal`,`#4b3f2c`,{rough:.5}),i=U(`ceramica`,t,{rough:.1,brilho:t,brilhoI:.8}),a=U(`osso`,`#b7a888`);return K(v3(n,h8(14,(e,t)=>[Math.sin(e*2.1)*.06,-6.4+t*13,Math.cos(e*1.7)*.06]),.15,!1,90),h8(4,e=>v3(n,h8(8,(t,n)=>{let r=e*m8/2+n*1.3,i=.1+Math.sin(n*m8)*.55;return[Math.cos(r)*i,6.4+n*1.7,Math.sin(r)*i]}),.06)),m3(i,.3,[0,7.25,0]),h8(3,e=>h3(r,.17,.035,[0,5.9-e*.16,0],[m8/2,0,0])),G(U(`couro`,`#3a2417`),.19,1.3,`y`,[0,0,0]),h8(3,e=>q(K(G(a,.035,.5,`y`,[0,-.4,0],.06),v3(r,[[0,0,0],[.02,-.1,0],[0,-.18,0]],.012)),[Math.cos(e*2.1)*.22,5.8,Math.sin(e*2.1)*.22])))},[`Madeira`,`Núcleo`],[`#2a1d15`,`#6b0d11`],{apoio:{p:[0,1.9,0]},solta:T8,so:`D`}),grimorio:E8(`Ritual`,`Grimório`,`papel`,function([e=`#2b1512`,t=`#6b5226`,n=`sangue`]=[],r){let i=r?.p?.simbolo||`conhecimento`,a=r?.lado===`E`?1:-1,o=U(`couro`,`#fff`,{map:x3(512,700,(n,r,a)=>{n.fillStyle=e,n.fillRect(0,0,r,a),n.fillStyle=`rgba(0,0,0,.25)`;for(let e=0;e<500;e++)n.fillRect(Math.random()*r,Math.random()*a,3,2);n.strokeStyle=t,n.lineWidth=9,n.strokeRect(34,34,r-68,a-68),n.lineWidth=3,n.strokeRect(52,52,r-104,a-104),x8(n,i,r/2,a/2,320,t)})}),s=U(`couro`,e),c=U(`papel`,`#bfae88`),l=U(`latao`,t);return{folha:1,obj:K(W(s,.07,2.5,1.8,[a*.24,0,.6],[],.02),W(c,.44,2.36,1.68,[0,0,.62],[],.02),W(s,.07,2.5,1.8,[-a*.24,0,.6],[],.02),W(s,.54,2.5,.08,[0,0,-.3],[],.03),y3(o,1.76,2.46,[a*.277,0,.6],[0,a*m8/2,0]),[-.7,.7].map(e=>W(l,.58,.26,.1,[0,e,1.5],[],.02)),[-.85,0,.85].map(e=>W(s,.6,.1,.14,[0,e,-.3],[],.03)))}},[`Capa`,`Ornamentos`],[`#2b1512`,`#6b5226`],{empunha:`livro`,simbolo:1}),vela:E8(`Ritual`,`Vela`,`objeto`,function([e=`#c9bd9c`,t=`#ffb35c`]=[]){let n=U(`osso`,e),r=U(`latao`,`#6a5228`,{rough:.5});return K(G(n,.15,1.3,`y`,[0,.55,0],.14),g3(n,[[0,1.18],[.1,1.17],[.15,1.22],[.14,1.1]]),h8(4,e=>m3(n,.05,[Math.cos(e*1.9)*.14,.9-e*.12,Math.sin(e*1.9)*.14],[1,3.4,1])),G(U(`borracha`),.012,.16,`y`,[0,1.25,0]),m3(d3(t,5),.065,[0,1.42,0],[.8,2.2,.8]),m3(d3(`#fff2d6`,7),.032,[0,1.38,0],[.8,1.8,.8]),g3(r,[[0,-.14],[.42,-.12],[.46,-.04],[.42,-.08],[.16,-.1],[.17,.1]]))},[`Cera`,`Chama`],[`#c9bd9c`,`#ffb35c`],{solta:w8,nivel:1,brilha:[1.45,1]}),crucifixo:E8(`Ritual`,`Crucifixo`,`objeto`,function([e=`#2c1b12`,t=`#8c7a4a`]=[]){let n=U(`madeira`,e),r=U(`latao`,t,{rough:.45});return K(W(n,.13,2.7,.26,[0,.65,0],[],.03),W(n,.13,.26,1.4,[0,1.35,0],[],.03),[[0,2.02,0],[0,1.35,.72],[0,1.35,-.72],[0,-.72,0]].map(([e,t,n])=>W(r,.17,.14,.3,[e,t,n],[n?m8/2:0,0,0],.03)),h3(r,.3,.03,[0,1.35,0],[0,m8/2,0]),m3(r,.09,[0,1.35,0]))},[`Madeira`,`Metal`],[`#2c1b12`,`#8c7a4a`],{solta:{...w8,p:[.5,-.6,2.7]}}),frasco:E8(`Ritual`,`Frasco de sangue`,`objeto`,function([e=`#6b0a0e`,t=`#3a2618`]=[]){let n=f3(`#b9c4c0`,.28),r=U(`ceramica`,e,{rough:.12,brilho:e,brilhoI:.55}),i=U(`madeira`,t),a=U(`pano`,`#8c8168`);return K(g3(n,[[0,-.6],[.32,-.58],[.38,-.35],[.34,0],[.14,.3],[.13,.55],[.17,.58]]),g3(r,[[0,-.56],[.29,-.54],[.345,-.35],[.31,-.05],[0,-.03]]),G(i,.12,.26,`y`,[0,.6,0]),g3(a,[[.15,.32],[.18,.36],[.17,.46],[.15,.5]]),v3(a,[[.15,.4,.05],[.25,.25,.1],[.3,.02,.1]],.02))},[`Conteúdo`,`Rolha`],[`#6b0a0e`,`#3a2618`],{solta:w8}),granada:E8(`Especiais`,`Granada`,`objeto`,function([e=`#3c4130`,t=`#5b5e60`]=[]){let n=U(`metal`,e,{metal:.3,rough:.6}),r=U(`metal`,t);return K(g3(n,[[0,-.42],[.2,-.4],[.3,-.2],[.32,0],[.28,.22],[.16,.36],[0,.38]]),h8(4,e=>h3(n,.29-Math.abs(e-1.5)*.02,.025,[0,-.25+e*.15,0],[m8/2,0,0])),G(r,.1,.22,`y`,[0,.46,0]),_3(r,[[-.08,.6],[.1,.62],[.36,.4],[.38,-.1],[.33,-.1],[.3,.34],[.06,.54]],.12,.02),h3(r,.13,.02,[0,.52,-.2],[0,m8/2,0]),G(U(`latao`),.3,.05,`y`,[0,.12,0],.305))},[`Corpo`,`Alavanca`],[`#3c4130`,`#5b5e60`]),seringa:E8(`Especiais`,`Seringa`,`objeto`,function([e=`#1d5b52`]=[]){let t=f3(`#cfd8d8`,.3),n=U(`ceramica`,e,{rough:.1,brilho:e,brilhoI:.5}),r=U(`aco`),i=U(`polimero`,`#d8d6cf`);return K(G(t,.11,1,`y`,[0,.35,0]),G(n,.09,.7,`y`,[0,.5,0]),G(r,.012,.6,`y`,[0,1.2,0]),G(i,.05,.16,`y`,[0,.92,0],.03),G(i,.035,.7,`y`,[0,-.35,0]),G(i,.13,.05,`y`,[0,-.7,0]),W(i,.1,.04,.5,[0,-.16,0],[],.015))},[`Conteúdo`],[`#1d5b52`]),lanterna:E8(`Investigação`,`Lanterna`,`lanterna`,function([e=`#1b1c1e`]=[]){let t=U(`metal`,e,{rough:.45}),n=U(`borracha`);return K(G(t,.15,1.5,`y`,[0,0,0]),h8(9,e=>G(n,.16,.05,`y`,[0,-.55+e*.11,0])),G(t,.15,.3,`y`,[0,.88,0],.25),G(t,.25,.3,`y`,[0,1.16,0]),h8(3,e=>G(n,.262,.03,`y`,[0,1.08+e*.08,0])),G(d3(`#fff4da`,2.1),.2,.02,`y`,[0,1.315,0]),G(n,.13,.1,`y`,[0,-.8,0]),G(n,.05,.06,`z`,[0,.68,.16]))},[`Corpo`],[`#1b1c1e`],{brilha:[1.35,0]}),documento:E8(`Investigação`,`Relatório`,`papel`,function(e,t){let n=U(`papel`,`#ffffff`,{map:S8(t?.e?.ficha),dupla:!0}),r=U(`papel`,`#c9bfa6`,{dupla:!0}),i=t?.lado===`E`?1:-1;return{folha:1,obj:K(W(r,.012,2.9,2.05,[i*-.012,0,.75],[0,0,0],.002),y3(n,2.05,2.9,[i*.002,0,.75],[0,i*m8/2,0]),y3(n,2.05,2.9,[i*-.022,0,.75],[0,-i*m8/2,0]))}},null,null,{empunha:`livro`}),pasta:E8(`Investigação`,`Pasta confidencial`,`papel`,function([e=`#a98a55`]=[],t){let n=t?.lado===`E`?1:-1,r=U(`papel`,`#fff`,{map:x3(740,1e3,(n,r,i)=>{n.fillStyle=e,n.fillRect(0,0,r,i);let a=n.createRadialGradient(r/2,i/2,200,r/2,i/2,700);a.addColorStop(0,`rgba(0,0,0,0)`),a.addColorStop(1,`rgba(40,20,0,.45)`),n.fillStyle=a,n.fillRect(0,0,r,i),x8(n,`ordem`,r/2,330,300,`rgba(40,25,14,.8)`),n.fillStyle=`#e4dcc6`,n.fillRect(130,590,480,130),n.fillStyle=`#231f1b`,n.font=`26px Courier New`,n.fillText(`ARQUIVO`,150,628),n.font=`700 34px Courier New`,n.fillText((t?.e?.ficha?.codinome||`SEM CODINOME`).toUpperCase().slice(0,20),150,680),b8(n,`CONFIDENCIAL`,r/2,830,60,-.09)})}),i=U(`papel`,e),a=U(`papel`,`#ded6c2`);return{folha:1,obj:K(W(i,.03,3.1,2.35,[n*.06,0,.8],[],.01),W(a,.08,2.95,2.2,[0,.02,.77],[],.01),W(i,.03,3.1,2.35,[-n*.06,0,.8],[],.01),y3(r,2.33,3.08,[n*.077,0,.8],[0,n*m8/2,0]),W(i,.02,.25,.7,[-n*.06,1.62,1.3],[],.008))}},[`Capa`],[`#a98a55`],{empunha:`livro`}),camera:E8(`Investigação`,`Câmera fotográfica`,`objeto`,function([e=`#1a1b1c`,t=`#77797b`]=[]){let n=U(`polimero`,e),r=U(`metal`,t,{rough:.35}),i=f3(`#2a2350`,.85);return q(K(W(n,1.45,.85,.5,[0,0,0],[],.08),W(r,1.47,.12,.52,[0,.4,0],[],.04),W(n,.5,.28,.5,[0,.58,.02],[],.07),G(n,.34,.55,`z`,[0,-.02,.48]),G(r,.35,.06,`z`,[0,-.02,.36]),G(U(`borracha`),.36,.22,`z`,[0,-.02,.55]),G(i,.27,.02,`z`,[0,-.02,.765]),G(r,.1,.1,`y`,[.5,.5,0]),G(r,.07,.07,`y`,[-.5,.5,0]),W(r,.3,.3,.22,[-.3,.85,.02],[],.04),W(d3(`#e9eef0`,1.4),.24,.2,.02,[-.3,.85,.14],[],.008),W(n,.22,.8,.22,[-.72,-.02,.16],[],.08)),[-0,.1,.55])},[`Corpo`,`Metal`],[`#1a1b1c`,`#77797b`],{solta:{...w8,p:[.55,-1.2,1.7]},nivel:1}),detector:E8(`Investigação`,`Detector de membrana`,`objeto`,function([e=`#3b3f37`]=[],t){let n=t?.lado===`E`?1:-1,r=U(`polimero`,e),i=U(`borracha`),a=U(`metal`,`#55585a`),o=x3(256,200,(e,t,n)=>{e.fillStyle=`#d9d2ba`,e.fillRect(0,0,t,n),e.strokeStyle=`#1b1a18`,e.lineWidth=4,e.beginPath(),e.arc(t/2,n-20,130,m8*1.15,m8*1.85),e.stroke();for(let r=0;r<9;r++){let i=m8*(1.15+r*.7/8);e.beginPath(),e.moveTo(t/2+Math.cos(i)*130,n-20+Math.sin(i)*130),e.lineTo(t/2+Math.cos(i)*112,n-20+Math.sin(i)*112),e.stroke()}e.strokeStyle=`#a01418`,e.lineWidth=6,e.beginPath(),e.moveTo(t/2,n-20),e.lineTo(t/2+82,n-116),e.stroke(),e.fillStyle=`#1b1a18`,e.font=`700 22px Arial`,e.textAlign=`center`,e.fillText(`MEMBRANA`,t/2,n-60)});return K(G(i,.14,1,`y`,[0,0,0]),W(r,.5,1.2,.95,[0,1.05,.1],[],.08),y3(new vf({map:o,emissive:`#ffffff`,emissiveMap:o,emissiveIntensity:.25,roughness:.4}),.78,.6,[-n*.255,1.2,.1],[0,-n*m8/2,0]),h8(5,e=>m3(d3([`#4f9a5a`,`#8fae3c`,`#c9a227`,`#c4601f`,`#c21a12`][e],e<4?1.6:.25),.045,[-n*.255,.72,-.18+e*.14])),G(a,.03,.9,`y`,[.12,2.05,-.2]),G(a,.03,.9,`y`,[-.12,2.05,-.2]),h3(a,.2,.03,[0,2.6,-.2],[0,0,0]))},[`Corpo`],[`#3b3f37`],{solta:{...w8,p:[.7,-1.4,2.1],dedos:[-.5,.1,.9],palma:[-.85,.1,-.5]}}),gravador:E8(`Investigação`,`Gravador`,`objeto`,function([e=`#27282a`]=[]){let t=U(`polimero`,e),n=U(`metal`,`#8a8d90`);return K(W(t,.3,1.35,.9,[0,.1,.15],[],.05),W(f3(`#2c2c2c`,.7),.32,.6,.72,[0,.2,.15],[],.02),[0,1].map(e=>G(n,.15,.34,`x`,[0,.2,-.02+e*.36],.15,6)),h8(5,e=>W(n,.1,.12,.13,[0,.82,-.2+e*.17],[],.02)),G(U(`metal`,`#333`),.09,.32,`x`,[0,-.35,.15]),m3(d3(`#c21a12`,2),.035,[.15,.62,.5]),m3(d3(`#c21a12`,2),.035,[-.15,.62,.5]))},[`Corpo`],[`#27282a`],{solta:{...w8,p:[.7,-1.3,2]}}),celular:E8(`Investigação`,`Celular`,`objeto`,function([e=`#111214`]=[],t){let n=t?.lado===`E`?1:-1,r=new ms({map:x3(360,760,(e,t,n)=>{e.fillStyle=`#0b1210`,e.fillRect(0,0,t,n),e.fillStyle=`#93b7a2`,e.font=`300 90px Arial`,e.textAlign=`center`,e.fillText(`03:33`,t/2,190),e.font=`24px Arial`,e.fillText(`Sem sinal`,t/2,235);for(let n=0;n<4;n++)e.fillStyle=`rgba(147,183,162,.16)`,e.beginPath(),e.roundRect(30,310+n*96,t-60,78,16),e.fill(),e.fillStyle=`rgba(200,225,210,.7)`,e.fillRect(52,334+n*96,150+n*27%70,10),e.fillRect(52,358+n*96,220,7)})}),i=U(`polimero`,e,{rough:.3});return K(W(i,.09,1.55,.76,[0,.15,.28],[],.04),y3(r,.7,1.46,[n*-.047,.15,.28],[0,-n*m8/2,0]),W(i,.04,.3,.3,[n*.055,.72,.1],[],.02),[0,1].map(e=>G(f3(`#222`,.9),.05,.02,`x`,[n*.08,.78-e*.14,.1])))},[`Corpo`],[`#111214`],{empunha:`livro`,solta:{em:`peito`,p:[.42,-.7,2.1],cot:[.7,-1,-.1],dedos:[-.45,.55,.6],palma:[-.3,.45,-.8]}}),radio:E8(`Investigação`,`Rádio portátil`,`objeto`,function([e=`#17181a`,t=`#8b8f86`]=[]){let n=U(`polimero`,e),r=U(`borracha`);return K(W(n,.36,1.35,.6,[0,.1,0],[],.06),G(r,.055,1.3,`y`,[.08,1.35,-.16],.035),G(n,.08,.16,`y`,[-.08,.84,.1]),W(U(`polimero`,t,{rough:.4,brilho:`#5b7a52`,brilhoI:.5}),.37,.22,.34,[0,.5,0],[],.01),h8(5,e=>W(r,.372,.03,.4,[0,.2-e*.08,0],[],.005)),W(r,.1,.5,.1,[0,.1,-.3],[],.02))},[`Corpo`,`Visor`],[`#17181a`,`#8b8f86`]),lupa:E8(`Investigação`,`Lupa`,`objeto`,function([e=`#8a6d38`,t=`#2a1a12`]=[]){let n=U(`latao`,e);return K(g3(U(`madeira`,t),[[0,-.7],[.13,-.66],[.14,-.2],[.1,.3],[.12,.55],[0,.56]]),G(n,.07,.3,`y`,[0,.65,0]),h3(n,.5,.055,[0,1.28,0],[0,m8/2,0]),G(f3(`#c6d6d6`,.25),.47,.04,`x`,[0,1.28,0],.47,32))},[`Aro`,`Cabo`],[`#8a6d38`,`#2a1a12`],{solta:{...w8,p:[.5,-.7,2.2]}}),lamparina:E8(`Investigação`,`Lamparina`,`objeto`,function([e=`#4b3a22`,t=`#ffb35c`]=[]){let n=U(`metal`,e,{rough:.55}),r=f3(`#d9c08a`,.22);return K(v3(n,[[0,-1.05,-.42],[0,-.35,-.38],[0,0,0],[0,-.35,.38],[0,-1.05,.42]],.028),g3(n,[[0,-.82],[.16,-.84],[.2,-.95],[.34,-1.02],[.34,-1.1],[.1,-1.12]]),g3(r,[[.27,-1.1],[.36,-1.4],[.34,-1.75],[.24,-1.92]]),g3(n,[[.1,-1.88],[.28,-1.9],[.3,-2],[.46,-2.08],[.48,-2.4],[.4,-2.5],[0,-2.52]]),[0,1,2,3].map(e=>v3(n,[[Math.cos(e*m8/2+.78)*.3,-1.08,Math.sin(e*m8/2+.78)*.3],[Math.cos(e*m8/2+.78)*.4,-1.5,Math.sin(e*m8/2+.78)*.4],[Math.cos(e*m8/2+.78)*.3,-1.95,Math.sin(e*m8/2+.78)*.3]],.018)),m3(d3(t,5),.09,[0,-1.62,0],[.8,2,.8]),m3(d3(`#fff0cf`,7),.045,[0,-1.68,0],[.8,1.8,.8]))},[`Metal`,`Chama`],[`#4b3a22`,`#ffb35c`],{nivel:1,brilha:[-1.6,1],solta:{em:`coxa`,p:[.75,1.7,1.9],cot:[.4,-.6,-1],dedos:[-.2,-.35,1],palma:[-1,0,-.2]}}),maleta:E8(`Investigação`,`Maleta`,`objeto`,function([e=`#1d1a18`,t=`#7f7f7a`]=[]){let n=U(`couro`,e),r=U(`metal`,t,{rough:.35});return K(v3(n,[[0,-.32,-.75],[0,-.04,-.6],[0,0,0],[0,-.04,.6],[0,-.32,.75]],.085),W(n,1.1,2.9,4.2,[0,-1.85,0],[],.12),W(r,1.13,2.93,.06,[0,-1.85,1.72],[],.02),W(r,1.13,2.93,.06,[0,-1.85,-1.72],[],.02),W(r,.05,2.94,4.24,[0,-1.85,0],[],.02),[-1.1,1.1].map(e=>W(r,.3,.3,.36,[0,-.42,e],[],.03)),[-.75,.75].map(e=>W(r,.2,.12,.24,[0,-.36,e],[],.03)))},[`Couro`,`Ferragens`],[`#1d1a18`,`#7f7f7a`],{nivel:1,empunha:`punho`,solta:{...C8,p:[.75,.1,.1]}})},Y=(e=0,t=0,n=0)=>new z(e,t,n),tx=class{constructor(e,t=[]){this.c=e.corpo,this.k=e.corpo.altura/17;let n=this.c,r=[],i=(e,t)=>{for(let n=0;n<e.length/3;n++)r.push(e[n*3],e[n*3+1],e[n*3+2],t(n))};this.G={tronco:1,ombro:2,braco:4,perna:8,cabeca:16,cabelo:32};let a=this.G,o=e=>a[n.grupoOsso[n.dom[e]]];i(n.pos.subarray(0,tb*3),o);for(let[n,r]of e.pecas)if(!(n.startsWith(`_`)||t.includes(n))){if(n===`cabelo`)i(r.g.userData.p,()=>a.cabelo);else if(!r.pelo&&![`oculos`,`bolsa`,`ouvido`,`pescoco`].includes(n)){let t=e.vrefPos(r);i(r.g.userData.p,e=>o(t[e]))}}this.P=new Float32Array(r)}o(e){return this.c.cab[this.c.io[e]]}mascara(e){return e.reduce((e,t)=>e|this.G[t],0)}contorno(e,t,n,r,i,{n:a=56,folga:o=0,filtro:s}={}){let c=Y().crossVectors(t,n).normalize(),l=this.mascara(i),u=new Float32Array(a),d=this.P;for(let i=0;i<d.length;i+=4){if(!(d[i+3]&l))continue;let o=d[i]-e.x,f=d[i+1]-e.y,p=d[i+2]-e.z;if(Math.abs(o*c.x+f*c.y+p*c.z)>r||s&&!s(d[i],d[i+1],d[i+2]))continue;let m=o*t.x+f*t.y+p*t.z,h=o*n.x+f*n.y+p*n.z,g=Math.hypot(m,h),_=Math.atan2(h,m)/6.28319*a;_=(Math.round(_)+a)%a,g>u[_]&&(u[_]=g)}for(let e=0;e<a;e++)if(!u[e]){let t=1,n=1;for(;t<a&&!u[(e-t+a)%a];)t++;for(;n<a&&!u[(e+n)%a];)n++;let r=u[(e-t+a)%a],i=u[(e+n)%a];u[e]=-((r>0?r:i)*n+(i>0?i:r)*t)/(t+n)}for(let e=0;e<a;e++)u[e]=Math.abs(u[e]);let f=e=>{let t=e/a*6.28319;return[Math.cos(t)*u[e],Math.sin(t)*u[e]]};for(let e=0;e<3;e++){let e=u.slice();for(let t=0;t<a;t++){let[n,r]=f((t-1+a)%a),[i,o]=f((t+1)%a),s=t/a*6.28319,c=Math.cos(s),l=Math.sin(s),d=(i-n)*l-(o-r)*c,p=Math.abs(d)>1e-5?((i-n)*r-(o-r)*n)/d:u[t];p>e[t]&&p<e[t]*1.5&&(e[t]=p)}u.set(e)}return Array.from({length:a},(r,i)=>{let s=i/a*6.28319,c=t.clone().multiplyScalar(Math.cos(s)).addScaledVector(n,Math.sin(s));return{p:e.clone().addScaledVector(c,u[i]+o),n:c,r:u[i]}})}anelH(e,t=[`tronco`,`perna`],n={}){return this.contorno(Y(0,e,n.z||0),Y(0,0,1),Y(1,0,0),n.meia||.22,t,n)}anelV(e,t,n={}){return this.contorno(Y(e,t,0),Y(0,1,0),Y(0,0,1),n.meia||.2,[`tronco`,`ombro`],n)}em(e,t){let n=e.length,r=(t/360*n%n+n)%n,i=Math.floor(r),a=r-i,o=e[i],s=e[(i+1)%n];return{p:o.p.clone().lerp(s.p,a),n:o.n.clone().lerp(s.n,a).normalize()}}z(e,t,n=1,r=.22,i=[`tronco`,`ombro`,`perna`]){let a=this.P,o=this.mascara(i),s=-99;for(let i=r;i<1.2&&s===-99;i*=1.6)for(let r=0;r<a.length;r+=4)a[r+3]&o&&Math.abs(a[r]-e)<i&&Math.abs(a[r+1]-t)<i&&a[r+2]*n>s&&(s=a[r+2]*n);return s*n}ponto(e,t,n=1,r=.22,i=.35){let a=Y(e,t,this.z(e,t,n,r)),o=this.z(e+i,t,n,r),s=this.z(e-i,t,n,r),c=this.z(e,t+i,n,r),l=this.z(e,t-i,n,r),u=Y(-(o-s)/(2*i)*n,-(c-l)/(2*i)*n,1).multiply(Y(1,1,n));return u.x=Sn.clamp(u.x,-.8,.8),u.y=Sn.clamp(u.y,-.6,.6),{p:a,n:u.normalize()}}raio(e,t,n,r=.97){let i=this.P,a=this.mascara(n),o=t.clone().normalize(),s=0;for(let t=0;t<i.length;t+=4){if(!(i[t+3]&a))continue;let n=i[t]-e.x,c=i[t+1]-e.y,l=i[t+2]-e.z,u=Math.hypot(n,c,l),d=n*o.x+c*o.y+l*o.z;d>u*r&&d>s&&(s=d)}return{p:e.clone().addScaledVector(o,s||1),n:o}}pontoCinta(e,t,n=0,r){let i=this.anelH(e,r),a=this.em(i,t);return a.p.addScaledVector(a.n,n),a}};function nx(e,t,n,r,i=!1,a=null){let o=[],s=[],c=[],l=t.length,u=0;for(let e=0;e<l+ +!!i;e++){let c=t[e%l],d=t[i?(e+1)%l:Math.min(l-1,e+1)],f=t[i?(e-1+l)%l:Math.max(0,e-1)],p=d.p.clone().sub(f.p).normalize(),m=a?a.clone():Y().crossVectors(p,c.n).normalize();m.addScaledVector(p,-m.dot(p)).normalize();let h=Y().crossVectors(m,p).normalize();h.dot(c.n)<0&&h.negate(),e&&(u+=c.p.distanceTo(t[(e-1)%l].p));for(let[e,t]of[[-1,0],[-1,1],[1,1],[1,0]]){let i=c.p.clone().addScaledVector(m,e*n/2).addScaledVector(h,t*r);o.push(i.x,i.y,i.z),s.push(u,e*.5+.5)}}let d=o.length/12;for(let e=0;e<d-1;e++)for(let t=0;t<4;t++){let n=e*4+t,r=e*4+(t+1)%4;c.push(n,n+4,r,r,n+4,r+4)}if(!i){c.push(0,1,2,0,2,3);let e=(d-1)*4;c.push(e,e+2,e+1,e,e+3,e+2)}let f=new ns;f.setAttribute(`position`,new ho(o,3)),f.setAttribute(`uv`,new ho(s,2)),f.setIndex(c),(f=f.toNonIndexed()).computeVertexNormals();let p=f.attributes.normal,m=f.attributes.position,h=0,g=Y();for(let e of t)g.add(e.p);g.divideScalar(l);for(let e=0;e<m.count;e+=24)h+=(m.getX(e+6)-g.x)*p.getX(e+6)+(m.getY(e+6)-g.y)*p.getY(e+6)+(m.getZ(e+6)-g.z)*p.getZ(e+6);return e.side=2,new ac(f,e)}function rx(e,{p:t,n},r=0,i=0,a=Y(0,1,0)){let o=n.clone().normalize(),s=Y().crossVectors(a,o).normalize(),c=Y().crossVectors(o,s),l=new Si;return l.quaternion.setFromRotationMatrix(new yr().makeBasis(s,c,o)),l.position.copy(t).addScaledVector(o,r),e.rotation.z+=i,l.add(e),l}var ix=Math.PI,ax=(e,t)=>Array.from({length:e},(n,r)=>t(r,r/(e-1||1))),ox=e=>e.o(`upperleg01.L`).y+.8*e.k,sx=(e,t=14,n=`#fff`,r=null)=>x3(256,256,(i,a)=>{r&&(i.fillStyle=r,i.fillRect(0,0,a,a)),i.scale(.5,.5),i.lineWidth=t,i.lineCap=i.lineJoin=`round`,i.strokeStyle=i.fillStyle=n,T4[e](i)}),cx=(e,t,n,r,i=.01,a=ox(e))=>{let o=e.anelH(a,[`tronco`,`perna`],{folga:i,meia:n*.8});return{l:o,f:nx(t,o,n,r,!0,Y(0,1,0))}},lx=(e,t,n,r=.46,i=.5)=>{let a=e.em(t,0);return rx(K(W(n,i,.07,.06,[0,r/2,0],[],.02),W(n,i,.07,.06,[0,-r/2,0],[],.02),W(n,.07,r,.06,[i/2,0,0],[],.02),W(n,.07,r,.06,[-i/2,0,0],[],.02),W(n,.05,.05,.07,[0,0,.01],[],.01),W(n,i*.55,.04,.05,[i*.22,0,.02],[],.01)),a,.05)},ux=(e,t,n,r,i)=>K(W(e,n,r,i,[0,0,i/2],[],.07),W(e,n*1.05,r*.42,i*1.08,[0,r*.33,i/2],[],.06),W(t,n*.3,.09,.05,[0,r*.1,i*1.05],[],.02)),dx=(e,t,n,r,i=-.1,a=.06)=>{let o=e.em(t,n);return o.n.y=0,o.n.normalize(),o.p.y+=i,rx(r,o,a)},fx=(e,t,n=`pistola`)=>q(K(ex[n].f(t||ex[n].cor),W(e,.42,.66,1.62,[0,.62,.72],[],.1),W(e,.44,.3,.5,[0,.36,.45],[],.08),W(e,.1,.5,.14,[.02,.95,-.42],[.5,0,0],.03)),[0,.45,0],[ix/2,0,0]),px=(e,t)=>q(e,[0,0,0],[0,-t*ix/2,0]),mx=(e,[t,n])=>{let r=U(`couro`,t),i=U(`metal`,n,{rough:.3}),{l:a,f:o}=cx(e,r,.4,.06);return[{o:K(o,lx(e,a,i),dx(e,a,22,W(r,.12,.46,.05),0,.05)),osso:`root`}]},hx=(e,[t,n])=>{let r=U(`pano`,t),i=U(`polimero`,n),{l:a,f:o}=cx(e,r,.52,.07,.02);return[{o:K(o,rx(W(i,.7,.5,.14,[0,0,0],[],.05),e.em(a,0),.06),[48,78,118,150,205,242].map((t,n)=>dx(e,a,t,ux(r,i,n%2?.72:.58,n%2?.95:.8,n%2?.4:.3),-.22)),dx(e,a,300,px(q(ex.lanterna.f([n]),[0,-.05,0],[ix,0,0],.72),1),-.1,.2)),osso:`root`}]},gx=(e,[t,n])=>{let r=U(`couro`,t),i=U(`metal`,n,{rough:.35}),{l:a,f:o}=cx(e,r,.46,.07,.02);return[{o:K(o,lx(e,a,i),dx(e,a,272,px(fx(r),-1),-.35,.28),[70,92].map(t=>dx(e,a,t,ux(r,i,.42,.85,.3),-.12))),osso:`root`}]},_x=(e,[t,n])=>{let r=U(`couro`,t),i=U(`metal`,`#77716a`,{rough:.3}),a=U(`polimero`,n,{rough:.45}),o=U(`latao`),{l:s,f:c}=cx(e,r,.44,.06,.02);return[{o:K(c,lx(e,s,i),ax(26,e=>28+e*12.2).map(t=>dx(e,s,t,K(G(a,.085,.52,`y`,[0,.08,.06]),G(o,.09,.13,`y`,[0,-.2,.06]),W(r,.2,.13,.2,[0,.05,.03],[],.03)),0,.05))),osso:`root`}]},vx=(e,[t,n])=>{let r=U(`pano`,t),i=U(`polimero`,n,{rough:.22}),a=U(`latao`,`#5c4b2c`),{l:o,f:s}=cx(e,r,.42,.06,.01),c=K(ex.katana.f(ex.katana.cor),(()=>{let e=ax(12,(e,t)=>[0,.72+t*7,-.55*t*t]);return v3(i,e,.2)})(),G(a,.215,.2,`y`,[0,.85,0]),m3(a,.2,[0,7.7,-.55],[1,.7,1])),l=e.em(o,88);return[{o:K(s,q(q(c,[0,-.9,0]),[l.p.x+.3,l.p.y+.1,.25],[ix+.62,0,-.1])),osso:`root`}]},yx=(e,[t,n])=>{let r=U(`couro`,t),i=U(`metal`,n,{rough:.28}),{l:a,f:o}=cx(e,r,.38,.06),s=ax(24,(t,n)=>{let r=e.em(a,40+n*75),i=Math.sin(n*ix)*1.1;return r.p.addScaledVector(r.n,.12),r.p.y-=.15+i,r.p});return[{o:K(o,lx(e,a,i),bx(i,s,.06)),osso:`root`}]};function bx(e,t,n=.045){let r=new eu(t),i=r.getLength();return ax(Math.max(6,Math.round(i/(n*2.1))),(t,i)=>{let a=r.getPointAt(i),o=r.getTangentAt(i),s=new ac(new of(n,n*.28,6,10),e);return s.scale.set(1.35,1,1),s.position.copy(a),s.quaternion.setFromUnitVectors(Y(1,0,0),o),s.rotateX(t%2?ix/2:0),s})}var xx=(e,t,n=.86,r=.42,i=2)=>[-1,1].map(i=>{let a=e.k,o=e.o(`spine02`).y+.4*a,s=e.anelV(i*n*a,o,{folga:.03}),c=ax(22,(t,n)=>e.em(s,-62+n*150)),l=c[c.length-1].p.y,u=[];for(let t=1;t<=12;t++){let n=t/12,r=l-n*(l-(e.o(`spine03`).y-.2*a)),o=e.em(e.anelH(r,[`tronco`,`ombro`],{meia:.25,folga:.04,z:0}),i*(24+n*118));u.push(o)}return nx(t,[...c,...u],r,.1)}),Sx=e=>{let t=e.o(`spine03`).y-.5*e.k,n=e.o(`spine01`).y+.1*e.k,r=0;for(let i of[-.7,0,.7])for(let a of[.1,.4,.7,1])r=Math.min(r,e.z(i*e.k,t+(n-t)*a,-1,.3,[`tronco`,`ombro`]));return{y0:t,y1:n,z:r}},Cx=(e,[t,n])=>{let r=U(`pano`,t),i=U(`couro`,n),a=U(`metal`,`#55585b`),{y0:o,y1:s,z:c}=Sx(e),l=e.k,u=s-o+.7,d=(o+s)/2-.1;return[{o:K(xx(e,r),W(r,2.7*l,u,1.15,[0,d,c-.55],[.04,0,0],.38),W(r,2.2*l,u*.5,.55,[0,d-u*.2,c-1.25],[],.22),v3(a,ax(12,(e,t)=>[-1.12*l+t*2.24*l,d+u*.3+Math.sin(t*ix)*.16,c-1.13]),.025),W(a,.06,.28,.05,[.75*l,d+u*.24,c-1.17]),W(i,2.25*l,.1,.58,[0,d+u*.04,c-1.26],[],.04),W(i,2.72*l,.55,1.17,[0,d-u*.45,c-.55],[.04,0,0],.2),v3(i,[[-.35,d+u*.48,c-.4],[-.25,d+u*.56,c-.4],[.25,d+u*.56,c-.4],[.35,d+u*.48,c-.4]],.06),[-1,1].map(e=>W(r,.4,u*.42,.75,[e*1.42*l,d-u*.22,c-.55],[],.16))),osso:`spine03`}]},wx=(e,[t,n])=>{let r=U(`pano`,t),i=U(`polimero`,n),{y0:a,y1:o,z:s}=Sx(e),c=e.k,l=o-a+1.1,u=(a+o)/2-.1;return[{o:K(xx(e,r,.86,.5),W(r,3*c,l,1.35,[0,u,s-.65],[.03,0,0],.3),W(r,2.5*c,l*.42,.62,[0,u-l*.22,s-1.55],[],.16),W(r,2.4*c,l*.27,.42,[0,u+l*.24,s-1.42],[],.14),ax(4,e=>W(i,2.52*c,.09,.05,[0,u-l*.36+e*l*.085,s-1.88],[],.02)),[-1,1].map(e=>K(W(r,.5,l*.5,.95,[e*1.62*c,u-l*.16,s-.65],[],.16),W(i,.1,l*.9,.06,[e*.9*c,u,s-1.9],[],.02),W(i,.2,.22,.1,[e*.9*c,u+l*.02,s-1.94],[],.04))),q(G(U(`pano`,`#4c4a3c`),.42,2.9*c,`x`),[0,u-l*.58,s-.75]),[-1,1].map(e=>q(h3(i,.44,.04),[e*.85*c,u-l*.58,s-.75],[0,ix/2,0])),q(ex.radio.f([`#17181a`,`#3a4a38`]),[1.35*c,u+l*.46,s-.6],[0,0,0],.8)),osso:`spine03`}]},Tx=(e,[t,n])=>{let r=U(`couro`,t),i=U(`latao`,n),{y0:a,y1:o,z:s}=Sx(e),c=e.k,l=o-a+.1,u=(a+o)/2;return[{o:K(xx(e,r,.84,.34),W(r,2.5*c,l,.95,[0,u,s-.48],[.03,0,0],.2),W(r,2.56*c,l*.55,1.02,[0,u+l*.24,s-.5],[.03,0,0],.16),[-1,1].map(e=>K(W(U(`couro`,`#1d130d`),.24,l*.72,.05,[e*.7*c,u+l*.06,s-1.03],[],.02),W(i,.32,.3,.07,[e*.7*c,u-l*.12,s-1.05],[],.03))),W(r,1.5*c,l*.3,.22,[0,u-l*.28,s-1.02],[],.08)),osso:`spine03`}]},Ex=(e,[t,n])=>{let r=U(`metal`,t,{rough:.4}),i=d3(n,1.6),a=f3(`#a8b8b4`,.25),o=U(`pano`,`#26282a`),{y0:s,y1:c,z:l}=Sx(e),u=e.k,d=c-s+.5,f=(s+c)/2;return[{o:K(xx(e,o,.86,.46),W(o,2.1*u,d*.9,.22,[0,f,l-.1],[],.08),G(r,.72,.7,`y`,[0,f+d*.42,l-.85]),G(r,.72,.8,`y`,[0,f-d*.42,l-.85]),G(a,.62,d*.62,`y`,[0,f,l-.85]),G(i,.16,d*.6,`y`,[0,f,l-.85]),ax(3,e=>h3(r,.64,.05,[0,f-d*.2+e*d*.2,l-.85],[ix/2,0,0])),[0,1,2,3].map(e=>G(r,.06,d*.7,`y`,[Math.cos(e*ix/2+.78)*.68,f,l-.85+Math.sin(e*ix/2+.78)*.68])),v3(r,[[.5,f+d*.5,l-.6],[.9,f+d*.55,l-.3],[1.05,f+d*.3,l-.1],[1.05,f,l-.08]],.06)),osso:`spine03`}]},e5=(e,t,n=1,r=.32,i=.03,a=.62)=>{let o=Y(0,e.o(`spine02`).y+.1*e.k,0),s=Y(-n*Math.sin(a),Math.cos(a),0),c=Y(0,0,1),l=e.contorno(o,s,c,.22,[`tronco`,`ombro`],{folga:i});return{L:l,f:nx(t,l,r,.06,!0,Y().crossVectors(s,c))}},t5=(e,t,n=1,r=!1,i=.62,a=!1)=>(o,s)=>{let c=U(`couro`,`#1f1712`),{z:l}=Sx(o),u=o.k,{f:d}=e5(o,c,1,.32,.03,i),f=ex[e].f(s),p=new Si,m=Y(-Math.sin(i),Math.cos(i),0).multiplyScalar(r?-1:1),h=Y(0,0,-1),g=new yr;a?g.makeBasis(h,m,Y().crossVectors(h,m)):g.makeBasis(h,Y().crossVectors(m,h),m),p.quaternion.setFromRotationMatrix(g),p.scale.setScalar(n);let _=Y(0,a?t:.5,a?0:t).multiplyScalar(n).applyQuaternion(p.quaternion);if(p.position.set(0,o.o(`spine02`).y+.1*u,l-.3).sub(_),p.position.z=l-.3,p.add(f),e===`katana`){let e=U(`polimero`,`#141416`,{rough:.22});f.add(v3(e,ax(12,(e,t)=>[0,.72+t*7,-.55*t*t]),.2))}return[{o:K(d,p),osso:`spine02`}]},n5=(e,t,n)=>{let r=e.P,i=0,a=0,o=0;for(let e=0;e<r.length;e+=4)r[e+3]&8&&r[e]*t>.05&&Math.abs(r[e+1]-n)<.3&&(i+=r[e],a+=r[e+2],o++);let s=Y(i/o,n,a/o);return e.contorno(s,Y(t,0,0),Y(0,0,1),.2,[`perna`],{folga:.02,filtro:e=>e*t>.02,n:40})},r5=(e,t,n,r)=>{let i=e.o(`upperleg01.L`).y-1.15*e.k,a=n5(e,t,i+.35),o=n5(e,t,i-.35),s=e.em(a,6);s.n=Y(t,0,.05),s.p.y=i;let c=t>0?`L`:`R`;return[{o:K(nx(n,a,.26,.05,!0,Y(0,1,0)),nx(n,o,.26,.05,!0,Y(0,1,0)),rx(r,s,.2)),osso:`upperleg01.`+c}]},i5=(e,[t])=>{let n=U(`polimero`,t);return r5(e,-1,n,K(W(n,.85,1.5,.1,[0,-.05,-.12],[],.05),px(fx(n),-1)))},a5=(e,[t])=>{let n=U(`couro`,t);return r5(e,1,n,K(W(n,.5,1.9,.16,[0,-.4,.02],[],.06),q(ex.faca.f(ex.faca.cor),[0,.85,.1],[ix,ix/2,0],.95),W(n,.56,.12,.3,[0,.25,.08],[],.04)))},o5=(e,[t,n])=>{let r=U(`pano`,t),i=U(`polimero`,n);return r5(e,1,r,K(q(ux(r,i,1.25,1.5,.5),[0,-.05,-.12]),W(i,.34,.1,.04,[0,-.35,.44],[],.01),W(i,.1,.34,.04,[0,-.35,.44],[],.01)))},s5=(e,t,n,r,i,a=.28,o=.98)=>{let s=e.anelV(n*o*e.k,e.o(`spine02`).y+.5*e.k,{folga:.025});return{f:nx(t,ax(26,(t,n)=>e.em(s,r+n*(i-r))),a,.055),L:s}},c5=(e,[t,n])=>{let r=U(`couro`,t),i=U(`metal`,n),a=e.k,o=e.o(`spine02`).y-.15*a,s=e.em(e.anelH(o,[`tronco`,`ombro`],{meia:.3}),84),c=e.em(e.anelH(o,[`tronco`,`ombro`],{meia:.3}),276),l=e.anelH(o+.9*a,[`tronco`,`ombro`],{folga:.03});s.n=Y(1,0,.05),c.n=Y(-1,0,.05);let u=t=>{let n=e.anelH(o,[`tronco`,`ombro`],{folga:.03});return[nx(r,ax(8,(r,i)=>e.em(n,t*(28+i*40))),.24,.05,!1,Y(0,1,0)),nx(r,ax(8,(r,i)=>e.em(n,t*(108+i*40))),.24,.05,!1,Y(0,1,0))]};return[{o:K(s5(e,r,1,-118,118).f,s5(e,r,-1,-118,118).f,nx(r,ax(10,(t,n)=>e.em(l,152+n*56)),.3,.05,!1,Y(0,1,0)),u(1),u(-1),rx(q(px(fx(r),1),[0,.25,0],[0,0,.12]),s,.16),[-.22,.22].map(e=>rx(q(ux(r,i,.4,.9,.26),[e,.05,0]),{p:c.p.clone(),n:c.n.clone()},.03))),osso:`spine02`}]},l5=(e,[t,n])=>{let r=U(`couro`,t),i=U(`latao`,n),{L:a,f:o}=e5(e,r,-1,.5,.03),s=[];for(let t=38;t<160;t+=5)s.push(e.em(a,t));return[{o:K(o,s.map((e,t)=>{let n=(s[t+1]||e).p.clone().sub((s[t-1]||e).p).normalize();return rx(K(G(i,.07,.5,`x`,[0,0,.06]),G(U(`metal`,`#8a5a3a`),.055,.18,`x`,[.33,0,.06],.055)),e,.06,0,n)})),osso:`spine02`}]},u5=(e,t,n,r,i=.03,a=.2)=>rx(r,e.ponto(t*e.k,e.o(`spine02`).y+n*e.k,1,a),i),d5=(e,[t])=>{let n=U(`polimero`,t);return[{o:u5(e,.75,1.5,K(W(n,.55,.8,.24,[0,0,.12],[],.07),G(n,.16,.08,`z`,[0,.15,.27]),G(f3(`#20244a`,.9),.11,.02,`z`,[0,.15,.315]),m3(d3(`#c21a12`,2.5),.03,[.16,-.2,.25]),W(U(`metal`),.3,.06,.04,[0,-.3,.25],[],.01))),osso:`spine01`}]},f5=(e,[t,n])=>{let r=U(`polimero`,t),i=e.k,a=e.ponto(.98*i,e.o(`spine02`).y+1.75*i,1,.2),o=e.ponto(+i,e.o(`spine03`).y+.2*i,1,.2),s=ax(26,(t,n)=>{let r=a.p.clone().lerp(o.p,n),i=e.z(r.x,r.y,1,.2);return Y(r.x+Math.cos(t*2.2)*.05+.1*Math.sin(n*ix),r.y,i+.14+Math.sin(t*2.2)*.05)});return[{o:K(rx(K(W(r,.5,.72,.28,[0,0,.14],[],.08),ax(5,e=>W(U(`borracha`),.34,.035,.03,[0,.18-e*.07,.285],[],.01)),m3(d3(n,2),.028,[.17,.28,.28])),a,.03),v3(U(`borracha`),s,.03,!1,120)),osso:`spine02`}]},p5=(e,t)=>x3(400,600,(n,r,i)=>{let a=e.ficha||{};n.fillStyle=`#d9d4c6`,n.fillRect(0,0,r,i),n.fillStyle=t,n.fillRect(0,0,r,120),n.fillStyle=`#e9e4d6`,n.font=`700 40px Arial Narrow, Arial`,n.fillText(`ORDO REALITAS`,96,58),n.font=`22px Arial`,n.fillText(`Agente credenciado`,96,92),n.save(),n.translate(16,26),n.scale(.135,.135),n.lineWidth=20,n.strokeStyle=n.fillStyle=`#e9e4d6`,T4.ordem(n),n.restore(),n.fillStyle=`#8d938f`,n.fillRect(90,146,220,250),n.fillStyle=`#33373a`,n.beginPath(),n.arc(200,238,52,0,7),n.fill(),n.beginPath(),n.ellipse(200,398,96,98,0,ix,2*ix),n.fill(),n.fillStyle=`#1c1b19`,n.textAlign=`center`;let o=(a.nome||`Agente`).slice(0,24);n.font=`700 ${o.length>16?28:36}px Arial Narrow, Arial`,n.fillText(o,r/2,446),n.font=`26px Arial`,n.fillStyle=t,n.fillText((a.codinome?`“`+a.codinome+`”`:a.classe||``).slice(0,24),r/2,484),n.fillStyle=`#1c1b19`;let s=60,c=11;for(;s<340;){c=c*16807%0x7fffffff;let e=2+c%6;n.fillRect(s,512,e,54),s+=e+2+c%5}}),m5=(e,t,n=15,r=.035)=>{let i=e.k,a=e.o(`neck01`).y+.12*i,o=e.o(`spine02`).y+t*i,s=e.anelH(a+.25*i,[`tronco`,`ombro`,`cabeca`],{meia:.2,folga:.05}),c=t=>ax(n,(n,s)=>{let c=a+(o-a)*s,l=.74*i*t*(1-s)**.8;return Y(l,c,e.z(l,c,1,.16,[`tronco`,`ombro`,`cabeca`])+r)}),l=ax(9,(t,n)=>e.em(s,112+n*136).p.clone().add(Y(0,.12,0))),u=e=>{for(let t=0;t<2;t++)for(let t=1;t<e.length-1;t++)e[t].z=Math.max(e[t].z,(e[t-1].z+e[t+1].z)/2);return e},d=u(c(1)),f=u(c(-1));return{frente:Y(0,o,d[n-1].z),pts:[...d.slice().reverse(),...l,...f]}},h5=(e,t,n,r,i)=>{let a=m5(e,n),o=e.ponto(0,a.frente.y,1,.2).n;return o.y*=.4,o.normalize(),[{o:K(i?bx(t,a.pts,i):v3(t,a.pts,.022,!1,120),rx(r,{p:a.frente,n:o},.03)),osso:`spine02`}]},g5={sangue:[`#7c0b10`,`#4c4038`],morte:[`#101012`,`#6f7072`],conhecimento:[`#b8892f`,`#8a6d38`],energia:[`#8a3bd8`,`#54585f`],medo:[`#d9d9de`,`#2a2a2e`],ordem:[`#8b9092`,`#6f7376`]},_5=e=>(t,[n,r])=>{let i=U(`metal`,r,{rough:.35}),a=sx(e,26,`#ffffff`,`#000000`),o=e===`medo`||e===`ordem`,s=new vf({color:e===`morte`?`#77797c`:n,metalness:.4,roughness:.3,map:null,alphaMap:a,transparent:!0,emissive:n,emissiveIntensity:[`sangue`,`energia`,`conhecimento`].includes(e)?.7:o?.15:0});return h5(t,i,1,K(q(G(i,.33,.06,`z`),[0,-.36,.03]),q(G(U(`ceramica`,e===`medo`?`#17171a`:`#0d0d0f`,{rough:.25}),.28,.07,`z`),[0,-.36,.035]),y3(s,.5,.5,[0,-.36,.078]),h3(i,.33,.035,[0,-.36,.04]),h3(i,.06,.018,[0,0,.03],[0,ix/2,0])),.042)},v5=(e,[t,n],r)=>{let i=m5(e,-.15),a=U(`pano`,t),o=e.ponto(0,i.frente.y-.5,1,.3).n;o.y*=.3,o.normalize();let s=nx(a,i.pts.map((e,t)=>({p:e,n:e.clone().setY(0).lengthSq()?Y(e.x*.4,0,e.z).normalize():Y(0,0,1)})),.13,.02),c=new vf({map:p5(r.e,n),roughness:.35});return[{o:K(s,rx(K(W(U(`metal`,`#8a8d90`),.14,.24,.05,[0,-.06,.02],[],.02),W(U(`polimero`,`#d8d3c6`),.82,1.22,.03,[0,-.78,.02],[],.012),y3(c,.78,1.17,[0,-.78,.037])),{p:i.frente,n:o},.05)),osso:`spine02`}]},y5=(e,[t],n)=>{let r=new vf({map:p5(n.e,t),roughness:.35});return[{o:u5(e,.82,1,K(W(U(`metal`,`#8a8d90`),.2,.14,.06,[0,.56,.02],[],.02),W(U(`polimero`,`#d8d3c6`),.66,.98,.03,[0,0,.02],[],.012),y3(r,.63,.94,[0,0,.037])),.03,.26),osso:`spine02`}]},b5=(e,t=.3)=>(n,[r,i])=>{let a=U(`metal`,r,{rough:.3}),o=sx(e,24,`#ffffff`,`#000000`);return[{o:u5(n,-.85,1.45,K(G(a,t,.05,`z`,[0,0,.025],t,6),G(U(`ceramica`,i,{rough:.25}),t*.88,.06,`z`,[0,0,.03],t*.88,6),y3(new vf({color:r,metalness:.8,roughness:.3,alphaMap:o,transparent:!0}),t*1.35,t*1.35,[0,0,.068])),.02),osso:`spine01`}]},x5=(e,[t,n])=>{let r=U(`latao`,t);return[{o:u5(e,-.85,1.3,K(_3(U(`couro`,n),[[-.4,.5],[.4,.5],[.42,-.2],[0,-.62],[-.42,-.2]],.05,.02,[],[0,0,.02],[0,ix/2,0]),_3(r,[[0,.44],[.12,.32],[.32,.34],[.32,-.12],[0,-.44],[-.32,-.12],[-.32,.34],[-.12,.32]],.07,.03,[],[0,0,.06],[0,ix/2,0]),h3(r,.16,.025,[0,0,.1]),m3(r,.07,[0,0,.1],[1,1,.5])),.02),osso:`spine01`}]},S5=(e,[t])=>{let n=U(`aco`,t,{rough:.35});return h5(e,n,.75,K(W(n,.3,.52,.03,[-.05,-.3,.03],[0,0,.12],.012),W(n,.3,.52,.03,[.07,-.33,.06],[0,0,-.16],.012),h3(n,.05,.014,[0,-.02,.02])),.032)},C5=(e,[t])=>{let n=U(`metal`,t,{rough:.3});return h5(e,n,.8,K(W(n,.09,.62,.06,[0,-.34,.03],[],.02),W(n,.38,.09,.06,[0,-.22,.03],[],.02)),.034)},w5=(e,[t,n])=>{let r=U(`couro`,n),i=U(`osso`,t);return h5(e,r,.95,K(ax(7,e=>{let t=e-3;return q(g3(i,[[0,-.42+Math.abs(t)*.04],[.04,-.2],[.06,0],[.045,.08],[0,.1]]),[t*.15,-.02+t*t*.035,.04],[0,0,t*.12])}),ax(6,e=>m3(U(`ceramica`,`#5d0f12`),.05,[(e-2.5)*.15,.03+(e-2.5)**2*.035,.04]))))},T5=(e,t,n)=>{let r=e.o(`lowerarm01.`+t),i=e.o(`wrist.`+t),a=r.clone().lerp(i,n),o=i.clone().sub(r).normalize(),s=Y(0,1,0).addScaledVector(o,-o.y).normalize();return{C:a,d:o,u:Y().crossVectors(s,o).multiplyScalar(1),v:s}},E5=(e,t,n,r=.1,i=.02)=>{let{C:a,u:o,v:s}=T5(e,t,n),c=t===`L`?1:-1;return e.contorno(a,o,s,r,[`braco`],{n:32,folga:i,filtro:e=>e*c>0})},e7=(e,t,n)=>{e.c;let r=Y().crossVectors(e.o(`finger3-1.`+t).clone().sub(e.o(`wrist.`+t)),e.o(`finger2-1.`+t).clone().sub(e.o(`finger5-1.`+t))).normalize().multiplyScalar(t===`L`?-1:1),i=-9,a=null;for(let e of n){let t=e.n.dot(r);t>i&&(i=t,a=e)}return{p:a.p.clone(),n:a.n.clone()}},t7=(e,t,n,r,i,a=.9)=>{let o=E5(e,`L`,a,.12,.02),{d:s}=T5(e,`L`,a);return[{o:K(nx(t,o,n,r,!0,s),i&&rx(i,e7(e,`L`,o),r,0,s)),osso:`lowerarm02.L`}]},n7=(e,[t,n])=>{let r=U(`metal`,n,{rough:.25}),i=x3(256,256,e=>{e.fillStyle=`#e4dfd2`,e.fillRect(0,0,256,256),e.translate(128,128),e.strokeStyle=`#1b1a18`;for(let t=0;t<12;t++)e.save(),e.rotate(t*ix/6),e.lineWidth=t%3?5:10,e.beginPath(),e.moveTo(0,-112),e.lineTo(0,-90),e.stroke(),e.restore();e.lineCap=`round`,e.lineWidth=11,e.beginPath(),e.moveTo(0,0),e.lineTo(-38,-44),e.stroke(),e.lineWidth=7,e.beginPath(),e.moveTo(0,0),e.lineTo(70,46),e.stroke(),e.strokeStyle=`#8e1a1c`,e.lineWidth=3,e.beginPath(),e.moveTo(0,22),e.lineTo(0,-88),e.stroke()});return t7(e,U(`couro`,t),.24,.04,K(G(r,.23,.1,`z`,[0,0,.04]),q(new ac(new hl(.19,32),new vf({map:i,roughness:.4})),[0,0,.093]),h3(r,.2,.025,[0,0,.09]),G(r,.035,.06,`x`,[.25,0,.04])))},r7=(e,[t,n])=>{let r=U(`polimero`,t),i=x3(256,180,(e,t,r)=>{e.fillStyle=`#0d130f`,e.fillRect(0,0,t,r),e.fillStyle=n,e.font=`700 82px Courier New`,e.textAlign=`center`,e.fillText(`03:33`,t/2,96),e.font=`24px Courier New`,e.fillText(`MEMB 47%`,t/2,145)});return t7(e,r,.3,.05,K(W(r,.52,.48,.15,[0,0,.06],[],.06),y3(new ms({map:i}),.4,.29,[0,0,.137]),[-1,1].map(e=>G(U(`metal`),.03,.05,`x`,[.27,e*.12,.07]))))},i7=(e,[t])=>{let n=U(`madeira`,t);return[{o:K(E5(e,`L`,.93,.12,.05).filter((e,t)=>t%2==0).map(e=>q(m3(n,.068),e.p.toArray()))),osso:`lowerarm02.L`}]},a7=(e,t,n,r,i,a)=>{let o=ax(11,(t,o)=>E5(e,n,r+(i-r)*o,.14,a*(.8+.4*Math.abs(Math.sin(t*1.7))))),{d:s}=T5(e,n,.5);return o.map((e,n)=>nx(t,e.map((t,r)=>({p:t.p.clone().addScaledVector(s,Math.sin(r/e.length*ix*2+n)*.06),n:t.n})),.34,.035,!0,s))},o7=(e,[t])=>[`L`,`R`].map(n=>({o:K(a7(e,U(`pano`,t),n,.38,.98,.02)),osso:`lowerarm02.${n}`})),s7=(e,[t,n])=>{let r=e.o(`upperarm01.L`),i=e.o(`lowerarm01.L`),a=r.clone().lerp(i,.55),o=i.clone().sub(r).normalize(),s=Y(0,0,1).addScaledVector(o,-o.z).normalize(),c=Y().crossVectors(s,o);c.x<0&&c.negate();let l=e.contorno(a,c,s,.3,[`braco`],{n:32,folga:.03,filtro:e=>e>0}),u={p:l[0].p.clone(),n:l[0].n.clone()},d=sx(`ordem`,24,n,t);return[{o:K(nx(U(`pano`,t),l,.95,.03,!0,o),rx(y3(new vf({map:d,roughness:.95}),.62,.62),u,.05)),osso:`upperarm02.L`}]},c7=e=>Y(0,e.o(`eye.L`).y+.25*e.k,.15*e.k),l7=(e,t,n,r,i=.02,a=.14)=>{let o=Y(0,-Math.sin(n),Math.cos(n)),s=Y(1,0,0),c=Y(0,t,.1),l=e.contorno(c,o,s,a,[`cabeca`],{folga:i,n:48});if(!r.includes(`cabelo`))return l;let u=e.contorno(c,o,s,a,[`cabeca`,`cabelo`],{folga:i,n:48});return l.map((t,n)=>{let r=Math.min(u[n].r,t.r+.1*e.k);return t.p.addScaledVector(t.n,r-t.r),t})},u7=(e,[t])=>{let n=U(`couro`,t),r=e.k,i=e.o(`eye.L`),a=e.z(i.x,i.y,1,.18,[`cabeca`]),o=Y(0,i.y+.1,0),s=Y(0,0,1),c=Y(1,-.28,0).normalize(),l=e.contorno(o,s,c,.1,[`cabeca`,`cabelo`],{folga:.02,n:48}),u=m3(n,.4*r,[0,0,0],[1,.84,.4]);return[{o:K(nx(n,l,.09,.025,!0,Y().crossVectors(s,c)),q(u,[i.x*1.05,i.y-.02,a-.13*r],[0,.3,0])),osso:`head`}]},d7=(e,[t,n])=>{let r=U(`pano`,t),i=e.k,a=e.o(`eye.R`),o=e.z(a.x,a.y,1,.18,[`cabeca`]),s=(t,n)=>{let i=Y(0,a.y+t,0),o=Y(0,0,1),s=Y(1,n,0).normalize();return nx(r,e.contorno(i,o,s,.16,[`cabeca`,`cabelo`],{folga:.03,n:48}),.34,.03,!0,Y().crossVectors(o,s))};return[{o:K(s(.32,.5),s(.22,.34),s(.62,.1),q(m3(r,.42*i,[0,0,0],[1.05,.85,.36]),[a.x,a.y,o-.1*i],[0,-.28,0]),q(m3(U(`pano`,n),.22*i,[0,0,0],[1,.75,.3]),[a.x,a.y-.04,o+0*i],[0,-.28,0])),osso:`head`}]},f7=(e,[t])=>{let n=U(`pano`,t),r=l7(e,e.o(`eye.L`).y+.72*e.k,.12,[`cabeca`,`cabelo`],.02),i=e.em(r,180);return[{o:K(nx(n,r,.34,.035,!0,Y(0,1,.1)),[-1,1].map(e=>q(W(n,.26,1.4,.03,[0,-.7,0],[],.01),[i.p.x+e*.1,i.p.y,i.p.z-.05],[.16,0,e*.16])),rx(W(n,.3,.3,.16,[],[],.07),i,.04)),osso:`head`}]},p7=(e,[t,n])=>{let r=U(`pano`,t),i=U(`polimero`,n),a=l7(e,e.o(`eye.L`).y+.78*e.k,.1,[`cabeca`,`cabelo`],.02);return[{o:K(nx(r,a,.3,.035,!0,Y(0,1,.1)),rx(K(W(i,.7,.46,.34,[0,0,.16],[],.08),G(i,.22,.16,`z`,[0,0,.38]),G(d3(`#fff4da`,5),.17,.02,`z`,[0,0,.465])),e.em(a,0),.03)),osso:`head`,brilha:1}]},m7=(e,[t,n])=>{let r=U(`couro`,t),i=U(`latao`,n),a=l7(e,e.o(`eye.L`).y+.92*e.k,.16,[`cabeca`,`cabelo`],.02);return[{o:K(nx(r,a,.28,.035,!0,Y(0,1,.1)),[-1,1].map(t=>rx(K(G(i,.33,.26,`z`,[0,0,.12],.3),G(f3(`#4a5a3a`,.7),.26,.02,`z`,[0,0,.255]),h3(i,.28,.04,[0,0,.25])),e.em(a,t*24),.02))),osso:`head`}]},h7=(e,t,n,r)=>e.raio(c7(e),Y(t,n,r),[`cabelo`,`cabeca`],.965),g7=(e,[t])=>{let n=U(`metal`,t,{rough:.25,metal:.7});return[{o:K([[.8,.62,.42],[.86,.44,.4]].map(([t,r,i])=>rx(K(W(n,.52,.07,.05,[0,0,.02],[],.02),W(n,.5,.03,.04,[0,.07,.02],[],.012)),h7(e,t,r,i),.02,.25))),osso:`head`}]},_7=(e,[t])=>{let n=U(`pano`,t);return[{o:rx(K([-1,1].map(e=>K(q(m3(n,.42,[0,0,0],[1,.62,.32]),[e*.4,.04,.05],[0,0,e*.3]),q(W(n,.26,1,.05,[0,-.5,0],[],.02),[e*.12,-.05,.02],[.1,0,e*.25]))),m3(n,.15,[0,0,.1],[1,1,.8])),h7(e,0,.35,-1),.05),osso:`head`}]},v7=(e,[t])=>{let n=U(`polimero`,t,{rough:.4}),r=c7(e);r.y-=.1,Y(0,1,0);let i=Y(1,0,0);r.z-=.1;let a=e.contorno(r,Y(0,.97,.22).normalize(),i,.1,[`cabelo`,`cabeca`],{folga:.015,n:56});return[{o:nx(n,ax(31,(t,n)=>e.em(a,-88+n*176)),.2,.045,!1,Y(0,-.22,.97)),osso:`head`}]},y7=(e,[t,n])=>{let r=U(`pano`,t),i=U(`latao`,n),a=h7(e,.95,.3,.5);return[{o:rx(K(ax(3,e=>ax(6,t=>q(m3(r,.2-e*.045,[.14-e*.035,0,0],[1,.75,.22]),[0,0,.05+e*.05],[0,-.35-e*.3,t*ix/3+e*.5]))).flat(),m3(i,.06,[0,0,.2])),a,.03),osso:`head`}]},b7=(e,[t,n])=>{let r=U(`madeira`,t),i=U(`ceramica`,n),a=h7(e,0,.75,-.9);return[{o:q(K([-1,1].map(e=>q(K(G(r,.035,2.4,`x`,[0,0,0],.055),m3(i,.09,[1.22,0,0])),[0,0,0],[0,0,e*.32]))),a.p.toArray()),osso:`head`}]},x7=(e,t)=>{let n=e.P,r=null,i=0,a=e.o(`eye.L`).y;for(let e=0;e<n.length;e+=4)n[e+3]&16&&Math.abs(n[e+1]-a+.1)<.5&&n[e+2]<.8&&n[e]*t>i&&(i=n[e]*t,r=Y(n[e],n[e+1],n[e+2]));let o=r.clone();for(let e=0;e<n.length;e+=4)n[e+3]&16&&n[e]*t>i-.32&&Math.abs(n[e+2]-r.z)<.4&&n[e+1]<o.y&&n[e+1]>r.y-1&&(o=Y(n[e],n[e+1],n[e+2]));return{b:r,lob:o}},S7=(e,[t,n])=>{let r=U(`polimero`,t),{b:i}=x7(e,1),a=e.o(`neck01`),o=e.k,s=Y(i.x-.22*o,i.y-.25*o,i.z+.22*o),c=ax(40,(e,t)=>{let n=s.clone().lerp(Y(a.x+.55*o,a.y+.5*o,a.z-.5*o),t);return Y(n.x+Math.cos(e*1.9)*.045+Math.sin(t*ix)*.12,n.y+Math.sin(e*1.9)*.02,n.z-Math.sin(t*ix)*.35+Math.sin(e*1.9)*.045)});return[{o:K(q(m3(r,.13,[0,0,0],[.7,1,1]),s.toArray()),v3(r,[s.toArray(),[s.x+.03,s.y+.1,s.z+.3],[s.x-.12*o,s.y-.35,s.z+.75]],.035),m3(d3(n,2.4),.025,[s.x+.09,s.y,s.z+.04]),v3(f3(`#c9c2b4`,.8),c,.018,!1,160)),osso:`head`}]},C7=e=>(t,[n,r=`#7c0b10`])=>{let i=U(`metal`,n,{rough:.22,metal:.9});return[{o:K([-1,1].map(n=>{let{lob:a}=x7(t,n);return e===`argola`?q(h3(i,.17,.024),[a.x,a.y-.1,a.z],[0,ix/2,0]):q(K(G(i,.012,.3,`y`,[0,-.12,0]),g3(U(`ceramica`,r,{rough:.1}),[[0,-.66],[.05,-.55],[.07,-.42],[.03,-.3],[0,-.27]]),m3(i,.035)),[a.x,a.y+.03,a.z])})),osso:`head`}]},w7=(e,[t,n])=>{let r=U(`pano`,t),i=U(`pano`,n),a=e.k,o=e.o(`neck01`).y+.28*a,s=e.anelH(o,[`tronco`,`ombro`,`cabeca`],{meia:.3,folga:.12,n:40,z:-.1}),c=(e,t,n)=>v3(r,s.map((t,r)=>{let i=t.p.clone();return i.x*=n,i.z=(i.z+.1)*n-.1,i.y+=e+Math.sin(r/40*ix*2)*-.12-Math.cos(r/40*ix*2)*.22,i}),t,!0,96),l=(t,n,a)=>{let o=ax(9,(r,i)=>{let o=n-i*a,s=t*(1+i*.15);return{p:Y(s,o,e.z(s,o,1,.25)+.09+.1*(1-i)),n:Y(0,0,1)}});return K(nx(r,o,.72,.12,!1,Y(1,0,0)),ax(7,e=>W(i,.05,.34,.05,[t*1.15+(e-3)*.1,n-a-.14,o[8].p.z+.06],[],.015)),nx(i,o.slice(6,8),.74,.13,!1,Y(1,0,0)))};return[{o:K(c(0,.27,1.02),c(.26,.23,.96),l(.42,o-.35,3*a),l(-.3,o-.35,1.9*a)),osso:`spine01`}]},T7=(e,[t])=>{let n=U(`pano`,t),r=e.k,i=e.o(`neck01`).y+.42*r,a=e.anelH(i,[`cabeca`],{meia:.14,folga:.1,n:40,z:-.1});return e.z(0,i-.5,1,.25),[{o:K(v3(n,a.map((e,t)=>e.p.clone().add(Y(0,-Math.cos(t/40*ix*2)*.2,0))),.15,!0,80),m3(n,.2,[0,i-.26,a[0].p.z+.1],[1,.9,.8]),[-1,1].map(e=>q(_3(n,[[-.08,0],[.08,0],[.24,-.8],[-.1,-.7]],.06,.02,[],[],[0,ix/2,0]),[e*.06,i-.34,a[0].p.z+.12],[.02,0,e*.28]))),osso:`spine01`}]},X=(e,t,n,r,i,a,o={})=>({slot:e,sub:t,nome:n,veste:r,zonas:i,cor:a,...o}),E7=(e,t)=>X(`colar`,`Amuletos`,t,_5(e),[`Símbolo`,`Metal`],g5[e]),e9={cinto_couro:X(`cintura`,`Cintos`,`Cinto de couro`,mx,[`Couro`,`Fivela`],[`#2b1c13`,`#8b8d8c`]),cinto_corrente:X(`cintura`,`Cintos`,`Cinto com corrente`,yx,[`Couro`,`Metal`],[`#141212`,`#8b8d8c`]),cinto_utilitario:X(`cintura`,`Operação`,`Cinto utilitário`,hx,[`Tecido`,`Fechos`],[`#2f322b`,`#16171a`]),cinto_coldre:X(`cintura`,`Operação`,`Cinto com coldre`,gx,[`Couro`,`Fivela`],[`#2a1b12`,`#7f8182`]),cartucheira:X(`cintura`,`Operação`,`Cartucheira`,_x,[`Couro`,`Cartuchos`],[`#33211a`,`#7a1a1a`]),bainha:X(`cintura`,`Operação`,`Katana na bainha`,vx,[`Faixa`,`Bainha`],[`#1c1a1a`,`#0f1012`]),mochila:X(`costas`,`Mochilas`,`Mochila urbana`,Cx,[`Tecido`,`Detalhes`],[`#33383a`,`#231812`]),mochila_tatica:X(`costas`,`Mochilas`,`Mochila tática`,wx,[`Tecido`,`Fechos`],[`#3a3d31`,`#17181a`]),mochila_couro:X(`costas`,`Mochilas`,`Mochila de couro`,Tx,[`Couro`,`Fivelas`],[`#4a2f1d`,`#8a6d38`]),cilindro:X(`costas`,`Mochilas`,`Cilindro de contenção`,Ex,[`Metal`,`Conteúdo`],[`#4b4f52`,`#b01218`]),costas_fuzil:X(`costas`,`Armas nas costas`,`Fuzil`,t5(`fuzil`,1),[`Metal`,`Polímero`],ex.fuzil.cor),costas_escopeta:X(`costas`,`Armas nas costas`,`Escopeta`,t5(`escopeta`,1.1),[`Metal`,`Madeira`],ex.escopeta.cor),costas_precisao:X(`costas`,`Armas nas costas`,`Fuzil de precisão`,t5(`precisao`,1.6),[`Metal`,`Coronha`],ex.precisao.cor),costas_katana:X(`costas`,`Armas nas costas`,`Katana`,t5(`katana`,3,1,!0,.62,!0),[`Lâmina`,`Cabo`,`Trançado`],ex.katana.cor),costas_machado:X(`costas`,`Armas nas costas`,`Machado`,t5(`machado`,1.6,1,!1,.5,!0),[`Fio`,`Cabo`,`Cabeça`],ex.machado.cor),costas_foice:X(`costas`,`Armas nas costas`,`Lança`,t5(`lanca`,.8,.92,!1,.5,!0),[`Ponta`,`Haste`],ex.lanca.cor),coldre_coxa:X(`coxa`,`Coxa`,`Coldre de coxa`,i5,[`Coldre`],[`#17181a`]),faca_coxa:X(`coxa`,`Coxa`,`Faca na coxa`,a5,[`Bainha`],[`#1d1713`]),bolsa_coxa:X(`coxa`,`Coxa`,`Kit médico`,o5,[`Tecido`,`Detalhes`],[`#3a2020`,`#c9c3b4`]),coldre_axilar:X(`peito`,`Peito`,`Coldre axilar`,c5,[`Couro`,`Metal`],[`#3a2417`,`#7f8182`]),bandoleira:X(`peito`,`Peito`,`Bandoleira de munição`,l5,[`Couro`,`Munição`],[`#2a1b12`,`#a88548`]),camera_corporal:X(`peito`,`Peito`,`Câmera corporal`,d5,[`Corpo`],[`#161718`]),radio_ombro:X(`peito`,`Peito`,`Rádio de ombro`,f5,[`Corpo`,`Luz`],[`#161718`,`#4fa35c`]),cracha_cordao:X(`cracha`,`Identificação`,`Crachá com cordão`,v5,[`Cordão`,`Tarja`],[`#7a1518`,`#6b1114`]),cracha_clipe:X(`cracha`,`Identificação`,`Crachá de presilha`,y5,[`Tarja`],[`#1f2a26`]),insignia_ordem:X(`insignia`,`Identificação`,`Insígnia da Ordem`,b5(`ordem`),[`Metal`,`Esmalte`],[`#a7abad`,`#14161a`]),distintivo:X(`insignia`,`Identificação`,`Distintivo policial`,x5,[`Metal`,`Couro`],[`#a88548`,`#17120f`]),amuleto_sangue:E7(`sangue`,`Amuleto de Sangue`),amuleto_morte:E7(`morte`,`Amuleto de Morte`),amuleto_conhecimento:E7(`conhecimento`,`Amuleto de Conhecimento`),amuleto_energia:E7(`energia`,`Amuleto de Energia`),amuleto_medo:E7(`medo`,`Amuleto de Medo`),amuleto_ordem:E7(`ordem`,`Medalhão da Ordem`),dogtag:X(`colar`,`Colares`,`Placas de identificação`,S5,[`Metal`],[`#9a9ea1`]),cruz:X(`colar`,`Colares`,`Crucifixo`,C5,[`Metal`],[`#a3a6a8`]),presas:X(`colar`,`Colares`,`Colar de presas`,w5,[`Presas`,`Cordão`],[`#c4b697`,`#1d140f`]),relogio:X(`pulso`,`Pulso`,`Relógio analógico`,n7,[`Pulseira`,`Caixa`],[`#2b1c13`,`#a3a6a8`]),relogio_digital:X(`pulso`,`Pulso`,`Relógio digital`,r7,[`Pulseira`,`Visor`],[`#17181a`,`#8fb79a`]),contas:X(`pulso`,`Pulso`,`Pulseira de contas`,i7,[`Contas`],[`#3a1d12`]),bandagem:X(`pulso`,`Pulso`,`Antebraços enfaixados`,o7,[`Faixa`],[`#b9ad96`]),bracadeira:X(`braco`,`Braço`,`Braçadeira da Ordem`,s7,[`Tecido`,`Símbolo`],[`#1b211e`,`#9fb0a2`]),tapa_olho:X(`olho`,`Olhos`,`Tapa-olho`,u7,[`Couro`],[`#121113`]),bandagem_olho:X(`olho`,`Olhos`,`Curativo no olho`,d7,[`Faixa`,`Mancha`],[`#c2b8a4`,`#5a1214`]),faixa_testa:X(`testa`,`Testa`,`Faixa`,f7,[`Tecido`],[`#5d0f12`]),lanterna_cabeca:X(`testa`,`Testa`,`Lanterna de cabeça`,p7,[`Faixa`,`Corpo`],[`#222426`,`#17181a`]),oculos_testa:X(`testa`,`Testa`,`Óculos de aviador`,m7,[`Couro`,`Aros`],[`#2b1c13`,`#7a6338`]),presilha:X(`enfeite`,`Cabelo`,`Presilhas`,g7,[`Metal`],[`#a7abad`]),laco:X(`enfeite`,`Cabelo`,`Laço`,_7,[`Tecido`],[`#5d0f12`]),tiara:X(`enfeite`,`Cabelo`,`Tiara`,v7,[`Cor`],[`#151517`]),flor:X(`enfeite`,`Cabelo`,`Flor`,y7,[`Pétalas`,`Miolo`],[`#7a1518`,`#a88548`]),hashi:X(`enfeite`,`Cabelo`,`Palitos`,b7,[`Madeira`,`Pontas`],[`#2a1a12`,`#7a1518`]),comunicador:X(`ouvido`,`Comunicação`,`Ponto eletrônico`,S7,[`Corpo`,`Luz`],[`#1b1c1e`,`#4fa35c`]),brinco_argola:X(`ouvido`,`Brincos`,`Argolas`,C7(`argola`),[`Metal`],[`#b9bcbe`]),brinco_gota:X(`ouvido`,`Brincos`,`Gotas de sangue`,C7(`gota`),[`Metal`,`Pedra`],[`#8a8d90`,`#7c0b10`]),cachecol:X(`lenco`,`Pescoço`,`Cachecol`,w7,[`Lã`,`Barra`],[`#3b3d40`,`#5d0f12`]),lenco:X(`lenco`,`Pescoço`,`Lenço`,T7,[`Tecido`],[`#5d0f12`])},t9={...ex,...e9},n9=[`cardigan`,`blazer`,`trespassado`,`smoking`,`blazer_fem`,`paleto_aberto`,`sobretudo`,`sobretudo_couro`,`jaleco`,`sobretudo_formal`];function r9(e,t,n,r){let i=t9[n.id],a=(i.cor||[]).map((e,t)=>n.cores?.[t]||e),o=e.corpo,s=e=>e.traverse(e=>{let t=e.material?.userData?.u;t?.uSgE&&(t.uSgE.value=n.sangue||0,t.uDgE.value=.2+(n.desgaste||0)*.8)});if(i.f){let c=t===`maoE`?`E`:`D`,l=c===`E`?`L`:`R`,u=i.f(a,{lado:c,e:r,p:n});u.obj&&(u=u.obj);let d=S3(u);s(d);let f=e.pose.quadroMao(l),p=new Si;p.quaternion.setFromRotationMatrix(new yr().makeBasis(f.a.clone().cross(f.f).normalize(),f.a,f.f)),p.position.copy(e.pose.centroMao(l)).sub(o.cab[o.io[`wrist.`+l]]),p.add(d),d.name=n.id;let m=o.altura/17;p.scale.setScalar(.35+.65*m),o.bones[o.io[`wrist.`+l]].add(p);let h=null;if(i.brilha){let[e,t]=i.brilha;h=t?new fm(`#ff9d47`,.9,3.2,1.6):new um(`#fff1d2`,9,9,.42,.55,1.4),h.position.set(0,e,0),d.add(h),t||(h.target.position.set(0,e+5,0),d.add(h.target))}return{objs:[p],w:p,giro:d,def:i,lado:c,foco:h}}let c=[],l=r.pecas.casaco?.id;t===`cintura`&&n9.includes(l)&&c.push(`casaco`),[`coxa`].includes(t)&&c.push(`casaco`),t===`cracha`&&n.id===`cracha_cordao`&&n9.includes(l)&&c.push(),t!==`enfeite`&&t!==`testa`&&t!==`olho`&&t!==`costas`&&c.push(`cabelo`),[`olho`,`enfeite`,`ouvido`,`testa`].includes(t)&&c.push(`cabeca`,`mascara`);let u=c.join();e.superf||=new Map,e.superf.has(u)||e.superf.set(u,new tx(e,c));let d=e.superf.get(u);return{objs:i.veste(d,a,{e:r,p:n}).map(({o:e,osso:t,brilha:r})=>{let i=S3(e),a=o.io[t],c=new Si;if(s(i),c.position.copy(o.cab[a]).negate(),c.add(i),i.name=n.id,r){let e=new um(`#fff1d2`,8,9,.5,.6,1.4),t=o.cab[o.io[`eye.L`]].y+.8;e.position.set(0,t,1.9),e.target.position.set(0,t-.8,8),c.add(e,e.target)}return o.bones[a].add(c),c}),def:i}}var i9={sangue:`#b3121a`,morte:`#8d9094`,conhecimento:`#e0a83c`,energia:`#a347ff`,medo:`#dfe3ea`},a9={sangue:1,morte:2,conhecimento:3,energia:4,medo:5},o9;function s9(){if(o9)return o9;let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=5,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;t.strokeStyle=`#fff`,t.lineWidth=9,t.lineCap=`round`;for(let e=0;e<16;e++){let n=e%4*128+64,i=Math.floor(e/4)*128+64;t.beginPath(),t.moveTo(n,i-40),t.lineTo(n,i+40);for(let e=0;e<3;e++){let e=i-34+r()*68,a=r()>.5?1:-1;t.moveTo(n,e),t.lineTo(n+a*(18+r()*20),e+(r()-.5)*46)}r()>.5&&(t.moveTo(n+24,i),t.arc(n,i,24,0,r()*6.28)),t.stroke()}return o9=new ul(e)}function c9(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.scale(2,2),n.lineWidth=7,n.lineCap=n.lineJoin=`round`,n.strokeStyle=n.fillStyle=`#fff`,n.save(),n.translate(256,256),n.scale(.56,.56),n.translate(-256,-256),T4[e](n),n.restore(),n.lineWidth=3;for(let e of[178,186,244])n.beginPath(),n.arc(256,256,e,0,7),n.stroke();let r=9,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;n.lineWidth=3.4;for(let e=0;e<40;e++){n.save(),n.translate(256,256),n.rotate(e/40*6.28318),n.translate(0,-215),n.beginPath(),n.moveTo(0,-15),n.lineTo(0,15);for(let e=0;e<2;e++){let e=-13+i()*26;n.moveTo(0,e),n.lineTo((i()>.5?1:-1)*(5+i()*8),e+(i()-.5)*18)}n.stroke(),n.restore()}let a=new ul(t);return a.anisotropy=8,a}var l9=class{constructor(){this.g=new Si,this.g.name=`aura`,this.chave=``,this.t=0}definir(e={},t=1.75){let n=e.elemento&&e.elemento!==`nenhum`?e.elemento:``,r=n&&e.aura||0,i=n&&e.chao||0;this.alt=t;let a=[n,r>0,i>0].join();a!==this.chave&&(this.chave=a,this.limpar(),r>0&&this.particulas(n),i>0&&this.chao(n),r>0&&n===`energia`&&this.raios(),r>0||i>0)&&(this.luz=new fm(i9[n],0,3.4,1.7),this.luz.position.set(0,.22,.75),this.g.add(this.luz),this.luz2=new fm(i9[n],0,3,1.7),this.luz2.position.set(-.5,1.1,-.7),this.g.add(this.luz2)),this.a=r,this.c=i,this.el=n,this.pts&&(this.pts.material.uniforms.uA.value=r,this.pts.material.uniforms.uH.value=t),this.disco&&(this.disco.material.uniforms.uA.value=i)}limpar(){this.g.traverse(e=>{e.geometry?.dispose(),e.material?.dispose?.()}),this.g.clear(),this.pts=this.disco=this.raio=this.luz=this.luz2=null}particulas(e){let t={sangue:260,morte:420,conhecimento:150,energia:240,medo:190}[e],n=new ns,r=new Float32Array(t*4);for(let e=0;e<t*4;e++)r[e]=Math.random();n.setAttribute(`position`,new fo(new Float32Array(t*3),3)),n.setAttribute(`s`,new fo(r,4));let i=new gf({transparent:!0,depthWrite:!1,blending:[`conhecimento`,`energia`].includes(e)?2:1,uniforms:{uT:{value:0},uA:{value:0},uH:{value:1.75},uE:{value:a9[e]},uPx:{value:900},tG:{value:s9()}},vertexShader:`attribute vec4 s;uniform float uT,uA,uH,uE,uPx;varying vec4 vS;varying float vO;varying float vR;void main(){vS=s;float t=uT;vec3 p;float o=1.,tam=.02;float a=s.x*6.2832;
        if(uE<1.5){float c=fract(s.y+t*(.03+.05*s.z));float r=.42+.55*s.w+.12*sin(t*.4+s.z*9.);p=vec3(cos(a+t*.10)*r,c*uH*1.08,sin(a+t*.10)*r);tam=mix(.006,.024,s.z*s.z)*(1.-.4*c);o=smoothstep(0.,.05,c)*smoothstep(1.,.75,c);}
        else if(uE<2.5){float c=fract(s.y-t*(.015+.02*s.z));float q=a+c*5.+t*.05;float r=.36+.75*s.w+.25*c;p=vec3(cos(q)*r,c*uH*1.15,sin(q)*r);tam=mix(.006,.03,s.z*s.z*s.z);o=smoothstep(0.,.1,c)*smoothstep(1.,.7,c)*.9;}
        else if(uE<3.5){float f=floor(s.y*4.);float dir=mod(f,2.)*2.-1.;float q=a+t*.12*dir*(1.+.3*f);float r=.55+.12*f+.05*s.z;p=vec3(cos(q)*r,(.18+.23*f)*uH+.10*(s.w-.5)+.02*sin(t+s.z*20.),sin(q)*r);tam=.055+.03*s.z;o=.45+.55*sin(t*1.3+s.w*30.);}
        else if(uE<4.5){float c=fract(s.y+t*(.2+.5*s.z));float r=.35+.6*s.w;p=vec3(cos(a+sin(t*3.+s.z*20.)*.3)*r,uH*(s.w*.9+c*.25),sin(a+cos(t*2.6+s.w*20.)*.3)*r);tam=mix(.004,.013,s.z);o=(1.-c)*step(.25,fract(s.x*13.+floor(t*14.)*.37));}
        else{float q=a+t*.04;float r=.55+.65*s.w;p=vec3(cos(q)*r,(.05+1.05*s.y)*uH+.04*sin(t*.5+s.z*12.),sin(q)*r);tam=mix(.012,.055,s.z*s.z);o=.9;}
        o*=smoothstep(0.,.12,uA-s.w*.7*(1.-uA)*.6-s.y*0.);if(s.x*s.z+s.w*.35>uA*1.25+.12)o=0.;vO=o;vR=t*(s.z-.5)*.8+s.w*6.28;vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=o<=.01?0.:max(1.,tam*2.*uPx/-v.z);}`,fragmentShader:`varying vec4 vS;varying float vO,vR;uniform float uE,uT;uniform sampler2D tG;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);vec3 c;float a;
        if(uE<1.5){a=smoothstep(.5,.42,d);vec3 n=vec3(q*2.,sqrt(max(0.,1.-d*d*4.)));c=mix(vec3(.10,.002,.004),vec3(.42,.012,.015),max(0.,n.z*.6-n.y*.5));c+=vec3(.9,.7,.7)*pow(max(0.,dot(n,normalize(vec3(-.4,-.6,.8)))),40.);}
        else if(uE<2.5){float an=atan(q.y,q.x)+vR;a=smoothstep(.5,.35,d*(1.+.25*sin(an*3.)+.15*sin(an*7.+vS.x*9.)));c=vec3(.012,.012,.014)+step(.86,vS.x)*vec3(.22,.22,.23);a*=.92;}
        else if(uE<3.5){vec2 u=gl_PointCoord;float k=floor(vS.x*16.);u=(vec2(mod(k,4.),floor(k/4.))+u)/4.;a=texture2D(tG,vec2(u.x,1.-u.y)).a;c=vec3(1.7,.95,.24);}
        else if(uE<4.5){a=smoothstep(.5,0.,d);a*=a;c=mix(vec3(1.5,.35,2.6),vec3(.3,1.7,2.5),step(.55,vS.z));}
        else{float cs=cos(vR),sn=sin(vR);q=mat2(cs,sn,-sn,cs)*q;float an=atan(q.y,q.x);float l=3.+floor(vS.x*3.);float r=cos(3.1416/l)/cos(mod(an,6.2832/l)-3.1416/l)*(.30+.16*sin(an+vS.w*6.));a=smoothstep(r+.02,r-.02,d);c=mix(vec3(.62,.63,.66),vec3(.92,.93,.96),smoothstep(-.4,.4,q.x+q.y));c*=.75+.25*step(.0,q.x*.7-q.y);if(vS.x>.82)c=vec3(.01);}
        a*=vO;if(a<.01)discard;gl_FragColor=vec4(c,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),a=this.pts=new sl(n,i);a.frustumCulled=!1,a.renderOrder=6,a.onBeforeRender=(e,t,n)=>{let r=e.getRenderTarget(),a=r?r.height:e.domElement.height;i.uniforms.uPx.value=a*n.projectionMatrix.elements[5]*.5},this.g.add(a)}chao(e){let t=new gf({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{uT:{value:0},uA:{value:0},uE:{value:a9[e]},tM:{value:c9(e)}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${o4}varying vec2 v;uniform float uT,uA,uE;uniform sampler2D tM;float vs(vec3 p,float e){return smoothstep(e,0.,abs(fb(p)-.5));}void main(){vec2 q=(v-.5)*2.;float r=length(q);float an=atan(q.y,q.x);vec3 p=vec3(q*3.,0.);float s=texture2D(tM,v).a;vec3 c=vec3(0.);float a=0.;float n=fb(p*1.3+2.);
        if(uE<1.5){float l=.28+.62*uA+.32*(n-.5);float po=smoothstep(l,l-.03,r+.12*fb(vec3(cos(an)*3.,sin(an)*3.,4.)));float ve=vs(p*1.2+vec3(0.,0.,uT*.03),.035)*smoothstep(1.,.45,r)*uA;c=mix(vec3(.05,.001,.003),vec3(.30,.008,.012),ve+s*.8);a=max(po*.93,max(ve,s*uA));}
        else if(uE<2.5){float w=fract(an/6.2832*2.+r*2.4-uT*.03+n*.35);float e=smoothstep(.16,.10,abs(w-.5));float f=smoothstep(1.,.35,r);c=vec3(.008,.008,.010);a=max(e*f*uA,max(s*uA,smoothstep(.75*uA,.1,r+.2*n)*.9));}
        else if(uE<3.5){float on=.75+.25*sin(uT*1.2+r*8.);c=vec3(1.8,1.05,.26)*on;a=s*uA+.16*uA*smoothstep(1.,0.,r);}
        else if(uE<4.5){float z=floor(uT*12.);float ra=vs(p*1.6+vec3(z*3.1,0.,z),.018)*smoothstep(1.,.2,r)*step(.35,h13(vec3(z,1.,2.)));c=mix(vec3(1.3,.3,2.4),vec3(.3,1.5,2.4),smoothstep(.4,.6,rd(p*1.7)));a=clamp(max(s*(.7+.3*sin(uT*30.)),ra)*uA+.12*uA*smoothstep(1.,0.,r),0.,1.);}
        else{float k=max(vs(p*.9+3.,.016),vs(p*2.1+8.,.012)*.8)*smoothstep(1.,.4,r+.2*n);c=mix(vec3(.74,.75,.78),vec3(0.),max(k,s));a=max(max(k,s)*uA,smoothstep(.95,.1,r+.35*n)*.5*uA);}
        a*=smoothstep(1.,.92,r);if(a<.004)discard;gl_FragColor=vec4(c,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=this.disco=new ac(new rf(2.7,2.7),t);n.rotation.x=-Math.PI/2,n.position.y=.004,n.renderOrder=1,this.g.add(n)}raios(){let e=new ns;this.rN=9,this.rK=14,e.setAttribute(`position`,new fo(new Float32Array(756),3).setUsage(Ct)),e.setAttribute(`dir`,new fo(new Float32Array(756),3).setUsage(Ct));let t=new Float32Array(504),n=[];for(let e=0;e<9;e++)for(let r=0;r<14;r++){let i=(e*14+r)*2;t.set([-1,e/9,1,e/9],i*2),r<13&&n.push(i,i+1,i+2,i+1,i+3,i+2)}e.setAttribute(`lado`,new fo(t,2)),e.setIndex(n),this.raio=new ac(e,new gf({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uA:{value:0}},vertexShader:`attribute vec3 dir;attribute vec2 lado;varying vec2 v;void main(){v=lado;vec4 p=modelViewMatrix*vec4(position,1.);vec3 d=normalize((modelViewMatrix*vec4(dir,0.)).xyz);vec3 n=normalize(cross(d,vec3(0.,0.,1.)));p.xyz+=n*lado.x*.0042;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 v;uniform float uA;void main(){float b=1.-abs(v.x);vec3 c=mix(vec3(1.6,.4,3.2),vec3(.4,1.9,3.),step(.5,fract(v.y*3.)));gl_FragColor=vec4(c+b*b*1.5,b*uA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.raio.frustumCulled=!1,this.raio.renderOrder=7,this.g.add(this.raio),this.prox=0}sortear(){let e=this.raio.geometry.attributes.position.array,t=this.raio.geometry.attributes.dir.array,n=Math.random,r=this.rK;for(let i=0;i<this.rN;i++){let a=n()<.35+.5*this.a,o=n()*6.28,s=n()*this.alt*.95,c=.3+n()*.22,l=(n()-.5)*2.2,u=(n()-.5)*1.1,d=[];for(let e=0;e<r;e++){let t=e/(r-1);d.push(a?[Math.cos(o+l*t)*(c+(n()-.5)*.07),Math.max(.01,s+u*t+(n()-.5)*.08),Math.sin(o+l*t)*(c+(n()-.5)*.07)]:[0,-9,0])}for(let n=0;n<r;n++){let a=(i*r+n)*6,o=d[n],s=d[Math.min(r-1,n+1)],c=d[Math.max(0,n-1)];for(let n=0;n<3;n++)e[a+n]=e[a+3+n]=o[n],t[a+n]=t[a+3+n]=s[n]-c[n]||1e-4}}this.raio.geometry.attributes.position.needsUpdate=this.raio.geometry.attributes.dir.needsUpdate=!0}animar(e){if(!this.chave||!this.g.children.length)return;let t=this.t+=e;if(this.pts&&(this.pts.material.uniforms.uT.value=t),this.disco&&(this.disco.material.uniforms.uT.value=t),this.raio&&(this.prox-=e,this.prox<=0&&(this.sortear(),this.prox=.05+Math.random()*.11),this.raio.material.uniforms.uA.value=.4+.6*this.a),this.luz){let e=Math.max(this.a,this.c*.7),t={sangue:.8,morte:.12,conhecimento:1.1,energia:1.5*(.7+.3*Math.random()),medo:.35}[this.el];this.luz.intensity=e*t*1.5,this.luz2.intensity=e*t}}},u9=JSON.parse(`[{"id":"camiseta","slot":"camisa","sub":"Casual","nome":"Camiseta","tam":29015,"cor":"#3a3d40","media":[[0.9301,0.9301,0.9301]],"autor":"Makehuman edited by Elvaerwyn","lic":"CC0","orig":"elvs_crude_t-shirt_male","nv":1150,"transp":0},{"id":"camiseta_justa","slot":"camisa","sub":"Casual","nome":"Camiseta justa","tam":28405,"cor":"#5b1a1c","media":[[1,1,1]],"autor":"Joel Palmius","lic":"CC0","orig":"joepal_crude_t-shirt_female","nv":1152,"transp":0},{"id":"camiseta_dentro","slot":"camisa","sub":"Casual","nome":"Camiseta por dentro","tam":48651,"media":[[0.2237,0.2237,0.2237]],"autor":"MRT","lic":"CC0","orig":"toigo_basic_tucked_t-shirt","nv":1644,"transp":0},{"id":"polo","slot":"camisa","sub":"Casual","nome":"Camisa polo","tam":54211,"media":[[0.2855,0.2855,0.2855]],"autor":"Namuhekam","lic":"CC0","orig":"namuhekam_male_polo_shirt","nv":2574,"transp":0},{"id":"regata","slot":"camisa","sub":"Casual","nome":"Regata","tam":194481,"cor":"#d6d0c2","media":[[0.2841,0.0792,0.1772]],"autor":"MRT","lic":"CC0","orig":"toigo_camisole_top","nv":5096,"transp":0.001},{"id":"listrada","slot":"camisa","sub":"Casual","nome":"Manga longa listrada","tam":62363,"media":[[0.378,0.378,0.378]],"autor":"EWS","lic":"CC-BY 4.0","orig":"ews_striped_shirt","nv":4701,"transp":0},{"id":"tricot","slot":"camisa","sub":"Casual","nome":"Suéter de pescador","tam":198235,"media":[[0.2823,0.0296,0.0296]],"autor":"MRT","lic":"CC0","orig":"toigo_fisherman_sweater","nv":2511,"transp":0},{"id":"gola_alta","slot":"camisa","sub":"Casual","nome":"Tricô de gola alta","tam":270318,"media":[[0.3914,0.3613,0.3124]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_knitted_sweater_01","nv":1583,"transp":0},{"id":"trancado","slot":"camisa","sub":"Casual","nome":"Tricô trançado","tam":199356,"media":[[0.1447,0.0182,0.0118]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_knitted_sweater_02","nv":1527,"transp":0},{"id":"blusa_velha","slot":"camisa","sub":"Casual","nome":"Blusa larga","tam":48638,"media":[[0.0616,0.015,0.015]],"autor":"unknown","lic":"CC-BY 4.0","orig":"janexx_old_female_sweater","nv":1750,"transp":0},{"id":"social","slot":"camisa","sub":"Social","nome":"Camisa social","tam":76010,"cor":"#cfcac0","media":[[0.0138,0.0138,0.0138]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_male_shirt_untucked_bd1","nv":5140,"transp":0},{"id":"social_gravata","slot":"camisa","sub":"Social","nome":"Camisa com gravata","tam":56843,"media":[[0.0141,0.0139,0.0143]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_male_shirt_tie_tucked1","nv":2915,"transp":0},{"id":"flanela","slot":"camisa","sub":"Social","nome":"Camisa listrada","tam":139775,"media":[[0.0625,0.0265,0.0303]],"autor":"MakeHuman","lic":"CC0","orig":"male_casualsuit03","nv":1825,"transp":0},{"id":"listrada_fina","slot":"camisa","sub":"Social","nome":"Camisa listrada acinturada","tam":93765,"media":[[0.052,0.0228,0.026]],"autor":"MakeHuman","lic":"CC0","orig":"female_elegantsuit01","nv":2026,"transp":0},{"id":"vitoriana","slot":"camisa","sub":"Social","nome":"Blusa vitoriana","tam":117086,"media":[[0.8462,0.8461,0.8471]],"autor":"punkduck","lic":"CC-BY 4.0","orig":"punkduck_lace_up_blouse","nv":2930,"transp":0.233},{"id":"bordada","slot":"camisa","sub":"Social","nome":"Túnica bordada","tam":93483,"media":[[0.0374,0.0256,0.0162]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_male_boho_top1","nv":2178,"transp":0},{"id":"moletom","slot":"casaco","sub":"Casual","nome":"Moletom com capuz","tam":258458,"cor":"#2b2e33","media":[[0.0003,0.0001,0.0054]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_hooded_sweat_jacket1","nv":16615,"transp":0},{"id":"campo","slot":"casaco","sub":"Investigação","nome":"Jaqueta de campo","tam":94574,"zonas":["Jaqueta","Camisa"],"media":[[0.0369,0.0421,0.036],[0.0188,0.0142,0.0136]],"autor":"MakeHuman","lic":"CC0","orig":"male_casualsuit05","nv":2900,"transp":0},{"id":"cardigan","slot":"casaco","sub":"Casual","nome":"Cardigã longo aberto","tam":838187,"cor":"#4a4640","media":[[0.2607,0.3645,0.3841]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_cardigan_long_open_front","nv":6030,"transp":0.086},{"id":"resgate","slot":"casaco","sub":"Uniforme","nome":"Jaqueta de resgate","tam":186934,"media":[[0.8725,0.0877,0.0877]],"autor":"elvaerwyn + punkduck","lic":"CC-BY 4.0","orig":"elvs_emt_uniform_jacket_male","nv":14012,"transp":0},{"id":"blazer","slot":"casaco","sub":"Formal","nome":"Paletó com gravata","tam":285995,"zonas":["Paletó","Camisa","Gravata"],"media":[[0.0232,0.032,0.0548],[0.5257,0.6833,0.7674],[0.6081,0.0908,0.1013]],"autor":"MRT","lic":"CC0","orig":"toigo_male_suit_3","nv":7455,"transp":0},{"id":"trespassado","slot":"casaco","sub":"Formal","nome":"Paletó trespassado","tam":260228,"zonas":["Paletó","Camisa","Gravata"],"media":[[0.0481,0.0544,0.0874],[0.5697,0.7014,0.5241],[0.232,0.2967,0.2368]],"autor":"MRT","lic":"CC0","orig":"toigo_male_double-breasted_suit","nv":4101,"transp":0},{"id":"smoking","slot":"casaco","sub":"Formal","nome":"Smoking","tam":368378,"zonas":["Paletó","Camisa","Gravata"],"media":[[0.7984,0.7917,0.7795],[0.8588,0.8669,0.8677],[0.0137,0.0143,0.015]],"autor":"MRT","lic":"CC0","orig":"toigo_suit_with_dinner_jacket","nv":8165,"transp":0},{"id":"blazer_fem","slot":"casaco","sub":"Formal","nome":"Blazer acinturado","tam":158007,"zonas":["Blazer","Camisa","Gravata"],"cor":"#34363b","media":[[0.6234,0.0995,0.5475],[0.8536,0.8468,0.8451],[0.5892,0.5605,0.4748]],"autor":"MRT","lic":"CC0","orig":"toigo_female_suit_2","nv":7441,"transp":0},{"id":"paleto_aberto","slot":"casaco","sub":"Investigação","nome":"Paletó de detetive","tam":101697,"zonas":["Paletó","Camisa","Gravata"],"media":[[0.0465,0.0466,0.0509],[0.9201,0.9201,0.9201],[0.4459,0.4477,0.4362]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_m_suit_01","nv":3747,"transp":0,"cores":[null,null,"#2b2f38"]},{"id":"jeans","slot":"calca","sub":"Jeans","nome":"Jeans lavado","tam":61866,"media":[[0.0465,0.0881,0.1408]],"autor":"MakeHuman","lic":"CC0","orig":"male_casualsuit05","nv":971,"transp":0},{"id":"jeans_reto","slot":"calca","sub":"Jeans","nome":"Jeans reto","tam":400335,"media":[[0.0265,0.026,0.047]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_jeans_straight_leg","nv":3977,"transp":0},{"id":"jeans_boca","slot":"calca","sub":"Jeans","nome":"Jeans boot cut","tam":400832,"media":[[0.0264,0.0259,0.0471]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_jeans_bootcut","nv":3977,"transp":0},{"id":"jeans_skinny","slot":"calca","sub":"Jeans","nome":"Jeans skinny","tam":126173,"media":[[0.0559,0.0671,0.1178]],"autor":"punkduck","lic":"CC-BY 4.0","orig":"punkduck_female_tight_jeans","nv":2570,"transp":0},{"id":"jeans_preto","slot":"calca","sub":"Jeans","nome":"Jeans clássico","tam":256109,"media":[[0.0233,0.0283,0.0307]],"autor":"punkduck","lic":"CC-BY 4.0","orig":"punkduck_male_classic_jeans","nv":2794,"transp":0},{"id":"shorts","slot":"calca","sub":"Jeans","nome":"Short jeans","tam":97605,"media":[[0.0227,0.0301,0.0483]],"autor":"cortu","lic":"CC0","orig":"cortu_jeans_shorts","nv":342,"transp":0},{"id":"cargo","slot":"calca","sub":"Tática","nome":"Calça cargo","tam":145918,"media":[[0.0639,0.0676,0.0667]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_male_trousers_1","nv":1893,"transp":0},{"id":"tatica","slot":"calca","sub":"Tática","nome":"Calça tática","tam":193763,"media":[[0.0124,0.0124,0.0124]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_male_trousers_2","nv":7902,"transp":0},{"id":"resgate_calca","slot":"calca","sub":"Tática","nome":"Calça de resgate","tam":110459,"media":[[0.2153,0.2127,0.2135]],"autor":"Elvaerwyn + Punkduck","lic":"CC-BY 4.0","orig":"elvs_emt_uniform_pants_male","nv":5032,"transp":0},{"id":"legging","slot":"calca","sub":"Casual","nome":"Legging","tam":51059,"media":[[0.0491,0.0491,0.0491]],"autor":"MakeHuman","lic":"CC0","orig":"female_sportsuit01","nv":971,"transp":0},{"id":"la","slot":"calca","sub":"Social","nome":"Calça de lã","tam":43842,"media":[[0.0494,0.051,0.0538]],"autor":"MRT","lic":"CC0","orig":"toigo_wool_pants","nv":1593,"transp":0},{"id":"social_calca","slot":"calca","sub":"Social","nome":"Calça social","tam":206860,"media":[[0.0107,0.0158,0.0371]],"autor":"MRT","lic":"CC0","orig":"toigo_male_suit_3","nv":2340,"transp":0},{"id":"social_cinto","slot":"calca","sub":"Social","nome":"Calça com cinto","tam":47413,"media":[[0.0159,0.0159,0.0159]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_male_trouser","nv":2471,"transp":0},{"id":"corrente","slot":"calca","sub":"Casual","nome":"Calça com corrente","tam":110662,"media":[[0.0341,0.0373,0.0468]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_male_trouser_with_chain","nv":13434,"transp":0},{"id":"saia","slot":"calca","sub":"Social","nome":"Saia lápis","tam":68290,"media":[[0.0381,0.0431,0.0371]],"autor":"MakeHuman","lic":"CC0","orig":"female_elegantsuit01","nv":420,"transp":0},{"id":"macacao","slot":"traje","sub":"Uniforme","nome":"Macacão operacional","tam":374795,"media":[[0.006,0.0079,0.026]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_male_coveralls_1","nv":32815,"transp":0},{"id":"jardineira","slot":"traje","sub":"Casual","nome":"Jardineira","tam":134157,"zonas":["Jardineira","Camiseta"],"media":[[0.1233,0.2653,0.5841],[0.7718,0.7719,0.7719]],"autor":"MakeHuman","lic":"CC0","orig":"male_worksuit01","nv":4166,"transp":0},{"id":"infiltracao","slot":"traje","sub":"Tática","nome":"Traje de infiltração","tam":368531,"media":[[0.0034,0.0034,0.0033]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_f_ninja","nv":17291,"transp":0.002},{"id":"colado","slot":"traje","sub":"Tática","nome":"Traje de mergulho","tam":75599,"media":[[0.0398,0.039,0.041]],"autor":"punkduck","lic":"CC-BY 4.0","orig":"punkduck_wetsuit","nv":3158,"transp":0},{"id":"monge","slot":"traje","sub":"Ocultista","nome":"Hábito de ordem","tam":207621,"media":[[0.0481,0.029,0.0227]],"autor":"Donitz","lic":"CC0","orig":"donitz_monk_robe","nv":11271,"transp":0},{"id":"manto","slot":"traje","sub":"Ocultista","nome":"Batina longa","tam":369297,"cor":"#17171a","media":[[0.0669,0.1207,0.5883]],"autor":"MGgame","lic":"CC-BY 4.0","orig":"maciekg_wizard_robe","nv":2260,"transp":0},{"id":"terno","slot":"traje","sub":"Formal","nome":"Terno completo","tam":147798,"media":[[0.0265,0.0264,0.0266]],"autor":"MakeHuman","lic":"CC0","orig":"male_elegantsuit01","nv":8522,"transp":0},{"id":"corrida","slot":"traje","sub":"Uniforme","nome":"Macacão antichamas","tam":350814,"media":[[0.1778,0.0855,0.0569]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_racing_fire_suit_male1","nv":27228,"transp":0},{"id":"sapato","slot":"calcado","sub":"Social","nome":"Sapato de couro","tam":148004,"media":[[0.2817,0.1817,0.1934]],"autor":"MakeHuman","lic":"CC0","orig":"shoes01","nv":1904,"transp":0},{"id":"sapato_preto","slot":"calcado","sub":"Social","nome":"Sapato social preto","tam":112938,"media":[[0.1482,0.1421,0.182]],"autor":"MakeHuman","lic":"CC0","orig":"shoes04","nv":1904,"transp":0},{"id":"botina","slot":"calcado","sub":"Bota","nome":"Botina","tam":48011,"media":[[0.0075,0.0066,0.0087]],"autor":"MakeHuman","lic":"CC0","orig":"shoes03","nv":2542,"transp":0},{"id":"camuflado","slot":"calcado","sub":"Casual","nome":"Tênis de trilha","tam":96395,"media":[[0.226,0.2161,0.2439]],"autor":"MakeHuman","lic":"CC0","orig":"shoes02","nv":1744,"transp":0},{"id":"tenis","slot":"calcado","sub":"Casual","nome":"Tênis claro","tam":106588,"media":[[0.1744,0.1646,0.182]],"autor":"MakeHuman","lic":"CC0","orig":"shoes05","nv":1744,"transp":0},{"id":"tenis_azul","slot":"calcado","sub":"Casual","nome":"Tênis esportivo","tam":129541,"media":[[0.2236,0.215,0.2648]],"autor":"MakeHuman","lic":"CC0","orig":"shoes06","nv":1744,"transp":0},{"id":"coturno","slot":"calcado","sub":"Bota","nome":"Coturno","tam":211153,"media":[[0.0489,0.0408,0.0346]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_shoes_biker_boots_male","nv":9256,"transp":0},{"id":"chelsea","slot":"calcado","sub":"Bota","nome":"Bota chelsea","tam":178655,"media":[[0.1235,0.0612,0.0282]],"autor":"MRT","lic":"CC0","orig":"toigo_ankle_boots_male","nv":2530,"transp":0},{"id":"montaria","slot":"calcado","sub":"Bota","nome":"Bota de montaria","tam":226193,"media":[[0.0421,0.0391,0.0346]],"autor":"punkduck","lic":"CC-BY 4.0","orig":"punkduck_riding_boots","nv":2304,"transp":0},{"id":"salto","slot":"calcado","sub":"Bota","nome":"Bota de salto","tam":266474,"media":[[0.02,0.02,0.0198]],"autor":"punkduck","lic":"CC-BY 4.0","orig":"punkduck_female_half-boots","nv":2858,"transp":0},{"id":"antiga","slot":"calcado","sub":"Bota","nome":"Bota antiga","tam":327929,"media":[[0.1215,0.0619,0.0358]],"autor":"punkduck","lic":"CC-BY 4.0","orig":"punkduck_medieval_boots","nv":4114,"transp":0},{"id":"boneca","slot":"calcado","sub":"Social","nome":"Sapato boneca","tam":80693,"media":[[0.0437,0.0405,0.0407]],"autor":"MRT","lic":"CC0","orig":"toigo_mj_cloth_shoes","nv":822,"transp":0},{"id":"fedora","slot":"cabeca","sub":"Chapéus","nome":"Fedora","tam":163823,"media":[[0.1849,0.1646,0.1615]],"autor":"MakeHuman","lic":"CC0","orig":"fedora01","nv":702,"transp":0},{"id":"fedora_inclinado","slot":"cabeca","sub":"Chapéus","nome":"Fedora inclinado","tam":164119,"media":[[0.1845,0.1643,0.1612]],"autor":"MakeHuman","lic":"CC0","orig":"fedora_cocked","nv":702,"transp":0},{"id":"boina","slot":"cabeca","sub":"Chapéus","nome":"Boina","tam":546241,"cor":"#3b3833","media":[[0.1288,0.1288,0.1288]],"autor":"Unknown","lic":"CC0","orig":"jujube_newsboy_cap","nv":572,"transp":0},{"id":"bone","slot":"cabeca","sub":"Chapéus","nome":"Boné","tam":48330,"cor":"#1d1f22","autor":"MRT","lic":"CC0","orig":"toigo_maga_hat","nv":3264},{"id":"capacete_moto","slot":"cabeca","sub":"Capacetes","nome":"Capacete fechado","tam":148910,"media":[[0.0165,0.0157,0.015]],"autor":"culturalibre","lic":"CC0","orig":"culturalibre_motorcycle_helmet","nv":22689,"transp":0},{"id":"capacete_militar","slot":"cabeca","sub":"Capacetes","nome":"Capacete militar","tam":332663,"media":[[0.05,0.064,0.0396]],"autor":"MrGreaterThan","lic":"CC0","orig":"mrgreaterthan_m1_helmet","nv":117957,"transp":0},{"id":"capuz","slot":"cabeca","sub":"Ocultista","nome":"Capuz de ordem","tam":124443,"media":[[0.0406,0.0235,0.0202]],"autor":"Donitz","lic":"CC0","orig":"donitz_monk_robe_hood","nv":5023,"transp":0},{"id":"saco","slot":"cabeca","sub":"Ocultista","nome":"Saco de cultista","tam":108918,"cor":"#8d7d62","media":[[0.5926,0.5926,0.5926]],"autor":"Unknown","lic":"CC0","orig":"jujube_bag_on_head","nv":5874,"transp":0.487},{"id":"espinhos","slot":"cabeca","sub":"Ocultista","nome":"Coroa de espinhos","tam":96538,"media":[[0.0165,0.0137,0.0082]],"autor":"grinsegold","lic":"CC0","orig":"grinsegold_uncle_joshis_hat","nv":7930,"transp":0},{"id":"cranio","slot":"cabeca","sub":"Ocultista","nome":"Crânio cerimonial","tam":160396,"media":[[0.1027,0.094,0.09]],"autor":"culturalibre","lic":"CC0","orig":"culturalibre_skull_helmet","nv":6627,"transp":0},{"id":"gas","slot":"mascara","sub":"Proteção","nome":"Máscara de gás","tam":86680,"media":[[0.1957,0.206,0.1543]],"autor":"unknown","lic":"CC-BY 4.0","orig":"gredal_gas_mask","nv":5976,"transp":0},{"id":"peste","slot":"mascara","sub":"Ocultista","nome":"Médico da peste","tam":387065,"media":[[0.0584,0.0586,0.0586]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_plague_doctor_mask","nv":36981,"transp":0},{"id":"respirador","slot":"mascara","sub":"Proteção","nome":"Respirador","tam":93188,"media":[[0.6501,0.658,0.6461]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_covid_mask","nv":2286,"transp":0},{"id":"cirurgica","slot":"mascara","sub":"Proteção","nome":"Máscara cirúrgica","tam":40117,"media":[[0.6767,0.7818,1]],"autor":"Joel Palmius","lic":"CC0","orig":"joepal_medical_mouth_protection","nv":147,"transp":0},{"id":"bandana","slot":"mascara","sub":"Disfarce","nome":"Bandana","tam":62114,"media":[[0.1691,0.0614,0.0597]],"autor":"culturalibre","lic":"CC-BY 4.0","orig":"culturalibre_bandana_mask","nv":1175,"transp":0},{"id":"balaclava","slot":"mascara","sub":"Disfarce","nome":"Balaclava","tam":28702,"cor":"#17181a","autor":"culturalibre","lic":"CC0","orig":"culturalibre_hero-heroine_hood_1","nv":1827},{"id":"veneziana","slot":"mascara","sub":"Ocultista","nome":"Meia máscara","tam":17731,"cor":"#d8cfbd","autor":"culturalibre","lic":"CC0","orig":"culturalibre_hero_mask_3","nv":1216},{"id":"leitura","slot":"oculos","sub":"Grau","nome":"Óculos de leitura","tam":16206,"media":[[0.002,0.002,0.002]],"autor":"Unknown","lic":"CC0","orig":"frankyaye_glasses_library_male","nv":1377,"transp":0.136},{"id":"aro_fino","slot":"oculos","sub":"Grau","nome":"Armação metálica","tam":27280,"media":[[0.4512,0.4512,0.4512]],"autor":"kwnet_at","lic":"CC0","orig":"kwnet_at_optical_glasses","nv":3671,"transp":0.403},{"id":"acetato","slot":"oculos","sub":"Grau","nome":"Armação grossa","tam":4770,"media":[[0.008,0.0086,0.0152]],"autor":"spamrakuen","lic":"CC0","orig":"spamrakuen_tbm_glasses_frames_01","nv":723,"transp":0},{"id":"redondo","slot":"oculos","sub":"Grau","nome":"Óculos redondos","tam":99451,"media":[[0.2679,0.2091,0.0639]],"autor":"MRT","lic":"CC0","orig":"toigo_round_glasses_leopard","nv":4030,"transp":0.074},{"id":"escuro","slot":"oculos","sub":"Escuros","nome":"Óculos escuros","tam":7450,"media":[[0.0554,0.0523,0.0871]],"autor":"spamrakuen","lic":"CC0","orig":"spamrakuen_sagerfrogs_glasses_01","nv":2278,"transp":0.235},{"id":"escuro_fino","slot":"oculos","sub":"Escuros","nome":"Escuros de aro fino","tam":13779,"media":[[0.2204,0.247,0.2661]],"autor":"spamrakuen","lic":"CC0","orig":"spamrakuen_sagerfrogs_glasses_03","nv":5797,"transp":0.478},{"id":"protecao","slot":"oculos","sub":"Técnicos","nome":"Óculos de proteção","tam":54982,"media":[[0.0046,0.045,0.0113]],"autor":"culturalibre","lic":"CC0","orig":"culturalibre_doc_ock_glasses","nv":10522,"transp":0.004},{"id":"luva_curta","slot":"luvas","sub":"Couro","nome":"Luvas curtas","tam":78233,"media":[[0.0245,0.0245,0.0245]],"autor":"MRT","lic":"CC0","orig":"toigo_gloves_short","nv":2954,"transp":0},{"id":"luva_media","slot":"luvas","sub":"Couro","nome":"Luvas de punho","tam":82487,"media":[[0.0245,0.0245,0.0245]],"autor":"MRT","lic":"CC0","orig":"toigo_gloves_medium","nv":3692,"transp":0},{"id":"luva_tatica","slot":"luvas","sub":"Tática","nome":"Luvas sem dedos","tam":82503,"cor":"#1c1d1f","media":[[0.0448,0.0415,0.6468]],"autor":"Unknown","lic":"CC0","orig":"learning_mma_fighting_gloves","nv":3092,"transp":0},{"id":"colete_tatico","slot":"colete","sub":"Balístico","nome":"Colete tático","tam":379134,"media":[[0.0745,0.0737,0.0341]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_tactical_vest_male","nv":22176,"transp":0.041},{"id":"colete_tatico_f","slot":"colete","sub":"Balístico","nome":"Colete tático justo","tam":382708,"media":[[0.0685,0.0672,0.0316]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_tactical_vest_female","nv":22176,"transp":0.034},{"id":"protetores","slot":"membros","sub":"Balístico","nome":"Caneleiras e braçadeiras","tam":146522,"cor":"#26292c","media":[[0.1701,0.1614,0.1428]],"autor":"MatCreator","lic":"CC0","orig":"matcreator_mc-scifi-armor_guardian","nv":10731,"transp":0},{"id":"headset","slot":"ouvido","sub":"Comunicação","nome":"Fone com microfone","tam":108325,"cor":"#2a2c2f","media":[[0.216,0.2488,0.259]],"autor":"punkduck","lic":"CC-BY 4.0","orig":"punkduck_wireless_headset","nv":2224,"transp":0},{"id":"esteto","slot":"pescoco","sub":"Médico","nome":"Estetoscópio","tam":19278,"media":[[0.2645,0.2644,0.2649]],"autor":"punkduck","lic":"CC-BY 4.0","orig":"punkduck_stethoscope","nv":2727,"transp":0},{"id":"bolsa","slot":"bolsa","sub":"Bolsas","nome":"Bolsa transversal","tam":213575,"media":[[0.0437,0.0426,0.0401]],"autor":"punkduck","lic":"CC-BY 4.0","orig":"punkduck_handbag01","nv":2155,"transp":0},{"id":"h_curto1","slot":"cabelo","sub":"Curto","nome":"Desfiado curto","tam":351930,"media":[[0.0105,0.0105,0.0105]],"autor":"MakeHuman","lic":"CC0","orig":"short01","nv":3177,"transp":0.163},{"id":"h_curto2","slot":"cabelo","sub":"Curto","nome":"Clássico","tam":142184,"media":[[0.0721,0.0463,0.0323]],"autor":"MakeHuman","lic":"CC0","orig":"short02","nv":2061,"transp":0.096},{"id":"h_curto3","slot":"cabelo","sub":"Curto","nome":"Cheio lateral","tam":99954,"media":[[0.0869,0.0387,0.0289]],"autor":"MakeHuman","lic":"CC0","orig":"short03","nv":1071,"transp":0.026},{"id":"h_curto4","slot":"cabelo","sub":"Curto","nome":"Penteado para trás","tam":184219,"media":[[0.0186,0.019,0.019]],"autor":"MakeHuman","lic":"CC0","orig":"short04","nv":991,"transp":0.141},{"id":"h_grump","slot":"cabelo","sub":"Curto","nome":"Undercut volumoso","tam":303489,"media":[[0.2997,0.148,0.101]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_grump_hair","nv":9522,"transp":0.104},{"id":"h_14","slot":"cabelo","sub":"Curto","nome":"Franja repicada","tam":323104,"media":[[0,0,0]],"autor":"culturalibre","lic":"CC-BY 4.0","orig":"culturalibre_hair_14","nv":37075,"transp":0},{"id":"h_maxwell","slot":"cabelo","sub":"Curto","nome":"Topete","tam":108701,"media":[[0.2047,0.0016,0.0012]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_maxwell_hair","nv":1174,"transp":0.044},{"id":"h_afro","slot":"cabelo","sub":"Curto","nome":"Crespo volumoso","tam":422926,"media":[[0.0036,0.0007,0.0007]],"autor":"MakeHuman","lic":"CC0","orig":"afro01","nv":2276,"transp":0.382},{"id":"h_micky","slot":"cabelo","sub":"Curto","nome":"Black power","tam":589271,"media":[[0.0082,0.0071,0.0064]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_micky_afro","nv":1864,"transp":0.027},{"id":"h_bob1","slot":"cabelo","sub":"Médio","nome":"Chanel desfiado","tam":189012,"media":[[0.0265,0.0187,0.0205]],"autor":"MakeHuman","lic":"CC0","orig":"bob01","nv":5961,"transp":0.009},{"id":"h_bob2","slot":"cabelo","sub":"Médio","nome":"Chanel liso","tam":181212,"media":[[0.4138,0.3782,0.3166]],"autor":"MakeHuman","lic":"CC0","orig":"bob02","nv":1759,"transp":0.12},{"id":"h_daisy","slot":"cabelo","sub":"Médio","nome":"Médio repartido","tam":258857,"media":[[0.3103,0.1529,0.1037]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_short_daisy_hair","nv":3673,"transp":0.106},{"id":"h_wavy","slot":"cabelo","sub":"Médio","nome":"Ondulado médio","tam":74298,"media":[[0.0159,0.0149,0.0155]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_wavy_bob","nv":4914,"transp":0},{"id":"h_china","slot":"cabelo","sub":"Médio","nome":"Reto com franja","tam":392572,"media":[[0.0219,0.0102,0.0041]],"autor":"O4saken","lic":"CC-BY 4.0","orig":"o4saken_chinesebob01","nv":12547,"transp":0.383},{"id":"h_witchy","slot":"cabelo","sub":"Médio","nome":"Franja geométrica","tam":406807,"media":[[0.4623,0.1937,0.0607]],"autor":"Unknown","lic":"CC-BY 4.0","orig":"elvs_witchy_lil_bob","nv":1679,"transp":0.259},{"id":"h_curlybob","slot":"cabelo","sub":"Médio","nome":"Repicado cheio","tam":125952,"media":[[0.2906,0.1408,0.0962]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_inverted_curly_bob","nv":2340,"transp":0.269},{"id":"h_long1","slot":"cabelo","sub":"Longo","nome":"Longo liso","tam":136194,"media":[[0.0556,0.023,0.0136]],"autor":"MakeHuman","lic":"CC0","orig":"long01","nv":3314,"transp":0.087},{"id":"h_o4long","slot":"cabelo","sub":"Longo","nome":"Longo desfiado","tam":410849,"media":[[0.0209,0.0098,0.0039]],"autor":"04saken","lic":"CC0","orig":"o4saken_long01","nv":15033,"transp":0.386},{"id":"h_adrienne","slot":"cabelo","sub":"Longo","nome":"Longo lateral","tam":412041,"media":[[0.3112,0.1528,0.1034]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_adrienne_hair","nv":9352,"transp":0.114},{"id":"h_ashley","slot":"cabelo","sub":"Longo","nome":"Ondas largas","tam":378006,"media":[[0.3538,0.1753,0.1188]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_ashley_may_hair","nv":8208,"transp":0.165},{"id":"h_hazel","slot":"cabelo","sub":"Longo","nome":"Longo ondulado","tam":323657,"media":[[0.3414,0.1542,0.1201]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_hazel_hair","nv":4891,"transp":0.096},{"id":"h_80","slot":"cabelo","sub":"Longo","nome":"Meio preso","tam":230631,"media":[[0.032,0.032,0.032]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_that_80s_babe_hair","nv":5968,"transp":0.094},{"id":"h_a7curl","slot":"cabelo","sub":"Longo","nome":"Cacheado longo","tam":366269,"media":[[0.0057,0.0057,0.0057]],"autor":"Unknown, adaptation by punkduck","lic":"CC-BY 4.0","orig":"punkduck_alpha7_curly","nv":7061,"transp":0.588},{"id":"h_a7curl2","slot":"cabelo","sub":"Longo","nome":"Cacheado solto","tam":486334,"media":[[0.0202,0.0198,0.0184]],"autor":"Unknown, adaptation to MH1.1 by punkduck","lic":"CC-BY 4.0","orig":"punkduck_alpha7_curly2","nv":4068,"transp":0.602},{"id":"h_a7long","slot":"cabelo","sub":"Longo","nome":"Longo pesado","tam":246671,"media":[[0.0205,0.0142,0.013]],"autor":"Unknown, adaptation by punkduck","lic":"CC-BY 4.0","orig":"punkduck_alpha7_long2","nv":2586,"transp":0.512},{"id":"h_pony","slot":"cabelo","sub":"Preso","nome":"Rabo de cavalo","tam":304427,"media":[[0.1517,0.0692,0.0321]],"autor":"MakeHuman","lic":"CC0","orig":"ponytail01","nv":4049,"transp":0.079},{"id":"h_braid","slot":"cabelo","sub":"Preso","nome":"Trança única","tam":83209,"media":[[0.0233,0.0157,0.0116]],"autor":"MakeHuman","lic":"CC0","orig":"braid01","nv":4771,"transp":0},{"id":"h_dbraid","slot":"cabelo","sub":"Preso","nome":"Trança dupla","tam":126498,"media":[[0.0139,0.0139,0.0139]],"autor":"Unknown","lic":"CC0","orig":"elvs_double_mh_braid","nv":8491,"transp":0},{"id":"h_updo","slot":"cabelo","sub":"Preso","nome":"Coque clássico","tam":187103,"media":[[0.3316,0.1662,0.1128]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_50s_updo","nv":2763,"transp":0.081},{"id":"h_bun","slot":"cabelo","sub":"Preso","nome":"Coque trançado","tam":316312,"media":[[0.1855,0.1281,0.0775]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_braid_bun","nv":11029,"transp":0},{"id":"h_13","slot":"cabelo","sub":"Preso","nome":"Rabo repicado","tam":345533,"media":[[0.0851,0.025,0.006]],"autor":"culturalibre","lic":"CC-BY 4.0","orig":"culturalibre_hair_13","nv":35174,"transp":0},{"id":"h_rows","slot":"cabelo","sub":"Preso","nome":"Tranças nagô","tam":324567,"media":[[0.0368,0.0297,0.0261]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_braided_rows","nv":22988,"transp":0},{"id":"b_cheia","slot":"barba","sub":"Barba","nome":"Barba curta cheia","tam":104989,"media":[[0.0249,0.0248,0.0243]],"autor":"grinsegold","lic":"CC-BY 4.0","orig":"grinsegold_full_beard","nv":445,"transp":0.329},{"id":"b_sigmund","slot":"barba","sub":"Barba","nome":"Barba de professor","tam":138489,"media":[[0.2627,0.2627,0.2627]],"autor":"grinsegold","lic":"CC0","orig":"grinsegold_beard_sigmund_wip","nv":535,"transp":0.048},{"id":"b_longa","slot":"barba","sub":"Barba","nome":"Barba longa","tam":503123,"media":[[0.2772,0.131,0.0895]],"autor":"Elvaerwyn","lic":"CC-BY 4.0","orig":"elvs_scruffy_beard1","nv":519,"transp":0.297},{"id":"b_desalinhada","slot":"barba","sub":"Barba","nome":"Barba desalinhada","tam":157777,"media":[[0.0093,0.0094,0.0095]],"autor":"WDG","lic":"CC0","orig":"wdg_scruffy_beard","nv":2300,"transp":0.254},{"id":"b_viking","slot":"barba","sub":"Barba","nome":"Barba nórdica","tam":318441,"media":[[0.1408,0.1086,0.076]],"autor":"Rehman Polanski","lic":"CC0","orig":"rehmanpolanski_beard_viking","nv":6564,"transp":0.243},{"id":"g_cheio","slot":"bigode","sub":"Bigode","nome":"Bigode cheio","tam":16102,"media":[[0.0302,0.0301,0.0298]],"autor":"grinsegold","lic":"CC-BY 4.0","orig":"grinsegold_moustache","nv":93,"transp":0.402},{"id":"g_viking","slot":"bigode","sub":"Bigode","nome":"Bigode caído","tam":113109,"media":[[0.0943,0.0747,0.0532]],"autor":"Rehman Polanski","lic":"CC0","orig":"rehmanpolanski_moustache_viking","nv":1598,"transp":0.418},{"id":"g_dali","slot":"bigode","sub":"Bigode","nome":"Bigode fino","tam":21100,"media":[[0,0,0]],"autor":"culturalibre","lic":"CC-BY 4.0","orig":"culturalibre_dal_moustache","nv":1181,"transp":0.051},{"id":"s_001","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 1","tam":33105,"media":[[0.0065,0.003,0.0027]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow001","nv":126,"transp":0.676},{"id":"s_002","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 2","tam":36272,"media":[[0.0058,0.0029,0.0023]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow002","nv":126,"transp":0.562},{"id":"s_003","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 3","tam":34669,"media":[[0.0039,0.002,0.0016]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow003","nv":126,"transp":0.587},{"id":"s_004","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 4","tam":34047,"media":[[0.0051,0.0023,0.0021]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow004","nv":126,"transp":0.597},{"id":"s_005","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 5","tam":29299,"media":[[0.0052,0.0023,0.0021]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow005","nv":126,"transp":0.617},{"id":"s_006","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 6","tam":11628,"media":[[0,0,0]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow006","nv":126,"transp":0.731},{"id":"s_007","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 7","tam":12936,"media":[[0,0,0]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow007","nv":126,"transp":0.691},{"id":"s_008","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 8","tam":40645,"media":[[0.0043,0.002,0.0018]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow008","nv":126,"transp":0.651},{"id":"s_009","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 9","tam":71732,"media":[[0.0124,0.0085,0.0066]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow009","nv":126,"transp":0.719},{"id":"s_010","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 10","tam":33671,"media":[[0.0034,0,0]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow010","nv":126,"transp":0.842},{"id":"s_011","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 11","tam":23796,"media":[[0,0,0]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow011","nv":126,"transp":0.891},{"id":"s_012","slot":"sobrancelha","sub":"Sobrancelha","nome":"Modelo 12","tam":43511,"media":[[0.0019,0.0002,0.0002]],"autor":"MakeHuman","lic":"CC0","orig":"eyebrow012","nv":126,"transp":0.82},{"id":"cilios1","slot":"cilios","sub":"Cílios","nome":"Curtos","tam":44998,"media":[[0.0025,0.0009,0.0003]],"autor":"MakeHuman","lic":"CC0","orig":"eyelashes01","nv":250,"transp":0.704},{"id":"cilios2","slot":"cilios","sub":"Cílios","nome":"Marcados","tam":64240,"media":[[0,0,0]],"autor":"MakeHuman","lic":"CC0","orig":"eyelashes04","nv":254,"transp":0.482},{"id":"olhos","slot":"olhos","sub":"Olhos","nome":"Olhos","tam":41392,"media":[[0.3325,0.3032,0.2684]],"autor":"MakeHuman","lic":"CC0","orig":"high-poly","nv":1076,"transp":0.515},{"id":"dentes","slot":"dentes","sub":"Dentes","nome":"Dentes","tam":57043,"media":[[0.2396,0.1313,0.1343]],"autor":"MakeHuman","lic":"CC0","orig":"teeth_base","nv":4712,"transp":0},{"id":"lingua","slot":"lingua","sub":"Língua","nome":"Língua","tam":9787,"media":[[0.6466,0.2692,0.2517]],"autor":"MakeHuman","lic":"CC0","orig":"tongue01","nv":264,"transp":0},{"id":"sobretudo","slot":"casaco","sub":"Investigação","nome":"Sobretudo de investigação","tam":115018,"zonas":["Jaqueta","Camisa","Cinto"],"media":[[0.0369,0.0421,0.036],[0.0188,0.0142,0.0136],[0.0369,0.0421,0.036]],"autor":"MakeHuman","lic":"CC0","orig":"male_casualsuit05","nv":6829,"transp":0,"cores":["#4a4237","#8d867a","#2b231b"]},{"id":"sobretudo_formal","slot":"casaco","sub":"Formal","nome":"Sobretudo formal","tam":121872,"zonas":["Paletó","Camisa","Gravata"],"media":[[0.0465,0.0466,0.0509],[0.9201,0.9201,0.9201],[0.4459,0.4477,0.4362]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_m_suit_01","nv":7632,"transp":0,"cores":["#1c1d20","#b9b5aa","#3a3f48"]},{"id":"jaleco","slot":"casaco","sub":"Uniforme","nome":"Jaleco de laboratório","tam":121745,"zonas":["Paletó","Camisa","Gravata"],"media":[[0.0465,0.0466,0.0509],[0.9201,0.9201,0.9201],[0.4459,0.4477,0.4362]],"autor":"Mindfront (Sweden)","lic":"CC-BY 4.0","orig":"mindfront_m_suit_01","nv":7632,"transp":0,"cores":["#c9c7c0","#6f8088","#2f3a40"]}]`),d9={};for(let e of u9)d9[e.id]={...e,op:{}};var f9=(e,t)=>{d9[e]&&Object.assign(d9[e],t)};f9(`blazer`,{op:{ocultaCamisa:1}});for(let e of[`campo`,`trespassado`,`smoking`,`blazer_fem`,`paleto_aberto`,`sobretudo`,`sobretudo_formal`,`jaleco`])f9(e,{op:{ocultaCamisa:1}});f9(`camiseta_dentro`,{ordem:1.6}),f9(`social_gravata`,{ordem:1.6}),f9(`colado`,{ordem:1.2});for(let e of[`montaria`,`antiga`])f9(e,{ordem:2.6});f9(`fedora`,{corte:[.62,.12]}),f9(`fedora_inclinado`,{corte:[.62,.12]}),f9(`boina`,{corte:[.6,-.1]}),f9(`bone`,{corte:[.55,.1]}),f9(`espinhos`,{}),f9(`capacete_moto`,{escondeCabelo:1,escondeRosto:2,cobre:1}),f9(`capacete_militar`,{corte:[.45,.1]}),f9(`capuz`,{cobre:0}),f9(`saco`,{escondeCabelo:1,escondeRosto:2,cobre:1}),f9(`cranio`,{escondeCabelo:1,escondeRosto:2}),f9(`gas`,{escondeCabelo:1,escondeBarba:1}),f9(`balaclava`,{escondeCabelo:1,escondeBarba:1});for(let e of[`respirador`,`cirurgica`,`bandana`,`peste`])f9(e,{escondeBarba:1});var p9=(e,t,n)=>{let r=d9[t];r&&(d9[e]={...r,...n,id:e,bin:r.bin||t,op:{...r.op,...n.op||{}}})};p9(`jaqueta_couro`,`campo`,{nome:`Jaqueta de couro`,sub:`Casual`,cor:`#17171a`,tipo:`couro`}),p9(`sobretudo_couro`,`sobretudo`,{nome:`Sobretudo de couro`,sub:`Investigação`,cores:[`#17171a`,`#2b1214`,`#101012`],tipo:`couro`}),p9(`blusao_tatico`,`resgate`,{nome:`Parca impermeável`,sub:`Investigação`,cor:`#23292a`,tipo:`tecnico`}),p9(`calca_couro`,`jeans_skinny`,{nome:`Calça de couro`,sub:`Casual`,cor:`#131315`,tipo:`couro`}),p9(`macacao_lab`,`macacao`,{nome:`Macacão de contenção`,sub:`Uniforme`,cor:`#c9c6b8`,tipo:`tecnico`}),p9(`vestes_culto`,`monge`,{nome:`Vestes de culto`,sub:`Ocultista`,cor:`#4a0f12`}),p9(`capuz_culto`,`capuz`,{nome:`Capuz de culto`,cor:`#4a0f12`}),p9(`mascara_porcelana`,`veneziana`,{nome:`Máscara rubra`,cor:`#6b1114`});for(let[e,t]of Object.entries(t9))d9[e]={id:e,slot:t.slot,sub:t.sub,nome:t.nome,item:1,cor:t.cor,zonas:t.zonas,classe:t.classe};var m9=e=>Object.values(d9).filter(t=>t.slot===e),h9=u9.filter(e=>e.lic!==`CC0`),g9={calcado:1,camisa:3,calca:2,traje:2.5,luvas:1,colete:6,casaco:5,membros:7},_9={casaco:.035,colete:.05,membros:.05},v9=[`calca`,`camisa`,`traje`,`calcado`,`luvas`,`casaco`,`colete`,`membros`,`cabeca`,`mascara`,`oculos`,`ouvido`,`pescoco`,`bolsa`],y9=[`cabelo`,`barba`,`bigode`,`sobrancelha`,`cilios`],b9=new Map;async function x9(e,t,n){let r=e.id+t;return e[t]?(b9.has(r)||b9.set(r,eb(e[t]).then(e=>{let t=new pr(e);return t.flipY=!1,t.colorSpace=n?_t:``,t.wrapS=t.wrapT=i,t.anisotropy=8,t.needsUpdate=!0,t})),b9.get(r)):null}var S9=class{constructor(e,t){this.r=e,this.corpo=new nb(t),this.grupo=new Si,this.grupo.scale.setScalar(.1),this.grupo.add(this.corpo.raiz),this.pose=new f8(this.corpo),this.pecas=new Map,this.itens=new Map,this.fila=Promise.resolve(),this.camCorpo={},this.relogio=0,this.expr={},this.aviso=[],this.aura=new l9}async iniciar(){this.pele=new xb(this.r,this.corpo);let e=await new xp().loadAsync(w6+`pele_normal.webp`);e.colorSpace=``,e.anisotropy=8,this.gCorpo=cb(this.corpo),this.mPele=m4(this.pele,e),this.mCorpo=this.skin(this.gCorpo,this.mPele),this.mCorpo.name=`corpo`;for(let e of[`olhos`,`dentes`,`lingua`]){let t=await E6(e),n=ib(this.corpo,t),r=await x9(t,`tex`,!0),i;if(e===`olhos`){this.olhoBase=r.image,this.cOlho=document.createElement(`canvas`),this.cLuz=document.createElement(`canvas`),this.cOlho.width=this.cOlho.height=1024,this.cLuz.width=this.cLuz.height=512;let e=new ul(this.cOlho),t=new ul(this.cLuz);e.colorSpace=t.colorSpace=_t,e.anisotropy=8,this.tOlho=[e,t],i=this.mOlho=new yf({map:e,roughness:.32,clearcoat:1,clearcoatRoughness:.06,alphaTest:.5,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0})}else i=new yf({map:r,roughness:.3,side:2,color:e===`dentes`?`#cfc8bb`:`#b9a19c`});this.skin(n,i).name=e,this.pecas.set(`_`+e,{g:n,pc:t,fixo:1})}}skin(e,t){let i=new _c(e,t);return i.bindMode=r,i.bind(this.corpo.esqueleto,new yr),i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,this.grupo.add(i),i.bindMode=n,i}aplicar(e,t){return this.pendente=e,this.inst||=t,this.rodando||(this.rodando=!0,this.fila=(async()=>{for(;this.pendente;){let e=this.pendente,t=this.inst;this.pendente=null,this.inst=!1;try{await this._aplicar(e,t)}catch(e){console.error(e),this.aoErro?.(e)}}this.rodando=!1})()),this.fila}async _aplicar(e,t){this.e=e;let n={},r=e.pecas.traje?.id,i=e.pecas.casaco&&d9[e.pecas.casaco.id];for(let t of v9){let a=e.pecas[t];a?.id&&d9[a.id]&&!d9[a.id].item&&(!r||t!==`camisa`&&t!==`calca`)&&(t===`camisa`&&i?.op?.ocultaCamisa||(n[t]=[d9[a.id].bin||a.id,a,a.id]))}for(let t of y9)e[t]?.id&&(n[t]=[e[t].id,e[t],e[t].id]);let a=d9[e.pecas.cabeca?.id],o=d9[e.pecas.mascara?.id];(a?.escondeCabelo||o?.escondeCabelo)&&delete n.cabelo,(a?.escondeRosto||o?.escondeBarba)&&(delete n.barba,delete n.bigode),a?.escondeRosto&&(delete n.oculos,a.escondeRosto>1&&delete n.mascara),await Promise.all(Object.entries(n).map(async([e,[t,,n]])=>{if(this.pecas.get(e)?.bin===t)return;let r=await E6(t),[i,a]=await Promise.all([x9(r,`tex`,!0),x9(r,`nor`,!1)]),o=ib(this.corpo,r),s=y9.includes(e),c=s?p4(r,i,a,null,e===`cilios`||e===`sobrancelha`):d4(r,i,a);(e===`cilios`||e===`sobrancelha`)&&(c.alphaTest=0,c.alphaToCoverage=!1,c.userData.fino=!0,c.transparent=!0,c.depthWrite=!1,c.polygonOffset=!0,c.polygonOffsetFactor=-1),this.remover(e);let l=this.skin(o,c),u;l.name=e,(e===`cilios`||e===`sobrancelha`)&&(l.castShadow=!1,l.renderOrder=2),r.op.oculos&&(l.renderOrder=3),s&&r.alfa&&!c.userData.fino&&(u=this.skin(o,p4(r,i,a,c)),u.castShadow=!1,u.renderOrder=1,u.name=e+`_borda`),this.pecas.set(e,{bin:t,id:n,pc:r,g:o,m:c,mesh:l,borda:u,novo:1,pelo:s}),this.geoSuja=!0}));for(let e of[...this.pecas.keys()])!e.startsWith(`_`)&&!n[e]&&(this.remover(e),this.geoSuja=!0);for(let[e,[,t,r]]of Object.entries(n)){let n=this.pecas.get(e);n.p=t,n.id=r}let s={},c=p8[e.expressao]?.[1]||{};for(let t in c)s[t]=c[t]*(e.exprInt??1);let l=JSON.stringify([e.corpo,s,[...this.pecas].map(([e,t])=>[e,t.bin,t.p?.folga])]);if(l!==this.chGeo||this.geoSuja){this.chGeo=l,this.geoSuja=!1,this.verGeo=(this.verGeo||0)+1,this.corpo.deformar(e.corpo,s),lb(this.corpo,this.gCorpo);let t=this.cobrir();for(let[e,n]of this.pecas)ab(this.corpo,n.g,(_9[e]||0)+(n.p?.folga||0)*.12+(e===`colete`&&this.pecas.has(`casaco`)?.1:0),t[e]&&{peso:t[e],ref:this.vrefPos(n),n:this.gCorpo.userData.n});this.medir(),this.gCorpo.computeBoundingSphere(),this.chItens=``,this.chOc=``,this.chPose=``}this.camadas(e),this.materiais(e);let u=e.pele.corPelo||e.barba?.cor||e.cabelo?.cor||`#231811`,d=JSON.stringify([e.pele,e.pele.barbaFeita||e.pele.raspado?u:0,e.marcas,e.para,e.corpo.genero,e.corpo.idade,e.corpo.etnia,e.corpo.busto]);if(d!==this.chP){this.chP=d;let t=(e.marcas||[]).map(e=>({...e,...i3(e)}));await this.pele.compor({...e.pele,...e.corpo,corPelo:u,sanguePele:e.pele.sangue,sujeiraPele:e.pele.sujeira,para:e.para},t),this.mPele.emissiveIntensity=+!!this.pele.temLuz,this.mPele.userData.u.uSuor.value=e.pele.suor||0}let f=JSON.stringify([e.olhos,e.para?.olhos]);if(f!==this.chO){this.chO=f;let t=Tb(this.cOlho,this.cLuz,this.olhoBase,e.olhos,e.para?.olhos);this.tOlho.forEach(e=>{e.needsUpdate=!0}),this.mOlho.emissiveIntensity=t}this.equipar(e),this.posar(e,t),this.aura.definir(e.para,this.corpo.altura*.1),this.aoMudar?.()}remover(e){let t=this.pecas.get(e);t&&(this.grupo.remove(t.mesh),t.borda&&(this.grupo.remove(t.borda),t.borda.material.dispose()),t.g.dispose(),t.m.dispose(),this.pecas.delete(e))}ordenadas(){return[...this.pecas].filter(([e])=>g9[e]).map(([e,t])=>({s:e,q:t,o:(d9[t.id]||{}).ordem??g9[e],rasg:(t.p?.rasgo||0)>.02})).sort((e,t)=>e.o-t.o)}vrefPos(e){if(!e.vrefP){let t=e.pc,n=this.corpo.d.perto,r=t.ref.length/3,i=e.vrefP=new Uint16Array(r);for(let e=0;e<r;e++){let r=-1e9,a=0;for(let n=0;n<3;n++)t.w[e*3+n]>r&&(r=t.w[e*3+n],a=t.ref[e*3+n]);i[e]=n[a]}}return e.vrefP}cobrir(){let e=this.ordenadas(),t={},n=this.gCorpo.userData.triP;return e.forEach((r,i)=>{let a=new Float32Array(tb),o=0;for(let t of e.slice(i+1))if(!(t.s===`membros`||t.s===`colete`&&r.s===`calca`))for(let e of t.q.pc.cob||[])a[e]=1,o=1;if(o){for(let e of[1,.8,.45]){let t=e===1?.8:e===.8?.45:.15;for(let r=0;r<n.length;r+=3){let i=n[r],o=n[r+1],s=n[r+2];(a[i]>=e||a[o]>=e||a[s]>=e)&&(a[i]<t&&(a[i]=t),a[o]<t&&(a[o]=t),a[s]<t&&(a[s]=t))}}t[r.s]=a}}),t}camadas(e){let t=this.ordenadas(),n=t.map(e=>e.q.bin+e.o+e.rasg).join()+[...this.pecas.keys()];if(n===this.chOc)return;this.chOc=n,this.corpo.d.perto;let r=new Uint8Array(tb);for(let e of t)if(!e.rasg){for(let t of e.q.pc.apaga||[])r[t]=1;for(let t of e.q.pc.cob||[])r[t]=1}for(let e of[`cabeca`,`mascara`]){let t=this.pecas.get(e);if(t&&d9[t.id]?.cobre)for(let e of t.pc.cob||[])r[e]=1}ub(this.gCorpo,r,this.corpo.d.vmap),e&&(this.corpoOculto=r),t.forEach((e,n)=>{let r=new Uint8Array(tb),i=0;for(let e of t.slice(n+1))if(!(e.rasg||e.s===`membros`)){i=1;for(let t of e.q.pc.cob||[])r[t]=1}let a=e.q.pc,o=e.q.g;if(!e.q.vref){let t=this.vrefPos(e.q);e.q.vref=Uint16Array.from(a.vmap,e=>t[e])}(i||o.userData.cheio)&&ub(o,r,e.q.vref)})}materiais(e){for(let[t,n]of this.pecas){if(n.fixo)continue;let r=d9[n.id]||{};if(n.g.computeBoundingBox(),n.pelo){let r=n.m.userData.u,i=n.p,a=e.cabelo||{},o=t===`cabelo`?i.cor:t===`cilios`?`#0c0a09`:i.cor||a.cor||`#2a1d15`;r.uCor.value.set(o),r.uPonta.value.set(t===`cabelo`&&i.ponta||o),r.uPt.value.set(t===`cabelo`&&i.pontaInt||0,.55,t===`cabelo`&&i.mechas||0,t===`cilios`?0:i.grisalho??a.grisalho??0);let s=n.g.boundingBox;r.uFaixaY.value.set(s.min.y,s.max.y);let c=d9[e.pecas.cabeca?.id];if(t===`cabelo`&&c?.corte&&this.pecas.has(`cabeca`)){let e=this.corpo.cab[this.corpo.io[`eye.L`]].y,[t,n]=c.corte,i=new z(0,1,n).normalize();r.uCorte.value.set(i.x,i.y,i.z,i.y*(e+t*this.corpo.altura/17))}else r.uCorte.value.set(0,0,0,1e6)}else{let e=n.p,i=(e.cores?.length?e.cores:[]).slice();(r.cores||(r.cor?[r.cor]:[])).forEach((e,t)=>{i[t]??=e}),f4(n.m,{...e,tipo:e.tipo||r.tipo,cores:i,semente:t.length*1.7})}}}medir(){let e=this.corpo,t=e.cab[e.io[`upperleg01.L`]].y,n=e.altura/17,r=e.medir(t+.1,.6*n),i=e.medir(e.cab[e.io.spine04].y+.2,.3*n,[`tronco`]),a=e.medir(e.cab[e.io.spine02].y+1.6*n,.5*n,[`tronco`,`ombro`]),o=e.medir(e.cab[e.io.spine03].y-.4,.4*n,[`tronco`]);this.pose.medidas={quadril:r.x,cintura:i.x,barriga:o.zf,peito:a.zf};let s=e.chao,c=this.pecas.get(`calcado`);if(c){let e=c.g.userData.p;for(let t=1;t<e.length;t+=3)s=Math.min(s,e[t])}this.sola=s}nuvem(e=[]){let t=[this.gCorpo.userData.p];for(let[n,r]of this.pecas)g9[n]&&!e.includes(n)&&t.push(r.g.userData.p);return t}equipar(e){let t={};for(let[n,r]of Object.entries(e.pecas))r?.id&&t9[r.id]&&(t[n]=r);for(let n of[`E`,`D`])e.maos?.[n]?.id&&(t[`mao`+n]=e.maos[n]);let n=this.chGeo+this.verGeo;n!==this.chBase&&(this.chBase=n,this.superf=null);let r=(e,t)=>{for(let e of t.objs)e.removeFromParent(),e.traverse(e=>{e.geometry?.dispose(),e.material&&(e.material.map?.dispose(),e.material.dispose()),e.shadow?.map?.dispose()});this.itens.delete(e)};for(let[i,a]of[...this.itens]){let o=t[i];(o&&JSON.stringify([o,n,e.pecas.cabelo,[`cracha`,`maoE`,`maoD`].includes(i)?[e.ficha?.nome,e.ficha?.codinome,e.ficha?.classe]:0]))!==a.ch&&r(i,a)}for(let[r,i]of Object.entries(t))if(!this.itens.has(r))try{let t=r9(this,r,i,e);t&&(t.ch=JSON.stringify([i,n,e.pecas.cabelo,[`cracha`,`maoE`,`maoD`].includes(r)?[e.ficha?.nome,e.ficha?.codinome,e.ficha?.classe]:0]),this.itens.set(r,t),this.chPose=``)}catch(e){console.error(`item`,i.id,e),this.aoErro?.(e)}}infoMaos(e){let t={};for(let n of[`E`,`D`]){let r=e.maos?.[n]?.id;t[n]=r?{...t9[r],id:r}:null}return t}posar(e,t){let n=this.infoMaos(e),r=JSON.stringify([e.pose,n.E?.id,n.D?.id,e.olhar,e.cabecaDir,[...this.pecas.keys()]]);if(r===this.chPose&&!t)return;this.chPose=r;let i=this.pecas.has(`casaco`)?.22:this.pecas.has(`colete`)?.2:this.pecas.has(`traje`)?.12:.06,a=e.olhar||[0,0],o=e.cabecaDir||[0,0];this.pose.resolver(e.pose,n,i,{olhos:[a[1]*-18,a[0]*26],cabeca:[o[1]*-28,o[0]*52]}),this.guardados=this.pose.guardar;for(let e of[`E`,`D`]){let t=this.itens.get(`mao`+e);if(t){let n=this.guardados.includes(e);t.objs.forEach(e=>{e.visible=!n}),n||this.orientar(t,e)}}t||this.primeira!==!1?(this.pose.aplicar(1),this.primeira=!1,this.mexendo=0):this.mexendo=1}orientar(e,t){let n=this.pose,r=this.corpo,i=r.io[`wrist.`+(t===`E`?`L`:`R`)],a=e.giro;if(!a)return;a.quaternion.identity();let o=n.W[i].clone().multiply(e.w.quaternion);if(n.inverter[t])a.quaternion.setFromAxisAngle(new z(0,0,1),Math.PI);else if(e.def.nivel===`mao`){let e=t===`E`?1:-1,n=new z(1,0,0).applyQuaternion(o).multiplyScalar(-1).setY(0).normalize();t===`E`&&n.negate();let r=new z(0,1,0),i=n.clone().multiplyScalar(e),s=i.clone().cross(r);a.quaternion.copy(o.invert().multiply(new Cn().setFromRotationMatrix(new yr().makeBasis(i,r,s))))}else if(e.def.nivel){let e=new ni().setFromQuaternion(n.W[r.io.spine02],`YXZ`);a.quaternion.copy(o.invert().multiply(new Cn().setFromEuler(new ni(0,e.y,0))))}else if(e.def.classe===`papel`&&n.leitura){let e=t===`E`?-1:1,n=new z(0,.86,.5).normalize(),r=new z(e,0,0),i=n.clone().cross(r);a.quaternion.copy(o.invert().multiply(new Cn().setFromRotationMatrix(new yr().makeBasis(i,n,r))))}}atualizar(e,t=!0){this.relogio+=e;let n=this.corpo;if(this.mexendo&&this.pose.aplicar(1-Math.exp(-e*7))<1e-6&&(this.pose.aplicar(1),this.mexendo=0),this.grupo.position.y=-this.sola*.1,this.aura.animar(e),t&&!this.mexendo&&n.bones.length){let e=Math.sin(this.relogio*1.5),t=n.io,r=this.pose.alvo,i=(e,i,a=0)=>{n.bones[t[e]].quaternion.copy(r[t[e]]).multiply(C9.setFromEuler(w9.set(i,0,a)))};i(`spine03`,-e*.006),i(`spine02`,-e*.008),i(`neck01`,e*.008),i(`clavicle.L`,0,e*.009),i(`clavicle.R`,0,-e*.009)}}temPose(e){return!!s8[e]}},C9=new Cn,w9=new ni,T9=()=>({v:1,corpo:{genero:1,idade:34,musculo:.56,peso:.5,altura:.56,ideal:.62,busto:.5,etnia:{c:.7,a:.3,s:0},det:{mandibula:.25,malar:.2}},pele:{tom:`#bb845c`,sardas:0,palidez:0,olheiras:.3,suor:0,sangue:0,sujeira:0,barbaFeita:.6,raspado:0},olhos:{e:`#5b3d22`,d:`#5b3d22`},cabelo:{id:`h_curto4`,cor:`#231811`},barba:null,bigode:null,sobrancelha:{id:`s_001`},cilios:{id:`cilios1`},marcas:[{tipo:`corte_v`,lugar:`olho_e`,tam:1,giro:.15,op:.85}],pecas:{camisa:{id:`gola_alta`,cores:[`#26282b`]},casaco:{id:`sobretudo_formal`,cores:[`#474c55`,`#cfc9bb`,`#6d1418`],desgaste:.3},calca:{id:`social_calca`,cores:[`#1e2024`]},calcado:{id:`coturno`},cracha:{id:`cracha_clipe`}},maos:{E:null,D:{id:`lanterna`}},para:{elemento:`nenhum`,intensidade:.5,regioes:[`maos`],olhos:`normal`,aura:0,chao:0},pose:`relaxada`,expressao:`seria`,exprInt:1,olhar:[0,0],cabecaDir:[0,0],cena:{id:`ordem`,luz:`arquivo`,intensidade:1,giroLuz:0,distorcao:0},ficha:{nome:``,codinome:``,idade:`34`,origem:``,classe:``,trilha:``,nex:`5`,elemento:``,descricao:``,historia:``}}),E9=(e,t,n,r)=>Number.isFinite(+e)&&e!==null&&e!==``?Math.min(n,Math.max(t,+e)):r,eS=(e,t)=>/^#[0-9a-f]{6}$/i.test(e)?e:t,tS=(e,t)=>String(e??``).slice(0,t);function nS(e){if(!e||typeof e!=`object`||!e.corpo)throw Error(`Este arquivo não contém um agente.`);let t=T9(),n=T9(),r=e.corpo;n.corpo={genero:E9(r.genero,0,1,1),idade:E9(r.idade,18,90,30)};for(let e of[`musculo`,`peso`,`altura`,`ideal`,`busto`])n.corpo[e]=E9(r[e],0,1,t.corpo[e]);n.corpo.etnia={c:E9(r.etnia?.c,0,1,1),a:E9(r.etnia?.a,0,1,0),s:E9(r.etnia?.s,0,1,0)},n.corpo.etnia.c+n.corpo.etnia.a+n.corpo.etnia.s||(n.corpo.etnia.c=1),n.corpo.det={};for(let e in r.det||{})rb[e]&&(n.corpo.det[e]=E9(r.det[e],-1,1,0));let i=e.pele||{};n.pele={tom:eS(i.tom,t.pele.tom)},eS(i.corPelo)&&(n.pele.corPelo=i.corPelo);for(let e of[`sardas`,`palidez`,`olheiras`,`suor`,`sangue`,`sujeira`,`barbaFeita`,`raspado`])n.pele[e]=E9(i[e],0,1,0);eS(i.corIntima)&&(n.pele.corIntima=i.corIntima),n.olhos={e:eS(e.olhos?.e,`#5b3d22`),d:eS(e.olhos?.d,`#5b3d22`)};let a=(e,t)=>{if(!e||d9[e.id]?.slot!==t)return null;let n={id:e.id};Array.isArray(e.cores)&&(n.cores=e.cores.slice(0,6).map(e=>eS(e,null)));for(let t of[`sangue`,`sujeira`,`desgaste`,`rasgo`,`folga`,`pontaInt`,`mechas`,`grisalho`])e[t]&&(n[t]=E9(e[t],0,1,0));for(let t of[`cor`,`ponta`])eS(e[t])&&(n[t]=e[t]);for(let t of[`tipo`,`simbolo`])/^[a-z]{1,14}$/.test(e[t]||``)&&(n[t]=e[t]);return n};for(let t of[`cabelo`,`barba`,`bigode`,`sobrancelha`,`cilios`])n[t]=a(e[t],t);n.pecas={};for(let t in e.pecas||{}){let r=a(e.pecas[t],t);r&&(n.pecas[t]=r)}n.maos={};for(let t of[`E`,`D`]){let r=a(e.maos?.[t],`mao`);n.maos[t]=r&&(!d9[r.id].so||d9[r.id].so===t)?r:null}n.marcas=(Array.isArray(e.marcas)?e.marcas:[]).filter(e=>t3[e?.tipo]&&gb[e.lugar]).slice(0,24).map(e=>({tipo:e.tipo,lugar:e.lugar,tam:E9(e.tam,.3,2.5,1),giro:E9(e.giro,-3.15,3.15,0),op:E9(e.op,0,1,1),...eS(e.cor)?{cor:e.cor}:{},...e.espelho?{espelho:!0}:{}}));let o=e.para||{};n.para={elemento:[`sangue`,`morte`,`conhecimento`,`energia`,`medo`].includes(o.elemento)?o.elemento:`nenhum`,intensidade:E9(o.intensidade,0,1,.5),regioes:(Array.isArray(o.regioes)?o.regioes:[]).filter(e=>[`rosto`,`maos`,`peito`,`corpo`].includes(e)),olhos:tS(o.olhos||`normal`,12),aura:E9(o.aura,0,1,0),chao:E9(o.chao,0,1,0)},n.pose=s8[e.pose]?e.pose:`neutra`,n.expressao=p8[e.expressao]?e.expressao:`neutra`,n.exprInt=E9(e.exprInt,0,1,1);for(let t of[`olhar`,`cabecaDir`])n[t]=[E9(e[t]?.[0],-1,1,0),E9(e[t]?.[1],-1,1,0)];let s=e.cena||{};n.cena={id:f6[s.id]?s.id:`estudio`,luz:p6[s.luz]?s.luz:`estudio`,intensidade:E9(s.intensidade,.3,2,1),giroLuz:E9(s.giroLuz,-3.15,3.15,0),distorcao:E9(s.distorcao,0,1,0)};let c=e.ficha||{};for(let e in n.ficha)n.ficha[e]=tS(c[e],e===`historia`?2400:e===`descricao`?400:60);return n}var rS=(e,t,n)=>({nome:e,desc:t,f:n}),iS={investigador:rS(`Investigador de campo`,`Sobretudo, lanterna e crachá`,()=>T9()),tatico:rS(`Operações especiais`,`Colete, fuzil e comunicador`,()=>{let e=T9();return Object.assign(e.corpo,{musculo:.8,altura:.62,idade:31,etnia:{c:.1,a:.9,s:0}}),e.pele.tom=`#6d432c`,e.pele.barbaFeita=0,e.cabelo={id:`h_rows`,cor:`#0f0c0b`},e.barba={id:`b_cheia`},e.marcas=[{tipo:`corte`,lugar:`bochecha_e`,tam:1,giro:.5,op:.9}],e.pecas={camisa:{id:`camiseta_dentro`,cores:[`#2b2e2a`]},calca:{id:`tatica`,cores:[`#2f322b`]},calcado:{id:`coturno`},colete:{id:`colete_tatico`},cintura:{id:`cinto_utilitario`},coxa:{id:`coldre_coxa`},ouvido:{id:`comunicador`},luvas:{id:`luva_tatica`}},e.maos={E:null,D:{id:`fuzil`}},e.pose=`arma`,e.expressao=`seria`,e.cena={...e.cena,id:`laboratorio`,luz:`laboratorio`},e}),ocultista:rS(`Ocultista`,`Grimório, amuleto e escrita de Conhecimento`,()=>{let e=T9();return Object.assign(e.corpo,{genero:0,musculo:.4,peso:.42,idade:29,altura:.48,etnia:{c:.5,a:0,s:.5},det:{malar:.4}}),e.pele={...e.pele,tom:`#e0b08a`,olheiras:.5,barbaFeita:0},e.cabelo={id:`h_long1`,cor:`#14100f`},e.barba=null,e.marcas=[{tipo:`s_conhecimento`,lugar:`mao_e`,tam:1,giro:0,op:1}],e.pecas={camisa:{id:`gola_alta`,cores:[`#1b1b1e`]},casaco:{id:`cardigan`,cores:[`#3a1a1c`]},calca:{id:`jeans_preto`,cores:[`#1a1a1c`]},calcado:{id:`chelsea`},colar:{id:`amuleto_conhecimento`}},e.maos={E:null,D:{id:`grimorio`,simbolo:`conhecimento`}},e.para={elemento:`conhecimento`,intensidade:.55,regioes:[`maos`],olhos:`dourados`,aura:.3,chao:.5},e.pose=`ritual`,e.expressao=`transe`,e.cena={...e.cena,id:`escuro`,luz:`dramatica`},e}),cientista:rS(`Pesquisador`,`Jaleco, óculos e detector de membrana`,()=>{let e=T9();return Object.assign(e.corpo,{genero:1,idade:58,musculo:.4,peso:.6,altura:.5,etnia:{c:.8,a:.2,s:0},det:{barriga:.2}}),e.pele.tom=`#cf9a72`,e.pele.barbaFeita=0,e.cabelo={id:`h_curto2`,cor:`#4a4540`,grisalho:.7},e.barba={id:`b_cheia`},e.marcas=[],e.pecas={casaco:{id:`jaleco`},calca:{id:`social_calca`,cores:[`#33363b`]},calcado:{id:`sapato_preto`},oculos:{id:`acetato`},cracha:{id:`cracha_cordao`}},e.maos={E:null,D:{id:`detector`}},e.pose=`relaxada`,e.expressao=`desconfiada`,e.cena={...e.cena,id:`laboratorio`,luz:`laboratorio`},e}),marcado:rS(`Marcado pelo Sangue`,`Roupas rasgadas, veias expostas e machado`,()=>{let e=T9();return Object.assign(e.corpo,{musculo:.85,peso:.58,altura:.66,idade:38}),e.pele={...e.pele,tom:`#cf9a72`,sangue:.45,sujeira:.4,suor:.6},e.cabelo={id:`h_curto1`,cor:`#1d1512`},e.marcas=[{tipo:`s_sangue`,lugar:`peito`,tam:1,giro:0,op:1},{tipo:`garras`,lugar:`bochecha_d`,tam:1.1,giro:.3,op:.9}],e.pecas={camisa:{id:`regata`,cores:[`#b9b2a4`],sangue:.7,sujeira:.6,rasgo:.5},calca:{id:`jeans_preto`,cores:[`#22262c`],sangue:.4,sujeira:.5,desgaste:.7},calcado:{id:`botina`,sujeira:.6},pulso:{id:`bandagem`}},e.maos={E:null,D:{id:`machado`,sangue:.7,desgaste:.6}},e.para={elemento:`sangue`,intensidade:.65,regioes:[`maos`,`peito`],olhos:`sangue`,aura:.35,chao:.4},e.pose=`alerta`,e.expressao=`irritada`,e.cena={...e.cena,id:`abandonado`,luz:`luar`},e}),recruta:rS(`Recruta civil`,`Moletom, mochila e pouca certeza`,()=>{let e=T9();return Object.assign(e.corpo,{genero:0,idade:21,musculo:.42,peso:.48,altura:.44,etnia:{c:.3,a:.7,s:0},det:{}}),e.pele={...e.pele,tom:`#875637`,olheiras:.1,sardas:.2,barbaFeita:0},e.cabelo={id:`h_a7curl2`,cor:`#2a1a13`},e.barba=null,e.marcas=[],e.pecas={casaco:{id:`moletom`,cores:[`#3d4a43`]},calca:{id:`jeans`},calcado:{id:`tenis`},costas:{id:`mochila`}},e.maos={E:null,D:null},e.pose=`neutra`,e.expressao=`assustada`,e.cena={...e.cena,id:`investigacao`,luz:`arquivo`},e})},aS=Math.random,oS=e=>e[Math.floor(aS()*e.length)],sS=(e,t)=>Math.min(1,Math.max(0,e+(aS()+aS()+aS()-1.5)/1.5*t)),cS=(e,t=()=>1)=>Object.values(d9).filter(n=>n.slot===e&&t(n)).map(e=>e.id),lS=[`#0f0c0b`,`#231811`,`#3b2517`,`#5a3820`,`#7b5230`,`#a37a48`,`#c9a56a`,`#7a2f18`,`#8f8a84`,`#d6d1c8`,`#4f1013`,`#26323d`,`#3a2748`,`#2c3f35`],uS=[`#2b1a10`,`#5b3d22`,`#7a5a2c`,`#6b6a34`,`#4c6b48`,`#3f6470`,`#5f7f9b`,`#8a949b`,`#1a1412`,`#6e2b1a`];function dS(e){let t=[`ombros`,`vshape`,`oval`,`redondo`,`quadrado`,`retangular`,`triangular`,`triangInv`,`diamante`];for(let t in e.corpo.det)[`ombros`,`vshape`,`cintura`,`quadril`,`barriga`,`coxa`].includes(t)||delete e.corpo.det[t];let n=e.corpo.det;n[oS(t.slice(2))]=aS()*.8;for(let e of[`testaAlt`,`sobrAlt`,`sobrAng`,`olhoTam`,`olhoAbert`,`olhoCantoExt`,`narizTam`,`narizLarg`,`narizComp`,`narizCurva`,`narizPonta`,`bocaLarg`,`labioSup`,`labioInf`,`queixoLarg`,`queixoAlt`,`mandibula`,`malar`,`bochecha`,`orelhaTam`])n[e]=+((aS()+aS()-1)*.55).toFixed(2);e.sobrancelha={...e.sobrancelha,id:oS(cS(`sobrancelha`))}}function fS(e){let t=T9(),n=aS()<.5,r=oS([{c:1,a:0,s:0},{c:.5,a:.5,s:0},{c:.15,a:.85,s:0},{c:.3,a:0,s:.7},{c:.6,a:.2,s:.2}]);t.corpo={genero:+!n,idade:Math.round(20+aS()*aS()*50),musculo:sS(.5,.35),peso:sS(.5,.3),altura:sS(.5,.35),ideal:sS(.6,.3),busto:sS(.5,.3),etnia:r,det:{}},t.pele={...t.pele,tom:pb[Math.min(10,Math.floor(1+r.a*6+aS()*3))],olheiras:aS()*.5,sardas:aS()<.2?aS():0,barbaFeita:!n&&aS()<.6?aS()*.8:0,raspado:0},t.olhos.e=t.olhos.d=oS(uS.slice(0,8)),dS(t);let i=oS(lS.slice(0,8));aS()<.08&&(t.pele.raspado=.8),t.cabelo=t.pele.raspado?null:{id:oS(cS(`cabelo`)),cor:i,grisalho:t.corpo.idade>48?aS():0},t.barba=!n&&aS()<.5?{id:oS(cS(`barba`))}:null,t.marcas=aS()<.4?[{tipo:oS([`corte`,`corte_v`,`garras`,`pinta`]),lugar:oS([`bochecha_e`,`bochecha_d`,`testa`]),tam:1,giro:aS()-.5,op:.9}]:[];let a=[`#26282b`,`#33383a`,`#4a4237`,`#3a3d31`,`#5d1013`,`#6b6a62`,`#22262c`,`#8d867a`,`#2b231b`],o=t.pecas={};aS()<.12?o.traje={id:oS([`terno`,`macacao`,`infiltracao`,`macacao_lab`])}:(o.camisa={id:oS(cS(`camisa`,e=>![`listrada`,`vitoriana`,`bordada`].includes(e.id))),cores:[oS(a)]},o.calca={id:oS(cS(`calca`,e=>![`shorts`,`legging`,`resgate_calca`,`saia`].includes(e.id))),cores:[oS(a.slice(0,4))]},aS()<.75&&(o.casaco={id:oS([`moletom`,`campo`,`cardigan`,`blazer`,`paleto_aberto`,`sobretudo`,`sobretudo_couro`,`sobretudo_formal`,`jaqueta_couro`,`blusao_tatico`]),desgaste:aS()*.5})),o.calcado={id:oS([`botina`,`coturno`,`tenis`,`chelsea`,`sapato_preto`,`camuflado`])};for(let[e,t]of[[`oculos`,.25],[`cintura`,.4],[`colar`,.3],[`pulso`,.3],[`cracha`,.35],[`costas`,.3]])aS()<t&&(o[e]={id:oS(cS(e))});if(aS()<.8){let e=oS([`lanterna`,`pistola`,`revolver`,`detector`,`pasta`,`faca`,`machado`,`camera`,`grimorio`,`lamparina`,`escopeta`]);t.maos={E:null,D:{id:e}},t.pose=[`pistola`,`escopeta`,`revolver`,`faca`,`machado`].includes(e)?oS([`arma`,`relaxada`]):oS([`relaxada`,`neutra`]),e===`lanterna`&&(t.pose=oS([`lanterna`,`relaxada`])),e===`pasta`&&(t.pose=`documento`)}else t.maos={},t.pose=oS([`bolsos`,`cruzados`,`confiante`,`pensativo`]);t.expressao=oS([`neutra`,`seria`,`confiante`,`desconfiada`,`cansada`]);let s=oS([`ordem`,`investigacao`,`laboratorio`,`abandonado`]);return t.cena={...t.cena,id:s,luz:f6[s].luz},e&&(t.ficha=e),t}var pS=class{constructor(){this.a=[],this.i=-1}marcar(e){let t=JSON.stringify(e);this.a[this.i]!==t&&(this.a.splice(this.i+1),this.a.push(t),this.a.length>80&&this.a.shift(),this.i=this.a.length-1)}ir(e){let t=this.i+e;return t<0||t>=this.a.length?null:(this.i=t,JSON.parse(this.a[t]))}get volta(){return this.i>0}get avanca(){return this.i<this.a.length-1}},mS=`arquivo-da-ordem/agentes`,hS=`arquivo-da-ordem/rascunho`,gS=null,_S=!1,vS=()=>{if(gS)return gS;try{gS=JSON.parse(localStorage.getItem(mS))||[]}catch{gS=[]}return Array.isArray(gS)||(gS=[]),gS},yS=()=>{try{return localStorage.setItem(mS,JSON.stringify(gS)),_S=!1,!0}catch{return _S=!0,!1}},bS=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),xS=e=>JSON.parse(JSON.stringify(e)),SS=e=>e.ficha.nome.trim()||e.ficha.codinome.trim()||`Agente sem nome`,CS={get persistente(){return!_S},lista:()=>[...vS()].sort((e,t)=>t.data-e.data),abrir:e=>vS().find(t=>t.id===e),salvar(e,t,n){vS();let r=gS.find(t=>t.id===e);return r||(r={id:bS(),versoes:[]},gS.push(r)),Object.assign(r,{nome:SS(t),estado:xS(t),foto:n,data:Date.now()}),{id:r.id,ok:yS()}},versao(e,t,n,r){let i=vS().find(t=>t.id===e);return i?(i.versoes.unshift({id:bS(),nome:r||`Versão ${i.versoes.length+1}`,estado:xS(t),foto:n,data:Date.now()}),yS()):!1},duplicar(e){let t=vS().find(t=>t.id===e);if(!t)return;let n=xS(t);return n.id=bS(),n.data=Date.now(),n.estado.ficha.nome=(t.nome+` (cópia)`).slice(0,60),n.nome=n.estado.ficha.nome,gS.push(n),yS(),n},apagar(e){return vS(),gS=gS.filter(t=>t.id!==e),yS()},apagarVersao(e,t){let n=vS().find(t=>t.id===e);n&&(n.versoes=n.versoes.filter(e=>e.id!==t),yS())},rascunho(e,t){try{localStorage.setItem(hS,JSON.stringify({e,id:t}))}catch{}},lerRascunho(){try{let e=JSON.parse(localStorage.getItem(hS));return e&&{e:nS(e.e),id:vS().some(t=>t.id===e.id)?e.id:null}}catch{return null}}},wS=e=>{let t=``;for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode(...e.subarray(n,n+8192));return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)},TS=e=>Uint8Array.from(atob(e.replace(/-/g,`+`).replace(/_/g,`/`)),e=>e.charCodeAt(0)),ES=async(e,t)=>new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(t)).arrayBuffer());async function eC(e){return`ORDEM1.`+wS(await ES(new TextEncoder().encode(JSON.stringify(e)),new CompressionStream(`deflate-raw`)))}async function tC(e){e=e.trim();let t=e.match(/ORDEM1\.([\w-]+)/);try{return nS(JSON.parse(t?new TextDecoder().decode(await ES(TS(t[1]),new DecompressionStream(`deflate-raw`))):e))}catch{throw Error(`O código está incompleto ou não é de um agente.`)}}var nC=e=>new Blob([JSON.stringify({formato:`arquivo-da-ordem`,versao:1,agente:e},null,1)],{type:`application/json`});function rC(e){let t;try{t=JSON.parse(e)}catch{throw Error(`O arquivo não pôde ser lido. Escolha um .json exportado daqui.`)}return nS(t.agente||t)}async function iC(e,t){let n=null;if(window.claude?.use&&(n=await Promise.race([window.claude.use(`downloads`),new Promise(e=>setTimeout(()=>e(null),5e3))]).catch(()=>null)))try{return await n.save({filename:e,data:t}),`ok`}catch(e){return e.code===`declined`?`recusado`:`falhou`}if(window.top!==window)return`falhou`;let r=URL.createObjectURL(t),i=document.createElement(`a`);return i.href=r,i.download=e,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),2e4),`ok`}async function aC(e,t){try{return await navigator.clipboard.writeText(e),!0}catch{t?.focus(),t?.select();try{return document.execCommand(`copy`)}catch{return!1}}}var Z=(e,t={},...n)=>{let r=document.createElement(e);for(let[e,n]of Object.entries(t||{}))n!=null&&n!==!1&&(e===`class`?r.className=n:e===`value`?r.value=n:e.startsWith(`on`)?r.addEventListener(e.slice(2),n):e===`style`?r.style.cssText=n:e in r&&typeof n!=`string`?r[e]=n:r.setAttribute(e,n===!0?``:n));return r.append(...n.flat(9).filter(e=>e!=null&&e!==!1)),r},oC={corpo:`M12 3a2.4 2.4 0 1 1 0 4.8A2.4 2.4 0 0 1 12 3ZM6 11.5c1.6-1.4 3.6-2 6-2s4.4.6 6 2M9 10v5l-1 6M15 10v5l1 6M9 15h6`,rosto:`M6 9.5C6 5.5 8.6 3 12 3s6 2.5 6 6.500c0 5-2.800 11-6 11s-6-6-6-11ZM9 10.500h1.500M13.500 10.500H15M12 11v3.200M10 17h4`,cabelo:`M5 14c-1-6 2-10.500 7-10.500S20 8 19 14M8 11c3 0 5-1.200 6-3 .6 1.600 1.400 2.600 2.500 3M8 11v3c0 3.500 1.800 6 4 6s4-2.500 4-6v-3`,roupa:`M9 3.500 4 6 3 12l3 .600V20.500h12V12.600L21 12l-1-6-5-2.500M9 3.500c.4 1.700 1.500 2.600 3 2.600s2.600-.9 3-2.600M12 6v14.500`,equip:`M8 7V5.500C8 4 9.500 3 12 3s4 1 4 2.500V7M6 9.500C6 8 7 7 8.500 7h7C17 7 18 8 18 9.500V20H6V9.500ZM9 13h6v4H9zM12 13v1.500`,armas:`M3 8h15l2 1.500V12h-8l-1 2H9.500L8 19.500H4.500L6 12.500 3 11.500V8ZM11.500 12v2`,marcas:`M5 19 19 5M8 12.500l3.500 3.500M11 9.500l3.500 3.500M14 6.500l3.500 3.500`,paranormal:`M12 3.500 20.300 9.600 17.100 19.300H6.900L3.700 9.600 12 3.500ZM12 3.500 17.100 19.300 3.700 9.600h16.600L6.900 19.300 12 3.500Z`,ficha:`M4 6.500h5l1.500 2H20V19H4V6.500ZM8 12.500h8M8 15.500h5`,desfazer:`M8 5 4 9l4 4M4.500 9H14a5.500 5.500 0 0 1 0 11H9`,refazer:`m16 5 4 4-4 4M19.500 9H10a5.500 5.500 0 0 0 0 11h5`,salvar:`M5 4h11l3 3v13H5V4ZM8 4v5h7V4M8 20v-6h8v6`,arquivo:`M4 5h16v5H4zM4 10h16v9H4zM10 7.500h4M10 14h4`,exportar:`M12 15V4M8 8l4-4 4 4M5 14v6h14v-6`,mais:`M12 5v14M5 12h14`,fechar:`m6 6 12 12M18 6 6 18`,girar:`M4.500 12c0-2 3.400-3.500 7.500-3.500s7.500 1.500 7.500 3.500-3.400 3.500-7.500 3.500M12 13l-3 2.500 3 2.500`,frente:`M12 4a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5ZM6.500 20v-5.500c0-2 2-3.500 5.500-3.500s5.500 1.500 5.500 3.500V20`,pose:`M13 3.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM12 9.500l-1.500 5 3.500 2 1 4.500M10.500 14.500 7 20.500M12 9.500l4 2 3-2M12 9.500 7.500 11 6 14.500`,expressao:`M12 3.500a8.500 8.500 0 1 1 0 17 8.500 8.500 0 0 1 0-17ZM8.500 9.500 10.500 10.500M15.500 9.500 13.500 10.500M9 16c1.800-1 4.200-1 6 0`,cenario:`M3.500 19.500h17M5 19.500V8l7-4 7 4v11.500M10 19.500V13h4v6.500`,luz:`M8 4h8l2.500 8h-13L8 4ZM12 12v8M8.500 20h7M4 15l-1.500 2M20 15l1.500 2`,olho:`M2.500 12C5 7.500 8.300 5.500 12 5.500s7 2 9.500 6.500c-2.500 4.500-5.800 6.500-9.500 6.500S5 16.500 2.500 12ZM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z`,dado:`M12 3l8 4.500v9L12 21l-8-4.500v-9L12 3ZM4 7.500l8 4.500 8-4.500M12 12v9M12 7.300v.1M8 14.500v.1M16 14.500v.1`,info:`M12 3.500a8.500 8.500 0 1 1 0 17 8.500 8.500 0 0 1 0-17ZM12 11v5M12 8v.1`,copia:`M8 8h11v12H8zM5 16V4h11`,lixo:`M5 7h14M9 7V4.500h6V7M7 7l1 13h8l1-13`,nenhum:`M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16ZM6.500 6.500l11 11`,espelho:`M12 3v18M9 7 4 17h5zM15 7l5 10h-5z`,versoes:`M12 7v5l3.500 2M4.500 12a7.500 7.500 0 1 0 2.200-5.300L4.500 9M4.500 4.500V9H9`,importar:`M12 4v11M8 11l4 4 4-4M5 14v6h14v-6`,zoomMais:`M10.500 4a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13ZM15.500 15.500 20.500 20.500M10.500 7.500v6M7.500 10.500h6`,zoomMenos:`M10.500 4a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13ZM15.500 15.500 20.500 20.500M7.500 10.500h6`,camera:`M4 7.500h3.500L9 5h6l1.500 2.500H20V19H4V7.500ZM12 10a3.200 3.200 0 1 1 0 6.400 3.200 3.200 0 0 1 0-6.400Z`,tela:`M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5`},sC=(e,t=22)=>{let n=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);n.setAttribute(`viewBox`,`0 0 24 24`),n.setAttribute(`width`,t),n.setAttribute(`height`,t),n.setAttribute(`aria-hidden`,`true`),n.classList.add(`ic`);let r=document.createElementNS(n.namespaceURI,`path`);return r.setAttribute(`d`,oC[e]||oC.info),n.append(r),n},cC=(e,t,n,r=``,i={})=>Z(`button`,{type:`button`,class:`bt `+r,onclick:n,...i,"aria-label":i.so?e:null,title:i.so?e:i.title,so:null},t&&sC(t,20),!i.so&&Z(`span`,{},e)),lC={};async function uC(){try{lC=await(await fetch(`./mini/mapa.json`)).json()}catch{lC={}}}function dC(e,t=Object.keys(lC)){let n=Z(`span`,{class:`mini`});for(let r of t){let t=lC[r]?.mapa[e];if(!t)continue;let{col:i,lin:a}=lC[r];return n.style.backgroundImage=`url("./mini/${r}.webp")`,n.style.backgroundSize=`${i*100}% ${a*100}%`,n.style.backgroundPosition=`${t[0]/(i-1)*100}% ${a>1?t[1]/(a-1)*100:0}%`,n}return n}function fC(e,t,n,{min:r=0,max:i=1,passo:a=.01,bi:o,txt:s}={}){let c=e=>s?s(e):o?(e>0?`+`:``)+Math.round(e*100):Math.round((e-r)/(i-r)*100),l=Z(`output`,{},String(c(t))),u=Z(`input`,{type:`range`,min:String(r),max:String(i),step:String(a),"aria-label":e});u.value=t;let d=()=>{let e=(u.value-r)/(i-r)*100,t=o?50:0;u.style.setProperty(`--a`,Math.min(e,t)+`%`),u.style.setProperty(`--b`,Math.max(e,t)+`%`)};d(),u.addEventListener(`input`,()=>{let e=+u.value;o&&Math.abs(e)<.035&&(e=0),l.textContent=c(e),d(),n(e,!1)}),u.addEventListener(`change`,()=>n(+u.value,!0));let f=Z(`label`,{class:`faixa`+(o?` bi`:``)},Z(`span`,{class:`rot`},e),l,u);return o&&(f.title=`Clique duplo volta ao centro`,u.addEventListener(`dblclick`,()=>{u.value=0,u.dispatchEvent(new Event(`input`)),u.dispatchEvent(new Event(`change`))})),f}function pC(e,t,n,r,{limpar:i}={}){let a=Z(`div`,{class:`cores`,role:`group`,"aria-label":e}),o=e=>{for(let t of a.querySelectorAll(`button`))t.setAttribute(`aria-pressed`,String((t.dataset.c||``)===(e||``)))};i&&a.append(Z(`button`,{type:`button`,class:`cor sem`,"data-c":``,title:i,"aria-label":i,onclick:()=>{o(``),n(null,!0)}},sC(`nenhum`,18)));for(let e of r)a.append(Z(`button`,{type:`button`,class:`cor`,"data-c":e,style:`--c:`+e,"aria-label":`Cor `+e,onclick:()=>{o(e),s.value=e,n(e,!0)}}));let s=Z(`input`,{type:`color`,"aria-label":e+`: cor personalizada`,title:`Cor personalizada`});return s.value=t||r[0],s.addEventListener(`input`,()=>{o(s.value),n(s.value,!1)}),s.addEventListener(`change`,()=>n(s.value,!0)),a.append(Z(`span`,{class:`cor livre`},s)),o(t),Z(`div`,{class:`grupo`},Z(`span`,{class:`rot`},e),a)}function mC(e,t,n,r,i){let a=e=>i?n.includes(e):n===e,o=Z(`div`,{class:`chips`,role:`group`,"aria-label":e||`Opções`},Object.entries(t).map(([e,t])=>Z(`button`,{type:`button`,class:`chip`,"aria-pressed":String(a(e)),onclick:t=>{if(i)n=a(e)?n.filter(t=>t!==e):[...n,e],t.currentTarget.setAttribute(`aria-pressed`,String(a(e)));else{n=e;for(let e of o.children)e.setAttribute(`aria-pressed`,String(e===t.currentTarget))}r(n,!0)}},t)));return Z(`div`,{class:`grupo`},e&&Z(`span`,{class:`rot`},e),o)}function hC(e,t,n,{nenhum:r,folhas:i,classe:a=``}={}){let o=Z(`div`,{class:`grade `+a}),s=e=>{for(let t of o.children)t.setAttribute(`aria-pressed`,String(t.dataset.id===(e||``)))},c=(e,t,r,i)=>o.append(Z(`button`,{type:`button`,class:`peca`,"data-id":e,title:t,onclick:()=>{s(e),n(e||null)}},r,Z(`span`,{class:`nome`},t),i&&Z(`small`,{},i)));r&&c(``,r,Z(`span`,{class:`mini vazio`},sC(`nenhum`,28)));for(let t of e)c(t.id,t.nome,t.img||dC(t.id,i),t.nota);return s(t),o}var gC=e=>Z(`h3`,{},e),_C=(e,...t)=>Z(`p`,{class:`nota`},sC(`info`,18),Z(`span`,{},e),...t),vC;function yC(e,t=``,n){let r=document.getElementById(`aviso`);r.className=`visivel `+t,r.replaceChildren(Z(`span`,{},e),n?Z(`button`,{type:`button`,onclick:()=>{r.className=``,n[1]()}},n[0]):``),clearTimeout(vC),vC=setTimeout(()=>{r.className=``},n?7e3:3800)}function bC(e,t,{classe:n=``,aoFechar:r}={}){let i=Z(`dialog`,{class:`janela `+n,"aria-label":e}),a=()=>i.close();return i.append(Z(`header`,{},Z(`h2`,{},e),cC(`Fechar`,`fechar`,a,`so`,{so:1})),t),i.addEventListener(`close`,()=>{r?.(),i.remove()}),i.addEventListener(`click`,e=>{e.target===i&&a()}),document.body.append(i),i.showModal(),i}var xC=[`#141517`,`#26282b`,`#3b3f42`,`#6b6f70`,`#a9aba6`,`#d9d5c9`,`#2b231b`,`#4a4237`,`#7a6a52`,`#a98a62`,`#2f322b`,`#3d4a43`,`#26323d`,`#3c4f66`,`#3a1a1c`,`#5d1013`,`#8c1d1f`,`#a35a24`,`#3a2748`],SC=[`#1b1c1e`,`#3a3d40`,`#74787c`,`#b4b8bb`,`#8a6d38`,`#5b3519`,`#2a1a12`,`#c4b697`,`#3a3d31`,`#6b1114`,`#26323d`,`#3a2748`],CC={nenhum:`Nenhum`,sangue:`Sangue`,morte:`Morte`,conhecimento:`Conhecimento`,energia:`Energia`,medo:`Medo`},wC={nenhum:`Sem contato com o Outro Lado.`,sangue:`Veias saltadas, carne avermelhada e gotas suspensas.`,morte:`Lodo negro, palidez, espirais e cinza que cai.`,conhecimento:`Escrita dourada que se move pela pele e pelo ar.`,energia:`Descargas fractais em violeta e ciano.`,medo:`Pele de porcelana rachada e fragmentos brancos.`},TC=(e,t,n=52)=>{let r=Z(`canvas`,{width:160,height:160,style:`width:${n}px;height:${n}px`}),i=r.getContext(`2d`);return i.scale(.3125,.3125),i.strokeStyle=i.fillStyle=t,i.lineWidth=20,i.lineCap=i.lineJoin=`round`,T4[e]?.(i),r},EC=new Map,ew=(e,t)=>{let n=e+t;if(!EC.has(n)){let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`);i.drawImage(r3(e),0,0,128,128),t3[e].cor&&(i.globalCompositeOperation=`source-in`,i.fillStyle=t||t3[e].cor,i.fillRect(0,0,128,128)),EC.set(n,r.toDataURL())}return Z(`span`,{class:`mini marca`,style:`background-image:url(${EC.get(n)});background-size:86%;background-position:center`})},tw=[[`corpo`,`Corpo`,`corpo`],[`rosto`,`Rosto`,`rosto`],[`cabelo`,`Cabelo`,`rosto`],[`roupa`,`Roupas`,`corpo`],[`equip`,`Equipamento`,`busto`],[`armas`,`Armas e itens`,`corpo`],[`marcas`,`Marcas`,`busto`],[`paranormal`,`Paranormal`,`corpo`]];function nw(e){let t=()=>e.E,n=(n,r)=>fC(n,t().corpo.det[r]||0,(t,n)=>e.mudar(e=>{t?e.corpo.det[r]=t:delete e.corpo.det[r]},n),{min:-1,max:1,bi:1}),r=e=>e.map(([e,t])=>n(e,t)),i=(n,r,i)=>fC(n,t().corpo[r],(t,n)=>e.mudar(e=>{e.corpo[r]=t},n),i),a=(n,r)=>fC(n,t().pele[r]||0,(t,n)=>e.mudar(e=>{e.pele[r]=t},n)),o=(n,r)=>{let i=d9[r],a=n(t());if(!i||!a)return null;let o=i.zonas||[i.item?`Cor`:`Cor da peça`],s=i.item?SC:xC,c=i.cores||(Array.isArray(i.cor)?i.cor:[i.cor]),l=(t,r)=>fC(r,a[t]||0,(r,i)=>e.mudar(e=>{n(e)[t]=r},i)),u=i.item?!!i.zonas:1;return Z(`section`,{class:`ajustes`},Z(`header`,{},Z(`h3`,{},i.nome),cC(`Restaurar original`,`desfazer`,()=>e.mudar(e=>{let t=n(e);for(let e in t)e!==`id`&&delete t[e]},!0,1),`mini-bt`)),u&&o.map((t,r)=>pC(t,a.cores?.[r]||c?.[r]||``,(t,i)=>e.mudar(e=>{let i=n(e);for(i.cores=[...i.cores||[]];i.cores.length<=r;)i.cores.push(null);i.cores[r]=t},i),s,{limpar:`Cor original`})),r===`grimorio`&&mC(`Símbolo da capa`,Object.fromEntries([`conhecimento`,`sangue`,`morte`,`energia`,`medo`,`ordem`].map(e=>[e,CC[e]||`Ordem`])),a.simbolo||`conhecimento`,t=>e.mudar(e=>{n(e).simbolo=t},!0)),!i.item&&mC(`Material`,Object.fromEntries(Object.entries(u4).map(([e,t])=>[e,t.nome])),a.tipo||i.tipo||`original`,t=>e.mudar(e=>{n(e).tipo=t},!0)),l(`desgaste`,`Desgaste`),l(`sangue`,`Sangue`),!i.item&&[l(`sujeira`,`Sujeira`),l(`rasgo`,`Rasgos`),l(`folga`,`Folga`)])},s=(n,{nenhum:r=`Nenhum`,filtro:i}={})=>{let a=t().pecas[n]?.id,s=m9(n),l=[...new Set(s.map(e=>e.sub))],u=e.filtros[n]&&l.includes(e.filtros[n])?e.filtros[n]:``,d=s.filter(e=>(!u||e.sub===u)&&(!i||i(e)));return[l.length>1&&s.length>6&&mC(null,{"":`Tudo`,...Object.fromEntries(l.map(e=>[e,e]))},u,t=>{e.filtros[n]=t,e.painel()}),c(n),hC(d,a,t=>e.vestir(n,t),{nenhum:r}),a&&o(e=>e.pecas[n],a)]},c=e=>{let n=t(),r=n.pecas.traje?.id,i=d9[n.pecas.casaco?.id],a=d9[n.pecas.cabeca?.id];return(e===`camisa`||e===`calca`)&&r?_C(`${d9[r].nome} já cobre o corpo todo. Ao escolher uma peça aqui, o traje sai.`):e===`camisa`&&i?.op?.ocultaCamisa?_C(`${i.nome} já vem com camisa própria, então a camisa separada fica oculta. A cor dela é ajustada em Casacos.`):e===`mascara`&&a?.escondeRosto>1?_C(`${a.nome} cobre o rosto e oculta a máscara.`):e===`oculos`&&a?.escondeRosto?_C(`${a.nome} cobre o rosto e oculta os óculos.`):null},l=(n,r)=>hC(m9(n).filter(t=>!e.filtros[n]||t.sub===e.filtros[n]),t()[n]?.id,t=>e.mudar(e=>{e[n]=t?{...e[n]||(n===`cabelo`?{cor:`#231811`}:{}),id:t}:null},!0,1),{nenhum:r}),u=(n,r)=>fC(n,t().pele[r]||0,(t,n)=>e.mudar(e=>{e.pele[r]=t},n)),d=()=>(t().pele.barbaFeita>0||t().pele.raspado>0)&&pC(`Cor dos pelos rentes`,t().pele.corPelo||``,(t,n)=>e.mudar(e=>{t?e.pele.corPelo=t:delete e.pele.corPelo},n),lS,{limpar:`Igual ao cabelo`}),f=(n,r)=>pC(r,t()[n].cor||``,(t,r)=>e.mudar(e=>{t?e[n].cor=t:delete e[n].cor},r),lS,n===`cabelo`?{}:{limpar:`Igual ao cabelo`}),p={"":`Neutro`,oval:`Oval`,redondo:`Redondo`,quadrado:`Quadrado`,retangular:`Alongado`,triangular:`Base larga`,triangInv:`Coração`,diamante:`Diamante`},m={franzino:[`Franzino`,.2,.3,.45],esguio:[`Esguio`,.45,.36,.6],medio:[`Médio`,.5,.5,.55],atletico:[`Atlético`,.72,.48,.85],forte:[`Forte`,.95,.6,.8],robusto:[`Robusto`,.7,.78,.5],pesado:[`Pesado`,.4,.92,.35]};return{corpo:{Estrutura:()=>[hC(Object.entries(iS).map(([t,n])=>({id:t,nome:n.nome,img:e.imgModelo(t)})),null,t=>e.modelo(t),{classe:`modelos`}),gC(`Biotipo`),fC(`Feminino a masculino`,t().corpo.genero,(t,n)=>e.mudar(e=>{e.corpo.genero=t},n)),mC(`Tipo físico`,Object.fromEntries(Object.entries(m).map(([e,t])=>[e,t[0]])),Object.keys(m).find(e=>[`musculo`,`peso`,`ideal`].every((n,r)=>Math.abs(t().corpo[n]-m[e][r+1])<.02)),t=>e.mudar(e=>{[,e.corpo.musculo,e.corpo.peso,e.corpo.ideal]=m[t]},!0,1)),fC(`Altura`,t().corpo.altura,(t,n)=>e.mudar(e=>{e.corpo.altura=t},n),{txt:()=>e.alturaM()}),i(`Idade aparente`,`idade`,{min:18,max:90,passo:1,txt:e=>Math.round(e)+` anos`}),i(`Músculos`,`musculo`),i(`Peso`,`peso`),i(`Proporção`,`ideal`),t().corpo.genero<.6&&i(`Busto`,`busto`)],Proporções:()=>[gC(`Tronco`),r([[`Largura dos ombros`,`ombros`],[`Tronco em V`,`vshape`],[`Largura do tronco`,`tronco`],[`Profundidade do peito`,`caixa`],[`Peitoral`,`peitoral`],[`Dorsais`,`dorsal`],[`Cintura`,`cintura`],[`Barriga`,`barriga`],[`Quadril`,`quadril`],[`Glúteos`,`gluteos`]]),gC(`Braços e pernas`),r([[`Músculos dos braços`,`bracoMus`],[`Volume dos braços`,`bracoGor`],[`Antebraços`,`antebraco`],[`Comprimento dos braços`,`bracoComp`],[`Tamanho das mãos`,`maos`],[`Coxas`,`coxa`],[`Panturrilhas`,`panturrilha`],[`Comprimento das coxas`,`pernaAlta`],[`Comprimento das canelas`,`pernaBaixa`],[`Tamanho dos pés`,`pes`]]),gC(`Pescoço e cabeça`),r([[`Grossura do pescoço`,`pescocoGr`],[`Altura do pescoço`,`pescocoAlt`],[`Largura da cabeça`,`cabecaTam`],[`Altura da cabeça`,`cabecaAlt`]])],Pele:()=>[pC(`Tom de pele`,t().pele.tom,(t,n)=>e.mudar(e=>{e.pele.tom=t},n),pb),gC(`Traços herdados`),[[`Europeus`,`c`],[`Africanos`,`a`],[`Asiáticos`,`s`]].map(([n,r])=>fC(n,t().corpo.etnia[r],(t,n)=>e.mudar(e=>{e.corpo.etnia[r]=t;let n=e.corpo.etnia;n.c+n.a+n.s<.05&&(n[r]=.05)},n))),gC(`Condição`),a(`Sardas`,`sardas`),a(`Palidez`,`palidez`),a(`Olheiras`,`olheiras`),a(`Suor`,`suor`),a(`Sujeira`,`sujeira`),a(`Sangue na pele`,`sangue`)]},rosto:{Formato:()=>[Z(`div`,{class:`linha`},cC(`Sortear traços`,`dado`,()=>e.mudar(e=>dS(e),!0,1)),cC(`Zerar traços`,`desfazer`,()=>e.mudar(e=>{let t=e.corpo.det;for(let e in t)rw.includes(e)||delete t[e]},!0,1))),mC(`Formato do rosto`,p,Object.keys(p).find(e=>e&&t().corpo.det[e])||``,t=>e.mudar(e=>{for(let t in p)delete e.corpo.det[t];t&&(e.corpo.det[t]=.85)},!0)),r([[`Rosto cheio`,`rostoGordo`],[`Rugas`,`rugas`],[`Altura da testa`,`testaAlt`],[`Curva da testa`,`testaArco`],[`Têmporas`,`temporas`],[`Bochechas`,`bochecha`],[`Maçãs do rosto`,`malar`],[`Faces fundas`,`malarFundo`],[`Papada`,`papada`]])],Olhos:()=>[pC(`Olho esquerdo`,t().olhos.e,(t,n)=>e.mudar(n=>{let r=n.olhos.e===n.olhos.d;n.olhos.e=t,r&&!e.heterocromia&&(n.olhos.d=t)},n),uS),Z(`label`,{class:`marcar`},Z(`input`,{type:`checkbox`,checked:e.heterocromia||t().olhos.e!==t().olhos.d,onchange:t=>{e.heterocromia=t.target.checked,e.heterocromia||e.mudar(e=>{e.olhos.d=e.olhos.e},!0),e.painel()}}),`Olhos de cores diferentes`),(e.heterocromia||t().olhos.e!==t().olhos.d)&&pC(`Olho direito`,t().olhos.d,(t,n)=>e.mudar(e=>{e.olhos.d=t},n),uS),_C(`Olhos alterados pelo Outro Lado ficam em Paranormal.`),gC(`Formato`),r([[`Tamanho`,`olhoTam`],[`Abertura`,`olhoAbert`],[`Canto externo`,`olhoCantoExt`],[`Canto interno`,`olhoCantoInt`],[`Dobra epicântica`,`epicanto`],[`Pálpebra`,`palpebra`],[`Bolsas`,`olheira`],[`Altura dos olhos`,`olhoAlt`]]),gC(`Cílios`),l(`cilios`,`Sem cílios`),gC(`Direção do olhar`),[[`Olhar para os lados`,`olhar`,0],[`Olhar para cima ou baixo`,`olhar`,1],[`Virar a cabeça`,`cabecaDir`,0],[`Erguer a cabeça`,`cabecaDir`,1]].map(([n,r,i])=>fC(n,t()[r][i],(t,n)=>e.mudar(e=>{e[r][i]=t},n),{min:-1,max:1,bi:1}))],Sobrancelhas:()=>[l(`sobrancelha`,`Sem`),t().sobrancelha&&f(`sobrancelha`,`Cor`),r([[`Altura`,`sobrAlt`],[`Inclinação`,`sobrAng`]])],Nariz:()=>r([[`Tamanho`,`narizTam`],[`Largura`,`narizLarg`],[`Comprimento`,`narizComp`],[`Projeção`,`narizProj`],[`Curvatura`,`narizCurva`],[`Giba`,`narizGiba`],[`Ponta erguida`,`narizPonta`],[`Largura da ponta`,`narizPontaLarg`],[`Narinas`,`narinas`],[`Perfil reto`,`narizGrego`]]),Boca:()=>r([[`Largura`,`bocaLarg`],[`Lábio superior`,`labioSup`],[`Lábio inferior`,`labioInf`],[`Cantos`,`bocaCantos`],[`Arco do lábio`,`cupido`],[`Altura da boca`,`bocaAlt`],[`Linhas do sorriso`,`linhasRiso`]]),Queixo:()=>r([[`Largura do queixo`,`queixoLarg`],[`Altura do queixo`,`queixoAlt`],[`Projeção`,`queixoProj`],[`Furo no queixo`,`queixoFuro`],[`Mandíbula`,`mandibula`],[`Mordida`,`prognat`]]),Orelhas:()=>r([[`Tamanho`,`orelhaTam`],[`Afastamento`,`orelhaAbano`],[`Ponta`,`orelhaPonta`],[`Lóbulo`,`lobulo`]])},cabelo:{Cortes:()=>{let n=d9[t().pecas.cabeca?.id],r=d9[t().pecas.mascara?.id],i=n?.escondeCabelo?n:r?.escondeCabelo?r:null;return[i&&_C(`${i.nome} cobre o cabelo.`),mC(null,{"":`Tudo`,Curto:`Curto`,Médio:`Médio`,Longo:`Longo`,Preso:`Preso`},e.filtros.cabelo||``,t=>{e.filtros.cabelo=t,e.painel()}),u(`Cabelo raspado rente`,`raspado`),d(),l(`cabelo`,`Careca`)]},Cor:()=>t().cabelo?[f(`cabelo`,`Cor principal`),pC(`Cor das pontas e mechas`,t().cabelo.ponta||``,(t,n)=>e.mudar(e=>{t?(e.cabelo.ponta=t,!e.cabelo.pontaInt&&!e.cabelo.mechas&&(e.cabelo.pontaInt=.7)):(delete e.cabelo.ponta,delete e.cabelo.pontaInt,delete e.cabelo.mechas)},n),lS,{limpar:`Cor única`}),[[`Pontas`,`pontaInt`],[`Mechas`,`mechas`],[`Grisalho`,`grisalho`]].map(([n,r])=>fC(n,t().cabelo[r]||0,(t,n)=>e.mudar(e=>{e.cabelo[r]=t},n)))]:[_C(`Escolha um corte para poder colorir.`)],Barba:()=>[gC(`Rente à pele`),u(`Barba por fazer`,`barbaFeita`),d(),gC(`Barba`),l(`barba`,`Sem barba`),gC(`Bigode`),l(`bigode`,`Sem bigode`),t().barba&&f(`barba`,`Cor da barba`),t().bigode&&f(`bigode`,`Cor do bigode`)],Acessórios:()=>[gC(`Enfeites`),...s(`enfeite`),gC(`Testa`),...s(`testa`)]},roupa:{Camisas:()=>s(`camisa`,{nenhum:`Sem camisa`}),Casacos:()=>s(`casaco`),Calças:()=>s(`calca`,{nenhum:`Sem calça`}),Trajes:()=>s(`traje`),Calçados:()=>s(`calcado`,{nenhum:`Descalço`}),Lenços:()=>s(`lenco`),Estado:()=>[_C(`Aplica a mesma condição a todas as roupas vestidas. Depois, cada peça pode ser ajustada sozinha.`),hC([[`novo`,`Impecável`,0,0,0,0],[`usado`,`Usado`,.4,.15,0,0],[`gasto`,`Desgastado`,.85,.4,0,.15],[`rasgado`,`Danificado`,.7,.5,.1,.65],[`sangue`,`Ensanguentado`,.3,.3,.8,.2],[`sobrevivente`,`Sobrevivente`,.8,.8,.55,.55]].map(e=>({id:e[0],nome:e[1],v:e,img:Z(`span`,{class:`mini estado `+e[0]})})),null,t=>e.estadoRoupas({novo:[0,0,0,0],usado:[.4,.15,0,0],gasto:[.85,.4,0,.15],rasgado:[.7,.5,.1,.65],sangue:[.3,.3,.8,.2],sobrevivente:[.8,.8,.55,.55]}[t]),{classe:`larga`})]},equip:{Cabeça:()=>s(`cabeca`),Máscaras:()=>s(`mascara`),Olhos:()=>[...s(`oculos`,{nenhum:`Sem óculos`}),gC(`Tapa-olho e curativo`),...s(`olho`)],Ouvidos:()=>s(`ouvido`),Pescoço:()=>[...s(`colar`,{nenhum:`Sem colar`}),gC(`Outros`),...s(`pescoco`)],Peito:()=>s(`peito`),Identificação:()=>[gC(`Crachá`),_C(`O crachá mostra nome, codinome e classe da ficha.`),...s(`cracha`),gC(`Insígnia`),...s(`insignia`)],Costas:()=>s(`costas`),Cintura:()=>s(`cintura`),Coxa:()=>s(`coxa`),Luvas:()=>s(`luvas`),Pulso:()=>s(`pulso`),Bolsa:()=>s(`bolsa`),Proteção:()=>[gC(`Colete`),...s(`colete`),gC(`Membros`),...s(`membros`)]},armas:Object.fromEntries([[`Mão direita`,`D`],[`Mão esquerda`,`E`]].map(([n,r])=>[n,()=>{let n=e.filtros.mao||``,i=t().maos[r]?.id,a=m9(`mao`).filter(e=>!e.so||e.so===r),s=[...new Set(m9(`mao`).map(e=>e.sub))];return[mC(null,{"":`Tudo`,...Object.fromEntries(s.map(e=>[e,e]))},n,t=>{e.filtros.mao=t,e.painel()}),e.guardado(r),hC(a.filter(e=>!n||e.sub===n),i,t=>e.empunhar(r,t),{nenhum:`Mão livre`}),r===`E`&&(!n||n===`Armas de fogo`)&&_C(`Armas longas ficam na mão direita, com a esquerda no apoio.`),i&&o(e=>e.maos[r],i)]}])),marcas:{Aplicadas:()=>{let n=t().marcas;if(!n.length)return[_C(`Nenhuma marca ainda. Escolha uma na aba Adicionar.`),cC(`Adicionar marca`,`mais`,()=>e.painel(`Adicionar`),`cheio`)];let r=Math.min(e.marcaSel??0,n.length-1),i=n[r],a=t3[i.tipo],o=(t,n,a)=>fC(t,i[n],(t,i)=>e.mudar(e=>{e.marcas[r][n]=t},i),a),s=Z(`select`,{"aria-label":`Lugar do corpo`,onchange:t=>{e.mudar(e=>{e.marcas[r].lugar=t.target.value},!0,1),e.irLugar(t.target.value)}},Object.entries(gb).map(([e,t])=>Z(`option`,{value:e,selected:e===i.lugar},t[0])));return[hC(n.map((e,t)=>({id:String(t),nome:t3[e.tipo].nome,nota:gb[e.lugar][0],img:ew(e.tipo,e.cor)})),String(r),t=>{e.marcaSel=+t,e.irLugar(n[+t].lugar),e.painel()}),e.marcaCoberta(i.lugar)&&_C(`Há roupa sobre esta região. A marca aparece quando a peça sai ou quando você escolhe outro lugar.`),Z(`section`,{class:`ajustes`},Z(`header`,{},Z(`h3`,{},a.nome),cC(`Remover`,`lixo`,()=>{e.marcaSel=0,e.mudar(e=>{e.marcas.splice(r,1)},!0,1)},`mini-bt`)),Z(`label`,{class:`campo`},Z(`span`,{class:`rot`},`Lugar`),s),o(`Tamanho`,`tam`,{min:.3,max:2.5}),o(`Rotação`,`giro`,{min:-3.14,max:3.14,txt:e=>Math.round(e*57.3)+`°`}),o(`Intensidade`,`op`),a.cor&&pC(`Cor`,i.cor||a.cor,(t,n)=>e.mudar(e=>{t?e.marcas[r].cor=t:delete e.marcas[r].cor},n),[`#16181c`,`#4c0508`,`#7c0b10`,`#26323d`,`#2f4a3a`,`#8a6d38`,`#4a2470`,`#d9d5c9`],{limpar:`Cor original`}),Z(`label`,{class:`marcar`},Z(`input`,{type:`checkbox`,checked:!!i.espelho,onchange:t=>e.mudar(e=>{e.marcas[r].espelho=t.target.checked},!0)}),`Espelhar desenho`))]},Adicionar:()=>[mC(`Aplicar em`,{bochecha_e:`Bochecha`,olho_e:`Olho`,testa:`Testa`,pescoco:`Pescoço`,peito:`Peito`,costas:`Costas`,braco_d:`Antebraço`,mao_d:`Mão`},e.lugarNovo,t=>{e.lugarNovo=t,e.irLugar(t)}),[...new Set(Object.values(t3).map(e=>e.grupo))].map(t=>[gC({Cicatriz:`Cicatrizes`,Ferimento:`Ferimentos`,"Sinal de nascença":`Sinais de nascença`,Tatuagem:`Tatuagens`,Paranormal:`Marcas paranormais`}[t]||t),hC(Object.entries(t3).filter(([,e])=>e.grupo===t).map(([e,t])=>({id:e,nome:t.nome,img:ew(e)})),null,t=>e.novaMarca(t))])]},paranormal:{Elemento:()=>{let n=t().para,r=n.elemento||`nenhum`,i=(t,r)=>fC(t,n[r]||0,(t,n)=>e.mudar(e=>{e.para[r]=t},n));return[Z(`div`,{class:`elementos`,role:`group`,"aria-label":`Elemento`},Object.entries(CC).map(([t,n])=>Z(`button`,{type:`button`,class:`elemento`,"aria-pressed":String(t===r),style:`--c:${i9[t]||`#8d9598`}`,onclick:()=>e.elemento(t)},t===`nenhum`?sC(`nenhum`,46):TC(t,i9[t]),Z(`span`,{},n)))),Z(`p`,{class:`leitura`},wC[r]),r!==`nenhum`&&[i(`Exposição na pele`,`intensidade`),mC(`Onde aparece`,mb,n.regioes||[],t=>e.mudar(e=>{e.para.regioes=t},!0),!0),gC(`Ao redor do personagem`),i(`Manifestação no ar`,`aura`),i(`Marca no chão`,`chao`),gC(`Realidade`),fC(`Distorção da imagem`,t().cena.distorcao||0,(t,n)=>e.mudar(e=>{e.cena.distorcao=t},n)),cC(`Gravar símbolo de ${CC[r]} na pele`,`mais`,()=>{e.novaMarca(`s_`+r,`mao_d`)},`cheio`)]]},Olhos:()=>[mC(`Olhos`,wb,t().para.olhos||`normal`,t=>{e.mudar(e=>{e.para.olhos=t},!0),e.enquadrar(`rosto`)}),_C(`A cor dos olhos comuns fica em Rosto, na aba Olhos.`)]}}}var rw=[`ombros`,`vshape`,`peitoral`,`dorsal`,`caixa`,`tronco`,`cintura`,`barriga`,`abdomen`,`quadril`,`gluteos`,`bracoMus`,`bracoGor`,`antebraco`,`coxa`,`panturrilha`,`bracoComp`,`pernaAlta`,`pernaBaixa`,`maos`,`pes`,`pescocoGr`,`pescocoAlt`],iw={Mundano:[],Combatente:[`Aniquilador`,`Agente Secreto`,`Caçador`,`Comandante de Campo`,`Guerreiro`,`Monstruoso`,`Operações Especiais`,`Tropa de Choque`],Especialista:[`Atirador de Elite`,`Bibliotecário`,`Infiltrador`,`Médico de Campo`,`Muambeiro`,`Negociador`,`Perseverante`,`Técnico`],Ocultista:[`Conduíte`,`Exorcista`,`Flagelador`,`Graduado`,`Intuitivo`,`Lâmina Paranormal`,`Parapsicólogo`,`Possuído`],Sobrevivente:[`Durão`,`Esperto`,`Esotérico`]},aw=`Acadêmico,Agente de Saúde,Amnésico,Artista,Atleta,Chef,Criminoso,Cultista Arrependido,Desgarrado,Engenheiro,Executivo,Investigador,Lutador,Magnata,Mercenário,Militar,Operário,Policial,Religioso,Servidor Público,Teórico da Conspiração,T.I.,Trabalhador Rural,Trambiqueiro,Universitário,Vítima`.split(`,`),ow=[`0`,...Array.from({length:19},(e,t)=>String((t+1)*5)),`99`],sw=e=>{let t=7;for(let n of e.nome+e.codinome||`x`)t=(t*31+n.charCodeAt(0))%1e5;return String(t).padStart(5,`0`)};function cw(e){let t=e.E.ficha,n=(t,n)=>{e.mudar(e=>{e.ficha[t]=n},!0),t===`nome`&&e.nomeTopo(),u()},r=(e,r,i={})=>Z(`label`,{class:`dado `+(i.c||``)},Z(`span`,{},e),Z(i.area?`textarea`:`input`,{...i.area?{rows:String(i.area)}:{type:`text`,inputmode:i.num?`numeric`:null,list:i.lista},maxlength:String(i.max||60),placeholder:i.dica||``,value:t[r],oninput:e=>n(r,e.target.value)})),i=(e,r,i,a)=>{let o=Z(`select`,{onchange:e=>{n(r,e.target.value),r===`classe`&&l(!0)}},Z(`option`,{value:``},a),i.map(e=>{let[n,i]=Array.isArray(e)?e:[e,e];return Z(`option`,{value:n,selected:t[r]===n},i)}));return o.dataset.k=r,Z(`label`,{class:`dado`},Z(`span`,{},e),o)},a=Z(`div`,{class:`foto`}),o=Z(`div`,{class:`carimbo`}),s=Z(`span`,{}),c=Z(`div`,{class:`dado-tri`}),l=n=>{let r=e.E.ficha;n&&e.mudar(e=>{e.ficha.trilha=``},!0),t.trilha=r.trilha,t.classe=r.classe;let a=iw[r.classe]||[];c.replaceChildren(i(`Trilha`,`trilha`,a,a.length?`Escolher`:`Escolha a classe`)),c.querySelector(`select`).disabled=!a.length},u=()=>{let t=e.E.ficha,n=t.elemento;s.textContent=`Registro `+sw(t),o.replaceChildren(n&&T4[n]?(()=>{let e=Z(`canvas`,{width:220,height:220}),t=e.getContext(`2d`);return t.scale(220/512,220/512),t.strokeStyle=t.fillStyle=n===`conhecimento`?`#7b5a17`:n===`energia`?`#56308a`:n===`sangue`?`#7e1217`:`#26282a`,t.lineWidth=15,t.lineCap=t.lineJoin=`round`,T4[n](t),e})():``)},d=Z(`div`,{class:`ficha`},Z(`div`,{class:`orelha`},`Ficha de agente`),Z(`div`,{class:`papel`},Z(`div`,{class:`topo`},Z(`div`,{},Z(`strong`,{},`Ordo Realitas`),Z(`p`,{},`Documento de identificação. Acesso restrito.`)),s),Z(`div`,{class:`conf`,"aria-hidden":`true`},`Confidencial`),Z(`div`,{class:`cab`},Z(`div`,{class:`retrato`},a,cC(`Refazer foto`,`camera`,()=>f(),`papel-bt`)),Z(`div`,{class:`dados`},r(`Nome`,`nome`,{c:`g2`,dica:`Nome completo`}),r(`Codinome`,`codinome`,{dica:`Como a equipe chama`}),r(`Idade`,`idade`,{num:1,max:3}),(()=>{let e=r(`Origem`,`origem`,{lista:`origens`,dica:`Escolha ou escreva`});return e.append(Z(`datalist`,{id:`origens`},aw.map(e=>Z(`option`,{value:e})))),e})(),i(`Classe`,`classe`,Object.keys(iw),`Escolher`),c,i(`NEX`,`nex`,ow.map(e=>[e,e+`%`]),`Sem registro`),i(`Afinidade`,`elemento`,[`sangue`,`morte`,`conhecimento`,`energia`,`medo`].map(e=>[e,CC[e]]),`Nenhuma`)),o),r(`Descrição`,`descricao`,{area:2,max:400,c:`largo`,dica:`Aparência, jeito de falar, o que chama atenção`}),r(`História e observações`,`historia`,{area:7,max:2400,c:`largo`,dica:`De onde veio, o que perdeu, por que a Ordem o procurou`}))),f=()=>{let t=e.retrato(420,520);a.replaceChildren(Z(`img`,{src:t.toDataURL(`image/jpeg`,.88),alt:`Retrato do agente`}))};return requestAnimationFrame(f),l(),u(),d}var lw=(e,t,n)=>{let r=[];for(let i of String(t).split(`
`)){let t=``;for(let a of i.split(` `))e.measureText(t+a).width>n&&t&&(r.push(t.trim()),t=``),t+=a+` `;r.push(t.trim())}return r};async function uw(e,t){await document.fonts?.ready;let n=1500,r=2e3,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`),o=e.ficha;a.fillStyle=`#1a1c1d`,a.fillRect(0,0,n,r),a.fillStyle=`#a58a5c`,a.beginPath(),a.moveTo(60,150),a.lineTo(60,80),a.lineTo(560,80),a.lineTo(610,150),a.lineTo(1440,150),a.lineTo(1440,1940),a.lineTo(60,1940),a.fill(),a.save(),a.translate(n/2,r/2),a.rotate(-.006),a.translate(-750,-1e3),a.shadowColor=`rgba(0,0,0,.45)`,a.shadowBlur=24,a.shadowOffsetY=6,a.fillStyle=`#d9cfb8`,a.fillRect(110,190,1280,1700),a.shadowColor=`transparent`;let s=9,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<5200;e++)a.fillStyle=`rgba(${c()>.5?`70,50,25`:`255,250,235`},${c()*.06})`,a.fillRect(110+c()*1280,190+c()*1700,1+c()*3,1+c()*2);let l=a.createRadialGradient(n/2,r/2,500,n/2,r/2,1250);l.addColorStop(0,`rgba(90,60,20,0)`),l.addColorStop(1,`rgba(90,60,20,.4)`),a.fillStyle=l,a.fillRect(110,190,1280,1700);let u=`#241f19`,d=`"Barlow Condensed", "Arial Narrow", sans-serif`,f=`"Courier Prime", "Courier New", monospace`;a.fillStyle=u,a.font=`600 62px ${d}`,a.fillText(`Ordo Realitas`,170,290),a.font=`400 30px ${d}`,a.fillStyle=`#5e5342`,a.fillText(`Documento de identificação. Acesso restrito.`,170,334),a.textAlign=`right`,a.fillText(`Registro `+sw(o),1330,290),a.textAlign=`left`,a.fillStyle=u,a.fillRect(170,364,1160,3),a.save(),a.translate(400,700),a.rotate(-.022),a.shadowColor=`rgba(0,0,0,.4)`,a.shadowBlur=14,a.fillStyle=`#eee8d8`,a.fillRect(-222,-272,444,544),a.shadowColor=`transparent`,a.filter=`saturate(.7) contrast(1.05)`,a.drawImage(t,-204,-254,408,508),a.filter=`none`,a.restore();let p=(e,t,n,r,i)=>{a.fillStyle=`#6b5e4a`,a.font=`500 28px ${d}`,a.fillText(e,n,r),a.fillStyle=u;let o=38;for(a.font=`400 ${o}px ${f}`;a.measureText(t||`—`).width>i&&o>18;)a.font=`400 ${--o}px ${f}`;a.fillText(t||`—`,n,r+44),a.fillStyle=`rgba(60,45,25,.4)`,a.fillRect(n,r+58,i,2)};p(`Nome`,o.nome,680,440,650),p(`Codinome`,o.codinome,680,562,400),p(`Idade`,o.idade,1120,562,210),p(`Origem`,o.origem,680,684,650),p(`Classe`,o.classe,680,806,300),p(`Trilha`,o.trilha,1010,806,320),p(`NEX`,o.nex?o.nex+`%`:``,680,928,160),p(`Afinidade`,o.elemento?CC[o.elemento]:`Nenhuma`,880,928,260),T4[o.elemento]&&(a.save(),a.translate(1170,850),a.rotate(.12),a.scale(.42,.42),a.globalAlpha=.72,a.globalCompositeOperation=`multiply`,a.strokeStyle=a.fillStyle=[`morte`,`medo`].includes(o.elemento)?`#26282a`:i9[o.elemento],a.lineWidth=15,a.lineCap=a.lineJoin=`round`,T4[o.elemento](a),a.restore());let m=(e,t,n,r)=>{a.fillStyle=`#6b5e4a`,a.font=`500 30px ${d}`,a.fillText(e,170,n),a.fillStyle=u;let i=32,o;do a.font=`400 ${i}px ${f}`,o=lw(a,t||`Sem registro.`,1160);while(o.length*i*1.42>r-n-20&&--i>13);return o.forEach((e,t)=>a.fillText(e,170,n+48+t*i*1.42)),n+48+o.length*i*1.42},h=m(`Descrição`,o.descricao,1070,1290);return m(`História e observações`,o.historia,Math.max(1200,h+40),1850),a.save(),a.translate(1010,1770),a.rotate(-.16),a.globalAlpha=.74,a.globalCompositeOperation=`multiply`,a.strokeStyle=a.fillStyle=`#8e1519`,a.lineWidth=7,a.strokeRect(-230,-52,460,96),a.font=`700 74px ${d}`,a.textAlign=`center`,a.fillText(`Confidencial`,0,20),a.restore(),a.restore(),i}var dw=e=>document.querySelector(e),Q={E:T9(),lin:0,ids:[null],get id(){return this.ids[this.lin]},set id(e){this.ids[this.lin]=e},filtros:{},lugarNovo:`bochecha_e`,cat:`corpo`,aba:{},hist:new pS,sujo:!1};Q.mudar=(e,t=!0,n)=>{e(Q.E),Q.sujo=!0,Q.aplicar(),t&&(mw(),CS.rascunho(Q.E,Q.id),uT()),n&&Q.painel()};var fw=0,pw=()=>{fw=performance.now()};Q.aplicar=e=>{pw();let t=Q.E.cena,n=$.montarSuave({...t,elemento:t.id!==`paranormal`&&t.luz!==`ritual`?``:Q.E.para.elemento===`nenhum`?`sangue`:Q.E.para.elemento});return Promise.all([dT.aplicar(Q.E,e),n]).then(()=>{pw(),$.altura=dT.corpo.altura*.1,e&&dT.atualizar(0,!1),function(){let e=(dT.guardados||[]).filter(e=>Q.E.maos[e]);iT.replaceChildren(...e.map(e=>Z(`span`,{},`${d9[Q.E.maos[e].id].nome} guardado nesta pose`)))}()})};var mw=()=>Q.hist.marcar({e:Q.E,lin:Q.lin});Q.trocar=async(e,t=null,n=!0)=>{if(Q.E=e,t!==`mesmo`){let e=t?Q.ids.indexOf(t):-1;Q.lin=e>=0?e:Q.ids.push(t)-1}t=Q.id,Q.marcaSel=0,Q.heterocromia=!1,Q.sujo=n,mw(),CS.rascunho(e,t),Q.nomeTopo(),Q.painel(),uT(),aT.dataset.k&&ST(aT.dataset.k,1),await Q.aplicar(!0),Q.painel(),Q.enquadrar($.enq||`corpo`)},Q.vestir=(e,t)=>{let n=Q.E;t&&(e===`camisa`||e===`calca`)&&n.pecas.traje&&yC(`${d9[n.pecas.traje.id].nome} saiu para dar lugar à peça.`,``,[`Desfazer`,_w]),Q.mudar(n=>{t&&(e===`camisa`||e===`calca`)&&delete n.pecas.traje,t?n.pecas[e]?.id!==t&&(n.pecas[e]={id:t}):delete n.pecas[e]},!0,1)},Q.empunhar=(e,t)=>{Q.mudar(n=>{t?n.maos[e]?.id!==t&&(n.maos[e]={id:t}):n.maos[e]=null},!0,1)},Q.estadoRoupas=e=>Q.mudar(t=>{for(let[n,r]of Object.entries(t.pecas))r&&!d9[r.id].item&&([r.desgaste,r.sujeira,r.sangue,r.rasgo]=e)}),Q.elemento=e=>{Q.mudar(t=>{let n=t.para;if(e===`nenhum`)Object.assign(n,{elemento:e,aura:0,chao:0,olhos:`normal`}),t.cena.distorcao=0;else{let t=n.elemento!==e;n.elemento=e,n.regioes?.length||(n.regioes=[`maos`]),t&&(n.olhos={sangue:`sangue`,morte:`negros`,conhecimento:`dourados`,energia:`energia`,medo:`brancos`}[e]),!n.aura&&!n.chao&&(n.aura=.4,n.intensidade=.55)}},!0,1)},Q.novaMarca=(e,t)=>{if(!t3[e])return;let n=t||Q.lugarNovo||`bochecha_e`;if(Q.E.marcas.length>=24)return yC(`O limite é de 24 marcas por agente.`);Q.mudar(t=>{t.marcas.push({tipo:e,lugar:n,tam:1,giro:0,op:1}),Q.marcaSel=t.marcas.length-1}),Q.irLugar(n),Q.cat===`marcas`&&Q.painel(`Aplicadas`),yC(Q.marcaCoberta(n)?`${t3[e].nome} aplicada, mas há roupa sobre esta região.`:`${t3[e].nome} aplicada.`)};var hw=[`testa`,`bochecha_e`,`bochecha_d`,`olho_e`,`olho_d`,`nariz`,`boca`,`queixo`,`pescoco`,`pescoco_e`,`nuca`];Q.irLugar=e=>{Q.enquadrar(hw.includes(e)?`rosto`:/mao|coxa|braco/.test(e)?`maos`:`busto`,e===`costas`||e===`lombar`||e===`nuca`?Math.PI:/_e$/.test(e)?.5:/_d$/.test(e)?-.5:.1)},Q.marcaCoberta=e=>{let t=dT.corpoOculto;if(!t)return!1;let n=gb[e][1],r=dT.corpo.d.base,i=1e9,a=0;for(let e=0;e<t.length;e++){let t=(r[e*3]-n[0])**2+(r[e*3+1]-n[1])**2+(r[e*3+2]-n[2])**2;t<i&&(i=t,a=e)}return!!t[a]},Q.modelo=e=>Q.trocar({...iS[e].f(),ficha:{...Q.E.ficha}},`mesmo`).then(()=>yC(`Modelo aplicado: ${iS[e].nome}.`,``,[`Desfazer`,_w])),Q.imgModelo=e=>Z(`span`,{class:`mini`,style:`background-image:url(./mini/modelo_${e}.webp);background-size:cover;background-position:50% 0`}),Q.alturaM=()=>dT?.corpo.altura?(dT.corpo.altura*.1).toFixed(2).replace(`.`,`,`)+` m`:``,Q.guardado=e=>dT.guardados?.includes(e)&&Q.E.maos[e]?_C(`Esta pose usa a mão livre, então o item fica guardado.`,cC(`Trocar pose`,`pose`,()=>Q.pose(`relaxada`),`mini-bt`)):null;var gw=(e,t)=>t===`arma`?[`pistola`,`longa`,`lamina`,`haste`,`escudo`].includes(e):e===t;Q.pose=e=>{let t=s8[e],n=``;t.item&&![`E`,`D`].some(e=>Q.E.maos[e]&&gw(d9[Q.E.maos[e].id].classe,t.item))&&(n={arma:`pistola`,lanterna:`lanterna`,papel:`pasta`}[t.item]),Q.mudar(t=>{if(t.pose=e,n){let e=t.maos.D?t.maos.E?`D`:`E`:`D`;t.maos[e]={id:n}}},!0,1),n&&yC(`A pose pede um item na mão: ${d9[n].nome.toLowerCase()} entregue.`,``,[`Desfazer`,_w]),xT()};var _w=()=>vw(-1),vw=e=>{let t=Q.hist.ir(e);if(!t)return;let n=Q.E=t.e;Q.lin=t.lin,Q.marcaSel=Math.min(Q.marcaSel||0,Math.max(0,n.marcas.length-1)),Q.sujo=!0,Q.nomeTopo(),Q.aplicar().then(()=>Q.painel()),Q.painel(),uT(),xT(),CS.rascunho(n,Q.id)},yw=dw(`#app`),bw=Z(`canvas`,{id:`palco`,tabindex:`0`,"aria-label":`Personagem em 3D. Arraste para girar, use a roda ou a pinça para aproximar.`}),xw=Z(`input`,{type:`text`,id:`nome`,maxlength:`60`,placeholder:`Agente sem nome`,"aria-label":`Nome do agente`,oninput:()=>Q.mudar(e=>{e.ficha.nome=xw.value})});Q.nomeTopo=()=>{document.activeElement!==xw&&(xw.value=Q.E.ficha.nome)};var Sw=cC(`Desfazer`,`desfazer`,()=>vw(-1),`so`,{so:1}),Cw=cC(`Refazer`,`refazer`,()=>vw(1),`so`,{so:1}),ww=cC(`Salvar`,`salvar`,()=>eE(),`primario`),Tw=Z(`canvas`,{width:96,height:96,"aria-hidden":`true`});lT(Tw,96,`#cfc6b0`);var Ew=Z(`header`,{id:`topo`},Z(`div`,{class:`marca`},Tw,Z(`div`,{},Z(`strong`,{},`Arquivo da Ordem`),Z(`span`,{},`Criador de agentes`))),Z(`div`,{class:`agente`},xw),Z(`div`,{class:`acoes`},Sw,Cw,cC(`Novo`,`mais`,()=>tE(),`some-m`),cC(`Agentes`,`arquivo`,()=>iE(),`curto`),ww,cC(`Exportar`,`exportar`,()=>cE(),`curto`))),eT=Z(`nav`,{id:`trilho`,"aria-label":`Categorias`},tw.map(([e,t,n])=>Z(`button`,{type:`button`,"data-k":e,onclick:()=>{Q.cat=e,Q.painel(),Q.enquadrar(n)}},sC(e),Z(`span`,{},t))),Z(`button`,{type:`button`,"data-k":`ficha`,onclick:()=>(bC(`Ficha`,cw(Q),{classe:`pasta`,aoFechar:()=>{Q.nomeTopo(),Q.painel()}}),void 0)},sC(`ficha`),Z(`span`,{},`Ficha`))),tT=Z(`div`,{class:`abas`,role:`tablist`}),nT=Z(`div`,{class:`rolagem`}),rT=Z(`aside`,{id:`painel`,"aria-label":`Opções`},tT,nT),iT=Z(`div`,{id:`situacao`}),aT=Z(`div`,{id:`gaveta`,hidden:!0}),oT=[[`Frente`,0],[`Três quartos`,.6],[`Perfil`,Math.PI/2],[`Costas`,Math.PI]],sT=cC(`Girar`,`girar`,()=>{$.giro=$.giro?0:1.6,sT.setAttribute(`aria-pressed`,String(!!$.giro))},`vert`,{"aria-pressed":`false`}),cT=Z(`footer`,{id:`barra`},Z(`div`,{class:`conj`},Z(`select`,{"aria-label":`Ângulo da câmera`,onchange:e=>{$.vista(oT[e.target.value][1]),e.target.value=``}},Z(`option`,{value:``},`Ângulo`),oT.map(([e],t)=>Z(`option`,{value:String(t)},e))),Z(`select`,{id:`enq`,"aria-label":`Enquadramento`,onchange:e=>Q.enquadrar(e.target.value)},Object.entries(g6).map(([e,t])=>Z(`option`,{value:e},t[0]))),sT),Z(`div`,{class:`conj`},[[`pose`,`Pose`],[`expressao`,`Expressão`],[`cenario`,`Cenário`],[`luz`,`Luz`]].map(([e,t])=>cC(t,e,()=>ST(e),`vert`,{"data-g":e,"aria-pressed":`false`}))),Z(`div`,{class:`conj`},cC(`Aproximar`,`zoomMais`,()=>$.zoom(.8),`so`,{so:1}),cC(`Afastar`,`zoomMenos`,()=>$.zoom(1.25),`so`,{so:1}),cC(`Só o personagem`,`tela`,()=>CT(),`so`,{so:1})));yw.append(bw,Ew,eT,rT,iT,aT,cT,Z(`button`,{type:`button`,id:`voltar`,class:`bt`,onclick:()=>CT()},sC(`fechar`,20),Z(`span`,{},`Mostrar controles`)));function lT(e,t,n){let r=e.getContext(`2d`);r.scale(t/512,t/512),r.strokeStyle=r.fillStyle=n,r.lineWidth=15,r.lineJoin=`round`,T4.ordem(r)}var uT=()=>{Sw.disabled=!Q.hist.volta,Cw.disabled=!Q.hist.avanca,ww.classList.toggle(`sujo`,Q.sujo)},$,dT,fT;Q.painel=e=>{let t=fT[Q.cat],n=Object.keys(t);e&&(Q.aba[Q.cat]=e);let r=n.includes(Q.aba[Q.cat])?Q.aba[Q.cat]:n[0],i=Q.cat+r,a=nT.dataset.ch===i?nT.scrollTop:0;nT.dataset.ch=i;for(let e of eT.children)e.setAttribute(`aria-current`,String(e.dataset.k===Q.cat));let o=tT.dataset.c===Q.cat?tT.scrollLeft:0;tT.dataset.c=Q.cat,tT.replaceChildren(...n.map(e=>Z(`button`,{type:`button`,role:`tab`,"aria-selected":String(e===r),onclick:()=>Q.painel(e)},e))),tT.scrollLeft=o;let s=tT.querySelector(`[aria-selected=true]`);s&&(s.offsetLeft<tT.scrollLeft||s.offsetLeft+s.offsetWidth>tT.scrollLeft+tT.clientWidth)&&(tT.scrollLeft=s.offsetLeft-24),nT.replaceChildren(...[t[r]()].flat(9).filter(Boolean)),nT.scrollTop=a};var pT=()=>{let e=innerWidth,t=innerHeight;if(document.body.classList.contains(`puro`))return{x:0,y:0,w:e,h:t,W:e,H:t};if(e<=900){let e=bw.getBoundingClientRect();return{x:0,y:0,w:e.width,h:e.height,W:e.width,H:e.height}}let n=eT.getBoundingClientRect().right,r=rT.getBoundingClientRect().left,i=Ew.getBoundingClientRect().bottom,a=(aT.hidden?cT:aT).getBoundingClientRect().top;return{x:n,y:i,w:r-n,h:a-i,W:e,H:t}},mT=`arquivo-da-ordem/qualidade`,hT={modo:`auto`,auto:matchMedia(`(pointer: coarse)`).matches||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?`media`:`alta`};try{let e=JSON.parse(localStorage.getItem(mT));[`auto`,`alta`,`media`,`leve`].includes(e?.modo)&&(hT.modo=e.modo),[`alta`,`media`,`leve`].includes(e?.auto)&&(hT.auto=e.auto)}catch{}var gT=()=>{try{localStorage.setItem(mT,JSON.stringify(hT))}catch{}},_T=e=>{hT.modo=e,e===`auto`&&(hT.auto=`alta`),gT(),$.qualidade(e===`auto`?hT.auto:e),pw()},vT=e=>{let t=pT();($.w!==t.W||$.h!==t.H)&&$.redimensionar(t.W,t.H),yT=[t.W/2-(t.x+t.w/2),t.H/2-(t.y+t.h/2)],e||$.aplicarDesloc(...yT)},yT=[0,0],bT=e=>{let t=$.deslocX||0,n=$.deslocY||0,r=yT[0]-t,i=yT[1]-n;if(Math.abs(r)+Math.abs(i)<.3)return;let a=1-Math.exp(-e*9);$.aplicarDesloc(t+r*a,n+i*a)};Q.enquadrar=(e,t,n)=>{let r=pT();$.enquadrar(e,r.w,r.h,n,t),dw(`#enq`).value=e};function xT(){aT.dataset.k&&ST(aT.dataset.k,1)}function ST(e,t){if(aT.dataset.k===e&&!aT.hidden&&!t)aT.hidden=!0,aT.dataset.k=``;else{let n=Q.E,r=aT.querySelector(`.grade`)?.scrollLeft||0;aT.hidden=!1,aT.dataset.k=e;let i=(e,t)=>Object.entries(e).map(([e,n])=>({id:e,nome:t(n)})),a={pose:()=>[hC(Object.entries(s8).map(([e,t])=>({id:e,nome:t.nome})),n.pose,Q.pose,{folhas:[`poses`],classe:`fita`})],expressao:()=>[hC(i(p8,e=>e[0]),n.expressao,e=>{Q.mudar(t=>{t.expressao=e}),[`rosto`,`busto`].includes($.enq)||Q.enquadrar(`rosto`)},{folhas:[`expr`],classe:`fita`}),fC(`Intensidade da expressão`,n.exprInt??1,(e,t)=>Q.mudar(t=>{t.exprInt=e},t))],cenario:()=>[hC(i(f6,e=>e.nome),n.cena.id,e=>{Q.mudar(t=>{t.cena.id=e,t.cena.luz=f6[e].luz})},{folhas:[`cenas`],classe:`fita`}),n.cena.id===`paranormal`&&_C(`O cenário assume o elemento escolhido em Paranormal. Sem elemento, usa Sangue.`)],luz:()=>[hC(Object.entries(p6).map(([e,t])=>({id:e,nome:t.nome,img:dC(`l_`+e,[`cenas`])})),n.cena.luz,e=>Q.mudar(t=>{t.cena.luz=e}),{classe:`fita`}),Z(`div`,{class:`duas`},fC(`Intensidade`,n.cena.intensidade,(e,t)=>Q.mudar(t=>{t.cena.intensidade=e},t),{min:.3,max:2,txt:e=>Math.round(e*100)+`%`}),fC(`Direção da luz`,n.cena.giroLuz,(e,t)=>Q.mudar(t=>{t.cena.giroLuz=e},t),{min:-3.14,max:3.14,txt:e=>Math.round(e*57.3)+`°`})),mC(`Qualidade na tela`,{auto:`Automática`,alta:`Alta`,media:`Média`,leve:`Leve`},hT.modo,_T)]}[e]();aT.replaceChildren(Z(`div`,{class:`gtopo`},Z(`h2`,{},{pose:`Pose`,expressao:`Expressão`,cenario:`Cenário`,luz:`Iluminação`}[e]),cC(`Fechar`,`fechar`,()=>ST(e),`so`,{so:1})),...a.filter(Boolean));let o=aT.querySelector(`.grade`);if(o){if(t)o.scrollLeft=r;else{let e=o.querySelector(`[aria-pressed=true]`);e&&(o.scrollLeft=e.offsetLeft-o.clientWidth/2)}}}wT(),!t&&innerWidth>900&&(vT(!0),Q.enquadrar(!aT.hidden&&e===`pose`?`corpo`:!aT.hidden&&e===`expressao`?`rosto`:$.enq||`corpo`))}function CT(){let e=document.body.classList.toggle(`puro`);aT.hidden=!0,aT.dataset.k=``,wT(),vT(),Q.enquadrar($.enq||`corpo`),e&&setTimeout(()=>dw(`#voltar`).focus(),50)}var wT=()=>{for(let e of cT.querySelectorAll(`[data-g]`))e.setAttribute(`aria-pressed`,String(e.dataset.g===aT.dataset.k))};Q.retrato=(e,t,n=`busto`)=>{let r=dT.corpo.bones[dT.corpo.io.head];dT.grupo.updateMatrixWorld(!0);let i=r.getWorldPosition(new z),a=new z(0,0,1).applyQuaternion(r.getWorldQuaternion(new Cn)),o=Math.atan2(a.x,a.z)*.7+.22,s=n===`busto`?1.12:1;return i.y+=n===`busto`?.035:.04,TT({w:e,h:t,recorte:{t:i,p:new z(i.x+Math.sin(o)*s,i.y+.03,i.z+Math.cos(o)*s)}})};function TT(e){let t=$.cam.clone();t.clearViewOffset(),t.aspect=e.w/e.h,t.position.copy(e.recorte.p),t.lookAt(e.recorte.t),t.updateProjectionMatrix(),t.updateMatrixWorld();let n=document.createElement(`canvas`);return n.width=e.w,n.height=e.h,$.desenhar(t,e.w,e.h,n.getContext(`2d`)),vT(),$.quadro(0),n}var ET=()=>Q.retrato(240,300).toDataURL(`image/webp`,.8);function eE(){let e=!Q.id,t=CS.salvar(Q.id,Q.E,ET());Q.id=t.id,Q.sujo=!1,CS.rascunho(Q.E,Q.id),uT(),yC(t.ok?`${SS(Q.E)} ${e?`salvo`:`atualizado`} neste navegador.`:`O navegador bloqueou o armazenamento. Use Exportar para guardar o arquivo do agente.`,t.ok?`bom`:`ruim`)}var tE=async()=>{await Q.trocar({...T9()}),yC(`Ficha nova aberta.`,``,[`Desfazer`,_w])},nE=e=>new Intl.DateTimeFormat(`pt-BR`,{day:`2-digit`,month:`short`,hour:`2-digit`,minute:`2-digit`}).format(e),rE=(e,t,n)=>{if(e.dataset.c)return n();e.dataset.c=1;let r=e.querySelector(`span`),i=r.textContent;r.textContent=t,e.classList.add(`perigo`),setTimeout(()=>{delete e.dataset.c,r.textContent=i,e.classList.remove(`perigo`)},3500)};function iE(){let e=Z(`div`,{class:`agentes`}),t=bC(`Agentes`,e,{classe:`larga`}),n=()=>{let a=CS.lista();e.replaceChildren(Z(`div`,{class:`linha`},cC(`Novo agente`,`mais`,()=>{t.close(),tE()}),cC(`Sortear agente`,`dado`,()=>{t.close(),Q.trocar(fS()).then(()=>yC(`Agente sorteado.`,``,[`Desfazer`,_w]))}),cC(`Abrir arquivo ou código`,`importar`,()=>{t.close(),aE()})),a.length?Z(`div`,{class:`cartoes`},a.map(e=>Z(`article`,{class:`cartao`+(e.id===Q.id?` atual`:``)},Z(`button`,{type:`button`,class:`abrir`,"aria-label":`Abrir `+e.nome,onclick:()=>r(e.id,e.estado)},e.foto&&Z(`img`,{src:e.foto,alt:``})),Z(`div`,{class:`info`},Z(`strong`,{},e.nome),Z(`span`,{},[e.estado.ficha.codinome,e.estado.ficha.classe].filter(Boolean).join(`, `)||`Sem classe`),Z(`span`,{class:`fraco`},nE(e.data)),Z(`div`,{class:`linha`},cC(`Abrir`,`olho`,()=>r(e.id,e.estado),`mini-bt`),cC(`Duplicar`,`copia`,()=>{CS.duplicar(e.id),n()},`mini-bt`),cC(`Versões (${e.versoes.length})`,`versoes`,()=>i(e.id),`mini-bt`),cC(`Apagar`,`lixo`,t=>rE(t.currentTarget,`Apagar mesmo?`,()=>{CS.apagar(e.id),Q.id===e.id&&(Q.sujo=!0),Q.ids=Q.ids.map(t=>t===e.id?null:t),uT(),n()}),`mini-bt`)))))):Z(`p`,{class:`vazio-t`},`Nenhum agente salvo ainda. Monte um personagem e use Salvar: ele aparece aqui, neste navegador.`))},r=(e,n)=>{t.close(),Q.trocar(nS(n),e,!1).then(()=>yC(`${SS(Q.E)} aberto.`))},i=t=>{let a=CS.abrir(t),o=Z(`input`,{type:`text`,maxlength:`40`,placeholder:`Nome da versão, como Pós-ritual`,"aria-label":`Nome da versão`});e.replaceChildren(Z(`div`,{class:`linha`},cC(`Voltar aos agentes`,`desfazer`,n),Z(`h3`,{},`Versões de `+a.nome)),a.id===Q.id?Z(`div`,{class:`linha nova`},o,cC(`Guardar o visual atual como versão`,`mais`,()=>{CS.versao(t,Q.E,ET(),o.value.trim()),i(t)},`primario`)):_C(`Abra este agente para guardar uma versão nova dele.`),a.versoes.length?Z(`div`,{class:`cartoes`},a.versoes.map(e=>Z(`article`,{class:`cartao`},Z(`button`,{type:`button`,class:`abrir`,"aria-label":`Abrir versão `+e.nome,onclick:()=>r(t,e.estado)},Z(`img`,{src:e.foto,alt:``})),Z(`div`,{class:`info`},Z(`strong`,{},e.nome),Z(`span`,{class:`fraco`},nE(e.data)),Z(`div`,{class:`linha`},cC(`Abrir`,`olho`,()=>r(t,e.estado),`mini-bt`),cC(`Virar agente novo`,`copia`,()=>{CS.salvar(null,nS(e.estado),e.foto),n(),yC(`Versão copiada como agente novo.`)},`mini-bt`),cC(`Apagar`,`lixo`,n=>rE(n.currentTarget,`Apagar mesmo?`,()=>{CS.apagarVersao(t,e.id),i(t)}),`mini-bt`)))))):Z(`p`,{class:`vazio-t`},`Sem versões guardadas. Uma versão preserva o visual de um momento, como antes e depois de uma missão.`))};n()}function aE(){let e=Z(`textarea`,{rows:`5`,placeholder:`Cole aqui o código que começa com ORDEM1.`,"aria-label":`Código do agente`}),t=Z(`p`,{class:`erro`,role:`alert`}),n=async e=>{try{let t=await e();i.close(),await Q.trocar(t),yC(`${SS(t)} recebido. Use Salvar para guardar.`,`bom`)}catch(e){t.textContent=e.message}},r=Z(`input`,{type:`file`,accept:`.json,application/json`,onchange:()=>r.files[0]&&n(async()=>rC(await r.files[0].text()))}),i=bC(`Abrir agente`,Z(`div`,{class:`form`},Z(`label`,{class:`campo`},Z(`span`,{class:`rot`},`Arquivo do agente (.json)`),r),Z(`label`,{class:`campo`},Z(`span`,{class:`rot`},`Ou código de compartilhamento`),e),t,cC(`Abrir código`,`importar`,()=>n(()=>tC(e.value)),`primario`)))}var oE=(e,t)=>(SS(Q.E).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`agente`)+`-`+e+`.`+t,sE={retrato:[`Retrato 1600 × 2000`,1600,2e3],alta:[`Retrato 2400 × 3000`,2400,3e3],tela:[`Tela 2560 × 1440`,2560,1440],quadrado:[`Quadrado 2000 × 2000`,2e3,2e3]};async function cE(){let e=`retrato`,t=$.enq||`corpo`,n=`cena`,r,i=Z(`div`,{class:`previa`}),a=Z(`p`,{class:`fraco`,role:`status`}),o=Z(`textarea`,{rows:`3`,readonly:!0,"aria-label":`Código do agente`});eC(Q.E).then(e=>{o.value=e});let s=async(e,r)=>{if(n===`ficha`)return uw(Q.E,Q.retrato(816,1016));let i=$.cam.position.clone().sub($.ctl.target),a=$.cam.position.clone(),o=$.ctl.target.clone(),s=$.voo,c;if(t===`atual`)c={p:a,t:o};else{let n=[$.w,$.h,$.cam.aspect,$.enq];$.w=e,$.h=r,$.cam.aspect=e/r,$.enquadrar(t,e,r,!0,Math.atan2(i.x,i.z)),c={p:$.cam.position.clone(),t:$.ctl.target.clone()},[$.w,$.h,$.cam.aspect,$.enq]=n,$.cam.position.copy(a),$.ctl.target.copy(o),$.voo=s}let l=await $.capturar({w:e,h:r,transparente:n===`transp`,recorte:c});return vT(),$.ctl.update(),$.quadro(0),l},c=async()=>{let[,t,r]=sE[e],a=640/Math.max(t,r),o=await s(Math.round(t*a),Math.round(r*a));i.className=`previa`+(n===`transp`?` xadrez`:``),i.replaceChildren(o),l.hidden=n===`ficha`},l=Z(`div`,{class:`form`},mC(`Enquadramento`,{corpo:`Corpo inteiro`,busto:`Meio corpo`,rosto:`Rosto`,atual:`Câmera atual`},t,e=>{t=e,c()}),mC(`Tamanho`,Object.fromEntries(Object.entries(sE).map(([e,t])=>[e,t[0]])),e,t=>{e=t,c()})),u=e=>{a.textContent={ok:`Arquivo entregue.`,recusado:`Download cancelado.`,falhou:`Esta janela não permite baixar. Toque e segure a prévia, ou clique nela com o botão direito, para salvar a imagem.`}[e]},d=cC(`Baixar imagem`,`importar`,async()=>{d.disabled=!0,a.textContent=`Preparando a imagem.`;try{let[,t,a]=sE[e],o=$.r.capabilities.maxTextureSize,c=Math.min(1,o/Math.max(t,a)),l=await s(Math.round(t*c),Math.round(a*c)),d=await new Promise(e=>l.toBlob(e,`image/png`)),f=await iC(oE({cena:`cena`,transp:`transparente`,ficha:`ficha`}[n],`png`),d);f===`falhou`&&(r&&URL.revokeObjectURL(r),r=URL.createObjectURL(d),i.replaceChildren(Z(`img`,{src:r,alt:`Imagem final`}))),u(f)}catch(e){console.error(e),a.textContent=`A imagem não pôde ser gerada neste tamanho. Tente um tamanho menor.`}d.disabled=!1},`primario`),f=cC(`Copiar código`,`copia`,async()=>p.textContent=await aC(o.value,o)?`Código copiado.`:`Selecione o texto acima e copie.`),p=Z(`p`,{class:`fraco`,role:`status`}),m=window.top===window&&cC(`Copiar link`,`exportar`,async()=>{p.textContent=await aC(location.origin+location.pathname+`#`+o.value,o)?`Link copiado. Quem abrir vê este agente.`:`O navegador não deixou copiar.`});bC(`Exportar`,Z(`div`,{class:`exportar`},i,Z(`div`,{class:`form`},mC(`O que exportar`,{cena:`Cena completa`,transp:`Fundo transparente`,ficha:`Ficha confidencial`},n,e=>{n=e,c()}),l,d,a,gC(`Compartilhar o personagem`),Z(`div`,{class:`linha`},cC(`Baixar arquivo do agente`,`arquivo`,async()=>{let e=await iC(oE(`agente`,`json`),nC(Q.E));p.textContent=e===`ok`?`Arquivo entregue. Ele abre em Agentes, no botão de abrir arquivo.`:e===`recusado`?`Download cancelado.`:`Esta janela não permite baixar. Use o código abaixo.`}),f,m),o,p)),{classe:`larga`}),c()}rT.append(Z(`button`,{type:`button`,class:`sobre-bt`,onclick:function(){let e=new Map;for(let t of h9)e.has(t.autor)||e.set(t.autor,[]),e.get(t.autor).push(t.nome);bC(`Sobre e créditos`,Z(`div`,{class:`form sobre`},Z(`p`,{},`Projeto de fã, sem vínculo oficial. Ordem Paranormal é uma criação de Cellbit, e o RPG é publicado pela Jambô Editora. Os símbolos e cenários daqui foram desenhados para este projeto.`),Z(`p`,{},`O corpo, o esqueleto e parte das roupas e cabelos vêm da comunidade MakeHuman. As peças com licença CC0 são de uso livre. As peças abaixo usam a licença Creative Commons Atribuição 4.0 e foram convertidas, otimizadas e recoloridas aqui.`),Z(`ul`,{},[...e].map(([e,t])=>Z(`li`,{},Z(`strong`,{},e),`: `+[...new Set(t)].join(`, `)))),Z(`p`,{class:`fraco`},`Licença: creativecommons.org/licenses/by/4.0. Motor 3D: Three.js, licença MIT.`)))}},`Projeto de fã, não oficial. Sobre e créditos`)),addEventListener(`keydown`,e=>{if(e.target.matches(`input[type=text],textarea`)||document.querySelector(`dialog[open]`))return;let t=e.ctrlKey||e.metaKey,n=e.key.toLowerCase();t&&n===`z`?(e.preventDefault(),vw(e.shiftKey?1:-1)):t&&n===`y`?(e.preventDefault(),vw(1)):t&&n===`s`?(e.preventDefault(),eE()):n===`h`&&!t?CT():n===`escape`&&(document.body.classList.contains(`puro`)?CT():aT.hidden||ST(aT.dataset.k))}),addEventListener(`beforeunload`,()=>CS.rascunho(Q.E,Q.id));var lE=(e,t)=>{(window.__fases||=[]).push([e,Math.round(performance.now())]),dw(`#fase`).textContent=e,t!=null&&(dw(`#prog`).style.transform=`scaleX(${t})`)};lT(dw(`#selo`),320,`#cfc6b0`),async function(){try{$=new y6(bw)}catch{return lE(`Este navegador não conseguiu iniciar o 3D. Ative a aceleração gráfica ou abra em outro navegador.`)}let[,e]=await Promise.all([uC(),T6(`corpo`,e=>lE(`Abrindo o arquivo`,Math.min(.7,e/19e5*.7)))]);$.qualidade(hT.modo===`auto`?hT.auto:hT.modo),dT=new S9($.r,e),dT.aoMudar=()=>$.equilibrar(),dT.aoErro=()=>yC(`Uma peça não carregou. Verifique a conexão e escolha de novo.`,`ruim`),lE(`Preparando a pele`,.78),await dT.iniciar(),$.cena.add(dT.grupo,dT.aura.g),fT=nw(Q);let t=decodeURIComponent(location.hash.slice(1)),n=null,r=null,i;if(t.startsWith(`ORDEM1.`))try{n=await tC(t),i=1}catch(e){setTimeout(()=>yC(e.message,`ruim`),800)}if(!n){let e=CS.lerRascunho();e&&(n=e.e,r=e.id)}n&&(Q.E=n,Q.id=r),Q.sujo=!Q.id,lE(`Vestindo o agente`,.88),mw(),Q.nomeTopo(),uT(),Q.painel(),vT(),await Q.aplicar(!0),$.r.setRenderTarget($.comp.renderTarget1);let a=$.r.compileAsync($.cena,$.cam);$.r.setRenderTarget(null),await Promise.race([a,new Promise(e=>setTimeout(e,2e4))]),Q.painel(),Q.enquadrar(`corpo`,.3,!0),i&&yC(`${SS(Q.E)} recebido pelo link.`);for(let e of[`pointerdown`,`wheel`,`keydown`,`input`,`click`,`resize`,`focus`])addEventListener(e,pw,{passive:!0,capture:!0});addEventListener(`pointermove`,e=>{e.buttons&&pw()},{passive:!0}),pw();let o=performance.now(),s=[],c=e=>{if(requestAnimationFrame(c),document.hidden){o=e;return}let t=!!(e-fw<1600||$.voo||dT.mexendo||$.giro),n=document.querySelector(`dialog[open]`)||!document.hasFocus()&&!t?50:t?13.2:33,r=e-o;if(r<n-1.5)return;let i=Math.min(.1,r/1e3);o=e,$.ativo=t,dT.atualizar(i),bT(i),$.quadro(i),t&&hT.modo===`auto`&&r<250?(s.push(r),s.length>=50&&(s.sort((e,t)=>e-t),s[25]>26&&$.qual!==`leve`&&(hT.auto=$.qual===`alta`?`media`:`leve`,gT(),$.qualidade(hT.auto)),s=[])):t||(s=[])};requestAnimationFrame(c),new ResizeObserver(()=>{vT(),$.voo||Q.enquadrar($.enq||`corpo`,void 0,!0)}).observe(yw),addEventListener(`resize`,()=>vT()),lE(`Pronto`,1),dw(`#abertura`).classList.add(`fora`),setTimeout(()=>dw(`#abertura`).remove(),700)}().catch(e=>{console.error(e),lE(`O arquivo não abriu. Recarregue a página para tentar de novo.`)});