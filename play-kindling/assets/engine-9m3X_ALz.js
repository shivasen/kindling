import{A as e,D as t,E as n,F as r,M as i,N as a,O as o,P as s,T as c,a as l,b as u,c as d,d as f,f as p,g as m,h,i as g,j as _,k as v,l as y,m as b,n as x,o as S,p as C,r as w,s as T,u as E,v as D,w as O,x as k,y as A}from"./routes-swZDYOLm.js";var ee=`attached`,te=1e3,j=1001,ne=1002,M=1003,re=1004,ie=1005,ae=1006,oe=1007,se=1008,ce=1009,le=1010,ue=1011,de=1012,fe=1013,pe=1014,me=1015,he=1016,ge=1017,_e=1018,ve=1020,ye=35902,be=35899,xe=1021,Se=1022,Ce=1023,we=1026,Te=1027,Ee=1028,De=1029,Oe=1030,ke=1031,Ae=1033,je=33776,Me=33777,Ne=33778,Pe=33779,Fe=35840,N=35841,Ie=35842,Le=35843,Re=36196,P=37492,ze=37496,F=37488,Be=37489,Ve=37490,He=37491,Ue=37808,We=37809,Ge=37810,Ke=37811,qe=37812,Je=37813,Ye=37814,Xe=37815,Ze=37816,Qe=37817,$e=37818,et=37819,tt=37820,nt=37821,rt=36492,it=36494,at=36495,ot=36283,st=36284,ct=36285,lt=36286,ut=2300,dt=2301,ft=2302,pt=2303,mt=2400,ht=2401,gt=2402,_t=3200,vt=`srgb`,yt=`srgb-linear`,bt=`linear`,xt=`srgb`,St=7680,Ct=35044,wt=35048,Tt=`300 es`,Et=2e3;function Dt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ot(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function kt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function At(){let e=kt(`canvas`);return e.style.display=`block`,e}var jt={};function Mt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Nt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=Nt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=Nt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Pt(...e){let t=e.join(` `);t in jt||(jt[t]=!0,I(...e))}function Ft(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var It={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},Lt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),zt=1234567,Bt=Math.PI/180,Vt=180/Math.PI;function Ht(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Rt[e&255]+Rt[e>>8&255]+Rt[e>>16&255]+Rt[e>>24&255]+`-`+Rt[t&255]+Rt[t>>8&255]+`-`+Rt[t>>16&15|64]+Rt[t>>24&255]+`-`+Rt[n&63|128]+Rt[n>>8&255]+`-`+Rt[n>>16&255]+Rt[n>>24&255]+Rt[r&255]+Rt[r>>8&255]+Rt[r>>16&255]+Rt[r>>24&255]).toLowerCase()}function Ut(e,t,n){return Math.max(t,Math.min(n,e))}function Wt(e,t){return(e%t+t)%t}function Gt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Kt(e,t,n){return e===t?0:(n-e)/(t-e)}function qt(e,t,n){return(1-n)*e+n*t}function Jt(e,t,n,r){return qt(e,t,1-Math.exp(-n*r))}function Yt(e,t=1){return t-Math.abs(Wt(e,t*2)-t)}function Xt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Zt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Qt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function $t(e,t){return e+Math.random()*(t-e)}function en(e){return e*(.5-Math.random())}function tn(e){e!==void 0&&(zt=e);let t=zt+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nn(e){return e*Bt}function rn(e){return e*Vt}function an(e){return!(e&e-1)&&e!==0}function on(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function sn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function cn(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function ln(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function un(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var dn={DEG2RAD:Bt,RAD2DEG:Vt,generateUUID:Ht,clamp:Ut,euclideanModulo:Wt,mapLinear:Gt,inverseLerp:Kt,lerp:qt,damp:Jt,pingpong:Yt,smoothstep:Xt,smootherstep:Zt,randInt:Qt,randFloat:$t,randFloatSpread:en,seededRandom:tn,degToRad:nn,radToDeg:rn,isPowerOfTwo:an,ceilPowerOfTwo:on,floorPowerOfTwo:sn,setQuaternionFromProperEuler:cn,normalize:un,denormalize:ln},R=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pn.copy(this).projectOnVector(e),this.sub(pn)}reflect(e){return this.sub(pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pn=new z,mn=new fn,B=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Pt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return Pt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return Pt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new B,gn=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vn(){let e={enabled:!0,workingColorSpace:yt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Pt(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Pt(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yt]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),e}var yn=vn();function bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sn,Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=kt(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=kt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bn(t[e]/255)*255):t[e]=bn(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=Ht(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(En(r[t].image)):e.push(En(r[t]))}else e=En(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function En(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var Dn=0,On=new z,kn=class e extends Lt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=j,i=j,a=ae,o=se,s=Ce,c=ce,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dn++}),this.uuid=Ht(),this.name=``,this.source=new Tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(On).x}get height(){return this.source.getSize(On).y}get depth(){return this.source.getSize(On).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){I(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case te:e.x-=Math.floor(e.x);break;case j:e.x=e.x<0?0:1;break;case ne:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case te:e.y-=Math.floor(e.y);break;case j:e.y=e.y<0?0:1;break;case ne:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null,kn.DEFAULT_MAPPING=300,kn.DEFAULT_ANISOTROPY=1;var An=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jn=class extends Lt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ae,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new An(0,0,e,t),this.scissorTest=!1,this.viewport=new An(0,0,e,t),this.textures=[];let r=new kn({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ae,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mn=class extends jn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nn=class extends kn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=M,this.minFilter=M,this.wrapR=j,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pn=class extends kn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=M,this.minFilter=M,this.wrapR=j,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},V=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Fn.setFromMatrixColumn(e,0).length(),i=1/Fn.setFromMatrixColumn(e,1).length(),a=1/Fn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ln,e,Rn)}lookAt(e,t,n){let r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),zn.crossVectors(n,Vn),zn.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),zn.crossVectors(n,Vn)),zn.normalize(),Bn.crossVectors(Vn,zn),r[0]=zn.x,r[4]=Bn.x,r[8]=Vn.x,r[1]=zn.y,r[5]=Bn.y,r[9]=Vn.y,r[2]=zn.z,r[6]=Bn.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],ne=r[7],M=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*ne,i[8]=a*C+o*D+s*ee+c*M,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*ne,i[9]=l*C+u*D+d*ee+f*M,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*ne,i[10]=p*C+m*D+h*ee+g*M,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*ne,i[11]=_*C+v*D+y*ee+b*M,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Fn.set(r[0],r[1],r[2]).length(),o=Fn.set(r[4],r[5],r[6]).length(),s=Fn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),In.copy(this);let c=1/a,l=1/o,u=1/s;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=l,In.elements[5]*=l,In.elements[6]*=l,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,t.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Et,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Et,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fn=new z,In=new V,Ln=new z(0,0,0),Rn=new z(1,1,1),zn=new z,Bn=new z,Vn=new z,Hn=new V,Un=new fn,Wn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ut(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ut(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Un.setFromEuler(this),this.setFromQuaternion(Un,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER=`XYZ`;var Gn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},Kn=0,qn=new z,Jn=new fn,Yn=new V,Xn=new z,Zn=new z,Qn=new z,$n=new fn,er=new z(1,0,0),tr=new z(0,1,0),nr=new z(0,0,1),rr={type:`added`},ir={type:`removed`},ar={type:`childadded`,child:null},or={type:`childremoved`,child:null},sr=class e extends Lt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kn++}),this.uuid=Ht(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new Wn,r=new fn,i=new z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new B}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jn.setFromAxisAngle(e,t),this.quaternion.multiply(Jn),this}rotateOnWorldAxis(e,t){return Jn.setFromAxisAngle(e,t),this.quaternion.premultiply(Jn),this}rotateX(e){return this.rotateOnAxis(er,e)}rotateY(e){return this.rotateOnAxis(tr,e)}rotateZ(e){return this.rotateOnAxis(nr,e)}translateOnAxis(e,t){return qn.copy(e).applyQuaternion(this.quaternion),this.position.add(qn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(er,e)}translateY(e){return this.translateOnAxis(tr,e)}translateZ(e){return this.translateOnAxis(nr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xn.copy(e):Xn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Zn,Xn,this.up):Yn.lookAt(Xn,Zn,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),Jn.setFromRotationMatrix(Yn),this.quaternion.premultiply(Jn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rr),ar.child=e,this.dispatchEvent(ar),ar.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ir),or.child=e,this.dispatchEvent(or),or.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rr),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,e,Qn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,$n,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};sr.DEFAULT_UP=new z(0,1,0),sr.DEFAULT_MATRIX_AUTO_UPDATE=!0,sr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cr=class extends sr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},lr={type:`move`},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},pr={h:0,s:0,l:0};function mr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yn.workingColorSpace){if(e=Wt(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mr(i,r,e+1/3),this.g=mr(i,r,e),this.b=mr(i,r,e-1/3)}return yn.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=dr[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return yn.workingToColorSpace(hr.copy(this),e),Math.round(Ut(hr.r*255,0,255))*65536+Math.round(Ut(hr.g*255,0,255))*256+Math.round(Ut(hr.b*255,0,255))}getHexString(e=vt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.workingToColorSpace(hr.copy(this),t);let n=hr.r,r=hr.g,i=hr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yn.workingColorSpace){return yn.workingToColorSpace(hr.copy(this),t),e.r=hr.r,e.g=hr.g,e.b=hr.b,e}getStyle(e=vt){yn.workingToColorSpace(hr.copy(this),e);let t=hr.r,n=hr.g,r=hr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+t,fr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fr),e.getHSL(pr);let n=qt(fr.h,pr.h,t),r=qt(fr.s,pr.s,t),i=qt(fr.l,pr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hr=new H;H.NAMES=dr;var gr=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_r=class extends sr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},vr=new z,yr=new z,br=new z,xr=new z,Sr=new z,Cr=new z,wr=new z,Tr=new z,Er=new z,Dr=new z,Or=new An,kr=new An,Ar=new An,jr=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vr.subVectors(e,t),r.cross(vr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vr.subVectors(r,t),yr.subVectors(n,t),br.subVectors(e,t);let a=vr.dot(vr),o=vr.dot(yr),s=vr.dot(br),c=yr.dot(yr),l=yr.dot(br),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xr)!==null&&xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xr.x),s.addScaledVector(a,xr.y),s.addScaledVector(o,xr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Or.setScalar(0),kr.setScalar(0),Ar.setScalar(0),Or.fromBufferAttribute(e,t),kr.fromBufferAttribute(e,n),Ar.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Or,i.x),a.addScaledVector(kr,i.y),a.addScaledVector(Ar,i.z),a}static isFrontFacing(e,t,n,r){return vr.subVectors(n,t),yr.subVectors(e,t),vr.cross(yr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vr.subVectors(this.c,this.b),yr.subVectors(this.a,this.b),vr.cross(yr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Sr.subVectors(r,n),Cr.subVectors(i,n),Tr.subVectors(e,n);let s=Sr.dot(Tr),c=Cr.dot(Tr);if(s<=0&&c<=0)return t.copy(n);Er.subVectors(e,r);let l=Sr.dot(Er),u=Cr.dot(Er);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Sr,a);Dr.subVectors(e,i);let f=Sr.dot(Dr),p=Cr.dot(Dr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Cr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Sr,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mr=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Pr):Pr.fromBufferAttribute(r,t),Pr.applyMatrix4(e.matrixWorld),this.expandByPoint(Pr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pr),Pr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Ur.subVectors(this.max,Hr),Ir.subVectors(e.a,Hr),Lr.subVectors(e.b,Hr),Rr.subVectors(e.c,Hr),zr.subVectors(Lr,Ir),Br.subVectors(Rr,Lr),Vr.subVectors(Ir,Rr);let t=[0,-zr.z,zr.y,0,-Br.z,Br.y,0,-Vr.z,Vr.y,zr.z,0,-zr.x,Br.z,0,-Br.x,Vr.z,0,-Vr.x,-zr.y,zr.x,0,-Br.y,Br.x,0,-Vr.y,Vr.x,0];return!Kr(t,Ir,Lr,Rr,Ur)||(t=[1,0,0,0,1,0,0,0,1],!Kr(t,Ir,Lr,Rr,Ur))?!1:(Wr.crossVectors(zr,Br),t=[Wr.x,Wr.y,Wr.z],Kr(t,Ir,Lr,Rr,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nr=[new z,new z,new z,new z,new z,new z,new z,new z],Pr=new z,Fr=new Mr,Ir=new z,Lr=new z,Rr=new z,zr=new z,Br=new z,Vr=new z,Hr=new z,Ur=new z,Wr=new z,Gr=new z;function Kr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Gr.fromArray(e,a);let o=i.x*Math.abs(Gr.x)+i.y*Math.abs(Gr.y)+i.z*Math.abs(Gr.z),s=t.dot(Gr),c=n.dot(Gr),l=r.dot(Gr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var qr=new z,Jr=new R,Yr=0,Xr=class extends Lt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ct,this.updateRanges=[],this.gpuType=me,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix4(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyNormalMatrix(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.transformDirection(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=un(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),r=un(r,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},Zr=class extends Xr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Qr=class extends Xr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},U=class extends Xr{constructor(e,t,n){super(new Float32Array(e),t,n)}},$r=new Mr,ei=new z,ti=new z,ni=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?$r.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ei.subVectors(e,this.center);let t=ei.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ei,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ti.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ei.copy(e.center).add(ti)),this.expandByPoint(ei.copy(e.center).sub(ti))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=0,ii=new V,ai=new sr,oi=new z,si=new Mr,ci=new Mr,li=new z,ui=class e extends Lt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ri++}),this.uuid=Ht(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Dt(e)?Qr:Zr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return ai.lookAt(e),ai.updateMatrix(),this.applyMatrix4(ai.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new U(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];si.setFromBufferAttribute(n),this.morphTargetsRelative?(li.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(li),li.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(li)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ci.setFromBufferAttribute(n),this.morphTargetsRelative?(li.addVectors(si.min,ci.min),si.expandByPoint(li),li.addVectors(si.max,ci.max),si.expandByPoint(li)):(si.expandByPoint(ci.min),si.expandByPoint(ci.max))}si.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)li.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(li));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)li.fromBufferAttribute(a,t),o&&(oi.fromBufferAttribute(e,t),li.add(oi)),r=Math.max(r,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Xr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let c=new z,l=new z,u=new z,d=new R,f=new R,p=new R,m=new z,h=new z;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new z,y=new z,b=new z,x=new z;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Xr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Xr(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},di=0,fi=class extends Lt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=Ht(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){I(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},pi=new z,mi=new z,hi=class extends sr{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i;for(i=0;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){pi.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(pi);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){pi.setFromMatrixPosition(e.matrixWorld),mi.setFromMatrixPosition(this.matrixWorld);let n=pi.distanceTo(mi)/e.zoom;t[0].object.visible=!0;let r,i;for(r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},gi=new z,_i=new z,vi=new z,yi=new z,bi=new z,xi=new z,Si=new z,Ci=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_i.copy(e).add(t).multiplyScalar(.5),vi.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(_i);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vi),o=yi.dot(this.direction),s=-yi.dot(vi),c=yi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_i).addScaledVector(vi,d),f}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),r=gi.dot(gi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,r,i){bi.subVectors(t,e),xi.subVectors(n,e),Si.crossVectors(bi,xi);let a=this.direction.dot(Si),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,e);let s=o*this.direction.dot(xi.crossVectors(yi,xi));if(s<0)return null;let c=o*this.direction.dot(bi.cross(yi));if(c<0||s+c>a)return null;let l=-o*yi.dot(Si);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ti=new V,Ei=new Ci,Di=new ni,Oi=new z,ki=new z,Ai=new z,ji=new z,Mi=new z,Ni=new z,Pi=new z,Fi=new z,W=class extends sr{constructor(e=new ui,t=new wi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ni.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Mi.fromBufferAttribute(s,e),a?Ni.addScaledVector(Mi,r):Ni.addScaledVector(Mi.sub(t),r))}t.add(Ni)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Di.copy(n.boundingSphere),Di.applyMatrix4(i),Ei.copy(e.ray).recast(e.near),!(Di.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Di,Oi)===null||Ei.origin.distanceToSquared(Oi)>(e.far-e.near)**2))&&(Ti.copy(i).invert(),Ei.copy(e.ray).applyMatrix4(Ti),(n.boundingBox===null||Ei.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Li(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Li(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Li(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Li(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ii(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Fi.copy(s),Fi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Fi);return l<n.near||l>n.far?null:{distance:l,point:Fi.clone(),object:e}}function Li(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ki),e.getVertexPosition(c,Ai),e.getVertexPosition(l,ji);let u=Ii(e,t,n,r,ki,Ai,ji,Pi);if(u){let e=new z;jr.getBarycoord(Pi,ki,Ai,ji,e),i&&(u.uv=jr.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=jr.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=jr.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};jr.getNormal(ki,Ai,ji,t.normal),u.face=t,u.barycoord=e}return u}var Ri=new An,zi=new An,Bi=new An,Vi=new An,Hi=new V,Ui=new z,Wi=new ni,Gi=new V,Ki=new Ci,qi=class extends W{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ee,this.bindMatrix=new V,this.bindMatrixInverse=new V,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ui),this.boundingBox.expandByPoint(Ui)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ui),this.boundingSphere.expandByPoint(Ui)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wi.copy(this.boundingSphere),Wi.applyMatrix4(r),e.ray.intersectsSphere(Wi)!==!1&&(Gi.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(Gi),(this.boundingBox===null||Ki.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ki)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new An,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():I(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;zi.fromBufferAttribute(r.attributes.skinIndex,e),Bi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ri.copy(t),t.set(0,0,0,0)):(Ri.set(...t,1),t.set(0,0,0)),Ri.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Bi.getComponent(e);if(r!==0){let i=zi.getComponent(e);Hi.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Vi.copy(Ri).applyMatrix4(Hi),r)}}return t.isVector4&&(t.w=Ri.w),t.applyMatrix4(this.bindMatrixInverse)}},Ji=class extends sr{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Yi=class extends kn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=M,l=M,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xi=new V,Zi=new V,Qi=class e{constructor(e=[],t=[]){this.uuid=Ht(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){I(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new V)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new V;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Zi;Xi.multiplyMatrices(i,t[r]),Xi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Yi(t,e,e,Ce,me);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(I(`Skeleton: No bone found with UUID:`,r),i=new Ji),this.bones.push(i),this.boneInverses.push(new V().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},$i=class extends Xr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new V,ta=new V,na=[],ra=new Mr,ia=new V,aa=new W,oa=new ni,sa=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ia)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),ra.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(ra)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),oa.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),e.ray.intersectsSphere(oa)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ea),ta.multiplyMatrices(n,ea),aa.matrixWorld=ta,aa.raycast(e,na);for(let e=0,n=na.length;e<n;e++){let n=na[e];n.instanceId=i,n.object=this,t.push(n)}na.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(r*this.count),r,this.count,Ee,me));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ca=new z,la=new z,ua=new B,da=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ca.subVectors(n,t).cross(la.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ca),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ua.getNormalMatrix(e),r=this.coplanarPoint(ca).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fa=new ni,pa=new R(.5,.5),ma=new z,ha=class{constructor(e=new da,t=new da,n=new da,r=new da,i=new da,a=new da){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Et,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fa)}intersectsSprite(e){return fa.center.set(0,0,0),fa.radius=.7071067811865476+pa.distanceTo(e.center),fa.applyMatrix4(e.matrixWorld),this.intersectsSphere(fa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ma.x=r.normal.x>0?e.max.x:e.min.x,ma.y=r.normal.y>0?e.max.y:e.min.y,ma.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ga=class extends kn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_a=class extends kn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},va=class extends kn{constructor(e,t,n=pe,r,i,a,o=M,s=M,c,l=we,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ya=class extends va{constructor(e,t=pe,n=301,r,i,a=M,o=M,s,c=we){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ba=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xa=class e extends ui{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sa=class e extends ui{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new U(o,3)),this.setAttribute(`normal`,new U(s,3)),this.setAttribute(`uv`,new U(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ca=class e extends ui{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new U(a,3)),this.setAttribute(`normal`,new U(o,3)),this.setAttribute(`uv`,new U(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wa=class e extends ui{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new U(u,3)),this.setAttribute(`normal`,new U(d,3)),this.setAttribute(`uv`,new U(f,2));function _(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ta=class e extends wa{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class e extends ui{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new U(i,3)),this.setAttribute(`normal`,new U(i.slice(),3)),this.setAttribute(`uv`,new U(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Da=class e extends Ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Oa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new V;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Ut(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Ut(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ka=class extends Oa{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Aa=class extends ka{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ja(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ma=new z,Na=new z,Pa=new ja,Fa=new ja,Ia=new ja,La=class extends Oa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Na.subVectors(r[0],r[1]).add(r[0]),c=Na);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ma.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ma),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Pa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Fa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ia.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Pa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Fa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ia.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Pa.calc(s),Fa.calc(s),Ia.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ra(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function za(e,t){let n=1-e;return n*n*t}function Ba(e,t){return 2*(1-e)*e*t}function Va(e,t){return e*e*t}function Ha(e,t,n,r){return za(e,t)+Ba(e,n)+Va(e,r)}function Ua(e,t){let n=1-e;return n*n*n*t}function Wa(e,t){let n=1-e;return 3*n*n*e*t}function Ga(e,t){return 3*(1-e)*e*e*t}function Ka(e,t){return e*e*e*t}function qa(e,t,n,r,i){return Ua(e,t)+Wa(e,n)+Ga(e,r)+Ka(e,i)}var Ja=class extends Oa{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(qa(e,r.x,i.x,a.x,o.x),qa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends Oa{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(qa(e,r.x,i.x,a.x,o.x),qa(e,r.y,i.y,a.y,o.y),qa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Oa{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Oa{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Oa{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ha(e,r.x,i.x,a.x),Ha(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Oa{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ha(e,r.x,i.x,a.x),Ha(e,r.y,i.y,a.y),Ha(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Oa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ra(o,s.x,c.x,l.x,u.x),Ra(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},to=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:La,CubicBezierCurve:Ja,CubicBezierCurve3:Ya,EllipseCurve:ka,LineCurve:Xa,LineCurve3:Za,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:$a,SplineCurve:eo}),no=class extends Oa{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new to[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new to[n.type]().fromJSON(n))}return this}},ro=class extends no{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xa(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Qa(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ja(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new eo([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ka(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},io=class extends ro{constructor(e){super(e),this.uuid=Ht(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ro().fromJSON(n))}return this}};function ao(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=oo(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=mo(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return co(a,o,n,s,c,l,0),o}function oo(e,t,n,r,i){let a;if(i===Ro(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Fo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Fo(i/r|0,e[i],e[i+1],a);return a&&Do(a,a.next)&&(Io(a),a=a.next),a}function so(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Do(n,n.next)||Eo(n.prev,n,n.next)===0)){if(Io(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function co(e,t,n,r,i,a,o){if(!e)return;!o&&a&&yo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?uo(e,r,i,a):lo(e)){t.push(c.i,e.i,l.i),Io(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=fo(so(e),t),co(e,t,n,r,i,a,2)):o===2&&po(e,t,n,r,i,a):co(so(e),t,n,r,i,a,1);break}}}function lo(e){let t=e.prev,n=e,r=e.next;if(Eo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&wo(i,s,a,c,o,l,m.x,m.y)&&Eo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function uo(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Eo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=xo(p,m,t,n,r),v=xo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&wo(s,u,c,d,l,f,y.x,y.y)&&Eo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&wo(s,u,c,d,l,f,b.x,b.y)&&Eo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&wo(s,u,c,d,l,f,y.x,y.y)&&Eo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&wo(s,u,c,d,l,f,b.x,b.y)&&Eo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function fo(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Do(r,i)&&Oo(r,n,n.next,i)&&Mo(r,i)&&Mo(i,r)&&(t.push(r.i,n.i,i.i),Io(n),Io(n.next),n=e=i),n=n.next}while(n!==e);return so(n)}function po(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&To(o,e)){let s=Po(o,e);o=so(o,o.next),s=so(s,s.next),co(o,t,n,r,i,a,0),co(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function mo(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=oo(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(So(o))}i.sort(ho);for(let e=0;e<i.length;e++)n=go(i[e],n);return n}function ho(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function go(e,t){let n=_o(e,t);if(!n)return t;let r=Po(n,e);return so(r,r.next),so(n,n.next)}function _o(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Do(e,n))return n;do{if(Do(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Co(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Mo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&vo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function vo(e,t){return Eo(e.prev,e,t.prev)<0&&Eo(t.next,e,e.next)<0}function yo(e,t,n,r){let i=e;do i.z===0&&(i.z=xo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,bo(i)}function bo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function xo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function So(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Co(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function wo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Co(e,t,n,r,i,a,o,s)}function To(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!jo(e,t)&&(Mo(e,t)&&Mo(t,e)&&No(e,t)&&(Eo(e.prev,e,t.prev)||Eo(e,t.prev,t))||Do(e,t)&&Eo(e.prev,e,e.next)>0&&Eo(t.prev,t,t.next)>0)}function Eo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Do(e,t){return e.x===t.x&&e.y===t.y}function Oo(e,t,n,r){let i=Ao(Eo(e,t,n)),a=Ao(Eo(e,t,r)),o=Ao(Eo(n,r,e)),s=Ao(Eo(n,r,t));return!!(i!==a&&o!==s||i===0&&ko(e,n,t)||a===0&&ko(e,r,t)||o===0&&ko(n,e,r)||s===0&&ko(n,t,r))}function ko(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ao(e){return e>0?1:e<0?-1:0}function jo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Oo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Mo(e,t){return Eo(e.prev,e,e.next)<0?Eo(e,t,e.next)>=0&&Eo(e,e.prev,t)>=0:Eo(e,t,e.prev)<0||Eo(e,e.next,t)<0}function No(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Po(e,t){let n=Lo(e.i,e.x,e.y),r=Lo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Fo(e,t,n,r){let i=Lo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Io(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Lo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ro(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var zo=class{static triangulate(e,t,n=2){return ao(e,t,n)}},Bo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Vo(e),Ho(n,e);let a=e.length;t.forEach(Vo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ho(n,t[e]);let o=zo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Vo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ho(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Uo=class e extends ui{constructor(e=new io([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new U(r,3)),this.setAttribute(`uv`,new U(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Wo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new z,b=new z,x=new z}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Bo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Bo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));if(s<=10000000000000001e-36*c*c){e.splice(r,1),n--;continue}t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||L(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],j,ne=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=A(t[e],t[r],t[i]);te.push(j),ne=ne.concat(j)}let M;if(p===0)M=Bo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ce(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);ce(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}M=Bo.triangulateShape(e,t)}let re=M.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ne[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ce(x.x,x.y,x.z)):ce(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ne[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ce(x.x,x.y,x.z)):ce(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ce(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?ce(i.x,i.y+g[s-1].y,g[s-1].x+n):ce(i.x,i.y,c+n)}}}ae(),oe();function ae(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=M[e];le(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=M[e];le(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=M[e];le(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=M[e];le(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function oe(){let e=r.length/3,t=0;se(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];se(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function se(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ue(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ce(e,t,n){a.push(e),a.push(t),a.push(n)}function le(e,t,i){de(e),de(t),de(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);fe(o[0]),fe(o[1]),fe(o[2])}function ue(e,t,i,a){de(e),de(t),de(a),de(t),de(i),de(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);fe(s[0]),fe(s[1]),fe(s[3]),fe(s[1]),fe(s[2]),fe(s[3])}function de(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function fe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Go(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new to[i.type]().fromJSON(i)),new e(r,t.options)}},Wo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}};function Go(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Ko=class e extends Ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},qo=class e extends ui{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ut(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new U(a,3)),this.setAttribute(`uv`,new U(o,2)),this.setAttribute(`normal`,new U(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Jo=class e extends ui{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Yo=class e extends ui{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new U(s,3)),this.setAttribute(`normal`,new U(c,3)),this.setAttribute(`uv`,new U(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xo=class e extends ui{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Zo=class e extends ui{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Qo=class e extends ui{constructor(e=new $a(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new U(u,3)),this.setAttribute(`normal`,new U(d,3)),this.setAttribute(`uv`,new U(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new to[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function $o(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ts(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ts(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function es(e){let t={};for(let n=0;n<e.length;n++){let r=$o(e[n]);for(let e in r)t[e]=r[e]}return t}function ts(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ns(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function rs(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var is={clone:$o,merge:es},as=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,os=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ss=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=as,this.fragmentShader=os,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$o(e.uniforms),this.uniformsGroups=ns(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new An().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new V().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cs=class extends ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ls=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},us=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_t,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ds=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var ps=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ms=class extends ps{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hs=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gs=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_s=class extends ps{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[p]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},vs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ms(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _s(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ut:t=this.InterpolantFactoryMethodDiscrete;break;case dt:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ut;case this.InterpolantFactoryMethodLinear:return dt;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ot(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vs.prototype.ValueTypeName=``,vs.prototype.TimeBufferType=Float32Array,vs.prototype.ValueBufferType=Float32Array,vs.prototype.DefaultInterpolation=dt;var ys=class extends vs{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName=`bool`,ys.prototype.ValueBufferType=Array,ys.prototype.DefaultInterpolation=ut,ys.prototype.InterpolantFactoryMethodLinear=void 0,ys.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}};bs.prototype.ValueTypeName=`color`;var xs=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}};xs.prototype.ValueTypeName=`number`;var Ss=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cs=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ss(this.times,this.values,this.getValueSize(),e)}};Cs.prototype.ValueTypeName=`quaternion`,Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends vs{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName=`string`,ws.prototype.ValueBufferType=Array,ws.prototype.DefaultInterpolation=ut,ws.prototype.InterpolantFactoryMethodLinear=void 0,ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}};Ts.prototype.ValueTypeName=`vector`;var Es=class extends sr{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ds=class extends Es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(sr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Os=new V,ks=new z,As=new z,js=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=ce,this.map=null,this.mapPass=null,this.matrix=new V,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new An(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ks.setFromMatrixPosition(e.matrixWorld),t.position.copy(ks),As.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(As),t.updateMatrixWorld(),Os.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Os,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Os)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ms=new z,Ns=new fn,Ps=new z,Fs=class extends sr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=Et,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ms,Ns,Ps),Ps.x===1&&Ps.y===1&&Ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ms,Ns,Ps.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ms,Ns,Ps),Ps.x===1&&Ps.y===1&&Ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ms,Ns,Ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Is=new z,Ls=new R,Rs=new R,zs=class extends Fs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vt*2*Math.atan(Math.tan(Bt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Ls,Rs),t.subVectors(Rs,Ls)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bs=class extends js{constructor(){super(new zs(90,1,.5,500)),this.isPointLightShadow=!0}},Vs=class extends Es{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Bs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends Fs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Us=class extends js{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(sr.DEFAULT_UP),this.updateMatrix(),this.target=new sr,this.shadow=new Us}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Gs=class extends ui{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ks=-90,qs=1,Js=class extends sr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zs(Ks,qs,e,t);r.layers=this.layers,this.add(r);let i=new zs(Ks,qs,e,t);i.layers=this.layers,this.add(i);let a=new zs(Ks,qs,e,t);a.layers=this.layers,this.add(a);let o=new zs(Ks,qs,e,t);o.layers=this.layers,this.add(o);let s=new zs(Ks,qs,e,t);s.layers=this.layers,this.add(s);let c=new zs(Ks,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ys=class extends zs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Xs=`\\[\\]\\.:\\/`,Zs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Qs=`[^\\[\\]\\.:\\/]`,$s=`[^`+Xs.replace(`\\.`,``)+`]`,ec=`((?:WC+[\\/:])*)`.replace(`WC`,Qs),tc=`(WCOD+)?`.replace(`WCOD`,$s),nc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Qs),rc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Qs),ic=RegExp(`^`+ec+tc+nc+rc+`$`),ac=[`material`,`materials`,`bones`,`map`],oc=class{constructor(e,t,n){let r=n||sc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Zs,``)}static parseTrackName(e){let t=ic.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ac.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;L(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sc.Composite=oc,sc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},sc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},sc.prototype.GetterByBindingType=[sc.prototype._getValue_direct,sc.prototype._getValue_array,sc.prototype._getValue_arrayElement,sc.prototype._getValue_toArray],sc.prototype.SetterByBindingTypeAndVersioning=[[sc.prototype._setValue_direct,sc.prototype._setValue_direct_setNeedsUpdate,sc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sc.prototype._setValue_array,sc.prototype._setValue_array_setNeedsUpdate,sc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sc.prototype._setValue_arrayElement,sc.prototype._setValue_arrayElement_setNeedsUpdate,sc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sc.prototype._setValue_fromArray,sc.prototype._setValue_fromArray_setNeedsUpdate,sc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cc=new V,lc=class{constructor(e,t,n=0,r=1/0){this.ray=new Ci(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Gn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return cc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cc),this}intersectObject(e,t=!0,n=[]){return dc(e,this,n,t),n.sort(uc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)dc(e[r],this,n,t);return n.sort(uc),n}};function uc(e,t){return e.distance-t.distance}function dc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)dc(r[e],t,n,!0)}}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function fc(e,t,n,r){let i=pc(r);switch(n){case xe:return e*t;case Ee:return e*t/i.components*i.byteLength;case De:return e*t/i.components*i.byteLength;case Oe:return e*t*2/i.components*i.byteLength;case ke:return e*t*2/i.components*i.byteLength;case Se:return e*t*3/i.components*i.byteLength;case Ce:return e*t*4/i.components*i.byteLength;case Ae:return e*t*4/i.components*i.byteLength;case je:case Me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ne:case Pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case Le:return Math.max(e,16)*Math.max(t,8)/4;case Fe:case Ie:return Math.max(e,8)*Math.max(t,8)/2;case Re:case P:case F:case Be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ze:case Ve:case He:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case We:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ke:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case qe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Je:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ze:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Qe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case $e:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rt:case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function pc(e){switch(e){case ce:case le:return{byteLength:1,components:1};case de:case ue:case he:return{byteLength:2,components:1};case ge:case _e:return{byteLength:2,components:4};case pe:case fe:case me:return{byteLength:4,components:1};case ye:case be:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`185`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`185`);function mc(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
}`},K={common:{diffuse:{value:new H(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new H(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new H(16777215)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},gc={basic:{uniforms:es([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:es([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:es([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:es([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:es([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new H(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:es([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:es([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:es([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:es([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:es([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:es([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:es([K.common,K.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:es([K.lights,K.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};gc.physical={uniforms:es([gc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var _c={r:0,b:0,g:0},vc=new V,yc=new B;yc.set(-1,0,0,0,1,0,0,0,1);function bc(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new W(new xa(1,1,1),new ss({name:`BackgroundCubeMaterial`,uniforms:$o(gc.backgroundCube.uniforms),vertexShader:gc.backgroundCube.vertexShader,fragmentShader:gc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yc),l.material.toneMapped=yn.getTransfer(i.colorSpace)!==xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new Jo(2,2),new ss({name:`BackgroundMaterial`,uniforms:$o(gc.background.uniforms),vertexShader:gc.background.vertexShader,fragmentShader:gc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yn.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(_c,rs(e)),n.buffers.color.setClear(_c.r,_c.g,_c.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function xc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Sc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Cc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(I(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function wc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new da,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Tc=4,Ec=[.125,.215,.35,.446,.526,.582],Dc=20,Oc=256,kc=new Hs,Ac=new H,jc=null,Mc=0,Nc=0,Pc=!1,Fc=new z,Ic=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Fc}=i;jc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(jc,Mc,Nc),this._renderer.xr.enabled=Pc,e.scissorTest=!1,zc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ae,minFilter:ae,generateMipmaps:!1,type:he,format:Ce,colorSpace:yt,depthBuffer:!1},r=Rc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Lc(r)),this._blurMaterial=Vc(r,e,t),this._ggxMaterial=Bc(r,e,t)}return r}_compileMaterial(e){let t=new W(new ui,e);this._renderer.compile(t,kc)}_sceneToCubeUV(e,t,n,r,i){let a=new zs(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Ac),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new W(new xa,new wi({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Ac),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;zc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;zc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,kc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Tc?n-d+Tc:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,zc(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,kc),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,zc(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,kc)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&L(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Dc;m>Dc&&I(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Dc}`);let h=[],g=0;for(let e=0;e<Dc;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];zc(t,3*v*(r>_-Tc?r-_+Tc:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,kc)}};function Lc(e){let t=[],n=[],r=[],i=e,a=e-Tc+1+Ec.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-Tc?s=Ec[o-e+Tc-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new ui;h.setAttribute(`position`,new Xr(f,3)),h.setAttribute(`uv`,new Xr(p,2)),h.setAttribute(`faceIndex`,new Xr(m,1)),r.push(new W(h,null)),i>Tc&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function Rc(e,t,n){let r=new Mn(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function zc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Bc(e,t,n){return new ss({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Oc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Wc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vc(e,t,n){let r=new Float32Array(Dc),i=new z(0,1,0);return new ss({name:`SphericalGaussianBlur`,defines:{n:Dc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Hc(){return new ss({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Uc(){return new ss({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Wc(){return`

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
	`}var Gc=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ga(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xa(5,5,5),i=new ss({name:`CubemapFromEquirect`,uniforms:$o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ae),new Js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Kc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Gc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ic(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ic(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function qc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Pt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Jc(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Qr:Zr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Yc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Xc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Zc(e,t,n){let r=new WeakMap,i=new An;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Nn(h,p,m,u);g.type=me,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new R(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Qc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var $c={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function el(e,t,n,r,i,a){let o=new Mn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,depthTexture:i?new va(t,n):void 0}),s=new Mn(t,n,{type:he,depthBuffer:!1,stencilBuffer:!1}),c=new ui;c.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute(`uv`,new U([0,2,0,0,2,0],2));let l=new cs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new W(c,l),d=new Hs(-1,1,1,-1,0,1),f=null,p=null,m=!1,h,g=null,_=[],v=!1;this.setSize=function(e,t){o.setSize(e,t),s.setSize(e,t);for(let n=0;n<_.length;n++){let r=_[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){_=e,v=_.length>0&&_[0].isRenderPass===!0;let t=o.width,n=o.height;for(let e=0;e<_.length;e++){let r=_[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(m||e.toneMapping===0&&_.length===0)return!1;if(g=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(o),h=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=h,m=!0;let n=o,r=s;for(let i=0;i<_.length;i++){let a=_[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(f!==e.outputColorSpace||p!==e.toneMapping){f=e.outputColorSpace,p=e.toneMapping,l.defines={},yn.getTransfer(f)===`srgb`&&(l.defines.SRGB_TRANSFER=``);let t=$c[p];t&&(l.defines[t]=``),l.needsUpdate=!0}l.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(g),e.render(u,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}var tl=new kn,nl=new va(1,1),rl=new Nn,il=new Pn,al=new ga,ol=[],sl=[],cl=new Float32Array(16),ll=new Float32Array(9),ul=new Float32Array(4);function dl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ol[i];if(a===void 0&&(a=new Float32Array(i),ol[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ml(e,t){let n=sl[t];n===void 0&&(n=new Int32Array(t),sl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fl(n,t))return;e.uniform2fv(this.addr,t),pl(n,t)}}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fl(n,t))return;e.uniform3fv(this.addr,t),pl(n,t)}}function vl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fl(n,t))return;e.uniform4fv(this.addr,t),pl(n,t)}}function yl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pl(n,t)}else{if(fl(n,r))return;ul.set(r),e.uniformMatrix2fv(this.addr,!1,ul),pl(n,r)}}function bl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pl(n,t)}else{if(fl(n,r))return;ll.set(r),e.uniformMatrix3fv(this.addr,!1,ll),pl(n,r)}}function xl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pl(n,t)}else{if(fl(n,r))return;cl.set(r),e.uniformMatrix4fv(this.addr,!1,cl),pl(n,r)}}function Sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fl(n,t))return;e.uniform2iv(this.addr,t),pl(n,t)}}function wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fl(n,t))return;e.uniform3iv(this.addr,t),pl(n,t)}}function Tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fl(n,t))return;e.uniform4iv(this.addr,t),pl(n,t)}}function El(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fl(n,t))return;e.uniform2uiv(this.addr,t),pl(n,t)}}function Ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fl(n,t))return;e.uniform3uiv(this.addr,t),pl(n,t)}}function kl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fl(n,t))return;e.uniform4uiv(this.addr,t),pl(n,t)}}function Al(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(nl.compareFunction=n.isReversedDepthBuffer()?518:515,a=nl):a=tl,n.setTexture2D(t||a,i)}function jl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||il,i)}function Ml(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||al,i)}function Nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rl,i)}function Pl(e){switch(e){case 5126:return hl;case 35664:return gl;case 35665:return _l;case 35666:return vl;case 35674:return yl;case 35675:return bl;case 35676:return xl;case 5124:case 35670:return Sl;case 35667:case 35671:return Cl;case 35668:case 35672:return wl;case 35669:case 35673:return Tl;case 5125:return El;case 36294:return Dl;case 36295:return Ol;case 36296:return kl;case 35678:case 36198:case 36298:case 36306:case 35682:return Al;case 35679:case 36299:case 36307:return jl;case 35680:case 36300:case 36308:case 36293:return Ml;case 36289:case 36303:case 36311:case 36292:return Nl}}function Fl(e,t){e.uniform1fv(this.addr,t)}function Il(e,t){let n=dl(t,this.size,2);e.uniform2fv(this.addr,n)}function Ll(e,t){let n=dl(t,this.size,3);e.uniform3fv(this.addr,n)}function Rl(e,t){let n=dl(t,this.size,4);e.uniform4fv(this.addr,n)}function zl(e,t){let n=dl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Bl(e,t){let n=dl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Vl(e,t){let n=dl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Hl(e,t){e.uniform1iv(this.addr,t)}function Ul(e,t){e.uniform2iv(this.addr,t)}function Wl(e,t){e.uniform3iv(this.addr,t)}function Gl(e,t){e.uniform4iv(this.addr,t)}function Kl(e,t){e.uniform1uiv(this.addr,t)}function ql(e,t){e.uniform2uiv(this.addr,t)}function Jl(e,t){e.uniform3uiv(this.addr,t)}function Yl(e,t){e.uniform4uiv(this.addr,t)}function Xl(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?nl:tl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Zl(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||il,a[e])}function Ql(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||al,a[e])}function $l(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rl,a[e])}function eu(e){switch(e){case 5126:return Fl;case 35664:return Il;case 35665:return Ll;case 35666:return Rl;case 35674:return zl;case 35675:return Bl;case 35676:return Vl;case 5124:case 35670:return Hl;case 35667:case 35671:return Ul;case 35668:case 35672:return Wl;case 35669:case 35673:return Gl;case 5125:return Kl;case 36294:return ql;case 36295:return Jl;case 36296:return Yl;case 35678:case 36198:case 36298:case 36306:case 35682:return Xl;case 35679:case 36299:case 36307:return Zl;case 35680:case 36300:case 36308:case 36293:return Ql;case 36289:case 36303:case 36311:case 36292:return $l}}var tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pl(t.type)}},nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eu(t.type)}},ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function au(e,t){e.seq.push(t),e.map[t.id]=t}function ou(e,t,n){let r=e.name,i=r.length;for(iu.lastIndex=0;;){let a=iu.exec(r),o=iu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){au(n,l===void 0?new tu(s,e,t):new nu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ru(s),au(n,e)),n=e}}}var su=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ou(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function cu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var lu=37297,uu=0;function du(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var fu=new B;function pu(e){yn._getMatrix(fu,yn.workingColorSpace,e);let t=`mat3( ${fu.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(e)){case bt:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function mu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+du(e.getShaderSource(t),r)}return i}function hu(e,t){let n=pu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var gu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function _u(e,t){let n=gu[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var vu=new z;function yu(){return yn.getLuminanceCoefficients(vu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${vu.x.toFixed(4)}, ${vu.y.toFixed(4)}, ${vu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function bu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Cu).join(`
`)}function xu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Su(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Cu(e){return e!==``}function wu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Eu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(e){return e.replace(Eu,ku)}var Ou=new Map;function ku(e,t){let n=G[t];if(n===void 0){let e=Ou.get(t);if(e!==void 0)n=G[e],I(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Du(n)}var Au=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(e){return e.replace(Au,Mu)}function Mu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Nu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Pu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Fu(e){return Pu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Iu={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Lu(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Iu[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Ru={302:`ENVMAP_MODE_REFRACTION`};function zu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ru[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Bu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Vu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Bu[e.combine]||`ENVMAP_BLENDING_NONE`}function Hu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Uu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Fu(n),l=Lu(n),u=zu(n),d=Vu(n),f=Hu(n),p=bu(n),m=xu(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Cu).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Cu).join(`
`),_.length>0&&(_+=`
`)):(g=[Nu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Cu).join(`
`),_=[Nu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:_u(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,hu(`linearToOutputTexel`,n.outputColorSpace),yu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Cu).join(`
`)),o=Du(o),o=wu(o,n),o=Tu(o,n),s=Du(s),s=wu(s,n),s=Tu(s,n),o=ju(o),s=ju(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=cu(i,i.VERTEX_SHADER,y),S=cu(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=mu(i,x,`vertex`),n=mu(i,S,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new su(i,h),T=Su(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,lu)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=uu++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Wu=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ku(e),t.set(e,n)),n}},Ku=class{constructor(e){this.id=Wu++,this.code=e,this.usedTimes=0}};function qu(e){return e===1030||e===37490||e===36285}function Ju(e,t,n,r,i,a){let o=new Gn,s=new Gu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=gc[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=h.isInstancedMesh===!0,ne=h.isBatchedMesh===!0,M=!!i.map,re=!!i.matcap,ie=!!x,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.dispersion>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=pe&&!!i.anisotropyMap,be=me&&!!i.clearcoatMap,xe=me&&!!i.clearcoatNormalMap,Se=me&&!!i.clearcoatRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,Ee=_e&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=ve&&!!i.transmissionMap,je=ve&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,Pe=i.alphaTest>0,Fe=!!i.alphaHash,N=!!i.extensions,Ie=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Le={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ne,batchingColor:ne&&h._colorsTexture!==null,instancing:j,instancingColor:j&&h.instanceColor!==null,instancingMorph:j&&h.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:yn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&qu(i.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:ye,clearcoat:me,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,dispersion:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:ve,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Pe,alphaHash:Fe,combine:i.combine,mapUv:M&&m(i.map.channel),aoMapUv:ae&&m(i.aoMap.channel),lightMapUv:oe&&m(i.lightMap.channel),bumpMapUv:se&&m(i.bumpMap.channel),normalMapUv:ce&&m(i.normalMap.channel),displacementMapUv:le&&m(i.displacementMap.channel),emissiveMapUv:ue&&m(i.emissiveMap.channel),metalnessMapUv:de&&m(i.metalnessMap.channel),roughnessMapUv:fe&&m(i.roughnessMap.channel),anisotropyMapUv:ye&&m(i.anisotropyMap.channel),clearcoatMapUv:be&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(i.sheenRoughnessMap.channel),specularMapUv:De&&m(i.specularMap.channel),specularColorMapUv:Oe&&m(i.specularColorMap.channel),specularIntensityMapUv:ke&&m(i.specularIntensityMap.channel),transmissionMapUv:Ae&&m(i.transmissionMap.channel),thicknessMapUv:je&&m(i.thicknessMap.channel),alphaMapUv:Ne&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(M||Ne),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&yn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&yn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:N&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(N&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=gc[t];n=is.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Uu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Yu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Xu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Zu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t,a){n.length>1&&n.sort(e||Xu),r.length>1&&r.sort(t||Zu),i.length>1&&i.sort(t||Zu),a&&(n.reverse(),r.reverse(),i.reverse())}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function $u(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Qu,e.set(t,[i])):n>=r.length?(i=new Qu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ed(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new z,color:new H};break;case`SpotLight`:n={position:new z,direction:new z,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function td(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var nd=0;function rd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function id(e){let t=new ed,n=td(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new V,o=new V;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(rd);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=nd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function ad(e){let t=new id(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function od(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ad(e),t.set(n,[a])):r>=i.length?(a=new ad(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var sd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cd=`uniform sampler2D shadow_pass;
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
}`,ld=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ud=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],dd=new V,fd=new z,pd=new z;function md(e,t,n){let r=new ha,i=new R,a=new R,o=new An,s=new us,c=new ds,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:sd,fragmentShader:cd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ui;m.setAttribute(`position`,new Xr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Mn(i.x,i.y,{format:Oe,type:he,minFilter:ae,magFilter:ae,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new va(i.x,i.y,me),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=we,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=M,d.map.depthTexture.magFilter=M}else l.isPointLight?(d.map=new Gc(i.x),d.map.depthTexture=new ya(i.x,pe)):(d.map=new Mn(i.x,i.y),d.map.depthTexture=new va(i.x,i.y,pe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=we,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ae,d.map.depthTexture.magFilter=ae):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=M,d.map.depthTexture.magFilter=M);d.camera.updateProjectionMatrix()}let g=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<g;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fd.setFromMatrixPosition(l.matrixWorld),e.position.copy(fd),pd.copy(e.position),pd.add(ld[t]),e.up.copy(ud[t]),e.lookAt(pd),e.updateMatrixWorld(),n.makeTranslation(-fd.x,-fd.y,-fd.z),dd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(dd,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Mn(i.x,i.y,{format:Oe,type:he})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hd(e,t){function n(){let t=!1,n=new An,r=null,i=new An(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?de(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=It[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?de(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ne=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),j=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(M)[1]),j=ne>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new An().fromArray(ae),ce=new An().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),de(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),de(e.CULL_FACE),ve(0);function de(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(fe(e.BLEND),g=!1);return}if(g===!1&&(de(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ye(t,n){t.side===2?fe(e.CULL_FACE):de(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function xe(t){t===0?fe(e.CULL_FACE):(de(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function Se(t){t!==k&&(j&&e.lineWidth(t),k=t)}function Ce(t,n,r){t?(de(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function we(t){t?de(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+te-1),re!==t&&(e.activeTexture(t),re=t)}function Ee(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+te-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function De(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function ke(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function je(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Pe(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Fe(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function N(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ie(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Le(t){return d[t]===void 0?e.getParameter(t):d[t]}function Re(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function P(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function ze(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function F(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Be(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:de,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:ke,texImage2D:N,texImage3D:Ie,pixelStorei:Re,getParameter:Le,updateUBOMapping:F,uniformBlockBinding:Be,texStorage2D:Pe,texStorage3D:Fe,texSubImage2D:Ae,texSubImage3D:je,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:P,viewport:ze,reset:Ve}}function gd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new R,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):kt(`canvas`)}function g(e,t,n){let r=1,i=Le(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bt:yn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),D(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&E(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function E(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function D(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let O=0;function k(){O=0}function A(){return O}function ee(e){O=e}function ce(){let e=O;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),O+=1,e}function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&N(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){xe(a,t,i);return}t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){xe(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){Se(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[te]:e.REPEAT,[j]:e.CLAMP_TO_EDGE,[ne]:e.MIRRORED_REPEAT},he={[M]:e.NEAREST,[re]:e.NEAREST_MIPMAP_NEAREST,[ie]:e.NEAREST_MIPMAP_LINEAR,[ae]:e.LINEAR,[oe]:e.LINEAR_MIPMAP_NEAREST,[se]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=le(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&E(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ve(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=yn.getPrimaries(yn.workingColorSpace),r=o.colorSpace===``?null:yn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=Ie(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);_e(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===Te,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&be(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=fc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data)}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=fc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=Le(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=Le(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,o,s){if(o.image.length!==6)return;let c=ve(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=yn.getPrimaries(yn.workingColorSpace),r=o.colorSpace===``?null:yn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ie(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h);_e(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=Le(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);Fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,(!l.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else ue(i.depthTexture,0);let u=l.__webglTexture,d=Pe(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function De(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ee(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?Ee(i.__webglFramebuffer[0],t,0):Ee(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&De(t)}function ke(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&De(t)}function Ae(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}}let je=[],Me=[];function Ne(t){if(t.samples>0){if(Fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(je.length=0,Me.length=0,je.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(je.push(l),Me.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Me)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,je))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Pe(e){return Math.min(i.maxSamples,e.samples)}function Fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function N(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Ie(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ce,this.resetTextureUnits=k,this.getTextureUnits=A,this.setTextureUnits=ee,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=Oe,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Fe,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function _d(e,t){function n(n,r=``){let i,a=yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var vd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yd=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ss({vertexShader:vd,fragmentShader:yd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new Jo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends Lt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new bd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new R,C=null,w=new zs;w.viewport=new An;let T=new zs;T.viewport=new An;let E=[w,T],D=new Ys,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ur,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ur,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ur,b[e]=t),t.getHandSpace()};function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Te:we,a=_.stencil?ve:pe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Mn(d.textureWidth,d.textureHeight,{format:Ce,type:ce,depthTexture:new va(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Ce,type:ce,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let j=new z,ne=new z;function M(e,t,n){j.setFromMatrixPosition(t.matrixWorld),ne.setFromMatrixPosition(n.matrixWorld);let r=j.distanceTo(ne),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let i=e.parent,a=D.cameras;re(D,i);for(let e=0;e<a.length;e++)re(a[e],i);a.length===2?M(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),ie(e,D,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Vt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let ae=null;function oe(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new zs,o.layers.enable(n),o.viewport=new An,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ba,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let se=new mc;se.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Sd=new V,Cd=new B;Cd.set(-1,0,0,0,1,0,0,0,1);function wd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,rs(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Td(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return L(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Ed=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dd=null;function Od(){return Dd===null&&(Dd=new Yi(Ed,16,16,Oe,he),Dd.name=`DFG_LUT`,Dd.minFilter=ae,Dd.magFilter=ae,Dd.wrapS=j,Dd.wrapT=j,Dd.generateMipmaps=!1,Dd.needsUpdate=!0),Dd}var kd=class{constructor(e={}){let{canvas:t=At(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ce}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ae,ke,De]),g=new Set([ce,pe,de,ve,ge,_e]),_=new Uint32Array(4),v=new Int32Array(4),y=new z,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=vt;let ee=0,te=0,j=null,ne=-1,M=null,re=new An,ie=new An,ae=null,oe=new H(0),le=0,ue=t.width,fe=t.height,me=1,ye=null,be=null,xe=new An(0,0,ue,fe),Se=new An(0,0,ue,fe),Ce=!1,we=new ha,Te=!1,Ee=!1,Oe=new V,je=new z,Me=new An,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return j===null?me:1}let N=n;function Ie(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r185`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),N===null){let t=`webgl2`;if(N=Ie(t,e),N===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw L(`WebGLRenderer: `+e.message),e}let Le,Re,P,ze,F,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt;function it(){Le=new qc(N),Le.init(),tt=new _d(N,Le),Re=new Cc(N,Le,e,tt),P=new hd(N,Le),Re.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),ze=new Xc(N),F=new Yu,Be=new gd(N,Le,P,F,Re,tt,ze),Ve=new Kc(T),He=new hc(N),nt=new xc(N,He),Ue=new Jc(N,He,ze,nt),We=new Qc(N,Ue,He,nt,ze),Qe=new Zc(N,Re,Be),Ye=new wc(F),Ge=new Ju(T,Ve,Le,Re,nt,Ye),Ke=new wd(T,F),qe=new $u,Je=new od(Le),Ze=new bc(T,Ve,P,We,p,s),Xe=new md(T,We,Re),rt=new Td(N,ze,Re,P),$e=new Sc(N,Le,ze),et=new Yc(N,Le,ze),ze.programs=Ge.programs,T.capabilities=Re,T.extensions=Le,T.properties=F,T.renderLists=qe,T.shadowMap=Xe,T.state=P,T.info=ze}it(),m!==1009&&(w=new el(m,t.width,t.height,o,r,i));let at=new xd(T,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(ue,fe,!1))},this.getSize=function(e){return e.set(ue,fe)},this.setSize=function(e,n,r=!0){if(at.isPresenting){I(`WebGLRenderer: Can't change size while VR device is presenting.`);return}ue=e,fe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(ue*me,fe*me).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,fe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009){L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),P.viewport(re.copy(xe).multiplyScalar(me).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),P.scissor(ie.copy(Se).multiplyScalar(me).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){P.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=h.has(t)}if(e){let e=j.texture.type,t=g.has(e),n=Ze.getClearColor(),r=Ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Ze.dispose(),qe.dispose(),Je.dispose(),F.dispose(),Ve.dispose(),We.dispose(),nt.dispose(),rt.dispose(),Ge.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,ht),at.removeEventListener(`sessionend`,gt),_t.stop()};function ot(e){e.preventDefault(),Mt(`WebGLRenderer: Context Lost.`),E=!0}function st(){Mt(`WebGLRenderer: Context Restored.`),E=!1;let e=ze.autoReset,t=Xe.enabled,n=Xe.autoUpdate,r=Xe.needsUpdate,i=Xe.type;it(),ze.autoReset=e,Xe.enabled=t,Xe.autoUpdate=n,Xe.needsUpdate=r,Xe.type=i}function ct(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),F.remove(e)}function dt(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Ge.releaseProgram(e)}),e.isShaderMaterial&&Ge.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=He.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,n),e.side=0,e.needsUpdate=!0,wt(e,t,n),e.side=2):wt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),x=Je.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ft(a,n,e),r.add(a)}else ft(t,n,e),r.add(t)}}),x=C.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){F.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new mc;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){pt=e,at.setAnimationLoop(e),e===null?_t.stop():_t.start()},at.addEventListener(`sessionstart`,ht),at.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=w!==null&&(j===null||n)&&w.begin(T,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,j),x=Je.get(e,C.length),x.init(t),x.state.textureUnits=Be.getTextureUnits(),C.push(x),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),we.setFromProjectionMatrix(Oe,Et,t.reversedDepth),Ee=this.localClippingEnabled,Te=Ye.init(this.clippingPlanes,Ee),b=qe.get(e,S.length),b.init(),S.push(b),at.enabled===!0&&at.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,T.sortObjects)}yt(e,t,0,T.sortObjects),b.finish(),T.sortObjects===!0&&b.sort(ye,be,t.reversedDepth),Pe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Pe&&Ze.addToRenderList(b,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Te===!0&&Ye.beginShadows();let i=x.state.shadowsArray;if(Xe.render(i,e,t),Te===!0&&Ye.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];xt(n,r,e,a)}Pe&&Ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(b,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Pe&&Ze.render(e),bt(b,e,t)}j!==null&&te===0&&(Be.updateMultisampleRenderTarget(j),Be.updateRenderTargetMipmap(j)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),nt.resetDefaultState(),ne=-1,M=null,C.pop(),C.length>0?(x=C[C.length-1],Be.setTextureUnits(x.state.textureUnits),Te===!0&&Ye.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||we.intersectsSprite(e)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let t=We.update(e),i=e.material;i.visible&&b.push(e,t,i,n,Me.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||we.intersectsObject(e))){let t=We.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Me.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&b.push(e,t,s,n,Me.z,o)}}else i.visible&&b.push(e,t,i,n,Me.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Te===!0&&Ye.setGlobalState(T.clippingPlanes,n),r&&P.viewport(re.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Mn(1,1,{generateMipmaps:!0,type:e?he:ce,minFilter:se,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),le=T.getClearAlpha(),le<1&&T.setClearColor(16777215,.5),T.clear(),Pe&&Ze.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Te===!0&&Ye.setGlobalState(T.clippingPlanes,r),St(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,le),d!==void 0&&(r.viewport=d),T.toneMapping=u}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function wt(e,t,n){t.isScene!==!0&&(t=Ne);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ge.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=Ge.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ge.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),Dt(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=su.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}function kt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=j===null?T.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:yn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),y=x.state.lights;if(Te===!0&&(Ee===!0||e!==M)){let t=e===M&&r.id===ne;Ye.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;b===!0&&(S=wt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,S,v));let C=!1,w=!1,E=!1,O=S.getUniforms(),k=v.uniforms;if(P.useProgram(S.program)&&(C=!0,w=!0,E=!0),r.id!==ne&&(ne=r.id,w=!0),v.needsLights){let e=Ot(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(C||M!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),M!==e&&(M=e,w=!0,E=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,Be),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,Be),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,Be));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Qe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Od()),w){if(O.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&jt(k,E),a&&r.fog===!0&&Ke.refreshFogUniforms(k,a),Ke.refreshMaterialUniforms(k,r,me,fe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;k.probesSH.value=e.texture,k.probesMin.value.copy(e.boundingBox.min),k.probesMax.value.copy(e.boundingBox.max),k.probesResolution.value.copy(e.resolution)}su.upload(N,Tt(v),k,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(su.upload(N,Tt(v),k,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,S),rt.bind(n,S)}}return S}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){j=e,ee=t,te=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,P.viewport(re),P.scissor(ie),P.setScissorTest(ae),ne=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(xe).multiplyScalar(me).floor(),ie.copy(Se).multiplyScalar(me).floor(),ae=Ce;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(re),P.scissor(ie),P.setScissorTest(ae),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}ne=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),!Re.textureFormatReadable(c)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Re.textureTypeReadable(l)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=j===null?null:F.get(j).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),!Re.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Re.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0);let f=j===null?null:F.get(j).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,f);let p=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ft(N,p,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.deleteBuffer(d),N.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,o,s,f,p,o,s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,o,s,f,p,o,s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){ee=0,te=0,j=null,P.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Et}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=yn._getUnpackColorSpace()}},Ad=e=>440*2**((e-69)/12),jd=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],Md=class{ctx=null;master=null;comp=null;sfx=null;amb=null;music=null;verbIn=null;noise=null;pink=null;unlocked=!1;volume=.8;musicVol=.6;stepT=0;wind=null;rain=null;fire=null;engineOsc=null;engineG=null;night=!1;weather=0;outdoorVerb=.18;birdT=2;cricketT=1;crackleT=0;fireLevel=0;musicT=0;nextBar=0;bar=0;threat=0;tension=0;musicNodes=null;onCaption=null;unlock(){if(this.unlocked){this.ctx?.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-16,this.comp.knee.value=12,this.comp.ratio.value=4,this.comp.attack.value=.004,this.comp.release.value=.2,this.master=t.createGain(),this.master.gain.value=.7*this.volume,this.comp.connect(this.master),this.master.connect(t.destination),this.sfx=t.createGain(),this.sfx.connect(this.comp),this.amb=t.createGain(),this.amb.gain.value=.9,this.amb.connect(this.comp),this.music=t.createGain(),this.music.gain.value=.32*this.musicVol,this.music.connect(this.comp);let n=t.sampleRate*2;this.noise=t.createBuffer(1,n,t.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<n;e++)r[e]=Math.random()*2-1;this.pink=t.createBuffer(1,n,t.sampleRate);let i=this.pink.getChannelData(0),a=0,o=0,s=0;for(let e=0;e<n;e++){let t=Math.random()*2-1;a=.99765*a+t*.099046,o=.963*o+t*.2965164,s=.57*s+t*1.0526913,i[e]=(a+o+s+t*.1848)*.18}let c=Math.floor(t.sampleRate*2.4),l=t.createBuffer(2,c,t.sampleRate);for(let e=0;e<2;e++){let t=l.getChannelData(e);for(let e=0;e<c;e++){let n=e/c;t[e]=(Math.random()*2-1)*(1-n)**3.2*(e<80?e/80:1)}}let u=t.createConvolver();u.buffer=l,this.verbIn=t.createGain(),this.verbIn.gain.value=1;let d=t.createGain();d.gain.value=.55,this.verbIn.connect(u),u.connect(d),d.connect(this.comp),this.engineG=t.createGain(),this.engineG.gain.value=0,this.engineG.connect(this.sfx),this.engineOsc=t.createOscillator(),this.engineOsc.type=`sawtooth`,this.engineOsc.frequency.value=40;let f=t.createBiquadFilter();f.type=`lowpass`,f.frequency.value=380,this.engineOsc.connect(f),f.connect(this.engineG),this.engineOsc.start(),this.startAmbience(),this.startMusic(),this.unlocked=!0}setVolume(e,t){this.volume=e,t!==void 0&&(this.musicVol=t),this.master&&(this.master.gain.value=.7*e),this.music&&(this.music.gain.value=.32*this.musicVol)}setListener(e,t,n={x:0,y:1,z:0}){let r=this.ctx;if(!r)return;let i=r.listener,a=r.currentTime;i.positionX?(i.positionX.setTargetAtTime(e.x,a,.02),i.positionY.setTargetAtTime(e.y,a,.02),i.positionZ.setTargetAtTime(e.z,a,.02),i.forwardX.setTargetAtTime(t.x,a,.02),i.forwardY.setTargetAtTime(t.y,a,.02),i.forwardZ.setTargetAtTime(t.z,a,.02),i.upX.value=n.x,i.upY.value=n.y,i.upZ.value=n.z):(i.setPosition(e.x,e.y,e.z),i.setOrientation(t.x,t.y,t.z,n.x,n.y,n.z))}setSpace(e){this.outdoorVerb=.12+e*.35}out(e,t,n={}){let r=this.ctx;if(!r||!this.sfx||!this.verbIn)return null;let i=r.createGain();i.gain.value=t;let a=i;if(n.occluded){let e=r.createBiquadFilter();e.type=`lowpass`,e.frequency.value=650,e.connect(i),a=e}if(e){let t=r.createPanner();t.panningModel=`HRTF`,t.distanceModel=`inverse`,t.refDistance=n.ref??3,t.rolloffFactor=1.15,t.maxDistance=400,t.positionX?(t.positionX.value=e.x,t.positionY.value=e.y,t.positionZ.value=e.z):t.setPosition(e.x,e.y,e.z),i.connect(t),t.connect(this.sfx);let a=r.createGain();a.gain.value=(n.verb??this.outdoorVerb)*(n.occluded?1.6:1),t.connect(a),a.connect(this.verbIn)}else{if(n.pan&&r.createStereoPanner){let e=r.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,n.pan)),i.connect(e),e.connect(this.sfx)}else i.connect(this.sfx);let e=r.createGain();e.gain.value=n.verb??this.outdoorVerb*.6,i.connect(e),e.connect(this.verbIn)}return setTimeout(()=>{try{i.disconnect()}catch{}},6e3),a}tone(e,t,n,r,i,a=0,o=0,s=.002){let c=this.ctx,l=c.currentTime+o,u=c.createOscillator(),d=c.createGain();u.type=r,u.frequency.setValueAtTime(t,l),a&&u.frequency.exponentialRampToValueAtTime(Math.max(20,t+a),l+n),d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(i,l+s),d.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(d),d.connect(e),u.start(l),u.stop(l+n+.05)}burst(e,t,n,r,i,a=.8,o=0,s,c=!1){let l=this.ctx,u=l.currentTime+o,d=l.createBufferSource();d.buffer=c?this.pink:this.noise,d.playbackRate.value=.9+Math.random()*.2;let f=l.createBiquadFilter();f.type=r,f.frequency.setValueAtTime(i,u),s&&f.frequency.exponentialRampToValueAtTime(s,u+t),f.Q.value=a;let p=l.createGain();p.gain.setValueAtTime(n,u),p.gain.exponentialRampToValueAtTime(1e-4,u+t),d.connect(f),f.connect(p),p.connect(e),d.start(u,Math.random()*1.2),d.stop(u+t+.05)}shot(e,t,n=!1){if(!this.ctx)return;let r=!!t,i=this.out(t??null,r?1.4:1,{verb:this.outdoorVerb*1.4,ref:6,occluded:n});if(!i)return;let a=e===`shotgun`?1.5:e===`rifle`?1.1:.85;this.burst(i,.012,.9*a,`highpass`,3200,.7),this.burst(i,.09+a*.08,.75*a,`lowpass`,e===`shotgun`?1700:2600,.9,.003,400),this.tone(i,e===`shotgun`?90:120,.14+a*.05,`sine`,.7*a,-70),this.burst(i,.5+a*.4,.12*a,`bandpass`,700,.6,.02,220,!0),this.burst(i,.25,.05*a,`lowpass`,900,.6,.18+Math.random()*.1),e===`shotgun`&&!r&&(this.burst(i,.04,.12,`bandpass`,1800,4,.32),this.burst(i,.05,.14,`bandpass`,1300,4,.45))}dry(){let e=this.out(null,1);e&&(this.burst(e,.02,.2,`bandpass`,3500,6),this.tone(e,1400,.03,`square`,.04))}reload(e=1.4){let t=this.out(null,1);t&&(this.burst(t,.04,.22,`bandpass`,1500,5,.05),this.burst(t,.05,.18,`bandpass`,900,3,e*.35),this.burst(t,.035,.3,`bandpass`,2400,6,e*.72),this.burst(t,.04,.26,`bandpass`,1800,5,e*.88))}melee(){let e=this.out(null,1);e&&this.burst(e,.16,.35,`bandpass`,1200,1.2,0,3500)}hit(e,t=!1){let n=this.out(null,1);n&&(this.burst(n,.07,.35,`lowpass`,900,.8),this.tone(n,e?160:220,e?.18:.06,`sine`,e?.4:.2,e?-90:-40),t&&this.burst(n,.03,.4,`highpass`,2600,1),this.tone(n,t?1900:1500,.035,`triangle`,.07,0,.005))}armor(){let e=this.out(null,1);e&&(this.tone(e,2100,.12,`square`,.05,-900),this.burst(e,.08,.2,`bandpass`,3200,8))}hurt(e=0){let t=this.out(null,1,{pan:e});t&&(this.burst(t,.12,.5,`lowpass`,600,.8),this.tone(t,110,.25,`sawtooth`,.12,-40))}pickup(){let e=this.out(null,1);e&&(this.burst(e,.06,.2,`bandpass`,900,2),this.tone(e,660,.09,`sine`,.08,120,.04),this.tone(e,880,.12,`sine`,.06,80,.1))}build(e){let t=this.out(e??null,1,{ref:4});t&&(this.burst(t,.09,.45,`lowpass`,700,1),this.tone(t,140,.12,`sine`,.3,-50),this.burst(t,.05,.25,`bandpass`,1600,3,.11))}thud(e,t,n,r=!1){let i=this.out(n??null,1,{pan:e,occluded:r,ref:4});i&&(this.burst(i,.14,.45*t,`lowpass`,420,1),this.tone(i,90,.16,`sine`,.3*t,-40),Math.random()<.5&&this.burst(i,.06,.2*t,`bandpass`,1400,3,.03))}crash(e=0,t){let n=this.out(t??null,1.2,{pan:e,ref:6});if(n){this.burst(n,.9,.6,`lowpass`,900,.8,0,200),this.tone(n,60,.6,`sine`,.4,-25);for(let e=0;e<5;e++)this.burst(n,.06,.25,`bandpass`,1200+Math.random()*1500,3,.05+e*.07)}}growl(e,t,n,r=`walker`,i=!1){let a=this.ctx;if(!a)return;let o=this.out(n??null,t,{pan:e,occluded:i,ref:3});if(!o)return;let s=a.currentTime,c=r===`brute`,l=r===`screamer`,u=l?1.6:c?1.3:.7+Math.random()*.8,d=l?380+Math.random()*120:c?55:r===`runner`?140:85+Math.random()*40,f=a.createOscillator();f.type=`sawtooth`,f.frequency.setValueAtTime(d,s),f.frequency.linearRampToValueAtTime(d*(l?1.4:.8+Math.random()*.3),s+u);let p=a.createOscillator();p.frequency.value=5+Math.random()*6;let m=a.createGain();m.gain.value=d*.06,p.connect(m),m.connect(f.frequency);let h=a.createBufferSource();h.buffer=this.noise;let g=a.createGain();g.gain.value=l?.5:.35,h.connect(g);let _=a.createGain();f.connect(_),g.connect(_);let v=a.createBiquadFilter();v.type=`bandpass`,v.Q.value=6,v.frequency.setValueAtTime(l?900:450,s),v.frequency.linearRampToValueAtTime(l?1200:700,s+u*.6);let y=a.createBiquadFilter();y.type=`bandpass`,y.Q.value=8,y.frequency.setValueAtTime(l?2400:1e3,s),y.frequency.linearRampToValueAtTime(l?2900:1250,s+u*.6);let b=a.createGain();b.gain.setValueAtTime(1e-4,s),b.gain.linearRampToValueAtTime(l?.7:.45,s+.08),b.gain.setValueAtTime(l?.6:.35,s+u*.7),b.gain.exponentialRampToValueAtTime(1e-4,s+u),_.connect(v),_.connect(y),v.connect(b),y.connect(b),b.connect(o),f.start(s),p.start(s),h.start(s,Math.random()),f.stop(s+u+.1),p.stop(s+u+.1),h.stop(s+u+.1),this.onCaption&&Math.abs(e)>.15&&(l||t>.5)&&this.onCaption(l?`Screamer`:c?`Brute growl`:`Growl`,e)}spit(e,t){let n=this.out(t??null,1,{pan:e});n&&this.burst(n,.25,.4,`bandpass`,1400,2,0,600)}splash(e){let t=this.out(e??null,.6);t&&this.burst(t,.3,.3,`bandpass`,1800,1,0,500)}thunder(e){let t=this.ctx;if(!t||!this.amb)return;let n=Math.min(6,e/343),r=t.createGain();r.gain.value=Math.max(.25,1.1-e/2500),r.connect(this.amb),this.burst(r,3.5,.9,`lowpass`,380,.7,n,90,!0),this.burst(r,.6,.35,`lowpass`,1400,.7,n);for(let e=0;e<4;e++)this.burst(r,.4,.3,`lowpass`,600,1,n+.2+Math.random()*1.5,200);this.onCaption&&this.onCaption(`Thunder`,0)}ui(){let e=this.out(null,1,{verb:0});e&&this.tone(e,900,.035,`sine`,.05)}event(){let e=this.out(null,1);e&&(this.tone(e,Ad(64),.6,`triangle`,.1,0,0,.05),this.tone(e,Ad(67),.8,`triangle`,.08,0,.15,.05))}horn(){let e=this.out(null,1,{verb:.8});if(e){for(let[t,n]of[[Ad(40),0],[Ad(47),.04],[Ad(52),.08]])this.tone(e,t,2.6,`sawtooth`,.07,-t*.03,n,.35);this.onCaption&&this.onCaption(`A horn sounds`,0)}}objective(){let e=this.out(null,1);e&&[72,76,79].forEach((t,n)=>this.tone(e,Ad(t),.35,`triangle`,.09,0,n*.11,.01))}dawn(){let e=this.out(null,1,{verb:.6});e&&[64,67,71,76].forEach((t,n)=>this.tone(e,Ad(t),1.6,`sine`,.06,0,n*.22,.2))}victory(){let e=this.out(null,1,{verb:.7});e&&[60,64,67,72,76].forEach((t,n)=>this.tone(e,Ad(t),2.2,`triangle`,.08,0,n*.2,.05))}death(){let e=this.out(null,1,{verb:.9});e&&(this.tone(e,Ad(45),3,`sawtooth`,.06,-40,0,.2),this.tone(e,Ad(48),3,`sawtooth`,.05,-40,.1,.2),this.burst(e,2.5,.2,`lowpass`,300,.7,0,80,!0))}footsteps(e,t,n,r=`grass`){if(!t){this.stepT=0;return}if(this.stepT-=e,this.stepT>0||!this.ctx)return;this.stepT=n?.29:.43;let i=this.out(null,n?1.2:.8,{verb:this.outdoorVerb*.3});if(!i)return;let a=.85+Math.random()*.3;r===`road`?(this.burst(i,.035,.22*a,`bandpass`,2200*a,2.5),this.burst(i,.06,.14*a,`lowpass`,600,1)):r===`wood`?(this.tone(i,160*a,.07,`sine`,.22,-40),this.burst(i,.05,.12*a,`bandpass`,900,2)):r===`water`?this.burst(i,.22,.25*a,`bandpass`,1500*a,1.2,0,500):r===`dirt`?this.burst(i,.08,.18*a,`bandpass`,900*a,1.2):(this.burst(i,.09,.12*a,`bandpass`,1300*a,.8,0,600),this.burst(i,.05,.06*a,`highpass`,3e3,.5,.02))}setEngine(e){if(!this.engineOsc||!this.engineG||!this.ctx)return;let t=this.ctx.currentTime;this.engineG.gain.setTargetAtTime(e>0?.05+e*.07:0,t,.08),this.engineOsc.frequency.setTargetAtTime(36+e*75,t,.1)}loop(e,t,n,r){let i=this.ctx,a=i.createBufferSource();a.buffer=e,a.loop=!0;let o=i.createBiquadFilter();o.type=t,o.frequency.value=n,o.Q.value=r;let s=i.createGain();return s.gain.value=0,a.connect(o),o.connect(s),s.connect(this.amb),a.start(),{src:a,filt:o,gain:s}}startAmbience(){let e=this.ctx;this.wind=this.loop(this.pink,`lowpass`,500,.7),this.rain=this.loop(this.noise,`bandpass`,3500,.5);let t=e.createPanner();t.panningModel=`HRTF`,t.distanceModel=`inverse`,t.refDistance=2,t.rolloffFactor=1.4;let n=e.createGain();n.gain.value=0,n.connect(t),t.connect(this.amb);let r=e.createBufferSource();r.buffer=this.pink,r.loop=!0;let i=e.createBiquadFilter();i.type=`lowpass`,i.frequency.value=420,r.connect(i),i.connect(n),r.start(),this.fire={gain:n,panner:t}}setFire(e,t){if(this.fireLevel=e?t:0,!this.fire||!this.ctx||!e)return;let n=this.fire.panner;n.positionX&&(n.positionX.value=e.x,n.positionY.value=e.y,n.positionZ.value=e.z),this.fire.gain.gain.setTargetAtTime(.35*t,this.ctx.currentTime,.3)}setNight(e){this.night=e}setWeather(e,t){if(this.weather=e,!this.ctx||!this.wind||!this.rain)return;let n=this.ctx.currentTime;this.wind.gain.gain.setTargetAtTime(.1+t*.22,n,1.5),this.rain.gain.gain.setTargetAtTime(e===2?.32:e===1?.18:0,n,2)}tick(e,t,n){let r=this.ctx;if(!r||!this.amb)return;let i=r.currentTime;this.wind&&this.wind.filt.frequency.setTargetAtTime(380+Math.sin(i*.13)*160+Math.sin(i*.41)*80+(this.weather===2?300:0),i,.5);let a=this.weather>0?.3:1;if(this.night?(this.cricketT-=e,this.cricketT<=0&&(this.cricketT=.25+Math.random()*.6,Math.random()<a&&this.cricket())):(this.birdT-=e,this.birdT<=0&&(this.birdT=1.5+Math.random()*5,Math.random()<a&&this.bird())),this.fireLevel>.05&&(this.crackleT-=e,this.crackleT<=0&&this.fire)){this.crackleT=.04+Math.random()*.3;let e=r.createGain();e.gain.value=.25*this.fireLevel,e.connect(this.fire.gain),this.burst(e,.012+Math.random()*.02,.6+Math.random(),`highpass`,1800+Math.random()*3e3,.7),setTimeout(()=>e.disconnect(),400)}this.threat+=(t-this.threat)*Math.min(1,e*(t>this.threat?2:.25)),this.tension+=(n-this.tension)*Math.min(1,e*.5),this.tickMusic(e)}bird(){let e=this.ctx,t=e.createGain(),n=e.createStereoPanner();n.pan.value=Math.random()*2-1,t.gain.value=.025+Math.random()*.03,t.connect(n),n.connect(this.amb);let r=2600+Math.random()*1800,i=2+Math.floor(Math.random()*4);for(let n=0;n<i;n++){let i=e.currentTime+n*(.09+Math.random()*.06),a=e.createOscillator(),o=e.createGain();a.type=`sine`,a.frequency.setValueAtTime(r*(1+Math.random()*.2),i),a.frequency.exponentialRampToValueAtTime(r*(.7+Math.random()*.6),i+.07),o.gain.setValueAtTime(1e-4,i),o.gain.linearRampToValueAtTime(1,i+.01),o.gain.exponentialRampToValueAtTime(1e-4,i+.08),a.connect(o),o.connect(t),a.start(i),a.stop(i+.1)}setTimeout(()=>n.disconnect(),2e3)}cricket(){let e=this.ctx,t=e.createGain(),n=e.createStereoPanner();n.pan.value=Math.random()*2-1,t.gain.value=.008+Math.random()*.01,t.connect(n),n.connect(this.amb);let r=4200+Math.random()*900;for(let n=0;n<3;n++){let i=e.currentTime+n*.045,a=e.createOscillator(),o=e.createGain();a.frequency.value=r,o.gain.setValueAtTime(1e-4,i),o.gain.linearRampToValueAtTime(1,i+.006),o.gain.exponentialRampToValueAtTime(1e-4,i+.03),a.connect(o),o.connect(t),a.start(i),a.stop(i+.04)}setTimeout(()=>n.disconnect(),800)}startMusic(){let e=this.ctx,t=()=>{let t=e.createGain();t.gain.value=0,t.connect(this.music);let n=e.createGain();return n.gain.value=.5,t.connect(n),n.connect(this.verbIn),t};this.musicNodes={pad:t(),pulse:t(),drums:t()},this.nextBar=e.currentTime+.5}tickMusic(e){let t=this.ctx,n=this.musicNodes;if(!t||!n)return;this.musicT+=e;let r=t.currentTime,i=1-Math.min(1,this.threat*1.4);n.pad.gain.setTargetAtTime(.5*(.35+i*.65),r,1.5),n.pulse.gain.setTargetAtTime(Math.min(1,this.tension+this.threat*.6)*.55,r,1.2),n.drums.gain.setTargetAtTime(Math.min(1,this.threat)*.7,r,.8);let a=60/84*4;for(;this.nextBar<r+.6;)this.scheduleBar(this.nextBar,a),this.nextBar+=a,this.bar++}scheduleBar(e,t){let n=this.ctx,r=this.musicNodes,i=jd[Math.floor(this.bar/2)%jd.length],a=this.night?-2:0;if(this.bar%2==0)for(let o of i)for(let i of[-5,5]){let s=n.createOscillator();s.type=`triangle`,s.frequency.value=Ad(o+a-12),s.detune.value=i;let c=n.createBiquadFilter();c.type=`lowpass`,c.frequency.value=this.night?700:1100;let l=n.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(.06,e+t*.6),l.gain.linearRampToValueAtTime(1e-4,e+t*2.1),s.connect(c),c.connect(l),l.connect(r.pad),s.start(e),s.stop(e+t*2.2)}let o=Ad(i[0]+a-24);for(let i=0;i<8;i++){let a=e+i*t/8,s=n.createOscillator();s.type=`sawtooth`,s.frequency.value=o;let c=n.createBiquadFilter();c.type=`lowpass`,c.frequency.setValueAtTime(900,a),c.frequency.exponentialRampToValueAtTime(140,a+t/8);let l=n.createGain();l.gain.setValueAtTime(i%2==0?.09:.05,a),l.gain.exponentialRampToValueAtTime(1e-4,a+t/8),s.connect(c),c.connect(l),l.connect(r.pulse),s.start(a),s.stop(a+t/8+.02)}[0,.375,.5,.75,.875].forEach((i,a)=>{let o=e+i*t,s=n.createOscillator();s.type=`sine`,s.frequency.setValueAtTime(a===0||a===2?95:140,o),s.frequency.exponentialRampToValueAtTime(45,o+.25);let c=n.createGain();c.gain.setValueAtTime(a===0?.5:.3,o),c.gain.exponentialRampToValueAtTime(1e-4,o+.3),s.connect(c),c.connect(r.drums),s.start(o),s.stop(o+.32)});for(let i=0;i<8;i++){let a=e+i*t/8,o=n.createBufferSource();o.buffer=this.noise;let s=n.createBiquadFilter();s.type=`highpass`,s.frequency.value=7e3;let c=n.createGain();c.gain.setValueAtTime(i%2?.03:.05,a),c.gain.exponentialRampToValueAtTime(1e-4,a+.04),o.connect(s),s.connect(c),c.connect(r.drums),o.start(a,Math.random()),o.stop(a+.05)}}dispose(){this.ctx?.close(),this.ctx=null,this.unlocked=!1}},Nd=new Set(`KeyW.KeyA.KeyS.KeyD.KeyR.KeyE.KeyF.KeyQ.KeyC.KeyX.KeyB.KeyM.KeyI.KeyT.KeyG.KeyV.KeyH.KeyP.Space.ShiftLeft.ShiftRight.ControlLeft.Tab.Escape.Digit1.Digit2.Digit3.Digit4.ArrowUp.ArrowDown.ArrowLeft.ArrowRight`.split(`.`)),Pd=class{keys=new Set;just=new Set;lookX=0;lookY=0;fireHeld=!1;fireClick=!1;adsHeld=!1;dragLook=!1;wheel=0;touchMX=0;touchMY=0;touchFire=!1;touchAim=!1;touchSprint=!1;jumpBuf=0;pointerLocked=!1;coarse=!1;ndcX=0;ndcY=0;hasPointer=!1;lostLock=!1;expectUnlock=!1;canvas=null;unsub=[];attach(e){this.canvas=e,this.coarse=window.matchMedia(`(pointer: coarse)`).matches;let t=e=>{let t=e.target;t&&(t.tagName===`INPUT`||t.tagName===`SELECT`||t.tagName===`TEXTAREA`)||(Nd.has(e.code)&&e.preventDefault(),!e.repeat&&(this.keys.add(e.code),this.just.add(e.code),e.code===`Space`&&(this.jumpBuf=.14)))},n=e=>this.keys.delete(e.code),r=()=>{this.keys.clear(),this.fireHeld=!1,this.adsHeld=!1,this.dragLook=!1},i=()=>{document.hidden&&r()},a=t=>{let n=e.getBoundingClientRect();this.ndcX=(t.clientX-n.left)/n.width*2-1,this.ndcY=-((t.clientY-n.top)/n.height*2-1),this.hasPointer=!0,(this.pointerLocked||this.dragLook)&&(this.lookX+=t.movementX,this.lookY+=t.movementY)},o=e=>{e.pointerType!==`touch`&&(e.button===0&&(this.fireHeld=!0,this.fireClick=!0),e.button===2&&(this.adsHeld=!0,this.dragLook=!0))},s=e=>{e.button===0&&(this.fireHeld=!1),e.button===2&&(this.adsHeld=!1,this.dragLook=!1)},c=()=>{let t=document.pointerLockElement===e;this.pointerLocked&&!t&&!this.expectUnlock&&(this.lostLock=!0),this.expectUnlock=!1,this.pointerLocked=t},l=e=>e.preventDefault(),u=e=>{Math.abs(e.deltaY)>4&&(this.wheel+=e.deltaY>0?1:-1)};window.addEventListener(`keydown`,t),window.addEventListener(`keyup`,n),window.addEventListener(`blur`,r),document.addEventListener(`visibilitychange`,i),window.addEventListener(`mousemove`,a),e.addEventListener(`pointerdown`,o),window.addEventListener(`pointerup`,s),document.addEventListener(`pointerlockchange`,c),e.addEventListener(`contextmenu`,l),e.addEventListener(`wheel`,u,{passive:!0}),this.unsub.push(()=>window.removeEventListener(`keydown`,t),()=>window.removeEventListener(`keyup`,n),()=>window.removeEventListener(`blur`,r),()=>document.removeEventListener(`visibilitychange`,i),()=>window.removeEventListener(`mousemove`,a),()=>e.removeEventListener(`pointerdown`,o),()=>window.removeEventListener(`pointerup`,s),()=>document.removeEventListener(`pointerlockchange`,c),()=>e.removeEventListener(`contextmenu`,l),()=>e.removeEventListener(`wheel`,u))}async requestLock(){if(!(!this.canvas||this.coarse||this.pointerLocked))try{let e=this.canvas.requestPointerLock({unadjustedMovement:!0});e&&await e}catch{try{let e=this.canvas.requestPointerLock();e&&typeof e.catch==`function`&&await e.catch(()=>void 0)}catch{}}}exitLock(){document.pointerLockElement&&(this.expectUnlock=!0,document.exitPointerLock())}consumeLook(e,t){let n=this.lookX*.0022*e,r=this.lookY*.0022*e*(t?-1:1);return this.lookX=0,this.lookY=0,{x:n,y:r}}clearEdges(){this.just.clear(),this.fireClick=!1,this.wheel=0}endFrame(e){this.jumpBuf=Math.max(0,this.jumpBuf-e)}setKeys(e){this.keys.clear();for(let t of e)this.keys.add(t)}dispose(){for(let e of this.unsub)e();this.unsub.length=0,this.exitLock()}};function Fd(e,t,n=.16){let r=Math.hypot(e,t);if(r<n)return{x:0,y:0};let i=(r-n)/(1-n)/r;return{x:e*i,y:t*i}}var Id=[];function Ld(e){let t=(navigator.getGamepads?.()??[]).find(e=>e&&e.mapping===`standard`);if(!t)return null;let n=Fd(t.axes[0]??0,t.axes[1]??0),r=Fd(t.axes[2]??0,t.axes[3]??0,.12),i=e=>!!t.buttons[e]?.pressed,a=e=>{let t=i(e),n=Id[e]??!1;return Id[e]=t,t&&!n};return{mx:n.x,my:-n.y,lookX:r.x*e,lookY:r.y*e,fire:(t.buttons[7]?.value??0)>.35,aim:(t.buttons[6]?.value??0)>.35,sprint:i(10),jump:a(0),build:a(1),reload:a(2),interact:a(3),prevWeapon:a(4),nextWeapon:a(5),map:a(8),pause:a(9)}}var Rd=`
float kHash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float kHash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 kHash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
vec3 kHash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}
`,zd=`
${Rd}
float kValueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = kHash12(i);
  float b = kHash12(i + vec2(1.0, 0.0));
  float c = kHash12(i + vec2(0.0, 1.0));
  float d = kHash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float kFbm(vec2 p, int oct) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 8; i++) {
    if (i >= oct) break;
    s += a * kValueNoise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 11.7;
    a *= 0.5;
  }
  return s;
}
`,Bd=`
${Rd}
float kTileHash(vec2 i, vec2 per, float seed) {
  i = mod(i, per);
  return kHash12(i + seed * 17.13);
}
float kTileValue(vec2 p, vec2 per, float seed) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = kTileHash(i, per, seed);
  float b = kTileHash(i + vec2(1.0, 0.0), per, seed);
  float c = kTileHash(i + vec2(0.0, 1.0), per, seed);
  float d = kTileHash(i + vec2(1.0, 1.0), per, seed);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
vec2 kTileGrad(vec2 i, vec2 per, float seed) {
  float a = kTileHash(i, per, seed) * 6.2831853;
  return vec2(cos(a), sin(a));
}
float kTilePerlin(vec2 p, vec2 per, float seed) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(kTileGrad(i, per, seed), f);
  float b = dot(kTileGrad(i + vec2(1.0, 0.0), per, seed), f - vec2(1.0, 0.0));
  float c = dot(kTileGrad(i + vec2(0.0, 1.0), per, seed), f - vec2(0.0, 1.0));
  float d = dot(kTileGrad(i + vec2(1.0, 1.0), per, seed), f - vec2(1.0, 1.0));
  return 0.5 + 0.7 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
/** fbm over a [0,1) tile; \`freq\` must be an integer so the tile wraps. */
float kTileFbm(vec2 uv, float freq, int oct, float seed) {
  float s = 0.0;
  float a = 0.5;
  float norm = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= oct) break;
    s += a * kTilePerlin(uv * freq, vec2(freq), seed + float(i) * 3.1);
    norm += a;
    freq *= 2.0;
    a *= 0.5;
  }
  return s / norm;
}
/** Worley (cellular) distance over a tile. Returns (F1, F2, cell id). */
vec3 kTileWorley(vec2 uv, float freq, float seed) {
  vec2 p = uv * freq;
  vec2 i = floor(p);
  vec2 f = fract(p);
  float f1 = 8.0;
  float f2 = 8.0;
  float id = 0.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 cell = mod(i + g, vec2(freq));
      vec2 o = kHash22(cell + seed * 7.7);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < f1) {
        f2 = f1;
        f1 = d;
        id = kHash12(cell + seed);
      } else if (d < f2) {
        f2 = d;
      }
    }
  }
  return vec3(sqrt(f1), sqrt(f2), id);
}
`,Vd=`
vec3 kToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
vec3 kToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float kLuma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}
`,Hd={grass:{hero:!0,alphaHeight:!0,normal:1.6,body:`
float H(vec2 uv) {
  float blades = kTilePerlin(uv * vec2(48.0, 150.0), vec2(48.0, 150.0), 3.0);
  float blades2 = kTilePerlin(uv * vec2(160.0, 52.0), vec2(160.0, 52.0), 4.0);
  float clump = kTileFbm(uv, 6.0, 4, 1.0);
  return clump * 0.5 + max(blades, blades2) * 0.5;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float patchN = kTileFbm(uv, 3.0, 4, 7.0);
  float dry = smoothstep(0.52, 0.72, kTileFbm(uv, 5.0, 4, 9.0));
  vec3 lush = vec3(0.105, 0.17, 0.045);
  vec3 deep = vec3(0.05, 0.09, 0.025);
  vec3 straw = vec3(0.29, 0.25, 0.11);
  alb = mix(deep, lush, smoothstep(0.25, 0.8, h));
  alb = mix(alb, straw, dry * 0.6 * smoothstep(0.4, 0.9, h));
  alb *= 0.85 + patchN * 0.3;
  float soil = smoothstep(0.32, 0.18, h) * 0.8;
  alb = mix(alb, vec3(0.13, 0.095, 0.06), soil);
  // Clover and tiny flowers.
  vec3 w = kTileWorley(uv, 40.0, 5.0);
  float flower = step(0.965, w.z) * smoothstep(0.18, 0.05, w.x);
  alb = mix(alb, mix(vec3(0.7, 0.68, 0.55), vec3(0.62, 0.55, 0.12), step(0.982, w.z)), flower);
  rough = 0.88 - h * 0.12;
  ao = mix(0.55, 1.0, smoothstep(0.1, 0.75, h));
  metal = 0.0;
}`},dirt:{hero:!0,alphaHeight:!0,normal:2.2,body:`
float H(vec2 uv) {
  vec3 w = kTileWorley(uv, 22.0, 2.0);
  float pebbles = smoothstep(0.34, 0.1, w.x) * (0.4 + 0.6 * w.z);
  float clods = kTileFbm(uv, 7.0, 5, 3.0);
  return clods * 0.7 + pebbles * 0.45;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 w = kTileWorley(uv, 22.0, 2.0);
  float pebble = smoothstep(0.34, 0.1, w.x);
  vec3 soil = mix(vec3(0.16, 0.115, 0.075), vec3(0.24, 0.18, 0.12), kTileFbm(uv, 4.0, 4, 11.0));
  vec3 stone = mix(vec3(0.2, 0.185, 0.16), vec3(0.29, 0.26, 0.22), w.z);
  alb = mix(soil, stone, pebble * 0.7);
  float damp = smoothstep(0.55, 0.75, kTileFbm(uv, 3.0, 3, 21.0));
  alb *= 1.0 - damp * 0.3;
  // Dry cracks.
  vec3 cr = kTileWorley(uv, 9.0, 13.0);
  float crack = smoothstep(0.035, 0.0, cr.y - cr.x);
  alb *= 1.0 - crack * 0.45;
  rough = 0.95 - pebble * 0.2 - damp * 0.25;
  ao = mix(0.5, 1.0, smoothstep(0.15, 0.7, h)) * (1.0 - crack * 0.5);
  metal = 0.0;
}`},rock:{hero:!0,alphaHeight:!0,normal:3,body:`
float H(vec2 uv) {
  vec3 w = kTileWorley(uv, 5.0, 4.0);
  float plates = smoothstep(0.0, 0.12, w.y - w.x);
  float grain = kTileFbm(uv, 16.0, 5, 5.0);
  float strata = kTilePerlin(uv * vec2(2.0, 28.0), vec2(2.0, 28.0), 8.0);
  return plates * 0.55 + grain * 0.3 + strata * 0.15;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 w = kTileWorley(uv, 5.0, 4.0);
  vec3 base = mix(vec3(0.27, 0.26, 0.24), vec3(0.42, 0.4, 0.37), w.z);
  base *= 0.8 + kTileFbm(uv, 10.0, 4, 6.0) * 0.4;
  float lichen = smoothstep(0.58, 0.72, kTileFbm(uv, 6.0, 5, 12.0)) * smoothstep(0.35, 0.7, h);
  alb = mix(base, mix(vec3(0.33, 0.35, 0.16), vec3(0.42, 0.38, 0.2), w.z), lichen * 0.75);
  float crack = 1.0 - smoothstep(0.0, 0.06, w.y - w.x);
  alb *= 1.0 - crack * 0.6;
  rough = 0.82 + lichen * 0.1 - smoothstep(0.7, 1.0, h) * 0.15;
  ao = mix(0.35, 1.0, smoothstep(0.1, 0.6, h));
  metal = 0.0;
}`},forest:{hero:!0,alphaHeight:!0,normal:2,body:`
float needles(vec2 uv, float seed, float freq) {
  vec2 p = uv * freq;
  vec2 i = floor(p);
  float s = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = i + vec2(float(x), float(y));
    vec2 cw = mod(c, vec2(freq));
    vec2 o = kHash22(cw + seed);
    float a = kHash12(cw + seed * 3.1) * 3.14159;
    vec2 d = p - (c + o);
    vec2 r = vec2(cos(a) * d.x + sin(a) * d.y, -sin(a) * d.x + cos(a) * d.y);
    s = max(s, smoothstep(0.06, 0.0, abs(r.y)) * smoothstep(0.55, 0.3, abs(r.x)));
  }
  return s;
}
float H(vec2 uv) {
  float n = needles(uv, 1.0, 26.0) * 0.5 + needles(uv, 7.0, 37.0) * 0.4;
  vec3 w = kTileWorley(uv, 9.0, 3.0);
  float cone = smoothstep(0.22, 0.05, w.x) * step(0.8, w.z);
  return kTileFbm(uv, 8.0, 4, 2.0) * 0.35 + n + cone * 0.6;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float n = needles(uv, 1.0, 26.0);
  vec3 litter = mix(vec3(0.12, 0.075, 0.04), vec3(0.24, 0.15, 0.08), kTileFbm(uv, 5.0, 4, 31.0));
  vec3 needle = mix(vec3(0.22, 0.14, 0.07), vec3(0.3, 0.2, 0.1), kTileValue(uv * 60.0, vec2(60.0), 2.0));
  alb = mix(litter, needle, n * 0.75);
  float moss = smoothstep(0.56, 0.7, kTileFbm(uv, 3.0, 4, 41.0));
  alb = mix(alb, vec3(0.1, 0.15, 0.05), moss * 0.7);
  rough = 0.92;
  ao = mix(0.45, 1.0, smoothstep(0.1, 0.7, h));
  metal = 0.0;
}`},asphalt:{hero:!0,normal:1,body:`
float H(vec2 uv) {
  float agg = kTileValue(uv * 220.0, vec2(220.0), 1.0);
  vec3 cr = kTileWorley(uv, 4.0, 6.0);
  float crack = smoothstep(0.03, 0.0, cr.y - cr.x) * smoothstep(0.55, 0.62, kTileFbm(uv, 3.0, 3, 8.0));
  return 0.55 + agg * 0.35 - crack * 0.5 + kTileFbm(uv, 12.0, 3, 2.0) * 0.1;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float agg = kTileValue(uv * 220.0, vec2(220.0), 1.0);
  float stone = step(0.93, kTileValue(uv * 340.0, vec2(340.0), 9.0));
  vec3 base = vec3(0.05, 0.051, 0.053) * (0.85 + agg * 0.3);
  base = mix(base, vec3(0.16, 0.155, 0.15), stone * 0.35);
  float wear = kTileFbm(uv, 2.0, 4, 14.0);
  base = mix(base, vec3(0.13, 0.13, 0.125), smoothstep(0.45, 0.75, wear) * 0.65);
  float oil = smoothstep(0.66, 0.74, kTileFbm(uv, 4.0, 4, 17.0));
  base *= 1.0 - oil * 0.35;
  vec3 cr = kTileWorley(uv, 4.0, 6.0);
  float crack = smoothstep(0.03, 0.0, cr.y - cr.x) * smoothstep(0.55, 0.62, kTileFbm(uv, 3.0, 3, 8.0));
  float patchN = smoothstep(0.69, 0.71, kTileFbm(uv, 2.0, 2, 23.0));
  base = mix(base, vec3(0.035, 0.035, 0.038), patchN);
  alb = base * (1.0 - crack * 0.6);
  rough = 0.82 - oil * 0.35 - patchN * 0.15;
  ao = 1.0 - crack * 0.6;
  metal = 0.0;
}`},planks:{hero:!0,normal:2.4,body:`
float board(vec2 uv) { return floor(uv.y * 8.0); }
float grain(vec2 uv, float b) {
  float off = kHash12(vec2(b, 3.0)) * 10.0;
  float rings = kTilePerlin(vec2(uv.x * 3.0 + off, uv.y * 8.0 * 22.0), vec2(3.0, 176.0), b);
  float fibre = kTileValue(vec2(uv.x * 4.0, uv.y * 900.0), vec2(4.0, 900.0), b + 1.0);
  return rings * 0.7 + fibre * 0.3;
}
float H(vec2 uv) {
  float b = board(uv);
  float fy = fract(uv.y * 8.0);
  float gap = smoothstep(0.0, 0.045, fy) * smoothstep(1.0, 0.955, fy);
  float bevel = smoothstep(0.0, 0.15, fy) * 0.25;
  // Butt joints at staggered positions.
  float jx = fract(uv.x * 2.0 + kHash12(vec2(b, 9.0)));
  float joint = smoothstep(0.0, 0.01, jx) * smoothstep(1.0, 0.99, jx);
  return gap * joint * (0.6 + bevel + grain(uv, b) * 0.15);
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float b = board(uv);
  float g = grain(uv, b);
  float tone = kHash12(vec2(b, 1.0));
  vec3 wood = mix(vec3(0.2, 0.13, 0.08), vec3(0.34, 0.24, 0.15), tone);
  wood = mix(wood, wood * 0.62, smoothstep(0.45, 0.75, g));
  float weather = smoothstep(0.35, 0.8, kTileFbm(uv, 3.0, 4, 2.0 + b));
  wood = mix(wood, vec3(0.25, 0.235, 0.21), weather * 0.5);
  float stain = smoothstep(0.62, 0.8, kTileFbm(uv, 2.0, 4, 77.0));
  wood *= 1.0 - stain * 0.35;
  // Nail heads near the board ends.
  vec2 nv = vec2(fract(uv.x * 4.0) - 0.5, fract(uv.y * 8.0) - 0.5);
  float nail = smoothstep(0.022, 0.012, length(nv * vec2(1.0, 0.5)));
  alb = mix(wood, vec3(0.12, 0.1, 0.09), nail);
  rough = 0.78 + weather * 0.15 - nail * 0.4;
  ao = mix(0.3, 1.0, smoothstep(0.0, 0.5, h));
  metal = nail * 0.6;
}`},siding:{normal:2.6,body:`
float H(vec2 uv) {
  float fy = fract(uv.y * 6.0);
  float lap = fy * 0.8 + 0.2;
  float lip = smoothstep(0.0, 0.03, fy);
  float peel = smoothstep(0.67, 0.72, kTileFbm(uv, 4.0, 5, 3.0));
  return lap * lip - peel * 0.08;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float fy = fract(uv.y * 6.0);
  float peelN = kTileFbm(uv, 4.0, 5, 3.0);
  float peel = smoothstep(0.67, 0.72, peelN);
  vec3 paint = vec3(0.78, 0.76, 0.71) * (0.9 + kTileFbm(uv, 8.0, 3, 5.0) * 0.15);
  float dirt = smoothstep(0.3, 1.0, kTileFbm(vec2(uv.x * 6.0, uv.y), 6.0, 3, 8.0)) * 0.25;
  vec3 wood = mix(vec3(0.28, 0.22, 0.16), vec3(0.4, 0.36, 0.3), kTileValue(vec2(uv.x * 3.0, uv.y * 400.0), vec2(3.0, 400.0), 2.0));
  alb = mix(paint * (1.0 - dirt), wood, peel);
  alb *= mix(0.62, 1.0, smoothstep(0.0, 0.25, fy));
  rough = mix(0.62, 0.9, peel) + dirt * 0.2;
  ao = mix(0.45, 1.0, smoothstep(0.0, 0.2, fy));
  metal = 0.0;
}`},brick:{hero:!0,normal:3,body:`
vec3 brickCell(vec2 uv) {
  vec2 p = uv * vec2(4.0, 12.0);
  float row = floor(p.y);
  p.x += mod(row, 2.0) * 0.5;
  vec2 id = floor(p);
  vec2 f = fract(p);
  return vec3(f, kHash12(mod(id, vec2(4.0, 12.0)) + 0.5));
}
float H(vec2 uv) {
  vec3 c = brickCell(uv);
  vec2 f = c.xy;
  float mx = smoothstep(0.0, 0.035, f.x) * smoothstep(1.0, 0.965, f.x);
  float my = smoothstep(0.0, 0.08, f.y) * smoothstep(1.0, 0.92, f.y);
  float chip = smoothstep(0.62, 0.7, kTileFbm(uv, 24.0, 3, c.z * 10.0));
  return mx * my * (0.85 + kTileFbm(uv, 32.0, 3, 2.0) * 0.15) - chip * 0.25 * mx * my;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 c = brickCell(uv);
  vec3 b1 = vec3(0.36, 0.13, 0.08);
  vec3 b2 = vec3(0.52, 0.24, 0.15);
  vec3 b3 = vec3(0.28, 0.12, 0.09);
  vec3 brick = mix(mix(b1, b2, c.z), b3, step(0.85, c.z));
  brick *= 0.85 + kTileFbm(uv, 20.0, 4, c.z * 5.0) * 0.3;
  float soot = smoothstep(0.55, 0.8, kTileFbm(uv, 3.0, 4, 9.0));
  brick = mix(brick, brick * 0.45, soot * 0.6);
  vec3 mortar = vec3(0.48, 0.45, 0.4) * (0.85 + kTileValue(uv * 140.0, vec2(140.0), 3.0) * 0.3);
  float isMortar = 1.0 - smoothstep(0.35, 0.6, h);
  alb = mix(brick, mortar, isMortar);
  rough = mix(0.82, 0.95, isMortar);
  ao = mix(0.55, 1.0, smoothstep(0.2, 0.7, h));
  metal = 0.0;
}`},concrete:{hero:!0,normal:1.8,body:`
float H(vec2 uv) {
  vec3 pores = kTileWorley(uv, 70.0, 1.0);
  float pore = smoothstep(0.12, 0.0, pores.x) * step(0.6, pores.z);
  float seam = smoothstep(0.004, 0.0, abs(fract(uv.y * 2.0) - 0.5) - 0.497);
  vec2 tie = fract(uv * 4.0) - 0.5;
  float tieHole = smoothstep(0.03, 0.02, length(tie));
  vec3 cr = kTileWorley(uv, 3.0, 5.0);
  float crack = smoothstep(0.012, 0.0, cr.y - cr.x) * smoothstep(0.6, 0.66, kTileFbm(uv, 2.0, 3, 4.0));
  return 0.7 + kTileFbm(uv, 10.0, 4, 2.0) * 0.12 - pore * 0.3 - seam * 0.3 - tieHole * 0.4 - crack * 0.4;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 base = vec3(0.42, 0.41, 0.39) * (0.86 + kTileFbm(uv, 5.0, 5, 3.0) * 0.28);
  float stain = smoothstep(0.5, 0.85, kTileFbm(vec2(uv.x * 2.0, uv.y), 4.0, 4, 6.0));
  base = mix(base, base * vec3(0.72, 0.7, 0.66), stain);
  float streak = smoothstep(0.55, 0.9, kTilePerlin(vec2(uv.x * 40.0, uv.y * 3.0), vec2(40.0, 3.0), 7.0));
  base *= 1.0 - streak * 0.18;
  float moss = smoothstep(0.66, 0.78, kTileFbm(uv, 3.0, 4, 19.0));
  alb = mix(base, vec3(0.16, 0.19, 0.09), moss * 0.6);
  rough = 0.88 - stain * 0.08;
  ao = mix(0.4, 1.0, smoothstep(0.35, 0.68, h));
  metal = 0.0;
}`},plaster:{normal:1.6,body:`
float H(vec2 uv) {
  float stucco = kTileFbm(uv, 28.0, 4, 1.0);
  vec3 cr = kTileWorley(uv, 3.0, 2.0);
  float crack = smoothstep(0.01, 0.0, cr.y - cr.x) * smoothstep(0.58, 0.64, kTileFbm(uv, 2.0, 3, 8.0));
  float chip = smoothstep(0.64, 0.68, kTileFbm(uv, 4.0, 5, 12.0));
  return 0.6 + stucco * 0.25 - crack * 0.4 - chip * 0.25;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float chip = smoothstep(0.64, 0.68, kTileFbm(uv, 4.0, 5, 12.0));
  vec3 paint = vec3(0.72, 0.68, 0.6) * (0.88 + kTileFbm(uv, 6.0, 4, 2.0) * 0.2);
  float streak = smoothstep(0.4, 1.0, kTilePerlin(vec2(uv.x * 30.0, uv.y * 2.0), vec2(30.0, 2.0), 4.0));
  paint *= 1.0 - streak * 0.22;
  vec3 brickUnder = vec3(0.34, 0.16, 0.1);
  alb = mix(paint, brickUnder, chip);
  rough = 0.9;
  ao = mix(0.5, 1.0, smoothstep(0.3, 0.6, h));
  metal = 0.0;
}`},corrugated:{hero:!0,normal:2.2,body:`
float H(vec2 uv) {
  float wave = 0.5 + 0.5 * sin(uv.x * 6.2831853 * 14.0);
  float dent = kTileFbm(uv, 3.0, 3, 5.0) * 0.15;
  return wave * 0.85 + dent;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float rustN = kTileFbm(uv, 4.0, 5, 3.0);
  float drip = kTilePerlin(vec2(uv.x * 28.0, uv.y * 2.0), vec2(28.0, 2.0), 6.0);
  float rust = smoothstep(0.42, 0.62, rustN + (drip - 0.5) * 0.35 + (1.0 - h) * 0.12);
  vec3 zinc = vec3(0.55, 0.56, 0.57) * (0.8 + kTileFbm(uv, 12.0, 3, 2.0) * 0.3);
  vec3 r1 = vec3(0.32, 0.12, 0.04);
  vec3 r2 = vec3(0.5, 0.25, 0.09);
  vec3 rustC = mix(r1, r2, kTileFbm(uv, 20.0, 3, 8.0));
  alb = mix(zinc, rustC, rust);
  rough = mix(0.38, 0.92, rust);
  ao = mix(0.6, 1.0, h);
  metal = 1.0 - rust;
}`},shingles:{normal:2.6,body:`
vec3 tab(vec2 uv) {
  vec2 p = uv * vec2(6.0, 10.0);
  float row = floor(p.y);
  p.x += mod(row, 2.0) * 0.5 + kHash12(vec2(row, 1.0)) * 0.2;
  vec2 id = floor(p);
  return vec3(fract(p), kHash12(mod(id, vec2(6.0, 10.0)) + 3.0));
}
float H(vec2 uv) {
  vec3 t = tab(uv);
  float slope = t.y;
  float gapX = smoothstep(0.0, 0.03, t.x) * smoothstep(1.0, 0.97, t.x);
  float missing = step(0.94, t.z);
  return (slope * 0.7 + 0.2) * gapX * (1.0 - missing * 0.8) + kTileValue(uv * 300.0, vec2(300.0), 1.0) * 0.08;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 t = tab(uv);
  vec3 c = mix(vec3(0.12, 0.11, 0.105), vec3(0.22, 0.19, 0.17), t.z);
  c *= 0.85 + kTileValue(uv * 300.0, vec2(300.0), 1.0) * 0.3;
  float moss = smoothstep(0.6, 0.75, kTileFbm(uv, 4.0, 4, 7.0)) * (1.0 - t.y);
  c = mix(c, vec3(0.13, 0.17, 0.07), moss * 0.7);
  float missing = step(0.94, t.z);
  alb = mix(c, vec3(0.2, 0.15, 0.1), missing);
  rough = 0.9;
  ao = mix(0.35, 1.0, smoothstep(0.0, 0.4, t.y));
  metal = 0.0;
}`},paint:{normal:1.4,body:`
float H(vec2 uv) {
  float chip = smoothstep(0.7, 0.73, kTileFbm(uv, 9.0, 5, 2.0));
  return 0.7 - chip * 0.15 + kTileFbm(uv, 30.0, 3, 1.0) * 0.03;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  // Mostly sound paint: small chips, a little rust in the worst of them, light dust.
  float chipN = kTileFbm(uv, 9.0, 5, 2.0);
  float chip = smoothstep(0.7, 0.73, chipN);
  float rust = smoothstep(0.77, 0.81, chipN);
  vec3 paint = uColorA * (0.9 + kTileFbm(uv, 6.0, 4, 3.0) * 0.12);
  float dust = smoothstep(0.5, 0.9, kTileFbm(uv, 3.0, 3, 9.0)) * 0.2;
  paint = mix(paint, vec3(0.45, 0.42, 0.37), dust);
  vec3 primer = vec3(0.35, 0.36, 0.37);
  vec3 rustC = vec3(0.36, 0.15, 0.05);
  alb = mix(mix(paint, primer, chip), rustC, rust);
  rough = mix(0.3 + dust * 0.4, 0.9, chip);
  ao = 1.0 - chip * 0.2;
  metal = (chip - rust) * 0.8;
}`},rust:{normal:2.4,body:`
float H(vec2 uv) {
  float scale = kTileFbm(uv, 14.0, 5, 4.0);
  float pits = smoothstep(0.12, 0.0, kTileWorley(uv, 30.0, 2.0).x);
  return scale * 0.7 - pits * 0.3;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float n = kTileFbm(uv, 8.0, 5, 6.0);
  vec3 a = vec3(0.24, 0.09, 0.035);
  vec3 b = vec3(0.47, 0.22, 0.08);
  vec3 c = vec3(0.16, 0.12, 0.1);
  alb = mix(mix(a, b, smoothstep(0.3, 0.7, n)), c, smoothstep(0.65, 0.85, h));
  float bare = smoothstep(0.7, 0.78, kTileFbm(uv, 4.0, 4, 13.0));
  alb = mix(alb, vec3(0.4, 0.4, 0.41), bare);
  rough = mix(0.9, 0.45, bare);
  ao = mix(0.5, 1.0, h);
  metal = bare;
}`},bark:{normal:3.2,body:`
float H(vec2 uv) {
  float ridges = kTileWorley(vec2(uv.x * 4.0, uv.y), 2.0, 3.0).x;
  float fiss = kTilePerlin(vec2(uv.x * 10.0, uv.y * 2.0), vec2(10.0, 2.0), 5.0);
  return smoothstep(0.0, 0.6, ridges) * 0.5 + fiss * 0.4 + kTileFbm(uv, 16.0, 3, 1.0) * 0.1;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 dark = vec3(0.07, 0.05, 0.035);
  vec3 lite = vec3(0.24, 0.19, 0.14);
  alb = mix(dark, lite, smoothstep(0.25, 0.85, h));
  float moss = smoothstep(0.6, 0.72, kTileFbm(uv, 3.0, 4, 8.0));
  alb = mix(alb, vec3(0.12, 0.16, 0.06), moss * 0.6);
  rough = 0.95;
  ao = mix(0.35, 1.0, smoothstep(0.1, 0.7, h));
  metal = 0.0;
}`},cloth:{normal:1.2,body:`
float H(vec2 uv) {
  vec2 p = uv * 96.0;
  float twill = 0.5 + 0.5 * sin((p.x + p.y) * 3.14159);
  float warp = 0.5 + 0.5 * sin(p.x * 6.2831853);
  float weft = 0.5 + 0.5 * sin(p.y * 6.2831853);
  float wrinkle = kTileFbm(uv, 3.0, 4, 5.0);
  return mix(warp, weft, step(0.5, fract(p.x * 0.5 + p.y * 0.5))) * 0.25 + twill * 0.15 + wrinkle * 0.6;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 base = vec3(0.7) * (0.85 + kTileFbm(uv, 8.0, 3, 2.0) * 0.25);
  float wear = smoothstep(0.55, 0.85, kTileFbm(uv, 5.0, 4, 9.0));
  float stain = smoothstep(0.62, 0.8, kTileFbm(uv, 3.0, 4, 13.0));
  alb = mix(base, base * 1.18, wear * 0.4);
  alb = mix(alb, alb * vec3(0.55, 0.45, 0.38), stain * 0.7);
  rough = 0.92;
  ao = mix(0.7, 1.0, h);
  metal = 0.0;
}`},skin:{normal:.7,body:`
float H(vec2 uv) {
  float pores = smoothstep(0.18, 0.0, kTileWorley(uv, 90.0, 1.0).x);
  return 0.6 - pores * 0.2 + kTileFbm(uv, 12.0, 3, 2.0) * 0.1;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float mottle = kTileFbm(uv, 6.0, 4, 3.0);
  alb = vec3(0.8, 0.72, 0.66) * (0.9 + mottle * 0.15);
  alb = mix(alb, alb * vec3(1.05, 0.88, 0.85), smoothstep(0.55, 0.8, kTileFbm(uv, 3.0, 3, 7.0)) * 0.5);
  rough = 0.52 + (1.0 - h) * 0.15;
  ao = 1.0;
  metal = 0.0;
}`},zskin:{normal:1.6,body:`
float H(vec2 uv) {
  vec3 v = kTileWorley(uv, 7.0, 4.0);
  float vein = smoothstep(0.03, 0.0, v.y - v.x);
  float sore = smoothstep(0.6, 0.7, kTileFbm(uv, 5.0, 4, 2.0));
  return 0.55 + vein * 0.15 - sore * 0.25 + kTileFbm(uv, 24.0, 3, 1.0) * 0.12;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 v = kTileWorley(uv, 7.0, 4.0);
  float vein = smoothstep(0.03, 0.0, v.y - v.x);
  float bruise = smoothstep(0.45, 0.75, kTileFbm(uv, 3.0, 4, 6.0));
  float sore = smoothstep(0.6, 0.7, kTileFbm(uv, 5.0, 4, 2.0));
  float grime = smoothstep(0.5, 0.8, kTileFbm(uv, 8.0, 3, 11.0));
  vec3 c = vec3(0.7, 0.72, 0.62);
  c = mix(c, vec3(0.42, 0.38, 0.5), bruise * 0.5);
  c = mix(c, vec3(0.25, 0.3, 0.35), vein * 0.6);
  c = mix(c, vec3(0.32, 0.05, 0.04), sore * 0.85);
  alb = c * (1.0 - grime * 0.35);
  rough = mix(0.62, 0.3, sore);
  ao = mix(0.6, 1.0, h);
  metal = 0.0;
}`},gunmetal:{normal:.8,body:`
float H(vec2 uv) {
  return 0.6 + kTileValue(vec2(uv.x * 600.0, uv.y * 8.0), vec2(600.0, 8.0), 1.0) * 0.06 + kTileFbm(uv, 20.0, 3, 2.0) * 0.06;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float wear = smoothstep(0.6, 0.75, kTileFbm(uv, 6.0, 4, 3.0));
  alb = mix(vec3(0.08, 0.085, 0.09), vec3(0.42, 0.42, 0.43), wear);
  rough = mix(0.42, 0.28, wear) + kTileValue(uv * 200.0, vec2(200.0), 5.0) * 0.08;
  ao = 1.0;
  metal = 1.0;
}`},crate:{normal:2.4,body:`
float H(vec2 uv) {
  float fx = fract(uv.x * 5.0);
  float slat = smoothstep(0.0, 0.04, fx) * smoothstep(1.0, 0.96, fx);
  float frame = step(0.88, max(abs(uv.x - 0.5), abs(uv.y - 0.5)) * 2.0);
  float diag = smoothstep(0.06, 0.04, abs(uv.x - uv.y));
  float g = kTileValue(vec2(uv.x * 900.0, uv.y * 6.0), vec2(900.0, 6.0), 1.0);
  return max(slat * 0.6 + g * 0.08, max(frame, diag) * 0.9);
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float tone = kHash12(vec2(floor(uv.x * 5.0), 2.0));
  vec3 wood = mix(vec3(0.33, 0.24, 0.14), vec3(0.5, 0.38, 0.24), tone);
  wood *= 0.85 + kTileValue(vec2(uv.x * 900.0, uv.y * 6.0), vec2(900.0, 6.0), 1.0) * 0.25;
  float stencil = step(0.25, uv.x) * step(uv.x, 0.75) * step(0.42, uv.y) * step(uv.y, 0.58)
    * step(0.5, kTileValue(uv * vec2(24.0, 48.0), vec2(24.0, 48.0), 4.0));
  alb = mix(wood, vec3(0.06, 0.06, 0.05), stencil * 0.7);
  rough = 0.85;
  ao = mix(0.4, 1.0, smoothstep(0.0, 0.5, h));
  metal = 0.0;
}`},leaves:{normal:1.5,body:`
float leafMask(vec2 uv, out float vein) {
  vec3 w = kTileWorley(uv, 6.0, 5.0);
  vec2 p = uv * 6.0;
  vec2 c = floor(p) + kHash22(mod(floor(p), vec2(6.0)) + 5.0 * 7.7);
  vec2 d = p - c;
  float a = w.z * 6.28;
  vec2 r = vec2(cos(a) * d.x + sin(a) * d.y, -sin(a) * d.x + cos(a) * d.y);
  float leaf = smoothstep(0.02, -0.02, length(r * vec2(1.0, 1.9)) - 0.42);
  vein = smoothstep(0.03, 0.0, abs(r.y)) * leaf;
  return max(leaf, step(w.x, 0.25));
}
float H(vec2 uv) {
  float vein;
  float m = leafMask(uv, vein);
  return m * 0.6 - vein * 0.2 + kTileFbm(uv, 8.0, 3, 2.0) * 0.2;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float vein;
  float m = leafMask(uv, vein);
  float tone = kTileFbm(uv, 4.0, 3, 9.0);
  alb = mix(vec3(0.06, 0.1, 0.03), vec3(0.17, 0.22, 0.06), tone);
  alb = mix(alb, vec3(0.28, 0.2, 0.06), smoothstep(0.62, 0.75, kTileFbm(uv, 3.0, 3, 21.0)) * 0.6);
  alb += vein * 0.04;
  rough = 0.72;
  ao = mix(0.5, 1.0, h);
  metal = m;
}`}},Ud=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;function Wd(e){return`
precision highp float;
layout(location = 0) out vec4 oAlbedo;
layout(location = 1) out vec4 oNrao;
varying vec2 vUv;
uniform float uTexel;
uniform float uNormal;
uniform vec3 uColorA;
${Bd}
${e.body}
void main() {
  vec2 uv = vUv;
  float h = H(uv);
  float e = uTexel;
  float hx = H(fract(uv + vec2(e, 0.0))) - H(fract(uv - vec2(e, 0.0)));
  float hy = H(fract(uv + vec2(0.0, e))) - H(fract(uv - vec2(0.0, e)));
  // Height differences across two texels, normalised so strength is resolution independent.
  vec3 n = normalize(vec3(-hx * uNormal, -hy * uNormal, 1.0));
  vec3 alb;
  float rough;
  float ao;
  float metal;
  S(uv, h, alb, rough, ao, metal);
  #ifdef ALPHA_HEIGHT
  oAlbedo = vec4(clamp(alb, 0.0, 1.0), clamp(h, 0.0, 1.0));
  #else
  oAlbedo = vec4(clamp(alb, 0.0, 1.0), clamp(metal, 0.0, 1.0));
  #endif
  oNrao = vec4(n.xy * 0.5 + 0.5, clamp(rough, 0.04, 1.0), clamp(ao, 0.0, 1.0));
}
`}var Gd=class{renderer;heroSize;cache=new Map;targets=[];quad;cam=new Hs(-1,1,1,-1,0,1);aniso;constructor(e,t){this.renderer=e,this.heroSize=t;let n=new ui;n.setAttribute(`position`,new U([-1,-1,0,3,-1,0,-1,3,0],3)),n.setAttribute(`uv`,new U([0,0,2,0,0,2],2)),this.quad=new W(n),this.quad.frustumCulled=!1,this.aniso=Math.min(16,e.capabilities.getMaxAnisotropy())}get(e,t={}){let n=`${e}:${t.variant??``}`,r=this.cache.get(n);if(r)return r;let i=Hd[e],a=i.hero?this.heroSize:Math.max(256,this.heroSize/2),o=new Mn(a,a,{count:2,type:ce,format:Ce,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:se,magFilter:ae,wrapS:te,wrapT:te});o.textures[0].colorSpace=vt,o.textures[1].colorSpace=``;for(let e of o.textures)e.anisotropy=this.aniso,e.wrapS=e.wrapT=te;let s=new ss({glslVersion:Tt,vertexShader:Ud,fragmentShader:Wd(i),defines:i.alphaHeight?{ALPHA_HEIGHT:``}:{},uniforms:{uTexel:{value:1/a},uNormal:{value:i.normal*(a/1024)*1.6},uColorA:{value:new H(t.color??7829367)}},depthTest:!1,depthWrite:!1});this.quad.material=s;let c=this.renderer.getRenderTarget();this.renderer.setRenderTarget(o),this.renderer.render(this.quad,this.cam),this.renderer.setRenderTarget(c),s.dispose(),this.targets.push(o);let l={map:o.textures[0],nrao:o.textures[1],size:a};return this.cache.set(n,l),l}dispose(){for(let e of this.targets)e.dispose();this.targets=[],this.cache.clear(),this.quad.geometry.dispose()}};function Kd(e,t=1){let n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),r.fragmentShader=r.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness;
#ifdef USE_NORMALMAP
  vec4 kNrao = texture2D( normalMap, vNormalMapUv );
  roughnessFactor *= kNrao.b;
#else
  vec4 kNrao = vec4( 0.5, 0.5, 1.0, 1.0 );
#endif`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metalness;
#if defined( USE_MAP ) && !defined( KD_NO_METAL_MASK )
  metalnessFactor *= sampledDiffuseColor.a;
#endif`).replace(`#include <normal_fragment_maps>`,`#ifdef USE_NORMALMAP_TANGENTSPACE
  vec3 mapN = vec3( kNrao.rg * 2.0 - 1.0, 0.0 );
  mapN.xy *= normalScale;
  mapN.z = sqrt( max( 1e-4, 1.0 - dot( mapN.xy, mapN.xy ) ) );
  normal = normalize( tbn * mapN );
#endif`).replace(`#include <aomap_fragment>`,`{
  float ambientOcclusion = mix( 1.0, kNrao.a, ${t.toFixed(3)} );
  reflectedLight.indirectDiffuse *= ambientOcclusion;
  #if defined( USE_ENVMAP ) && defined( STANDARD )
    float dotNVk = saturate( dot( geometryNormal, geometryViewDir ) );
    reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNVk, ambientOcclusion, material.roughness );
  #endif
}`)};let r=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>`${r()}|kdpbr${t}`}function qd(e,t={}){let n=new ls({color:t.color??16777215,map:e.map,normalMap:e.nrao,roughness:t.roughness??1,metalness:t.metalness??1,side:t.side??0,vertexColors:!!t.vertexColors,flatShading:!!t.flatShading});return n.normalScale.set(t.normalScale??1,t.normalScale??1),t.emissive!==void 0&&(n.emissive.set(t.emissive),n.emissiveIntensity=t.emissiveIntensity??1),t.alphaTest&&(n.alphaTest=t.alphaTest),t.puddles&&(n.defines={...n.defines,KD_PUDDLES:``}),t.dry&&(n.defines={...n.defines,KD_DRY:``}),t.noMetalMask&&(n.defines={...n.defines,KD_NO_METAL_MASK:``}),Kd(n,t.aoStrength??1),n}function Jd(e,t,n=0){let r=e.attributes.position;e.attributes.normal||e.computeVertexNormals();let i=e.attributes.normal,a=new Float32Array(r.count*2),o=1/t;for(let e=0;e<r.count;e++){let t=r.getX(e),s=r.getY(e),c=r.getZ(e),l=Math.abs(i.getX(e)),u=Math.abs(i.getY(e)),d=Math.abs(i.getZ(e)),f,p;u>=l&&u>=d?(f=t,p=c):l>=d?(f=c*Math.sign(i.getX(e)||1),p=s):(f=-t*Math.sign(i.getZ(e)||1),p=s),a[e*2]=f*o+n,a[e*2+1]=p*o+n*.37}return e.setAttribute(`uv`,new Xr(a,2)),e}var Yd={},Xd=null,Zd=null,Qd=new Map;function $d(e){Xd=e,Qd.clear();let t=(t,n)=>e.get(t,n),n=(e,n={},r)=>i=>qd(t(e,r),{...n,vertexColors:i}),r=e=>t=>new ls({...e,vertexColors:t}),i=(e,t)=>n(`paint`,{metalness:1},{color:e,variant:t});Zd={grass:n(`grass`,{metalness:0,puddles:!0}),dirt:n(`dirt`,{metalness:0,puddles:!0}),wood:n(`planks`,{metalness:1}),planks:n(`planks`,{metalness:1}),siding:n(`siding`,{metalness:0}),bark:n(`bark`,{metalness:0}),brick:n(`brick`,{metalness:0}),concrete:n(`concrete`,{metalness:0,puddles:!0}),plaster:n(`plaster`,{metalness:0}),rust:n(`rust`,{metalness:1}),corrugated:n(`corrugated`,{metalness:1}),shingles:n(`shingles`,{metalness:0}),metal:n(`gunmetal`,{color:12106946,metalness:1,roughness:1.3}),darkMetal:n(`gunmetal`,{color:8027782,metalness:1,roughness:1.4}),gunMetal:n(`gunmetal`,{metalness:1}),polymer:r({color:1315862,roughness:.6,metalness:.05}),stock:n(`planks`,{color:10119748,metalness:0,roughness:.8}),asphalt:n(`asphalt`,{metalness:0,puddles:!0}),roadPaint:n(`asphalt`,{color:16777215,metalness:0,puddles:!0}),leaf:n(`leaves`,{metalness:0,noMetalMask:!0}),pine:n(`leaves`,{color:10135696,metalness:0,noMetalMask:!0}),water:r({color:1714732,roughness:.05,metalness:0}),rock:n(`rock`,{metalness:0,noMetalMask:!0}),stone:n(`rock`,{color:5919308,metalness:0,noMetalMask:!0}),crop:n(`grass`,{color:14205040,metalness:0,noMetalMask:!0,side:2}),glow:r({color:16764040,emissive:16752714,emissiveIntensity:3.5,roughness:.4}),lampGlow:r({color:16773328,emissive:16767136,emissiveIntensity:9,roughness:.3}),glass:r({color:10466496,roughness:.04,metalness:.1,transparent:!0,opacity:.35}),darkGlass:r({color:395274,roughness:.06,metalness:.4}),interior:r({color:131586,roughness:1,metalness:0}),skin:()=>af(12886138),cloth:()=>sf(4872264),boot:n(`cloth`,{color:2761244,metalness:0,roughness:.75}),blade:r({color:13160664,roughness:.16,metalness:1}),crate:n(`crate`,{metalness:0}),dropCrate:i(4872760,`olive`),trim:n(`paint`,{metalness:.3},{color:14209732,variant:`trim`}),tire:r({color:1118482,roughness:.92,metalness:0}),canvasOlive:n(`cloth`,{color:5922872,metalness:0,side:2}),canvasWhite:n(`cloth`,{color:14210248,metalness:0,side:2}),sandbag:n(`cloth`,{color:11048048,metalness:0}),hay:n(`grass`,{color:15255680,metalness:0,noMetalMask:!0}),paintRed:i(6953492,`red`),paintBlue:i(2308170,`blue`),paintOlive:i(4082218,`olivecar`),paintWhite:i(12433581,`white`),paintYellow:i(10123800,`yellow`),containerRed:n(`corrugated`,{color:11554880,metalness:.4}),containerBlue:n(`corrugated`,{color:4876954,metalness:.4}),containerGreen:n(`corrugated`,{color:5929552,metalness:.4}),ember:r({color:2230272,emissive:16734736,emissiveIntensity:2.2,roughness:1}),wire:r({color:1381658,roughness:.6,metalness:.5})};for(let e of Object.keys(Zd))Yd[e]=Zd[e](!1)}function ef(e){let t=Qd.get(e);if(t)return t;if(!Zd)throw Error(`materials not initialised`);let n=e===`skin`||e===`cloth`?Yd[e]:Zd[e](!0);return Qd.set(e,n),n}var tf=new Map,nf=new Map,rf=new Map;function af(e){let t=tf.get(e);if(t)return t;if(!Xd)throw Error(`materials not initialised`);let n=qd(Xd.get(`skin`),{color:e,metalness:0,roughness:1,normalScale:.6,dry:!0});return tf.set(e,n),n}function of(e){let t=rf.get(e);if(t)return t;if(!Xd)throw Error(`materials not initialised`);let n=qd(Xd.get(`zskin`),{color:e,metalness:0,roughness:1});return rf.set(e,n),n}function sf(e){let t=nf.get(e);if(t)return t;if(!Xd)throw Error(`materials not initialised`);let n=qd(Xd.get(`cloth`),{color:e,metalness:0,roughness:1});return nf.set(e,n),n}function cf(e,t={}){let n=t.w??512,r=t.h??128,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);if(t.bg){a.fillStyle=t.bg,a.fillRect(0,0,n,r);for(let e=0;e<260;e++)a.fillStyle=`rgba(${Math.random()<.5?`0,0,0`:`255,255,255`},${Math.random()*.06})`,a.fillRect(Math.random()*n,Math.random()*r,2+Math.random()*30,1+Math.random()*6)}if(a.fillStyle=t.fg??`#f0e8d8`,a.font=t.font??`bold ${Math.round(r*.55)}px "Arial Narrow", Arial, sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,t.spray){a.shadowColor=t.fg??`#f0e8d8`,a.shadowBlur=r*.06,a.save(),a.translate(n/2,r/2),a.rotate((Math.random()-.5)*.12),a.fillText(e,0,0),a.restore(),a.shadowBlur=0;for(let e=0;e<9;e++){let e=n*(.15+Math.random()*.7);a.fillRect(e,r*.6,2,r*(.1+Math.random()*.3))}}else a.fillText(e,n/2,r/2+r*.03);let o=new _a(i);return o.colorSpace=vt,o.anisotropy=4,o}function lf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ui,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=uf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=uf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function uf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Xr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var df={sunDir:new Float32Array([.4,.6,.3]),sunCol:new Float32Array([1,.8,.6]),params:new Float32Array([.012,.08,0,160]),wet:new Float32Array([0,0,0,0]),wind:new Float32Array([.8,.6,.4,0])},ff=!1,pf=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorldPos;
#endif
`,mf=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  // viewMatrix is rigid, so its inverse is the transpose of the rotation.
  vFogWorldPos = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
#endif
`,hf=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying vec3 vFogWorldPos;
  uniform vec3 fogSunDir;
  uniform vec3 fogSunCol;
  uniform vec4 fogParams;
  uniform vec4 wetParams;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif

  float kPuddleHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float kPuddleNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(kPuddleHash(i), kPuddleHash(i + vec2(1.0, 0.0)), u.x),
               mix(kPuddleHash(i + vec2(0.0, 1.0)), kPuddleHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
#endif
`,gf=`
#ifdef USE_FOG
  {
    vec3 fogRay = vFogWorldPos - cameraPosition;
    float fogDist = length(fogRay);
    vec3 fogDir = fogRay / max(fogDist, 1e-4);
    float fFall = max(fogParams.y, 1e-4);
    float camH = cameraPosition.y - fogParams.z;
    float rd = fogDir.y * fFall;
    float base = fogParams.x * exp(-camH * fFall);
    // Analytic integral of an exponential height fog along the view ray.
    float amt = abs(rd) > 1e-4 ? base * (1.0 - exp(-fogDist * rd)) / rd : base * fogDist;
    float fogFactor = 1.0 - exp(-max(amt, 0.0));
    #ifndef FOG_EXP2
      fogFactor = max(fogFactor, smoothstep(fogNear, fogFar, vFogDepth));
    #endif
    float sunAmt = pow(max(dot(fogDir, fogSunDir), 0.0), 6.0);
    vec3 fCol = mix(fogColor, fogSunCol, sunAmt);
    #ifdef KD_ADDITIVE
      gl_FragColor.rgb *= 1.0 - fogFactor;
    #else
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fCol, fogFactor);
    #endif
  }
#endif
`,_f=`
#if defined( USE_FOG ) && !defined( KD_DRY )
  {
    vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
    float upness = clamp(dot(normal, upV), 0.0, 1.0);
    float wet = wetParams.x * mix(0.45, 1.0, upness);
    float porous = 1.0 - metalnessFactor;
    diffuseColor.rgb *= mix(1.0, 0.62, wet * porous);
    roughnessFactor = mix(roughnessFactor, max(0.1, roughnessFactor * 0.35), wet);
    #ifdef KD_PUDDLES
      float pn = kPuddleNoise(vFogWorldPos.xz * 0.19) * 0.65 + kPuddleNoise(vFogWorldPos.xz * 0.71) * 0.35;
      float puddle = wetParams.y * smoothstep(0.52, 0.66, pn) * smoothstep(0.9, 0.98, upness);
      // Rain rings: expanding ripples on a jittered grid.
      vec2 rc = vFogWorldPos.xz * 2.3;
      vec2 ci = floor(rc);
      vec2 cf = fract(rc) - 0.5;
      float ph = fract(wetParams.z * 0.9 + kPuddleHash(ci) * 7.0);
      float ring = sin(clamp(length(cf) - ph * 0.5, -0.05, 0.05) * 62.8) * (1.0 - ph) * wetParams.w;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.45, puddle);
      roughnessFactor = mix(roughnessFactor, 0.03, puddle);
      normal = normalize(mix(normal, upV, puddle * 0.9) + puddle * ring * 0.15 * vec3(cf.x, 0.0, cf.y));
    #endif
  }
#endif
`;function vf(){if(ff)return;ff=!0;let e=G;e.fog_pars_vertex=pf,e.fog_vertex=mf,e.fog_pars_fragment=hf,e.fog_fragment=gf,e.lights_physical_fragment=_f+e.lights_physical_fragment;let t=gc;for(let e of Object.keys(t)){let n=t[e].uniforms;!n||!(`fogColor`in n)||Object.assign(n,yf())}}function yf(){return{fogSunDir:{value:df.sunDir},fogSunCol:{value:df.sunCol},fogParams:{value:df.params},wetParams:{value:df.wet}}}function bf(){return{...is.clone(K.fog),...yf()}}function xf(e,t,n,r){e[0]=t,e[1]=n,e[2]=r}var Sf=470/256,Cf=235,wf=26,Tf=-.32,Ef={x:-152,z:12,rx:36,rz:25};function Df(e,t,n,r,i){let a=Math.sin(n)*r*.5,o=Math.cos(n)*r*.5;return{ax:e-a,az:t-o,bx:e+a,bz:t+o,hw:i/2}}var Of=[Df(0,0,0,420,9),Df(0,0,Math.PI/2,420,9),Df(60,-60,.4,220,8),Df(-40,80,-.3,180,8)],kf=[[0,2.5,42,60],[118,8,36,52],[52,-128,26,40],[108,98,24,36],[158,-78,24,36],[-78,52,16,26],[-42,86,12,22],[168,58,15,25],[-150,8,6,12],[-95,-70,10,20],[8,108,10,18]];function Af(e){let t=(e-126)/30;return 12-18*Math.sin(e*.018)-22*Math.exp(-t*t)}function jf(e,t,n){let r=n.bx-n.ax,i=n.bz-n.az,a=Math.max(0,Math.min(1,((e-n.ax)*r+(t-n.az)*i)/(r*r+i*i)));return Math.hypot(e-(n.ax+r*a),t-(n.az+i*a))}function Mf(e,t){let n=1e9;for(let r of Of)n=Math.min(n,jf(e,t,r)-r.hw);return n}function Nf(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function Pf(e,t){let n=e*374761393+t*668265263|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function Ff(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=Pf(n,r),l=Pf(n+1,r),u=Pf(n,r+1),d=Pf(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function If(e,t,n){let r=0,i=.5,a=0;for(let o=0;o<n;o++){r+=Ff(e,t)*i,a+=i;let n=e*1.6+t*1.2+17.3;t=-e*1.2+t*1.6+5.1,e=n,i*=.5}return r/a}function Lf(e,t){let n=(If(e*.011,t*.011,5)-.45)*9+1.3;n+=(If(e*.045+40,t*.045,3)-.5)*1.6;let r=Nf(-118,-178,t);return n+=r*(8+If(e*.02,t*.02+9,4)*10),n+=Nf(175,260,Math.max(Math.abs(e),Math.abs(t)))*16,n+=Nf(300,1100,Math.hypot(e,t))*(70+If(e*.004,t*.004,4)*120),n}function Rf(e,t){let n=Lf(e,t);for(let[r,i,a,o]of kf){let s=Math.hypot(e-r,t-i);if(s<o){let e=i<-150?Lf(r,i):0;n+=(e-n)*(1-Nf(a,o,s))}}{let r=Math.hypot(e-6,t+174);r<26&&(n+=(Lf(6,-174)-n)*(1-Nf(12,26,r)))}let r=1-Nf(3.2,7.5,Math.abs(t-Af(e)));r>0&&Math.abs(e)<230&&(n+=(-1.9-n)*r);let i=Math.hypot((e-Ef.x)/Ef.rx,(t-Ef.z)/Ef.rz);i<1.35&&(n+=(-2.6-n)*(1-Nf(.82,1.35,i)));let a=Mf(e,t);return a<16&&(n+=(0-n)*(1-Nf(2.5,16,a))),n}var zf=(()=>{let e=1.0001,t=2;for(let n=0;n<60;n++){let n=(e+t)/2;Sf*(n**+wf-1)/(n-1)>1215?t=n:e=n}return(e+t)/2})();function Bf(e){let t=e-wf;if(t>=0&&t<=256)return-235+t*Sf;let n=Sf*(zf**+(t<0?-t:t-256)-1)/(zf-1);return t<0?-235-n:Cf+n}var Vf=`
uniform sampler2D tCtrl;
uniform vec4 uCtrlBox;
uniform sampler2D tGrassA;
uniform sampler2D tGrassN;
uniform sampler2D tDirtA;
uniform sampler2D tDirtN;
uniform sampler2D tRockA;
uniform sampler2D tRockN;
uniform sampler2D tForestA;
uniform sampler2D tForestN;
varying vec3 vTWorld;
varying vec3 vTNormal;
${zd}
vec4 kTerr;
vec3 kTerrN;
`,Hf=`
{
  vec2 wp = vTWorld.xz;
  vec3 N0 = normalize(vTNormal);
  vec4 ctrl = texture2D(tCtrl, (wp - uCtrlBox.xy) * uCtrlBox.z);
  float slope = 1.0 - N0.y;
  float n1 = kValueNoise(wp * 0.07);
  float n2 = kValueNoise(wp * 0.23 + 31.0);
  float n3 = kValueNoise(wp * 0.011 + 7.0);

  vec2 uvG = wp / 3.2;
  vec2 uvD = wp / 2.6;
  vec2 uvR = wp / 5.5;
  vec2 uvF = wp / 2.8;
  vec4 gA = texture2D(tGrassA, uvG);
  vec4 gA2 = texture2D(tGrassA, wp / 13.0 + 0.37);
  gA.rgb = mix(gA.rgb, gA2.rgb, 0.45);
  vec4 dA = texture2D(tDirtA, uvD);
  vec4 rA = texture2D(tRockA, uvR);
  vec4 fA = texture2D(tForestA, uvF);

  float wR = clamp(smoothstep(0.2, 0.36, slope + (n1 - 0.5) * 0.12) + ctrl.a * smoothstep(0.35, 0.65, n2 + ctrl.a * 0.4), 0.0, 1.0);
  float wD = clamp(ctrl.r * (0.55 + n2 * 0.6) + smoothstep(0.7, 0.86, n1 * 0.6 + n3 * 0.4) * 0.6 + ctrl.b * 0.7, 0.0, 1.0);
  float wF = clamp(ctrl.g * smoothstep(0.2, 0.55, n2 + 0.25), 0.0, 1.0);
  // Beyond the valley floor the slopes are forested, not bare rock.
  float farK = smoothstep(240.0, 420.0, max(abs(wp.x), abs(wp.y)));
  wR *= 1.0 - farK * 0.85;
  wF = max(wF, farK);
  float wG = 0.55;
  // Height-aware blending: the higher detail wins at transitions.
  float hG = gA.a + wG;
  float hD = dA.a + wD * 1.4;
  float hR = rA.a + wR * 1.8;
  float hF = fA.a + wF * 1.3;
  float hm = max(max(hG, hD), max(hR, hF)) - 0.22;
  vec4 w = max(vec4(hG, hD, hR, hF) - hm, 0.0);
  w /= max(w.x + w.y + w.z + w.w, 1e-4);

  vec3 alb = gA.rgb * w.x + dA.rgb * w.y + rA.rgb * w.z + fA.rgb * w.w;
  vec4 gN = texture2D(tGrassN, uvG);
  vec4 dN = texture2D(tDirtN, uvD);
  vec4 rN = texture2D(tRockN, uvR);
  vec4 fN = texture2D(tForestN, uvF);
  kTerr = gN * w.x + dN * w.y + rN * w.z + fN * w.w;
  // Macro variation breaks up tiling at distance.
  alb *= 0.82 + n3 * 0.3 + (n1 - 0.5) * 0.12;
  alb = mix(alb, vec3(0.035, 0.05, 0.03), farK * 0.75);
  alb = mix(alb, alb * vec3(1.08, 1.0, 0.82), smoothstep(0.55, 0.8, n3) * w.x * 0.6);
  // Mud along water: darker and smoother.
  float mud = ctrl.b * (0.6 + n2 * 0.4);
  alb = mix(alb, alb * vec3(0.55, 0.52, 0.5), mud);
  kTerr.b = mix(kTerr.b, 0.35, mud * 0.8);
  diffuseColor.rgb *= alb;

  vec3 tn = vec3(kTerr.rg * 2.0 - 1.0, 0.0);
  tn.z = sqrt(max(1e-4, 1.0 - dot(tn.xy, tn.xy)));
  vec3 T = normalize(vec3(1.0, 0.0, 0.0) - N0 * N0.x);
  vec3 B = normalize(vec3(0.0, 0.0, 1.0) - N0 * N0.z);
  kTerrN = normalize(T * tn.x + B * tn.y + N0 * tn.z);
}
`,Uf=class{heights;mesh;heightTex;ctrlTex;box=new An(-235,-235,1/470,0);ctrlData;ctrlRes=512;constructor(e){this.heights=new Float32Array(66049);for(let e=0;e<257;e++)for(let t=0;t<257;t++)this.heights[e*257+t]=Rf(-235+t*Sf,-235+e*Sf);this.heightTex=new Yi(this.heights,257,257,Ee,me),this.heightTex.minFilter=this.heightTex.magFilter=M,this.heightTex.needsUpdate=!0;let t=this.ctrlRes;this.ctrlData=new Uint8Array(t*t*4);for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=-235+(n+.5)/t*470,i=-235+(e+.5)/t*470,a=(e*t+n)*4,o=(1-Nf(0,3.5,Mf(r,i)))*.9,s=Math.hypot(r,i-2.5);o=Math.max(o,(1-Nf(6,22,s))*.75*(.6+If(r*.15,i*.15,3)*.6));for(let[e,t,n]of kf.slice(1)){let a=Math.hypot(r-e,i-t);o=Math.max(o,(1-Nf(n*.4,n*1.05,a))*.55)}let c=If(r*.03+3,i*.03,3),l=Math.max((1-Nf(30,75,Math.hypot(r+95,i+72)))*(.7+c*.5),(1-Nf(10,40,Math.hypot(r-40,i+40)))*.6*c,Nf(150,200,Math.max(Math.abs(r),Math.abs(i)))*.7),u=Math.abs(i-Af(r)),d=Math.hypot((r-Ef.x)/Ef.rx,(i-Ef.z)/Ef.rz),f=Math.max(1-Nf(4.5,9.5,u),1-Nf(.9,1.25,d)),p=Math.max(Nf(-140,-178,i)*.55,1-Nf(10,24,Math.hypot(r-6,i+174)));this.ctrlData[a]=Math.round(Math.min(1,o)*255),this.ctrlData[a+1]=Math.round(Math.min(1,l)*255),this.ctrlData[a+2]=Math.round(Math.min(1,f)*255),this.ctrlData[a+3]=Math.round(Math.min(1,p)*255)}this.ctrlTex=new Yi(this.ctrlData,t,t,Ce,ce),this.ctrlTex.minFilter=ae,this.ctrlTex.magFilter=ae,this.ctrlTex.wrapS=this.ctrlTex.wrapT=j,this.ctrlTex.needsUpdate=!0,this.mesh=new W(this.buildGeometry(),this.buildMaterial(e)),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.name=`terrain`}buildGeometry(){let e=[];for(let t=0;t<=308;t++)e.push(Bf(t));let t=new Float32Array(286443);for(let n=0;n<309;n++)for(let r=0;r<309;r++){let i=e[r],a=e[n],o=r-wf,s=n-wf,c=o>=0&&o<=256&&s>=0&&s<=256?this.heights[s*257+o]:Rf(i,a),l=(n*309+r)*3;t[l]=i,t[l+1]=c,t[l+2]=a}let n=new Uint32Array(569184),r=0;for(let e=0;e<308;e++)for(let t=0;t<308;t++){let i=e*309+t,a=i+1,o=i+309,s=o+1;n[r++]=i,n[r++]=o,n[r++]=s,n[r++]=i,n[r++]=s,n[r++]=a}let i=new ui;return i.setAttribute(`position`,new Xr(t,3)),i.setIndex(new Xr(n,1)),i.computeVertexNormals(),i.computeBoundingSphere(),i}buildMaterial(e){let t=e.get(`grass`),n=e.get(`dirt`),r=e.get(`rock`),i=e.get(`forest`),a=new ls({color:16777215,roughness:1,metalness:0});a.defines={KD_PUDDLES:``};let o={tCtrl:{value:this.ctrlTex},uCtrlBox:{value:this.box},tGrassA:{value:t.map},tGrassN:{value:t.nrao},tDirtA:{value:n.map},tDirtN:{value:n.nrao},tRockA:{value:r.map},tRockN:{value:r.nrao},tForestA:{value:i.map},tForestN:{value:i.nrao}};return a.onBeforeCompile=e=>{Object.assign(e.uniforms,o),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTWorld;
varying vec3 vTNormal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
vTNormal = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${Vf}`).replace(`#include <map_fragment>`,Hf).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * kTerr.b;`).replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix * vec4(kTerrN, 0.0)).xyz);`).replace(`#include <aomap_fragment>`,`{
  float ambientOcclusion = kTerr.a;
  reflectedLight.indirectDiffuse *= ambientOcclusion;
  float dotNVk = saturate( dot( geometryNormal, geometryViewDir ) );
  reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNVk, ambientOcclusion, material.roughness );
}`)},a.customProgramCacheKey=()=>`kd-terrain`,a}heightAt(e,t){let n=Math.max(0,Math.min(255.9999,(e+Cf)/Sf)),r=Math.max(0,Math.min(255.9999,(t+Cf)/Sf)),i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=this.heights[a*257+i],l=this.heights[a*257+i+1],u=this.heights[(a+1)*257+i],d=this.heights[(a+1)*257+i+1];return s>=o?c*(1-s)+u*(s-o)+d*o:c*(1-o)+l*(o-s)+d*s}normalAt(e,t,n){let r=Sf,i=this.heightAt(e+r,t)-this.heightAt(e-r,t),a=this.heightAt(e,t+r)-this.heightAt(e,t-r);return n.set(-i,2*r,-a).normalize()}ctrlAt(e,t){let n=this.ctrlRes,r=Math.max(0,Math.min(n-1,Math.floor((e+Cf)/470*n))),i=(Math.max(0,Math.min(n-1,Math.floor((t+Cf)/470*n)))*n+r)*4,a=this.ctrlData;return[a[i]/255,a[i+1]/255,a[i+2]/255,a[i+3]/255]}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.heightTex.dispose(),this.ctrlTex.dispose()}},Wf=`
uniform sampler2D tHeight;
uniform vec4 uTerrBox;
float terrainH(vec2 wp) {
  float n = ${257 .toFixed(1)};
  vec2 f = (wp - uTerrBox.xy) * uTerrBox.z * ${256 .toFixed(1)};
  f = clamp(f, vec2(0.0), vec2(${255.999.toFixed(3)}));
  vec2 i = floor(f);
  vec2 t = f - i;
  float h00 = texture2D(tHeight, (i + 0.5) / n).r;
  float h10 = texture2D(tHeight, (i + vec2(1.5, 0.5)) / n).r;
  float h01 = texture2D(tHeight, (i + vec2(0.5, 1.5)) / n).r;
  float h11 = texture2D(tHeight, (i + 1.5) / n).r;
  return t.y >= t.x ? h00 * (1.0 - t.y) + h01 * (t.y - t.x) + h11 * t.x
                    : h00 * (1.0 - t.x) + h10 * (t.x - t.y) + h11 * t.y;
}
`;function Gf(e){let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Kf(e,t,n){let r=e.attributes.position,i=new Float32Array(r.count*3);for(let e=0;e<r.count;e++){let a=t(r.getX(e),r.getY(e),r.getZ(e));i[e*3]=n.r*a,i[e*3+1]=n.g*a,i[e*3+2]=n.b*a}return e.setAttribute(`color`,new Xr(i,3)),e}function qf(e){let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`uv`,`color`].includes(e)||t.deleteAttribute(e);return t}function Jf(e,t,n,r=0){let i=e.attributes.position;for(let e=0;e<i.count;e++){let a=i.getX(e),o=i.getY(e),s=i.getZ(e),c=Math.atan2(s,a),l=Math.hypot(a,s),u=1+(Math.sin(c*7+n)*.5+Math.sin(c*13+n*2.3)*.3+Math.sin(c*23+o*3+n)*.2)*t;i.setXYZ(e,a*u,o-r*l*l,s*u)}e.computeVertexNormals()}function Yf(e){let t=e===0?7:3,n=[];for(let r=0;r<t;r++){let i=r/(t-1),a=2.1*(1-i*.82)+.25,o=(e===0?1.9:3.2)*(1-i*.35),s=2+i*5.6,c=new Ta(a,o,e===0?14:8,e===0?3:1,!0),l=c.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,l.getX(e)*Math.max(2,a*6),l.getY(e)*Math.max(1,o*1.6));e===0&&Jf(c,.22,r*3.7,.06),c.translate(0,s+o/2,0),n.push(qf(c))}let r=new Ta(.35,1.2,6,1);return r.translate(0,8.1,0),n.push(qf(r)),Kf(lf(n,!1),(e,t,n)=>.55+.45*Math.min(1,Math.hypot(e,n)/1.6)*(.6+t/20),new H(1,1,1))}function Xf(e,t,n){let r=new wa(t*.45,t,e,n===0?8:5,1);return r.translate(0,e/2-.2,0),Kf(qf(r),(e,t)=>.6+Math.min(.4,t/6),new H(1,1,1))}function Zf(e,t,n){let r=Gf(n),i=[],a=[],o=new z(0,1,0),s=(n,c,l,u,d)=>{let f=n.clone().addScaledVector(c,l),p=new wa(u*.62,u,l,d>1?7:5,1);p.translate(0,l/2,0);let m=new fn().setFromUnitVectors(o,c);if(p.applyQuaternion(m),p.translate(n.x,n.y,n.z),i.push(qf(p)),d<=0){a.push(f);return}let h=d===e?3+Math.floor(r()*2):2+Math.floor(r()*2);for(let e=0;e<h;e++){let n=c.clone(),i=new z(r()-.5,0,r()-.5).normalize();n.applyAxisAngle(i,.45+r()*(t?.7:.55)),n.applyAxisAngle(o,e/h*Math.PI*2+r()),n.normalize(),s(f,n,l*(.58+r()*.2),u*.6,d-1)}};return s(new z(0,-.2,0),new z(.04,1,.02).normalize(),t?3.6:3,t?.3:.36,e),{wood:Kf(lf(i,!1),(e,t)=>.65+Math.min(.35,t/10),new H(t?.85:1,t?.82:1,t?.8:1)),tips:a}}function Qf(e,t,n,r){let i=Gf(r),a=[],o=n===0?e:e.filter((e,t)=>t%3==0);for(let e of o){let r=new Ko(t*(.75+i()*.5)*(n===0?1:1.5),n===0?2:0),o=r.attributes.uv;for(let e=0;e<o.count;e++)o.setXY(e,o.getX(e)*t*5,o.getY(e)*t*3);let s=r.attributes.position;for(let e=0;e<s.count;e++){let t=1+(i()-.5)*.35;s.setXYZ(e,s.getX(e)*t,s.getY(e)*t*.8,s.getZ(e)*t)}r.computeVertexNormals(),r.translate(e.x,e.y+t*.2,e.z),a.push(qf(r))}return Kf(lf(a,!1),(e,t,n)=>.5+.5*Math.min(1,(t-2.5)/5)*.6+Math.min(.3,Math.hypot(e,n)/10),new H(1,1,1))}function $f(){let e=Zf(3,!1,7),t=Zf(3,!0,13),n=[0,1,2,3,4].map(e=>new z(Math.cos(e*1.3)*.5,.4+e%2*.3,Math.sin(e*1.3)*.5));return{pine:[{wood:Xf(3.2,.32,0),leaf:Yf(0)},{wood:Xf(3.2,.32,1),leaf:Yf(1)}],oak:[{wood:e.wood,leaf:Qf(e.tips,1.5,0,3)},{wood:Xf(3.8,.36,1),leaf:Qf(e.tips,1.5,1,3)}],dead:[{wood:t.wood,leaf:null},{wood:t.wood,leaf:null}],bush:[{wood:new ui,leaf:Qf(n,.75,0,11)},{wood:new ui,leaf:Qf(n,.75,1,11)}]}}function ep(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(r,a)=>{i?.call(e,r,a),r.uniforms.uWind={value:df.wind},r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
  vec3 iPos = instanceMatrix[3].xyz;
  mat3 kWim = mat3(instanceMatrix);
  vec3 wObj = transpose(kWim) * vec3(uWind.x, 0.0, uWind.y) / max(dot(kWim[0], kWim[0]), 1e-4);
#else
  vec3 iPos = vec3(0.0);
  vec3 wObj = vec3(uWind.x, 0.0, uWind.y);
#endif
  float hgt = max(transformed.y, 0.0);
  float ph = iPos.x * 0.13 + iPos.z * 0.11;
  float sway = sin(uWind.w * 1.1 + ph) * 0.6 + sin(uWind.w * 2.3 + ph * 2.7) * 0.3;
  float bend = uWind.z * ${t.toFixed(4)} * hgt * hgt;
  transformed.xz += wObj.xz * (sway + 0.7) * bend;
  transformed += vec3(sin(uWind.w * 7.0 + position.x * 5.0 + ph * 9.0), 0.0, cos(uWind.w * 6.1 + position.z * 5.0 + ph * 7.0))
    * ${n.toFixed(4)} * uWind.z * smoothstep(1.0, 3.0, hgt);
`)},e.customProgramCacheKey=()=>`${a()}|wind${r}`,e}var tp=`
uniform vec4 uWind;
uniform vec3 uCam;
uniform vec3 uPush;
uniform float uCell;
uniform float uGrid;
uniform float uRadius;
uniform sampler2D tCtrl;
uniform vec4 uCtrlBox;
uniform sampler2D tGrassA;
attribute float aT;
varying vec3 vGrassCol;
${Wf}
${zd}
`,np=`
  float gid = float(gl_InstanceID);
  vec2 cellIdx = vec2(mod(gid, uGrid), floor(gid / uGrid)) - uGrid * 0.5;
  vec2 baseCell = floor(uCam.xz / uCell);
  vec2 wcell = baseCell + cellIdx;
  vec2 rnd = kHash22(wcell);
  vec2 wp = (wcell + rnd) * uCell;
  float dist = length(wp - uCam.xz);
  vec4 ctrl = texture2D(tCtrl, (wp - uCtrlBox.xy) * uCtrlBox.z);
  float h0 = terrainH(wp);
  float keep = (1.0 - smoothstep(0.25, 0.55, ctrl.r)) * (1.0 - smoothstep(0.3, 0.6, ctrl.b)) * (1.0 - smoothstep(0.2, 0.5, ctrl.a))
             * (1.0 - smoothstep(0.35, 0.7, ctrl.g))
             * step(${(Tf+.25).toFixed(2)}, h0);
  float patchN = kValueNoise(wp * 0.11);
  keep *= smoothstep(0.3, 0.55, patchN + 0.15);
  float fade = 1.0 - smoothstep(uRadius * 0.6, uRadius, dist);
  float s = keep * fade * (0.65 + rnd.x * 0.7) * (0.7 + patchN * 0.6);
  float ang = rnd.y * 6.2831853;
  float ca = cos(ang);
  float sa = sin(ang);
  vec3 p = position;
  p = vec3(ca * p.x - sa * p.z, p.y, sa * p.x + ca * p.z);
  p *= vec3(1.0, s, 1.0);
  p.xz *= step(0.001, s);
  // Wind: gusts travel across the field.
  float gust = kValueNoise(wp * 0.05 - uWind.xy * uWind.w * 0.6) * 1.4;
  float w = (sin(uWind.w * 2.2 + dot(wp, vec2(0.21, 0.17))) * 0.35 + gust) * uWind.z;
  float t2 = aT * aT;
  p.xz += uWind.xy * w * t2 * 0.55 * s;
  // Part around whoever is walking through.
  vec2 dp = wp - uPush.xz;
  float pd = length(dp);
  p.xz += (dp / max(pd, 0.001)) * (1.0 - smoothstep(0.2, 1.4, pd)) * t2 * 0.6 * s;
  p.y -= (1.0 - smoothstep(0.2, 1.4, pd)) * t2 * 0.25 * s;
  vec3 transformed = vec3(wp.x, h0 - 0.03, wp.y) + p;
  vec3 gtex = texture2D(tGrassA, wp / 3.2).rgb;
  vec3 tip = mix(gtex * 2.1, vec3(0.42, 0.4, 0.18), 0.2 + rnd.x * 0.25);
  vGrassCol = mix(gtex * 0.95, tip, aT) * (0.9 + patchN * 0.25);
`,rp=class{terrain;group=new cr;colliders=[];chunks=[];grass=null;grassMat=null;grassU=null;frustum=new ha;pm=new V;sphere=new ni;density;gen;constructor(e,t,n,r,i){this.terrain=e,this.density=r,this.gen=t;let a=Gf(n^5369127),o=[],s=[.55,.75,1,1.25][r],c=Math.round(5200*s);for(let t=0;t<c;t++){let t=(a()-.5)*640,n=(a()-.5)*640,r=Math.abs(t)<222&&Math.abs(n)<222,[s,c,l,u]=r?e.ctrlAt(t,n):[0,.8,0,0],d=.05+c*.85;if(r||(d=.55),a()>d||s>.35||l>.3||u>.6)continue;let f=e.heightAt(t,n);if(r&&(f<-.32+.4||i(t,n)))continue;let p=a(),m=c>.5?p<.78?`pine`:p<.9?`dead`:`oak`:p<.42?`pine`:p<.62?`oak`:p<.8?`bush`:`dead`,h=m===`bush`?.7+a()*.7:.75+a()*.75;if(o.push({x:t,y:r?f:Rf(t,n)-.6,z:n,s:h,r:a()*Math.PI*2,kind:m}),r&&m!==`bush`&&h>1.05){let e=.32*h;this.colliders.push({minx:t-e,maxx:t+e,minz:n-e,maxz:n+e,miny:f,maxy:f+4})}}for(let t=0;t<260*s;t++){let t=(a()-.5)*420,n=(a()-.5)*420,[r,s,c]=e.ctrlAt(t,n);if(r>.3||c>.3||s>.4)continue;let l=e.heightAt(t,n);l<-.32+.4||i(t,n)||o.push({x:t,y:l,z:n,s:.6+a()*.8,r:a()*6.28,kind:`bush`})}this.buildChunks(o,t),r>0&&this.buildGrass(t,r)}buildChunks(e,t){let n=$f(),r=ep(ef(`bark`).clone(),.0025,0,`bark`);ip(ef(`bark`),r);let i=ef(`pine`);i.alphaTest=.42,i.side=2,ep(i,.0025,.02,`pine`);let a=ef(`leaf`);a.alphaTest=.45,a.side=2,ep(a,.0025,.04,`leaf`);let o=new Map;for(let t of e){let e=`${Math.floor(t.x/80)},${Math.floor(t.z/80)}`,n=o.get(e);n||o.set(e,n=[]),n.push(t)}let s=new sr,c=new H;for(let[e,t]of o){let[o,l]=e.split(`,`).map(Number),u=new z((o+.5)*80,0,(l+.5)*80),d=0;for(let e of t)d=Math.max(d,e.y+12*e.s);u.y=d/2;let f={center:u,radius:60+d,near:[],far:[]};for(let e of[`pine`,`oak`,`dead`,`bush`]){let o=t.filter(t=>t.kind===e);if(o.length)for(let t of[0,1]){let l=n[e][t],u=[];l.wood.attributes.position&&u.push([l.wood,r]),l.leaf&&u.push([l.leaf,e===`pine`?i:a]);for(let[n,r]of u){let i=new sa(n,r,o.length);o.forEach((t,n)=>{s.position.set(t.x,t.y,t.z),s.rotation.set(0,t.r,0),s.scale.setScalar(t.s),s.updateMatrix(),i.setMatrixAt(n,s.matrix);let r=.8+(Math.sin(t.x*3.1+t.z*1.7)+1)/2*.4;c.setRGB(r*(e===`oak`?1.08:1),r,r*(e===`oak`?.85:1)),i.setColorAt(n,c)}),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.castShadow=t===0,i.receiveShadow=!0,i.frustumCulled=!1,i.visible=!1,this.group.add(i),(t===0?f.near:f.far).push(i)}}}this.chunks.push(f)}}buildGrass(e,t){let n=[],r=[],i=[],a=[];for(let e=0;e<5;e++){let t=e/5*Math.PI*2+e*.7,o=Math.cos(t)*.12*(e%2?1:.4),s=Math.sin(t)*.12*(e%2?1:.4),c=.3+e%3*.09,l=.12+e%2*.08,u=t+1.3,d=n.length/3;for(let e=0;e<=3;e++){let f=e/3,p=.045*(1-f*.9),m=o+Math.cos(t)*l*f*f,h=s+Math.sin(t)*l*f*f,g=c*f;if(n.push(m-Math.cos(u)*p,g,h-Math.sin(u)*p,m+Math.cos(u)*p,g,h+Math.sin(u)*p),r.push(f,f),i.push(Math.cos(t)*.3,1,Math.sin(t)*.3,Math.cos(t)*.3,1,Math.sin(t)*.3),e<3){let t=d+e*2;a.push(t,t+1,t+2,t+1,t+3,t+2)}}}let o=new Gs;o.setAttribute(`position`,new U(n,3)),o.setAttribute(`normal`,new U(i,3)),o.setAttribute(`aT`,new U(r,1)),o.setIndex(a);let s=[0,70,105,160][t],c=[0,18,26,36][t];o.instanceCount=s*s;let l=new ls({color:16777215,roughness:.82,metalness:0,side:2}),u=e.get(`grass`),d={uWind:{value:df.wind},uCam:{value:new z},uPush:{value:new z(9999,0,9999)},uCell:{value:c*2/s},uGrid:{value:s},uRadius:{value:c},tCtrl:{value:this.terrain.ctrlTex},uCtrlBox:{value:this.terrain.box},tHeight:{value:this.terrain.heightTex},uTerrBox:{value:this.terrain.box},tGrassA:{value:u.map}};this.grassU=d,l.onBeforeCompile=e=>{Object.assign(e.uniforms,d),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${tp}`).replace(`#include <begin_vertex>`,np).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = vec3(0.0, 1.0, 0.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vGrassCol;`).replace(`#include <map_fragment>`,`diffuseColor.rgb *= vGrassCol;`).replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);`)},l.customProgramCacheKey=()=>`kd-grass`,this.grassMat=l,this.grass=new W(o,l),this.grass.frustumCulled=!1,this.grass.receiveShadow=!0,this.grass.castShadow=!1,this.group.add(this.grass)}setGrass(e){e!==this.density&&(this.density=e,this.grass&&(this.group.remove(this.grass),this.grass.geometry.dispose(),this.grassMat?.dispose(),this.grass=null,this.grassMat=null,this.grassU=null),e>0&&this.buildGrass(this.gen,e))}update(e,t){this.pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.pm);let n=e.position,r=[0,70,105,140][this.density]??105;for(let e of this.chunks){this.sphere.set(e.center,e.radius);let t=this.frustum.intersectsSphere(this.sphere),i=Math.hypot(e.center.x-n.x,e.center.z-n.z),a=i<r,o=i>520;for(let n of e.near)n.visible=t&&a;for(let n of e.far)n.visible=t&&!a&&!o}this.grassU&&(this.grassU.uCam.value.copy(n),this.grassU.uPush.value.copy(t))}dispose(){this.group.traverse(e=>{let t=e;t.isMesh&&t.geometry.dispose()}),this.grassMat?.dispose(),this.group.parent?.remove(this.group)}};function ip(e,t){let n=t.onBeforeCompile,r=t.customProgramCacheKey.bind(t),i=e.onBeforeCompile;t.onBeforeCompile=(r,a)=>{i.call(e,r,a),n.call(t,r,a)},t.customProgramCacheKey=()=>`${e.customProgramCacheKey()}|${r()}`}var ap=new z;function op(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ap.copy(t),ap[r]=0,ap.normalize();let l=.5*o/(o+s),u=1-ap.angleTo(e)/c;return Math.sign(ap[n])===1?u*l:s/(o+s)+l+l*(1-u)}var sp=class e extends xa{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=op(m,c,`z`,`y`,i,n),f[a+1]=1-op(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-op(m,c,`z`,`y`,i,n),f[a+1]=1-op(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-op(m,c,`x`,`z`,i,e),f[a+1]=op(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-op(m,c,`x`,`z`,i,e),f[a+1]=1-op(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-op(m,c,`x`,`y`,i,e),f[a+1]=1-op(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=op(m,c,`x`,`y`,i,e),f[a+1]=1-op(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function cp(e,t,n){if(n<=0)return Math.min(e,t);let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25}function lp(e,t,n){return-cp(-e,-t,n)}function up(e){return!e||e[0]===0&&e[1]===0&&e[2]===0?null:new V().makeRotationFromEuler(new Wn(e[0],e[1],e[2])).invert().elements.slice()}function dp(e,t){return[e[0]-t,e[1]-t,e[2]-t,e[0]+t,e[1]+t,e[2]+t]}function fp(e,t){let[n,r,i]=e;return{d:(e,a,o)=>Math.hypot(e-n,a-r,o-i)-t,b:dp(e,t)}}function q(e,t,n){let[r,i,a]=e,[o,s,c]=t,l=up(n);return{d:(e,t,n)=>{let u=e-r,d=t-i,f=n-a;if(l){let e=l[0]*u+l[4]*d+l[8]*f,t=l[1]*u+l[5]*d+l[9]*f;f=l[2]*u+l[6]*d+l[10]*f,u=e,d=t}let p=u/o,m=d/s,h=f/c,g=Math.sqrt(p*p+m*m+h*h),_=p/o,v=m/s,y=h/c,b=Math.sqrt(_*_+v*v+y*y);return b>1e-9?g*(g-1)/b:-Math.min(o,s,c)},b:l?dp(e,Math.max(o,s,c)):[r-o,i-s,a-c,r+o,i+s,a+c]}}function pp(e,t,n,r){let[i,a,o]=e,s=n[0]-i,c=n[1]-a,l=n[2]-o,u=s*s+c*c+l*l,d=t-r,f=u-d*d,p=1/u;return{d:(e,n,m)=>{let h=e-i,g=n-a,_=m-o,v=h*s+g*c+_*l,y=v-u,b=h*u-s*v,x=g*u-c*v,S=_*u-l*v,C=b*b+x*x+S*S,w=v*v*u,T=y*y*u,E=Math.sign(d)*d*d*C;return Math.sign(y)*f*T>E?Math.sqrt(C+T)*p-r:Math.sign(v)*f*w<E?Math.sqrt(C+w)*p-t:(Math.sqrt(C*f*p)+v*d)*p-t},b:[Math.min(i-t,n[0]-r),Math.min(a-t,n[1]-r),Math.min(o-t,n[2]-r),Math.max(i+t,n[0]+r),Math.max(a+t,n[1]+r),Math.max(o+t,n[2]+r)]}}function J(e,t,n,r){let[i,a,o]=e,[s,c,l]=t,u=up(r);return{d:(e,t,r)=>{let d=e-i,f=t-a,p=r-o;if(u){let e=u[0]*d+u[4]*f+u[8]*p,t=u[1]*d+u[5]*f+u[9]*p;p=u[2]*d+u[6]*f+u[10]*p,d=e,f=t}let m=Math.abs(d)-s+n,h=Math.abs(f)-c+n,g=Math.abs(p)-l+n,_=Math.max(m,0),v=Math.max(h,0),y=Math.max(g,0);return Math.sqrt(_*_+v*v+y*y)+Math.min(Math.max(m,h,g),0)-n},b:u?dp(e,Math.hypot(s,c,l)):[i-s,a-c,o-l,i+s,a+c,o+l]}}function mp(e,t,n,r,i=1,a=1){let[o,s,c]=e,l=up(r),u=Math.min(i,a);return{d:(e,r,d)=>{let f=e-o,p=r-s,m=d-c;if(l){let e=l[0]*f+l[4]*p+l[8]*m,t=l[1]*f+l[5]*p+l[9]*m;m=l[2]*f+l[6]*p+l[10]*m,f=e,p=t}let h=Math.hypot(f/i,m/a)*u-t;return Math.hypot(h,p)-n},b:dp(e,(t+n)*Math.max(i,a,1))}}function hp(e,t,n,r,i,a=.004){let[o,,s]=e;return{d:(e,c,l)=>{let u=(e-o)/t,d=(l-s)/n,f=Math.hypot(u,d),p=Math.hypot(u/t,d/n);return lp(p>1e-9?f*(f-1)/p:-Math.min(t,n),Math.max(r-c,c-i),a)},b:[o-t,r,s-n,o+t,i,s+n]}}function gp(e,t){let n=Math.hypot(e[0],e[1],e[2]),r=e[0]/n,i=e[1]/n,a=e[2]/n;return{d:(e,n,o)=>(e-t[0])*r+(n-t[1])*i+(o-t[2])*a,b:[-1e3,-1e3,-1e3,1e3,1e3,1e3]}}var Y=class{prims=[];detail=null;offset=0;push(e,t,n,r,i){let a=e.b,o=(a[0]+a[3])/2,s=(a[1]+a[4])/2,c=(a[2]+a[5])/2;return this.prims.push({...e,op:t,k:n,bone:r,wt:i,cx:o,cy:s,cz:c,r:Math.hypot(a[3]-o,a[4]-s,a[5]-c)}),this}add(e,t=-1,n=.02,r=1){return this.push(e,`add`,n,t,r)}sub(e,t=.01){return this.push(e,`sub`,t,-1,0)}and(e,t=0){return this.push(e,`and`,t,-1,0)}w(e,t,n=1){return this.push(e,`w`,0,t,n)}field(){let e=this.prims.filter(e=>e.op!==`w`),t=e.length,n=this.detail,r=this.offset;return(i,a,o)=>{let s=1e9;for(let n=0;n<t;n++){let t=e[n];if(t.op===`add`){if((Math.hypot(i-t.cx,a-t.cy,o-t.cz)-t.r)*.8>s+t.k)continue;s=cp(s,t.d(i,a,o),t.k)}else if(t.op===`sub`){if((Math.hypot(i-t.cx,a-t.cy,o-t.cz)-t.r)*.8>t.k+Math.max(-s,0))continue;s=lp(s,-t.d(i,a,o),t.k)}else s=lp(s,t.d(i,a,o),t.k)}return s-=r,n?s+n(i,a,o):s}}asShape(){return{d:this.field(),b:this.bounds(0)}}bounds(e){let t=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let n of this.prims)if(n.op===`add`)for(let r=0;r<3;r++)t[r]=Math.min(t[r],n.b[r]-n.k-e),t[r+3]=Math.max(t[r+3],n.b[r+3]+n.k+e);return t}hit(e,t,n=1){let r=this.field(),i=0;for(let a=0;a<128&&i<n;a++){let n=e[0]+t[0]*i,a=e[1]+t[1]*i,o=e[2]+t[2]*i,s=r(n,a,o);if(s<1e-4)return[n,a,o];i+=Math.max(s*.9,5e-4)}return null}mesh(e){let t=this.field(),[n,r,i,a,o,s]=this.bounds(e*2+this.offset),c=Math.ceil((a-n)/e)+1,l=Math.ceil((o-r)/e)+1,u=Math.ceil((s-i)/e)+1,d=new Float32Array(c*l*u).fill(NaN),f=4*e*.866*1.7,p=Math.ceil((c-1)/4),m=Math.ceil((l-1)/4),h=Math.ceil((u-1)/4),g=new Float32Array(p*m*h),_=[];for(let a=0;a<h;a++)for(let o=0;o<m;o++)for(let s=0;s<p;s++){let c=t(n+(s*4+2)*e,r+(o*4+2)*e,i+(a*4+2)*e),l=s+o*p+a*p*m;g[l]=c,Math.abs(c)<f&&_.push(l)}let v=(a,o)=>{let s=a%p,f=Math.floor(a/p)%m,h=Math.floor(a/(p*m)),_=g[a];for(let a=h*4;a<=Math.min(u-1,h*4+4);a++)for(let u=f*4;u<=Math.min(l-1,f*4+4);u++)for(let f=s*4;f<=Math.min(c-1,s*4+4);f++){let s=f+u*c+a*c*l;Number.isNaN(d[s])&&(d[s]=o?t(n+f*e,r+u*e,i+a*e):_)}};for(let e of _)v(e,!0);for(let e=0;e<g.length;e++)v(e,!1);let y=c-1,b=l-1,x=u-1,S=new Int32Array(y*b*x).fill(-1),C=[],w=c,T=c*l,E=[0,1,w,1+w,T,T+1,T+w,T+1+w],D=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],O=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],k=new Float32Array(8);for(let t=0;t<x;t++)for(let a=0;a<b;a++)for(let o=0;o<y;o++){let s=o+a*w+t*T,c=0;for(let e=0;e<8;e++)k[e]=d[s+E[e]],k[e]<0&&(c|=1<<e);if(c===0||c===255)continue;let l=0,u=0,f=0,p=0;for(let[e,t]of O){let n=k[e],r=k[t];if(n<0==r<0)continue;let i=n/(n-r),a=D[e],o=D[t];l+=a[0]+(o[0]-a[0])*i,u+=a[1]+(o[1]-a[1])*i,f+=a[2]+(o[2]-a[2])*i,p++}S[o+a*y+t*y*b]=C.length/3,C.push(n+(o+l/p)*e,r+(a+u/p)*e,i+(t+f/p)*e)}let A=[],ee=(e,t,n)=>S[e+t*y+n*y*b],te=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||(i&&([t,r]=[r,t]),vp(C,e,n)<=vp(C,t,r)?A.push(e,t,n,e,n,r):A.push(e,t,r,t,n,r))};for(let e=1;e<x;e++)for(let t=1;t<b;t++)for(let n=1;n<y;n++){let r=n+t*w+e*T,i=d[r]<0;i!==d[r+1]<0&&n<y&&te(ee(n,t-1,e-1),ee(n,t,e-1),ee(n,t,e),ee(n,t-1,e),!i),i!==d[r+w]<0&&t<b&&te(ee(n-1,t,e-1),ee(n-1,t,e),ee(n,t,e),ee(n,t,e-1),!i),i!==d[r+T]<0&&e<x&&te(ee(n-1,t-1,e),ee(n,t-1,e),ee(n,t,e),ee(n-1,t,e),!i)}let j=C.length/3,ne=new Float32Array(C),M=new Float32Array(j*3),re=e*.35;for(let n=0;n<j;n++){let r=ne[n*3],i=ne[n*3+1],a=ne[n*3+2],o=0,s=0,c=0;for(let n=0;n<3;n++){o=t(r+re,i,a)-t(r-re,i,a),s=t(r,i+re,a)-t(r,i-re,a),c=t(r,i,a+re)-t(r,i,a-re);let l=Math.hypot(o,s,c)||1;if(o/=l,s/=l,c/=l,n===2)break;let u=t(r,i,a),d=Math.max(-e*.6,Math.min(e*.6,u));r-=o*d,i-=s*d,a-=c*d}ne[n*3]=r,ne[n*3+1]=i,ne[n*3+2]=a,M[n*3]=o,M[n*3+1]=s,M[n*3+2]=c}let ie=new ui;return ie.setAttribute(`position`,new Xr(ne,3)),ie.setAttribute(`normal`,new Xr(M,3)),ie.setIndex(new Xr(j>65535?new Uint32Array(A):new Uint16Array(A),1)),ie}skin(e,t,n){let r=e.attributes.position,i=r.count,a=new Uint16Array(i*4),o=new Float32Array(i*4),s=this.prims.filter(e=>(e.op===`add`||e.op===`w`)&&e.bone>=0),c=new Map;for(let e=0;e<i;e++){let i=r.getX(e),l=r.getY(e),u=r.getZ(e);c.clear();for(let e of s){let n=e.d(i,l,u),r=e.wt*(n<=0?1:Math.exp(-n/t));r>(c.get(e.bone)??0)&&c.set(e.bone,r)}let d=[...c.entries()].sort((e,t)=>t[1]-e[1]).slice(0,4),f=0;for(let[,e]of d)f+=e;if(f<1e-6){a[e*4]=n,o[e*4]=1;continue}d.forEach(([t,n],r)=>{a[e*4+r]=t,o[e*4+r]=n/f})}e.setAttribute(`skinIndex`,new Zr(a,4)),e.setAttribute(`skinWeight`,new U(o,4))}};function _p(e,t,n=.0015){if(!t.length||!e.index)return;let r=e.attributes.position,i=e.index,a=[];for(let e=0;e<i.count;e+=3){let o=i.getX(e),s=i.getX(e+1),c=i.getX(e+2),l=(r.getX(o)+r.getX(s)+r.getX(c))/3,u=(r.getY(o)+r.getY(s)+r.getY(c))/3,d=(r.getZ(o)+r.getZ(s)+r.getZ(c))/3,f=!1;for(let e of t)e(l,u,d)<-n&&(f=!0);f||a.push(o,s,c)}e.setIndex(a)}function vp(e,t,n){let r=e[t*3]-e[n*3],i=e[t*3+1]-e[n*3+1],a=e[t*3+2]-e[n*3+2];return r*r+i*i+a*a}function yp(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++)for(let n=0;n<2;n++){let o=(n?l:1-l)*(t?u:1-u)*(e?d:1-d),s=Math.sin((r+n)*127.1+(i+t)*311.7+(a+e)*74.7)*43758.5453;f+=o*(s-Math.floor(s))}return f}var bp=[.065,.14,.3],xp=[0,26,70],Sp={sedan:{wheelR:.34,wheelX:.8,wheelZ:[1.4,-1.35],width:.22},van:{wheelR:.38,wheelX:.86,wheelZ:[1.85,-1.75],width:.24}};function Cp(){let e=new Y;e.add(J([0,.6,0],[.9,.28,2.2],.14)),e.and(gp([0,1,.09],[0,.9,.85]),.06),e.and(gp([0,1,-.07],[0,.92,-1.5]),.06);let t=new Y;t.add(J([0,1.15,-.28],[.8,.3,1.2],.12)),t.and(gp([0,.55,.835],[0,.9,.98]),.05),t.and(gp([0,.62,-.785],[0,.9,-1.55]),.05);for(let e of[-1,1])t.and(gp([e*.96,.28,0],[e*.84,.9,0]),.04);let n=t.asShape();e.add(n,-1,.08);for(let t of[-1,1])e.add(J([t*.94,1,.72],[.07,.055,.1],.03),-1,.02);let r=new Y;r.add(n),r.offset=.016,r.and(gp([0,-1,0],[0,.95,0]),.01),r.and(gp([0,1,0],[0,1.37,0]),.01);for(let e of[-1,1])r.sub(pp([e*.82,.92,.97],.055,[e*.72,1.4,.67],.05),.01),r.sub(J([e*.86,1.15,-.22],[.2,.32,.045],.01),.01),r.sub(pp([e*.82,.92,-1.54],.06,[e*.72,1.4,-1.19],.055),.01);return{body:e,glass:r,cabin:n}}function wp(){let e=new Y;e.add(J([0,1.2,-.35],[1,.88,2.25],.16)),e.add(J([0,.72,1.95],[.98,.4,.65],.16),-1,.1),e.and(gp([0,.45,.89],[0,1.12,2.15]),.06);for(let t of[-1,1])e.add(J([t*1.04,1.45,1.45],[.06,.08,.1],.03),-1,.02);let t=new Y;t.add(e.asShape()),t.offset=.016,t.and(gp([0,-1,0],[0,1.18,0]),.01),t.and(gp([0,1,0],[0,1.86,0]),.01),t.and(gp([0,0,-1],[0,0,1.15]),.01);for(let e of[-1,1])t.sub(pp([e*.98,1.15,2.2],.06,[e*.98,1.95,1.65],.06),.01);return{body:e,glass:t,cabin:e.asShape()}}function Tp(e,t,n){let r=t/2,i=e*.6;return new qo([[i,-r*.95],[e*.8,-r],[e*.93,-r*.95],[e*.985,-r*.75],[e,-r*.35],[e,r*.35],[e*.985,r*.75],[e*.93,r*.95],[e*.8,r],[i,r*.95]].map(([e,t])=>new R(e,t)),n)}function Ep(e,t,n,r){let i=e*.6,a=t/2,o=[],s=new qo([[.001,a*.55],[i*.3,a*.6],[i*.85,a*.45],[i,a*.75],[i,-a*.8]].map(([e,t])=>new R(e,t)),n);o.push(s.index?s.toNonIndexed():s);for(let e=0;e<r;e++){let t=new xa(i*.22,.03,i*.75);t.translate(0,a*.7,i*.48),t.rotateY(e/r*Math.PI*2),o.push(t.toNonIndexed())}let c=new wa(i*.22,i*.25,.04,Math.max(6,n/2));return c.translate(0,a*.75,0),o.push(c.toNonIndexed()),lf(o.map(e=>(e.deleteAttribute(`uv`),e)),!1)}var Dp=new Map,Op={PAINT:1.6,darkGlass:2,tire:.6,metal:.4,darkMetal:1,glass:1,paintRed:1,trim:1};function kp(e,t,n){let r=`${e}|${t}|${+!!n}`,i=Dp.get(r);if(i)return i;let a=Sp[e],o=bp[t],s=new Map,c=(e,t)=>{let n=t.index?t.toNonIndexed():t;n.attributes.normal||n.computeVertexNormals();for(let e of Object.keys(n.attributes))e!==`position`&&e!==`normal`&&n.deleteAttribute(e);Jd(n,Op[e]??1);let r=s.get(e);r||s.set(e,r=[]),r.push(n)},l=e===`sedan`?Cp():wp();for(let e of a.wheelZ)for(let t of[-1,1])l.body.sub(pp([t*.55,a.wheelR,e],a.wheelR+.07,[t*1.3,a.wheelR,e],a.wheelR+.07),.04);let u=l.body.field();if(c(`PAINT`,l.body.mesh(o)),t<2){let e=l.glass.mesh(o);n&&_p(e,[(e,t,n)=>-Math.min(.4-Math.abs(n+.6),e+.2)],0),c(`darkGlass`,e)}if(t===0){let t=new Y,n=new Y,r=new Y;if(e===`sedan`){for(let e of[-1,1])t.add(q([e*.6,.73,2.16],[.17,.065,.07])),n.add(q([e*.64,.8,-2.17],[.15,.06,.06]));r.add(J([0,.42,2.18],[.93,.1,.1],.07)),r.add(J([0,.44,-2.18],[.93,.1,.1],.07)),r.add(J([0,.6,2.2],[.4,.085,.04],.02))}else{for(let e of[-1,1])t.add(q([e*.7,.86,2.58],[.17,.08,.06])),n.add(q([e*.93,1.05,-2.58],[.06,.18,.05]));r.add(J([0,.43,2.6],[.99,.11,.1],.07)),r.add(J([0,.43,-2.62],[.99,.11,.1],.07)),r.add(J([0,.68,2.62],[.5,.12,.04],.02))}for(let[e,i]of[[`glass`,t],[`paintRed`,n],[`darkMetal`,r]]){let t=i.mesh(.02);_p(t,[u]),c(e,t)}let i=e===`sedan`?[.25,-.65]:[1.5];for(let t of i)for(let n of[-1,1]){let r=new xa(.02,.03,.12);r.translate(n*(e===`sedan`?.905:1.005),e===`sedan`?.86:1.2,t),c(`darkMetal`,r)}let a=e===`sedan`?2.2:2.6;for(let e of[a+.11,-a-.11]){let t=new xa(.5,.12,.015);t.translate(0,.46,e),c(`trim`,t)}}let d=[28,14,8][t];for(let[e,r]of a.wheelZ.entries())for(let i of[-1,1]){let o=n&&e===0&&i<0,s=Tp(a.wheelR,a.width,d),l=t===2?null:Ep(a.wheelR,a.width,d,5);for(let e of l?[s,l]:[s])e.rotateZ(i>0?-Math.PI/2:Math.PI/2),o&&e.scale(1,.8,1),e.translate(i*a.wheelX,o?a.wheelR*.8:a.wheelR,r);c(`tire`,s),l&&c(`metal`,l)}let f=[],p=[],m=[],h=0;for(let[e,t]of s){let n=lf(t,!1);for(let e of t)e.dispose();let r=n.attributes.position.count,i=new Float32Array(r*3).fill(1);n.setAttribute(`color`,new Xr(i,3)),p.push(n),m.push([h,r]),f.push(e),h+=r}let g=lf(p,!1);for(let e of p)e.dispose();m.forEach(([e,t],n)=>g.addGroup(e,t,n)),g.computeBoundingSphere(),g.userData.shared=!0;let _={geo:g,keys:f};return Dp.set(r,_),_}function Ap(e,t,n){let r=new hi;for(let i of[0,1,2]){let{geo:a,keys:o}=kp(e,i,n),s=new W(a,o.map(e=>ef(e===`PAINT`?t:e)));s.castShadow=i<2,s.receiveShadow=!0,r.addLevel(s,xp[i])}return r}var jp=new V,Mp=new fn,Np=new Wn,Pp=new z,Fp=new z,Ip=new H;function X(e,t,n,r,i=0,a=0,o=0,s=1,c=1,l=1){return Np.set(a,i,o,`YXZ`),Mp.setFromEuler(Np),Pp.set(t,n,r),Fp.set(s,c,l),jp.compose(Pp,Mp,Fp),e.applyMatrix4(jp),e}function Z(e,t,n,r=0,i=0,a=0,o=0,s=0,c=0){return X(new xa(e,t,n),r,i+t/2,a,o,s,c)}var Lp={siding:2.4,brick:1.25,concrete:3,plaster:2.6,planks:2.4,wood:2.4,corrugated:2.1,shingles:2.2,trim:1.2,asphalt:7,roadPaint:7,paintRed:2,paintBlue:2,paintOlive:2,paintWhite:2,paintYellow:2,rust:2,darkMetal:1.5,metal:1.5,crate:.9,dropCrate:1.4,rock:3,bark:1.6,canvasOlive:1.8,canvasWhite:1.8,sandbag:.7,hay:1.4,containerRed:2.1,containerBlue:2.1,containerGreen:2.1,tire:1,dirt:2.6},Rp=class{parts=new Map;extras=[];add(e,t,n={}){let r=t;r.index&&(r=t.toNonIndexed(),t.dispose()),r.attributes.normal||r.computeVertexNormals(),(!n.keepUv||!r.attributes.uv)&&Jd(r,n.tile??Lp[e]??2);for(let e of Object.keys(r.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&r.deleteAttribute(e);let i=r.attributes.position.count,a=new Float32Array(i*3);Ip.set(n.color??16777215);for(let e=0;e<i;e++)a[e*3]=Ip.r,a[e*3+1]=Ip.g,a[e*3+2]=Ip.b;r.setAttribute(`color`,new Xr(a,3));let o=n.shadow??!0,s=`${e}${o?``:`:ns`}`,c=this.parts.get(s);c||this.parts.set(s,c={geos:[],key:e,shadow:o}),c.geos.push(r)}build(e){let t=[];for(let n of this.parts.values()){if(!n.geos.length)continue;let r=lf(n.geos,!1);for(let e of n.geos)e.dispose();if(!r)continue;r.computeBoundingSphere();let i=new W(r,ef(n.key));i.castShadow=n.shadow,i.receiveShadow=!0,i.matrixAutoUpdate=!1,e.add(i),t.push(i)}for(let t of this.extras)e.add(t);return this.parts.clear(),t}},zp=class{items=[];add(e,t,n,r){this.items.push({key:e,geo:t,color:n,shadow:r})}flush(e,t,n,r,i){for(let a of this.items)X(a.geo,t,n,r,i),e.add(a.key,a.geo,{color:a.color,shadow:a.shadow});this.items=[]}};function Bp(e,t,n){let r=new ui;return r.setAttribute(`position`,new U([...e,...t,...n],3)),r.computeVertexNormals(),r}function Vp(e,t,n){let r=new zp,i=t.ry??0,{w:a,d:o,h:s}=t,c=t.floors??Math.max(1,Math.round(s/3.1)),l=t.seed??Math.abs(Math.sin(t.x*12.9898+t.z*78.233)*43758.5453),u=()=>(l=(l*9301+49297)%233280,l/233280),d=t.tint??16777215,f=.14;if(r.add(`concrete`,Z(a+.4,1.4,o+.4,0,-1.25,0)),r.add(t.wall,Z(a,s,o,0,f,0),d),t.wall===`siding`||t.wall===`planks`||t.wall===`plaster`){for(let[e,t]of[[a/2,o/2],[-a/2,o/2],[a/2,-o/2],[-a/2,-o/2]])r.add(`trim`,Z(.16,s,.16,e,f,t));r.add(`trim`,Z(a+.08,.16,o+.08,0,f,0))}if(t.wall===`concrete`||t.wall===`brick`)for(let e=1;e<c;e++)r.add(`concrete`,Z(a+.12,.18,o+.12,0,f+s/c*e-.09,0));let p=t.storefront?2.2:1.05,m=[{len:a,nx:0,nz:1,front:!0},{len:a,nx:0,nz:-1,front:!1},{len:o,nx:1,nz:0,front:!1},{len:o,nx:-1,nz:0,front:!1}],h=s/c;for(let l of m){let m=(e,t)=>l.nz===0?[(a/2+t)*l.nx,-e*l.nx]:[e*l.nz,(o/2+t)*l.nz],g=l.nz===1?0:l.nz===-1?Math.PI:l.nx===1?Math.PI/2:-Math.PI/2,_=[];for(let e=0;e<c;e++){let n=f+e*h,i=t.storefront&&l.front&&e===0,a=i?1.9:.95,o=i?1.9:1.25,s=i?.55:Math.min(.95,h*.3),c=i?2.6:2.5,d=Math.max(0,Math.floor((l.len-1)/c));for(let f=0;f<d;f++){let v=(f-(d-1)/2)*c;if(l.front&&e===0&&t.door!==!1&&Math.abs(v)<p/2+a/2+.25)continue;let[y,b]=m(v,0),x=n+s,S=u()<(t.boarded??0),C=!S&&u()<(t.broken??0),w=Z(a,o,.02,0,0,.012);X(w,y,x,b,g),r.add(C||S?`interior`:`darkGlass`,w,void 0,!1);let T=.08,E=[Z(a+T*2,T,.09,0,o,.03),Z(a+T*2,T,.09,0,-.08,.03),Z(T,o,.09,-a/2-T/2,0,.03),Z(T,o,.09,a/2+T/2,0,.03),Z(T*.6,o,.05,0,0,.03),Z(a+.3,.06,.18,0,-.14,.07)];for(let e of E)r.add(`trim`,X(e,y,x,b,g));if(_.push([v-a/2-T-.03,v+a/2+T+.03,x-T-.14,x+o+T+.02]),!S&&!C&&!i&&u()<.7){let e=[12101768,9083530,11045498,9079456,13156528][Math.floor(u()*5)],t=a*(.2+u()*.15);for(let n of[-1,1])r.add(`canvasWhite`,X(Z(t,o*.96,.012,n*(a/2-t/2),.01,.024),y,x,b,g),e,!1);u()<.4&&r.add(`canvasWhite`,X(Z(a,o*(.18+u()*.25),.012,0,o*.62,.026),y,x+o*.2,b,g),e,!1)}if(S)for(let e=0;e<3;e++){let t=Z(a+.35,.2,.04,0,0,.1,0,0,(u()-.5)*.5);r.add(`planks`,X(t,y,x+o*(.2+e*.3),b,g))}if(i&&t.awning!==void 0){let e=Z(a+.6,.05,1.2,0,0,.6,0,-.35);r.add(`canvasWhite`,X(e,y,n+h-.25,b,g),t.awning)}}}if(l.front&&t.door!==!1){let[o,s]=m(0,0),c=Math.min(2.2,h-.3);r.add(t.storefront?`darkGlass`:`planks`,X(Z(p,c,.06,0,0,0),o,f,s,g),t.storefront?void 0:6965818),_.push([-p/2-.14,p/2+.14,-.15999999999999998,f+c+.14]);for(let e of[Z(p+.2,.1,.12,0,c,.04),Z(.1,c,.12,-p/2-.05,0,.04),Z(.1,c,.12,p/2+.05,0,.04)])r.add(`trim`,X(e,o,f,s,g));if(r.add(`concrete`,X(Z(p+.6,.18,.6,0,-.04,.3),o,f,s,g)),t.sign){let o=cf(t.sign.text,{bg:t.sign.bg,fg:t.sign.fg}),s=Math.min(a*.8,t.sign.text.length*.42+1.2),c=f+h-.35+(t.storefront?.1:.4),l=new W(new Jo(s,s/4),new ls({map:o,roughness:.8,metalness:0})),[u,d]=m(0,.11);l.position.set(u,0,d),l.rotation.y=g,l.castShadow=!1;let p=new cr;p.add(l),p.position.set(t.x,n(t.x,t.z)+c,t.z),p.rotation.y=i,e.extras.push(p);let[_,v]=m(0,.05);r.add(`trim`,X(Z(s+.2,s/4+.2,.08),_,c-s/8-.1,v,g))}}if(t.wall===`siding`||t.wall===`planks`){let[e,n]=m(0,0),i=l.len/2-.09;if(t.wall===`siding`)for(let a=.18000000000000002;a<f+s-.12;a+=.2){let o=[[-i,i]];for(let[e,t,n,r]of _)r<a||n>a+.2||(o=o.flatMap(([n,r])=>t<=n||e>=r?[[n,r]]:[...e>n?[[n,e]]:[],...t<r?[[t,r]]:[]]));for(let[i,s]of o)s-i>.06&&r.add(t.wall,X(Z(s-i,.215,.03,(i+s)/2,a,.02,0,-.16),e,0,n,g),d)}else for(let a=-i+.12;a<i;a+=.32){let i=[[.16,f+s-.02]];for(let[e,t,n,r]of _)a<e||a>t||(i=i.flatMap(([e,t])=>r<=e||n>=t?[[e,t]]:[...n>e?[[e,n]]:[],...r<t?[[r,t]]:[]]));for(let[o,s]of i)s-o>.1&&r.add(t.wall,X(Z(.075,s-o,.04,a,o,.02),e,0,n,g),d)}}}let g=f+s,_=t.roofMat??(t.roof===`flat`?`concrete`:`shingles`);if(t.roof===`gable`){let e=a>=o,n=e?o:a,i=e?a:o,s=.45,c=n*.36,l=Math.atan2(c,n/2),u=n/2+s,f=u/Math.cos(l),p=g-s*Math.tan(l);for(let t of[1,-1]){let n=new xa(i+s*2,.16,f);if(X(n,0,(g+c+p)/2+.08,t*u/2,0,t*l),e||X(n,0,0,0,Math.PI/2),r.add(_,n),_===`shingles`){let n=(g+c+p)/2+.08;for(let a=0;a*.25+.27<f;a++){let o=t*(f/2-a*.25-.135),c=Z(i+s*2,.03,.27,0,.075,o,0,-t*.07);X(c,0,n,t*u/2,0,t*l),e||X(c,0,0,0,Math.PI/2),r.add(_,c)}}let a=t*(u-.04),o=Z(i+s*2,.22,.05,0,p-.12,a);e||X(o,0,0,0,Math.PI/2),r.add(`trim`,o);let d=Z(i+s*2,.1,.12,0,p-.16,t*(u+.03));e||X(d,0,0,0,Math.PI/2),r.add(`darkMetal`,d)}let m=Z(i+s*2,.12,.3,0,g+c+.02,0);e||X(m,0,0,0,Math.PI/2),r.add(`darkMetal`,m);for(let a of[1,-1]){let o=i/2,s=e?Bp([a*o,g,a*n/2],[a*o,g,-a*n/2],[a*o,g+c,0]):Bp([-a*n/2,g,a*o],[a*n/2,g,a*o],[0,g+c,a*o]);r.add(t.wall,s,d)}if(t.chimney){let t=e?i*.28:n*.15,a=e?n*.15:i*.28;r.add(`brick`,Z(.7,c+1.2,.7,t,g+.2,a)),r.add(`concrete`,Z(.85,.12,.85,t,g+c+1.4,a))}}else if(t.roof===`flat`){r.add(_,Z(a+.1,.22,o+.1,0,g-.02,0));let e=.25;r.add(t.wall,Z(a+.1,.7,e,0,g,o/2-e/2+.05),d),r.add(t.wall,Z(a+.1,.7,e,0,g,-o/2+e/2-.05),d),r.add(t.wall,Z(e,.7,o,a/2-e/2+.05,g,0),d),r.add(t.wall,Z(e,.7,o,-a/2+e/2-.05,g,0),d),r.add(`concrete`,Z(a+.2,.08,.36,0,g+.7,o/2-.1)),r.add(`concrete`,Z(a+.2,.08,.36,0,g+.7,-o/2+.1));let n=Math.max(1,Math.floor(a*o/40));for(let e=0;e<n;e++){let e=(u()-.5)*(a-2.5),t=(u()-.5)*(o-2.5);r.add(`metal`,Z(1.4,.9,1,e,g+.2,t)),r.add(`darkMetal`,Z(.9,.08,.9,e,g+1.1,t))}r.add(`darkMetal`,X(new wa(.12,.12,1.2,8),(u()-.5)*a*.6,g+.8,(u()-.5)*o*.6))}else{let e=.35,n=Math.min(1.2,o*.2),i=Math.atan2(n,o),s=(o+e*2)/Math.cos(i),c=new xa(a+e*2,.14,s);X(c,0,g+n/2+.07,0,0,i),r.add(_,c),r.add(t.wall,Bp([a/2,g,o/2],[a/2,g,-o/2],[a/2,g+n,-o/2]),d),r.add(t.wall,Bp([-a/2,g,-o/2],[-a/2,g,o/2],[-a/2,g+n,-o/2]),d),r.add(t.wall,Z(a,n,.02,0,g,-o/2),d)}if(t.porch){let e=1.9;r.add(`planks`,Z(a*.7,.16,e,0,.02,o/2+e/2));for(let t of[-a*.33,a*.33])r.add(`trim`,Z(.14,2.5,.14,t,.18,o/2+e-.12));r.add(`trim`,Z(a*.7+.2,.14,.14,0,2.62,o/2+e-.12));let t=new xa(a*.7+.4,.1,2.1999999999999997);X(t,0,2.86,o/2+e/2,0,.16),r.add(_===`concrete`?`corrugated`:_,t)}for(let[e,t]of[[a/2+.1,o/2+.1],[-a/2-.1,-o/2-.1]])r.add(`darkMetal`,Z(.09,s-.2,.09,e,f,t));let v=n(t.x,t.z);r.flush(e,t.x,v,t.z,i);let y=Math.round(i/(Math.PI/2))%2!=0,b=y?o:a,x=y?a:o;return{minx:t.x-b/2,maxx:t.x+b/2,minz:t.z-x/2,maxz:t.z+x/2,miny:v,maxy:v+s+1}}function Hp(e,t,n,r,i,a,o=.12){let s=Math.hypot(i-n,a-r),c=Math.max(1,Math.round(s/2.4)),l=Math.atan2(i-n,a-r),u=[];for(let s=0;s<=c;s++){let u=s/c,d=n+(i-n)*u,f=r+(a-r)*u,p=t(d,f);if(e.add(`planks`,X(new wa(.07,.09,1.5,6),d,p+.55,f,0,Math.sin(s*7.1)*.06,Math.cos(s*3.3)*.05)),s<c){let u=n+(i-n)*((s+1)/c),m=r+(a-r)*((s+1)/c),h=t(u,m),g=Math.hypot(u-d,m-f);for(let t of[.45,.95]){if(Math.abs(Math.sin(s*12.7+t*5))<o)continue;let n=new xa(.06,.12,g+.1);X(n,(d+u)/2,(p+h)/2+t,(f+m)/2,l,Math.atan2(p-h,g)),e.add(`planks`,n)}}}return u}function Up(e,t,n,r,i,a,o={}){let s=o.van?5.2:4.4,c=o.van?2.05:1.85,l=o.wrecked&&Math.sin(n*3.1+r)>.2?`rust`:a,u=Ap(o.van?`van`:`sedan`,l,!!o.wrecked),d=t(n,r)+(o.wrecked?-.05:0);u.position.set(n,d,r),u.rotation.set(0,i,o.tilt??0),e.extras.push(u);let f=Math.abs(Math.cos(i)),p=Math.abs(Math.sin(i)),m=(c*f+s*p)/2,h=(c*p+s*f)/2;return{minx:n-m,maxx:n+m,minz:r-h,maxz:r+h,miny:d,maxy:d+1.5}}function Wp(e,t,n,r,i,a,o=3){let s=Math.max(1,Math.round(a/.62)),c=new sp(.62,.22,.36,2,.08),l=Math.cos(i),u=Math.sin(i);for(let d=0;d<o;d++)for(let o=0;o<s;o++){let f=(o-(s-1)/2)*.6+d%2*.3;if(Math.abs(f)>a/2)continue;let p=n+l*f,m=r-u*f,h=c.clone();X(h,p,t(p,m)+.11+d*.2,m,i+Math.sin(o*5.3+d)*.08,0,Math.sin(o*2.1)*.04),e.add(`sandbag`,h,{tile:.6})}c.dispose();let d=(Math.abs(l)*a+Math.abs(u)*.4)/2,f=(Math.abs(u)*a+Math.abs(l)*.4)/2,p=t(n,r);return{minx:n-d,maxx:n+d,minz:r-f,maxz:r+f,miny:p,maxy:p+o*.2}}var Gp=null;function Kp(e,t,n,r,i){if(!Gp){let e=new io;e.moveTo(-.3,0),e.lineTo(.3,0),e.lineTo(.3,.08),e.lineTo(.2,.28),e.lineTo(.08,.82),e.lineTo(-.08,.82),e.lineTo(-.2,.28),e.lineTo(-.3,.08),e.closePath(),Gp=new Uo(e,{depth:3,bevelEnabled:!1}),Gp.translate(0,0,-1.5)}let a=Gp.clone(),o=t(n,r);X(a,n,o,r,i),e.add(`concrete`,a,{tile:2});let s=Math.abs(Math.cos(i)),c=Math.abs(Math.sin(i));return{minx:n-(c*3+s*.6)/2,maxx:n+(c*3+s*.6)/2,minz:r-(s*3+c*.6)/2,maxz:r+(s*3+c*.6)/2,miny:o,maxy:o+.82}}function qp(e,t,n,r,i,a,o=0){let s=t(n,r)+o*2.6,c=new zp;c.add(a,Z(2.44,2.59,6.06,0,0,0));for(let e of[3.04,-3.04])c.add(`darkMetal`,Z(2.5,.16,.12,0,0,e)),c.add(`darkMetal`,Z(2.5,.16,.12,0,2.45,e)),c.add(`darkMetal`,Z(.14,2.59,.12,1.2,0,e)),c.add(`darkMetal`,Z(.14,2.59,.12,-1.2,0,e));for(let e of[.45,-.45])c.add(`darkMetal`,Z(.05,2.3,.05,e,.15,3.1));c.flush(e,n,s,r,i);let l=Math.abs(Math.cos(i)),u=Math.abs(Math.sin(i));return{minx:n-(l*2.44+u*6.06)/2,maxx:n+(l*2.44+u*6.06)/2,minz:r-(u*2.44+l*6.06)/2,maxz:r+(u*2.44+l*6.06)/2,miny:s,maxy:s+2.6}}function Jp(e,t,n,r,i=`rust`,a=!1){let o=t(n,r),s=new wa(.29,.29,.88,14,1,!1);if(a?X(s,n,o+.29,r,Math.sin(n*4.1)*3,0,Math.PI/2):X(s,n,o+.44,r,0,0,0),e.add(i,s,{tile:1.2}),!a)for(let t of[.2,.6])e.add(`darkMetal`,X(new Zo(.295,.02,4,16),n,o+.88*t+.1,r,0,Math.PI/2));return{minx:n-.3,maxx:n+.3,minz:r-.3,maxz:r+.3,miny:o,maxy:o+.9}}function Yp(e,t,n,r,i,a,o=1){let s=3.2*o,c=4.4*o,l=2.3*o,u=new zp,d=s/2,f=Math.hypot(d,l),p=Math.atan2(l,d);for(let e of[1,-1]){let t=new xa(f,.04,c);X(t,e*d/2,l/2,0,0,0,-e*p),u.add(a,t)}u.add(a,Bp([-d,0,-c/2],[d,0,-c/2],[0,l,-c/2])),u.add(`darkMetal`,Z(.06,l,.06,0,0,c/2)),u.add(`darkMetal`,Z(.06,l,.06,0,0,-c/2)),u.flush(e,n,t(n,r),r,i);let m=Math.abs(Math.cos(i)),h=Math.abs(Math.sin(i)),g=t(n,r);return{minx:n-(m*s+h*c)/2,maxx:n+(m*s+h*c)/2,minz:r-(h*s+m*c)/2,maxz:r+(h*s+m*c)/2,miny:g,maxy:g+l}}function Xp(e,t,n,r,i,a=0){let o=t(n,r);for(let t=0;t<i;t++){let i=.8+t%2*.1,s=Z(i,i,i,t%2*.45-.2,Math.floor(t/2)*.82,t%3*.3-.3,a+t*.3);X(s,n,o,r),e.add(`crate`,s,{tile:i})}return{minx:n-.8,maxx:n+.8,minz:r-.8,maxz:r+.8,miny:o,maxy:o+Math.ceil(i/2)*.82}}function Zp(e,t,n,r,i){let a=t(n,r),o=new zp;for(let e=0;e<5;e++)o.add(`planks`,Z(1.2,.03,.14,0,.11,-.4+e*.2));for(let e of[-.45,0,.45])o.add(`planks`,Z(1.2,.1,.1,0,0,e));o.flush(e,n,a,r,i)}function Qp(e,t,n,r,i){let a=t(n,r);for(let t=0;t<i;t++)e.add(`tire`,X(new Zo(.34,.13,8,16),n+Math.sin(t*2.3)*.06,a+.13+t*.25,r+Math.cos(t*1.7)*.06,0,Math.PI/2));return{minx:n-.48,maxx:n+.48,minz:r-.48,maxz:r+.48,miny:a,maxy:a+i*.25}}function $p(e,t,n,r,i){let a=t(n,r),o=new zp;o.add(`paintBlue`,Z(1.9,1.1,1.1,0,.12,0)),o.add(`darkMetal`,Z(1.95,.08,1.15,0,1.22,-.05,0,-.25));for(let e of[-.8,.8])for(let t of[-.4,.4])o.add(`tire`,X(new wa(.07,.07,.06,8),e,.07,t,0,0,Math.PI/2));return o.flush(e,n,a,r,i),{minx:n-1,maxx:n+1,minz:r-1,maxz:r+1,miny:a,maxy:a+1.3}}function em(e,t,n,r,i,a){let o=t(n,r);e.add(`darkMetal`,X(new wa(.07,.11,5.2,8),n,o+2.6,r));let s=Math.cos(i),c=Math.sin(i),l=n+c*.7,u=r+s*.7;return e.add(`darkMetal`,X(new xa(.08,.08,1.5),n+c*.35,o+5.1,r+s*.35,i)),e.add(`darkMetal`,X(new wa(.18,.32,.22,10),l,o+4.98,u)),e.add(a?`lampGlow`:`glass`,X(new wa(.25,.25,.04,10),l,o+4.86,u),{shadow:!1}),new z(l,o+4.7,u)}function tm(e,t,n,r,i){let a=t(n,r);e.add(`bark`,X(new wa(.12,.17,8.5,7),n,a+4.25,r,0,Math.sin(n)*.02,Math.cos(r)*.02),{tile:2}),e.add(`planks`,X(new xa(2,.12,.12),n,a+7.8,r,i));let o=[];for(let t of[-.85,0,.85]){let s=n+Math.cos(i)*t,c=r-Math.sin(i)*t;e.add(`glass`,X(new wa(.04,.05,.16,6),s,a+7.95,c),{shadow:!1}),o.push(new z(s,a+8,c))}return o}function nm(e,t,n,r=.9){let i=[];for(let e=0;e<=10;e++){let a=e/10,o=new z().lerpVectors(t,n,a);o.y-=Math.sin(a*Math.PI)*r,i.push(o)}let a=new Qo(new La(i),10,.018,3,!1);e.add(`wire`,a,{shadow:!1,tile:1})}function rm(e,t,n,r,i,a,o=`#2a5a3a`){let s=t(n,r);for(let t of[-.7,.7])e.add(`metal`,X(new wa(.04,.04,2.6,6),n+Math.cos(i)*t,s+1.3,r-Math.sin(i)*t));let c=cf(a,{bg:o,fg:`#e8e6dc`}),l=new W(new Jo(2,.5),new ls({map:c,roughness:.55,metalness:.2,side:2}));l.position.set(n,s+2.35,r),l.rotation.y=i,e.extras.push(l)}function im(e,t,n,r,i,a,o=`#c43a2a`,s=3){let c=cf(a,{fg:o,spray:!0,font:`bold 64px "Impact", "Arial Black", sans-serif`}),l=new W(new Jo(s,s/4),new ls({map:c,transparent:!0,roughness:.85,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));l.position.set(t,n,r),l.rotation.y=i,l.renderOrder=2,e.extras.push(l)}function am(e,t,n,r,i,a,o=.25){let s=t(n,r);e.add(`bark`,X(new wa(o,o*1.1,a,9),n,s+o*.9,r,i,0,Math.PI/2),{tile:1.4});let c=Math.abs(Math.cos(i)),l=Math.abs(Math.sin(i));return{minx:n-(c*a+l*o*2)/2,maxx:n+(c*a+l*o*2)/2,minz:r-(l*a+c*o*2)/2,maxz:r+(l*a+c*o*2)/2,miny:s,maxy:s+o*2}}function om(e,t,n,r,i){let a=t(n,r),o=new wa(.72,.72,1.2,16);return X(o,n,a+.7,r,i,0,Math.PI/2),e.add(`hay`,o,{tile:1.2}),{minx:n-.75,maxx:n+.75,minz:r-.75,maxz:r+.75,miny:a,maxy:a+1.4}}function sm(e,t,n,r,i=5.5){let a=t(n,r),o=new zp;for(let[e,t]of[[1.1,1.1],[-1.1,1.1],[1.1,-1.1],[-1.1,-1.1]])o.add(`planks`,Z(.18,i,.18,e,0,t));o.add(`planks`,Z(2.8,.14,2.8,0,i,0)),o.add(`sandbag`,Z(2.8,.9,.25,0,i+.14,1.3)),o.add(`sandbag`,Z(2.8,.9,.25,0,i+.14,-1.3)),o.add(`sandbag`,Z(.25,.9,2.8,1.3,i+.14,0)),o.add(`planks`,Z(.25,.9,1.2,-1.3,i+.14,-.8));for(let[e,t]of[[1.25,1.25],[-1.25,1.25],[1.25,-1.25],[-1.25,-1.25]])o.add(`planks`,Z(.1,1.9,.1,e,i,t));let s=new xa(3.3,.1,3.3);X(s,0,i+2.05,0,0,.1),o.add(`corrugated`,s);for(let e of[-.3,.3])o.add(`planks`,X(Z(.07,i+.4,.07,e,0,0),0,0,1.6,0,-.18));return o.flush(e,n,a,r,0),{minx:n-1.3,maxx:n+1.3,minz:r-1.3,maxz:r+1.3,miny:a,maxy:a+i}}function cm(e,t,n,r,i,a){let o=new zp;o.add(`planks`,Z(2,.12,i,0,a,i/2));for(let e=0;e<=i;e+=2.2)for(let t of[-.9,.9])o.add(`bark`,X(new wa(.1,.1,3.2,6),t,a-1.5,e));o.flush(e,t,0,n,r)}function lm(e,t,n,r,i,a){let o=new Ko(1,2),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),r=s.getZ(e),i=1+Math.sin(t*3.1+a)*.12+Math.sin(n*5.3+a*2)*.08+Math.sin(r*4.7+a*3)*.1+Math.sin((t+r)*9+a)*.04;s.setXYZ(e,t*i,n*i*.68,r*i)}o.computeVertexNormals();let c=t(n,r);return X(o,n,c+i*.25,r,a,Math.sin(a)*.2,0,i,i,i),e.add(`rock`,o,{tile:2.5}),{minx:n-i*.85,maxx:n+i*.85,minz:r-i*.85,maxz:r+i*.85,miny:c,maxy:c+i*.9}}function um(e,t,n,r,i){let a=new sp(.6,.28,1.85,3,.12);X(a,n,t(n,r)+.13,r,i),e.add(`tire`,a,{tile:1})}function dm(e,t,n,r,i){let a=t(n,r),o=new zp;for(let e=0;e<4;e++)for(let t=0;t<6-e;t++){let n=new wa(.11,.12,1.1,7);X(n,(t-(5-e)/2)*.24,.12+e*.21,0,0,Math.PI/2,0),o.add(`bark`,n)}return o.flush(e,n,a,r,i),{minx:n-.8,maxx:n+.8,minz:r-.8,maxz:r+.8,miny:a,maxy:a+.9}}function fm(e){let t=[];for(let n=0;n<7;n++){let r=n/7*Math.PI*2+n*.9,i=.06+n%3*.05,a=e*(.75+n%4*.09),o=[];for(let e=0;e<=4;e++){let t=e/4,n=.018*(1-t*.7),s=Math.cos(r)*(.05+i*t*t),c=Math.sin(r)*(.05+i*t*t),l=r+Math.PI/2;o.push(s-Math.cos(l)*n,a*t,c-Math.sin(l)*n,s+Math.cos(l)*n,a*t,c+Math.sin(l)*n)}let s=[];for(let e=0;e<4;e++){let t=e*2;s.push(t,t+1,t+2,t+1,t+3,t+2)}let c=new ui;c.setAttribute(`position`,new U(o,3)),c.setIndex(s),c.computeVertexNormals(),t.push(c.toNonIndexed());let l=new Sa(.018,.09,2,5);l.translate(Math.cos(r)*(.05+i),a+.04,Math.sin(r)*(.05+i)),t.push(l.toNonIndexed())}for(let e of t)for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&e.deleteAttribute(t);let n=lf(t,!1);return Jd(n,.5),n}var pm=`
varying vec3 vWWorld;
uniform vec4 uWindW;
${Wf}
vec2 kWaveGrad(vec2 p, vec2 d, float freq, float speed, float amp, float t) {
  float ph = dot(p, d) * freq + t * speed;
  return d * cos(ph) * freq * amp;
}
float kWHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`,mm=`
  float wDepth = max(0.0, ${Tf.toFixed(2)} - terrainH(vWWorld.xz));
  float shallow = 1.0 - smoothstep(0.0, 1.6, wDepth);
  vec3 deepC = vec3(0.012, 0.03, 0.034);
  vec3 shallowC = vec3(0.07, 0.09, 0.06);
  diffuseColor.rgb = mix(deepC, shallowC, shallow);
  float foamN = kWHash(floor(vWWorld.xz * 6.0)) * 0.5 + 0.5 * sin(vWWorld.x * 3.1 + uWindW.w * 1.7) * sin(vWWorld.z * 2.7 - uWindW.w * 1.3);
  float foam = smoothstep(0.22, 0.0, wDepth) * smoothstep(0.2, 0.8, foamN + 0.4);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.64, 0.6), foam * 0.7);
  diffuseColor.a = clamp(mix(0.97, 0.45, shallow * shallow) + foam * 0.3, 0.0, 1.0);
`,hm=`
{
  float t = uWindW.w;
  vec2 p = vWWorld.xz;
  float k = 0.35 + uWindW.z * 0.6;
  vec2 g = vec2(0.0);
  g += kWaveGrad(p, normalize(vec2(0.8, 0.6)), 0.55, 1.3, 0.06 * k, t);
  g += kWaveGrad(p, normalize(vec2(-0.4, 0.9)), 1.1, 1.9, 0.035 * k, t);
  g += kWaveGrad(p, normalize(vec2(0.95, -0.3)), 2.3, 2.7, 0.018 * k, t);
  g += kWaveGrad(p, normalize(vec2(-0.7, -0.7)), 4.7, 3.9, 0.008 * k, t);
  g += kWaveGrad(p, normalize(vec2(0.2, -0.98)), 9.1, 5.3, 0.004 * k, t);
  // Rain rings.
  vec2 rc = p * 1.7;
  vec2 ci = floor(rc);
  vec2 cf = fract(rc) - 0.5;
  float ph = fract(t * 1.1 + kWHash(ci) * 9.0);
  float rd = length(cf);
  float ring = sin((rd - ph * 0.55) * 40.0) * smoothstep(0.08, 0.0, abs(rd - ph * 0.55)) * (1.0 - ph);
  g += (cf / max(rd, 1e-3)) * ring * wetParams.w * 0.35;
  vec3 nW = normalize(vec3(-g.x, 1.0, -g.y));
  normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);
}
`;function gm(e){let t=new ls({color:16777215,roughness:.035,metalness:0,transparent:!0,depthWrite:!1});t.defines={KD_DRY:``};let n={uWindW:{value:df.wind},tHeight:{value:e.heightTex},uTerrBox:{value:e.box}};t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWWorld;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${pm}`).replace(`#include <map_fragment>`,mm).replace(`#include <normal_fragment_maps>`,hm)},t.customProgramCacheKey=()=>`kd-water`;let r=[],i=new Ca(1,64);i.rotateX(-Math.PI/2),i.scale(Ef.rx*1.4,1,Ef.rz*1.4),i.translate(Ef.x,Tf,Ef.z),r.push(new W(i,t));let a=[],o=[],s=8.5;for(let e=0;e<=220;e++){let t=-235+e/220*470,n=Af(t),r=-(Af(t+.5)-Af(t-.5)),i=Math.hypot(r,1);if(a.push(t-r/i*s,Tf,n-1/i*s,t+r/i*s,Tf,n+1/i*s),e<220){let t=e*2;o.push(t,t+1,t+2,t+1,t+3,t+2)}}let c=new ui;c.setAttribute(`position`,new U(a,3));let l=new Float32Array(a.length).map((e,t)=>+(t%3==1));c.setAttribute(`normal`,new Xr(l,3)),c.setIndex(o),r.push(new W(c,t));for(let e of r)e.renderOrder=1,e.receiveShadow=!0,e.name=`water`;return r}var _m=class{size;cells=new Map;stamp=new Map;tick=0;constructor(e=8){this.size=e}key(e,t){return(e+512)*1024+(t+512)}insert(e){let t=this.size;for(let n=Math.floor(e.minx/t);n<=Math.floor(e.maxx/t);n++)for(let r=Math.floor(e.minz/t);r<=Math.floor(e.maxz/t);r++){let t=this.key(n,r),i=this.cells.get(t);i||this.cells.set(t,i=[]),i.push(e)}}query(e,t,n,r){r.length=0,this.tick++;let i=this.size;for(let a=Math.floor((e-n)/i);a<=Math.floor((e+n)/i);a++)for(let e=Math.floor((t-n)/i);e<=Math.floor((t+n)/i);e++){let t=this.cells.get(this.key(a,e));if(t)for(let e of t)this.stamp.get(e)!==this.tick&&(this.stamp.set(e,this.tick),r.push(e))}return r}rayCast(e,t,n,r,i,a,o){let s=this.size*.5,c=Math.ceil(o/s);this.tick++;let l=null;for(let u=0;u<=c;u++){let c=u*s;if(l&&c>l.t+this.size)break;let d=e+r*c,f=n+a*c;for(let s=-1;s<=1;s++)for(let c=-1;c<=1;c++){let u=this.cells.get(this.key(Math.floor(d/this.size)+s,Math.floor(f/this.size)+c));if(u)for(let s of u){if(this.stamp.get(s)===this.tick)continue;this.stamp.set(s,this.tick);let c=vm(e,t,n,r,i,a,s,o);c&&(!l||c.t<l.t)&&(l=c)}}}return l}segmentBlocked(e,t,n,r,i){let a=n-e,o=r-t,s=Math.ceil(Math.hypot(a,o)/(this.size*.5));this.tick++;for(let c=0;c<=s;c++){let l=c/Math.max(1,s),u=e+a*l,d=t+o*l,f=this.cells.get(this.key(Math.floor(u/this.size),Math.floor(d/this.size)));if(f){for(let a of f)if(this.stamp.get(a)!==this.tick&&(this.stamp.set(a,this.tick),!(a.maxy<i)&&ym(e,t,n,r,a)))return!0}}return!1}};function vm(e,t,n,r,i,a,o,s){let c=0,l=s,u=-1,d=0,f=[e,t,n],p=[r,i,a],m=[o.minx,o.miny,o.minz],h=[o.maxx,o.maxy,o.maxz];for(let e=0;e<3;e++){if(Math.abs(p[e])<1e-9){if(f[e]<m[e]||f[e]>h[e])return null;continue}let t=(m[e]-f[e])/p[e],n=(h[e]-f[e])/p[e],r=-1;if(t>n&&([t,n]=[n,t],r=1),t>c&&(c=t,u=e,d=r),l=Math.min(l,n),c>l)return null}return u<0?null:{t:c,nx:u===0?d:0,ny:u===1?d:0,nz:u===2?d:0}}function ym(e,t,n,r,i){let a=0,o=1,s=n-e,c=r-t,l=[[e,s,i.minx,i.maxx],[t,c,i.minz,i.maxz]];for(let[e,t,n,r]of l)if(Math.abs(t)<1e-9){if(e<n||e>r)return!1}else{let i=(n-e)/t,s=(r-e)/t;if(i>s&&([i,s]=[s,i]),a=Math.max(a,i),o=Math.min(o,s),a>o)return!1}return!0}function bm(e,t){let n=u[0],r=1e9;for(let i of u){let a=(i.x-e)**2+(i.z-t)**2;a<r&&(r=a,n=i)}return n}function xm(e,t,n){let i=r(t),a=n.terrain,o=(e,t)=>a.heightAt(e,t),s=new cr;s.name=`world`;let c=[],l=[],u=[],d=[],f=[],p=new Rp,m=e=>{c.push(e)};for(let e of Of){let t=Math.hypot(e.bx-e.ax,e.bz-e.az),n=Math.atan2(e.bx-e.ax,e.bz-e.az),r=(e.ax+e.bx)/2,i=(e.az+e.bz)/2,a=Math.sin(n),o=Math.cos(n);p.add(`asphalt`,X(new xa(e.hw*2,.08,t),r,0,i,n),{shadow:!1});for(let e=-t/2+2;e<t/2-2;e+=7)Math.sin(e*.37+r)>.85||p.add(`roadPaint`,X(new xa(.16,.012,3),r+a*e,.046,i+o*e,n),{shadow:!1,color:12098106});for(let a of[-1,1]){let o=Math.cos(n)*(e.hw-.35)*a,s=-Math.sin(n)*(e.hw-.35)*a;p.add(`roadPaint`,X(new xa(.12,.012,t-4),r+o,.045,i+s,n),{shadow:!1,color:10131600})}}for(let e of Of){let t=0,n=Math.atan2(e.bx-e.ax,e.bz-e.az);for(let r=0;r<=400;r++){let i=r/400,a=e.ax+(e.bx-e.ax)*i,o=e.az+(e.bz-e.az)*i,s=Math.sign(o-Af(a));if(r>0&&s!==t&&Math.abs(a)<220&&Math.abs(o)<220&&Math.hypot(a,o-2.5)>60){p.add(`planks`,X(new xa(e.hw*2+.4,.14,16),a,.02,o,n));for(let t of[-1,1]){let r=Math.cos(n)*(e.hw+.2)*t,i=-Math.sin(n)*(e.hw+.2)*t;p.add(`planks`,X(new xa(.16,.16,16),a+r,1,o+i,n));for(let e=-8;e<=8;e+=2.25)p.add(`planks`,X(new xa(.16,1.1,.16),a+r+Math.sin(n)*e,.55,o+i+Math.cos(n)*e,n))}}t=s}}m(Vp(p,{x:0,z:-6,w:9,d:7,h:4.2,wall:`siding`,tint:14209216,roof:`gable`,porch:!0,chimney:!0,floors:1,broken:.1},o)),m(Vp(p,{x:5.2,z:-7,w:4,d:4,h:3.2,wall:`planks`,roof:`shed`,roofMat:`corrugated`,door:!1},o)),m(Vp(p,{x:-7,z:4,w:3.2,d:4.2,h:2.6,ry:Math.PI/2,wall:`planks`,roof:`shed`,roofMat:`corrugated`,tint:12101776},o)),m(Vp(p,{x:8,z:5,w:4,d:3.2,h:2.2,ry:-Math.PI/2,wall:`planks`,roof:`shed`,roofMat:`corrugated`,tint:10127992},o));for(let e=0;e<18;e++){let t=e/18*Math.PI*1.4-.4,n=18+e%3*1.2,r=Math.cos(t)*n,i=Math.sin(t)*n+2,a=o(r,i);p.add(`planks`,X(new wa(.17,.22,2.7,7),r,a+1.2,i,e,Math.sin(e*3.1)*.08,Math.cos(e*2.3)*.08)),p.add(`planks`,X(new Ta(.17,.4,7),r,a+2.75,i)),m({minx:r-.25,maxx:r+.25,minz:i-.25,maxz:i+.25,miny:a,maxy:a+2.6})}m(dm(p,o,-3.6,-10.6,.1)),m(om(p,o,-12.5,9,.3)),m(om(p,o,-13.5,6.6,1.2)),m(Jp(p,o,4.6,-1.8,`rust`)),m(Jp(p,o,5.3,-2.3,`paintBlue`)),Jp(p,o,-9.4,-2.5,`rust`,!0),Hp(p,o,-13,1,-3,1),Hp(p,o,-13,1,-13,10),Hp(p,o,-13,10,-4,10.5);for(let[e,t]of[[-5.5,-1.2],[-1.5,.4]])p.add(`darkMetal`,X(new wa(.04,.04,2.2,6),e,o(e,t)+1.1,t));nm(p,new z(-5.5,o(-5.5,-1.2)+2.1,-1.2),new z(-1.5,o(-1.5,.4)+2.1,.4),.2);let h=[13156528,9071194,5925498];for(let e=0;e<3;e++){let t=.25+e*.25,n=-5.5+4*t,r=-1.2+1.6*t;p.add(`canvasWhite`,X(new xa(.6,.7,.02),n,o(n,r)+1.65-Math.sin(t*Math.PI)*.18,r,.38),{color:h[e]})}for(let[e,t,n]of[[6,6,.6],[-6,8,-.6],[10,-4,1.4]]){let r=em(p,o,e,t,n,!0);d.push({pos:r,color:16761466,intensity:7,range:20,flicker:.04}),m({minx:e-.15,maxx:e+.15,minz:t-.15,maxz:t+.15,miny:0,maxy:5})}im(p,-2.2,o(-2.2,-2.42)+2.2,-2.42,0,`STAY TOGETHER`,`#d8d0b8`,2.6);let g=[[0,0,12,8,7,{wall:`brick`,roof:`flat`,storefront:!0,sign:{text:`HARDWARE`,bg:`#3a2a1a`},awning:9058858,floors:2}],[16,4,8,10,9,{wall:`brick`,roof:`flat`,floors:3,boarded:.3,broken:.3,tint:12101792}],[-14,6,10,7,5,{wall:`plaster`,roof:`flat`,storefront:!0,sign:{text:`DINER`,bg:`#5a1a14`},awning:12099696,tint:14207144}],[4,-16,14,8,6,{wall:`plaster`,roof:`flat`,storefront:!0,sign:{text:`PHARMACY`,bg:`#1a4a3a`},awning:2775626,tint:13160648,floors:2}],[-18,-10,8,8,8,{wall:`brick`,roof:`gable`,floors:2,chimney:!0,broken:.4}],[22,-12,7,9,11,{wall:`concrete`,roof:`flat`,floors:3,broken:.5}],[-6,18,11,6,4,{wall:`siding`,roof:`gable`,tint:10135728,porch:!0,boarded:.6,ry:Math.PI}]];for(let[e,t,n,r,i,a]of g)m(Vp(p,{x:118+e,z:8+t,w:n,d:r,h:i,wall:a.wall??`brick`,roof:a.roof??`flat`,...a},o));m(Up(p,o,112,1.5,.1,`paintRed`,{wrecked:!0})),m(Up(p,o,126,-1.2,Math.PI+.2,`paintBlue`,{wrecked:!0})),m(Up(p,o,137,2.5,-1.2,`paintWhite`,{wrecked:!0})),m($p(p,o,111,18.5,.1)),m(Wp(p,o,101,0,Math.PI/2,6)),m(Kp(p,o,132,4,.3)),m(Kp(p,o,135.5,3.4,.25));for(let e=0;e<4;e++){let t=102+e*12;em(p,o,t,5.6,Math.PI,!1),m({minx:t-.15,maxx:t+.15,minz:5.45,maxz:5.75,miny:0,maxy:5})}im(p,118,o(118,4.03)+3.6,4.03,Math.PI,`EVAC SOUTH`,`#c43a2a`,3.4),im(p,143.55,o(143.55,-4)+3,-4,Math.PI/2,`THEY HEAR YOU`,`#d8d0b8`,3.4),rm(p,o,96,-6,Math.PI/2,`MILLTOWN  POP 3,140`,`#1e4a2e`),m(Vp(p,{x:52,z:-128,w:22,d:14,h:8,wall:`concrete`,roof:`flat`,floors:2,broken:.35,storefront:!0,sign:{text:`ST. BRIGID`,bg:`#e8e4dc`,fg:`#8a1a14`}},o)),m(Vp(p,{x:64,z:-122,w:10,d:10,h:12,wall:`concrete`,roof:`flat`,floors:4,broken:.4,door:!1},o)),m(Vp(p,{x:40,z:-136,w:8,d:8,h:5,wall:`plaster`,roof:`flat`,tint:14211280,boarded:.5},o)),m(Up(p,o,44,-112,1.6,`paintWhite`,{van:!0,wrecked:!0})),m(Yp(p,o,33,-118,.1,`canvasWhite`)),m(Yp(p,o,33,-109,.1,`canvasWhite`));for(let e=0;e<4;e++)um(p,o,38+e*.85,-104+Math.sin(e)*.4,.05*e);for(let e=0;e<6;e++)m(Kp(p,o,46+e*3.1,-100,Math.PI/2));im(p,64,o(64,-116.95)+4,-116.95,0,`INFECTED INSIDE`,`#d8b83a`,3.6),m(Vp(p,{x:108,z:98,w:18,d:12,h:7,wall:`corrugated`,roof:`gable`,roofMat:`corrugated`,floors:1,storefront:!0},o)),m(Vp(p,{x:118,z:104,w:8,d:6,h:4,wall:`corrugated`,roof:`shed`,roofMat:`corrugated`,tint:13150344},o)),m(Vp(p,{x:98,z:108,w:10,d:8,h:5,wall:`concrete`,roof:`flat`,broken:.3},o)),m(qp(p,o,124,86,.05,`containerRed`)),m(qp(p,o,127.5,88.5,.08,`containerBlue`)),qp(p,o,124,86,.1,`containerGreen`,1),m(qp(p,o,94,86,Math.PI/2+.05,`containerGreen`));for(let e=0;e<5;e++)Zp(p,o,99+e*1.4,89.5,.1*e);m(Xp(p,o,116,89.5,5)),m(Jp(p,o,113,90,`paintYellow`)),m(Jp(p,o,113.7,90.6,`paintYellow`)),m(Jp(p,o,113.2,91.3,`rust`)),p.add(`metal`,X(new wa(1.4,1.4,6,18),90,o(90,100)+1.6,100,0,0,Math.PI/2)),m({minx:87,maxx:93,minz:98.6,maxz:101.4,miny:0,maxy:3}),m(Vp(p,{x:158,z:-78,w:16,d:10,h:4,wall:`concrete`,roof:`flat`,broken:.2},o)),m(Vp(p,{x:166,z:-72,w:6,d:8,h:3,wall:`corrugated`,roof:`flat`,roofMat:`corrugated`,tint:9083504},o)),m(Vp(p,{x:150,z:-88,w:8,d:6,h:5,wall:`concrete`,roof:`flat`},o)),m(sm(p,o,174,-90)),m(Yp(p,o,144,-68,Math.PI/2,`canvasOlive`,1.1)),m(Yp(p,o,150,-62,Math.PI/2,`canvasOlive`,1.1)),m(Wp(p,o,152,-96,0,8,4)),m(Wp(p,o,178,-76,Math.PI/2,7,4));for(let e=0;e<5;e++)m(Kp(p,o,138,-86+e*3.2,0));m(Xp(p,o,158,-64,4)),m(Up(p,o,143,-76,.2,`paintOlive`,{van:!0})),rm(p,o,136,-95,0,`MILITARY CHECKPOINT`,`#3a4a2a`),m(Vp(p,{x:-78,z:52,w:8,d:6,h:3.2,wall:`planks`,roof:`gable`,roofMat:`corrugated`,tint:10107434},o)),m(Vp(p,{x:-70,z:58,w:5,d:5,h:2.6,wall:`planks`,roof:`shed`,roofMat:`corrugated`},o));for(let e=0;e<5;e++)m(om(p,o,-90+e*1.6,44+e%2*1.5,e*.7));Hp(p,o,-94,40,-60,40),Hp(p,o,-94,40,-94,66),m(Up(p,o,-86,59,2.1,`rust`,{wrecked:!0})),m(Vp(p,{x:-42,z:86,w:6,d:5,h:2.8,wall:`planks`,roof:`shed`,roofMat:`corrugated`,tint:11047024},o)),m(Vp(p,{x:-36,z:90,w:4,d:4,h:2.2,wall:`corrugated`,roof:`shed`,roofMat:`corrugated`},o)),m(Yp(p,o,-48,93,.6,`canvasOlive`,.8)),m(Up(p,o,-32,79,.9,`paintYellow`,{van:!0})),m(am(p,o,-40,95,.2,2.2));{let e=o(-41,92);f.push(new z(-41,e+.15,92)),d.push({pos:new z(-41,e+.8,92),color:16747066,intensity:6,range:14,flicker:.4});for(let t=0;t<7;t++){let n=t/7*Math.PI*2;p.add(`rock`,X(new Da(.18,0),-41+Math.cos(n)*.55,e+.08,92+Math.sin(n)*.55))}}m(Vp(p,{x:168,z:58,w:9,d:7,h:3.4,wall:`corrugated`,roof:`shed`,roofMat:`corrugated`,tint:12097656,boarded:.6},o)),m(Vp(p,{x:174,z:64,w:5,d:5,h:2.4,wall:`corrugated`,roof:`flat`,roofMat:`corrugated`},o));for(let e=0;e<6;e++)m(Qp(p,o,160+e*1.1,49-e%2*.4,3+e%2));m(Up(p,o,161,67,.4,`rust`,{wrecked:!0}));for(let[e,t]of[[163,55],[171,50]])m(Jp(p,o,e,t,`rust`)),f.push(new z(e,o(e,t)+.95,t)),d.push({pos:new z(e,o(e,t)+1.6,t),color:16742954,intensity:5,range:12,flicker:.5});im(p,168,o(168,61.55)+2.1,61.55,0,`IRON DOGS`,`#c43a2a`,3.6);for(let[e,t,n,r]of[[6,24,.2,`paintRed`],[14,110,1.4,`paintBlue`],[110,16,-.4,`paintWhite`],[-12,96,.1,`rust`],[160,-70,.5,`paintOlive`],[2,120,2.6,`paintYellow`],[-3,128,.9,`rust`],[5,138,-.3,`paintWhite`]])m(Up(p,o,e,t,n,r,{wrecked:!0}));rm(p,o,6.5,92,0,`ROUTE 9  NORTH`,`#1e4a2e`),rm(p,o,-6.5,-40,Math.PI,`EVAC ZONE  →`,`#7a5a10`),rm(p,o,40,6.5,-Math.PI/2,`ST. BRIGID  ↓`,`#1e3a5a`);let _=null;for(let e=-190;e<=200;e+=34){if(Math.abs(e)<24||Math.abs(e-118)<26){_=null;continue}let t=tm(p,o,e,7.5,Math.PI/2);if(m({minx:e-.2,maxx:e+.2,minz:7.3,maxz:7.7,miny:0,maxy:8}),_)for(let n=0;n<3;n++)Math.sin(e*.7+n)>-.7&&nm(p,_[n],t[n],.9+n*.1);_=t}m(sm(p,o,0,-170,6.5));for(let e=0;e<14;e++){let t=i()*Math.PI*2,n=8+i()*14,r=8+Math.cos(t)*n,a=-178+Math.sin(t)*n;Math.hypot(r-4,a+172)<3||Math.hypot(r-12,a+168)<3||Math.hypot(r+4,a+180)<3||Math.hypot(r,a+170)<3||m(lm(p,o,r,a,.8+i()*1.6,e*3.7))}m(Yp(p,o,-95,-75,.8,`canvasOlive`,.9)),m(am(p,o,-100,-62,.4,4,.3)),m(am(p,o,-103,-66,.35,4.2,.28));{let e=o(-91,-77);f.push(new z(-91,e+.1,-77)),d.push({pos:new z(-91,e+.8,-77),color:16747066,intensity:5,range:12,flicker:.4})}m(Vp(p,{x:-108,z:11,w:4,d:3.4,h:2.4,ry:-Math.PI/2,wall:`planks`,roof:`shed`,roofMat:`corrugated`,tint:9083552},o)),cm(p,-112,17,-Math.PI/2-.08,14,.12);for(let e=0;e<90;e++){let t=(i()-.5)*400,n=(i()-.5)*400;if(Mf(t,n)<6||Math.hypot(t,n-2.5)<46||o(t,n)<-.32+.3||c.some(e=>t>e.minx-3&&t<e.maxx+3&&n>e.minz-3&&n<e.maxz+3))continue;let r=.4+i()*i()*1.8,a=lm(p,o,t,n,r,e*1.37);r>.7&&m(a)}let v=new sa(fm(.85),Yd.crop,130),y=new sr,b=0;for(let e=-4;e<=4;e++)for(let t=2;t<=8;t++)for(let n=0;n<2&&b<130;n++){let r=e*1.1-8+(n?.5:0),a=t*1.1+(n?.4:0);y.position.set(r,o(r,a),a),y.scale.set(1,.7+i()*.9,1),y.rotation.set((i()-.5)*.2,i()*6,(i()-.5)*.2),y.updateMatrix(),v.setMatrixAt(b++,y.matrix)}v.count=b,v.castShadow=!0,v.receiveShadow=!0,s.add(v),u.push({x:9,z:13,yaw:.9,kind:`truck`}),u.push({x:124,z:22,yaw:-.8,kind:`sedan`});let x=new xa(.85,.7,.85),S=new xa(.2,.04,.9),C=new wa(.12,.12,40,6,1,!0);C.translate(0,20,0);let w=new wi({color:16756832,transparent:!0,opacity:.35,depthWrite:!1,fog:!1,blending:2}),T=(e,t,n,r)=>{let i=new cr,a=new W(x,r?Yd.dropCrate:Yd.crate);a.position.y=.36,a.castShadow=!0,a.receiveShadow=!0,i.add(a);let c=new W(S,Yd.metal);c.position.y=.72,i.add(c),i.position.set(e,o(e,t),t),i.rotation.y=Math.abs(Math.sin(e*12.9898+t*78.233))*6,s.add(i);let l={x:e,z:t,taken:!1,label:n,mesh:i,special:r};if(r){a.scale.setScalar(1.4);let n=new W(C,w);n.position.set(e,o(e,t),t),s.add(n),l.beacon=n}return l},E=(e,t,n)=>{l.push(T(e,t,n))};E(3.2,-1.6,`kitchen scraps`),E(-8,6.6,`toolbox`),E(110,3.4,`shop shelves`),E(122,-3,`pharmacy drawer`),E(48,-120,`med cart`),E(58,-120,`locked fridge`),E(104,91.5,`parts crate`),E(154,-84.5,`ammo can`),E(162,-67,`fuel drum`),E(-112,15,`fishing hut`),E(-74,48,`barn loft`),E(-40,83,`trader stash`),E(8,112,`glove box`),E(-90,-70,`hunter camp`),E(4,-172,`lookout pack`),E(12,-168,`quarry rubble`),E(-4,-180,`quarry rubble`),E(128,14,`diner shelves`),E(104,18,`collapsed wall rubble`),E(112,106,`garage bench`),E(60,-116,`ward lockers`),E(164,-86,`armory shelf`),E(-100,-68,`timber pile`),E(-82,58,`farm pump`),E(172,54,`raider stash`),E(-6,104,`trunk of a wreck`),p.build(s),e.add(s);let D=new rp(a,n.gen,t,n.foliage,(e,t)=>{if(Math.hypot(e,t-2.5)<30||Mf(e,t)<5)return!0;for(let n of c)if(e>n.minx-3&&e<n.maxx+3&&t>n.minz-3&&t<n.maxz+3)return!0;for(let n of l)if(Math.hypot(n.x-e,n.z-t)<4)return!0;return!1});e.add(D.group),c.push(...D.colliders);for(let e of gm(a))s.add(e);let O=new _m(8);for(let e of c)O.insert(e);return{group:s,colliders:c,grid:O,loots:l,spawnCrate:(e,t,n,r)=>{let i=T(e,t,n,r);return l.push(i),i},removeCrate:e=>{s.remove(e.mesh),e.beacon&&s.remove(e.beacon);let t=l.indexOf(e);t>=0&&l.splice(t,1)},vehicles:u,lights:d,fires:f,foliage:D,dispose:()=>{e.remove(s),D.dispose(),s.traverse(e=>{let t=e;t.isMesh&&!t.geometry.userData.shared&&t.geometry.dispose()})}}}function Sm(e,t,n,r){for(let i of r){if(i.maxy-i.miny<.4)continue;let r=Math.max(i.minx,Math.min(e,i.maxx)),a=Math.max(i.minz,Math.min(t,i.maxz)),o=e-r,s=t-a,c=o*o+s*s;if(c<n*n&&c>1e-8){let r=Math.sqrt(c),i=(n-r)/r;e+=o*i,t+=s*i}else if(c<1e-8&&e>i.minx&&e<i.maxx&&t>i.minz&&t<i.maxz){let r=e-i.minx,a=i.maxx-e,o=t-i.minz,s=i.maxz-t,c=Math.min(r,a,o,s);c===r?e=i.minx-n:c===a?e=i.maxx+n:t=c===o?i.minz-n:i.maxz+n}}return{x:e,z:t}}var Q={root:0,hips:1,spine:2,chest:3,neck:4,head:5,armL:6,foreL:7,handL:8,armR:9,foreR:10,handR:11,thighL:12,shinL:13,footL:14,thighR:15,shinR:16,footR:17},Cm=[[0,0,0],[0,.95,0],[0,1.07,0],[0,1.28,0],[0,1.49,0],[0,1.6,0],[-.205,1.44,0],[-.215,1.17,.01],[-.22,.925,0],[.205,1.44,0],[.215,1.17,.01],[.22,.925,0],[-.095,.93,0],[-.1,.5,-.005],[-.1,.085,0],[.095,.93,0],[.1,.5,-.005],[.1,.085,0]],wm=[-1,0,1,2,3,4,3,6,7,3,9,10,1,12,13,1,15,16],Tm={skin:0,top:1,bottom:2,dark:3,hair:4,eyes:5,metal:6,gear:7,white:8},Em=e=>Cm[e],Dm=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Om=(e,t,n,r)=>[e[0]+t,e[1]+n,e[2]+r];function km(e){let t=e*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Am(){return[{key:`player`,spec:{backpack:!0,jacket:!0,hair:`beanie`,seed:2}},...[`short`,`cap`,`long`,`beanie`].map((e,t)=>({key:`survivor-${t}`,spec:{hair:e,jacket:t%2==0,bareArms:t===1,seed:t+3}})),{key:`z-walker`,spec:{zombie:!0,hair:`short`,torn:.35,bareArms:!0,seed:3}},{key:`z-runner`,spec:{zombie:!0,hair:`bald`,torn:.25,bulk:.88,seed:5}},{key:`z-crawler`,spec:{zombie:!0,hair:`long`,torn:.5,bareArms:!0,bulk:.9,seed:9}},{key:`z-screamer`,spec:{zombie:!0,hair:`long`,torn:.3,bulk:.85,seed:11}},{key:`z-spitter`,spec:{zombie:!0,hair:`bald`,torn:.4,belly:!0,bareArms:!0,seed:13}},{key:`z-brute`,spec:{zombie:!0,hair:`bald`,torn:.55,bulk:1.45,bareArms:!0,seed:17}},{key:`z-armored`,spec:{zombie:!0,hair:`short`,armor:!0,torn:.1,bulk:1.1,seed:19}}]}var jm=new Map;function Mm(e,t=0,n=1){let r=e.bulk??1,i=Math.min(r,1.18),a=!!e.zombie,o=t===1,s=o?2.4:n,c=a?10+(e.seed??1)%2:(e.seed??1)%3,l=km(c+1),u=[],d=(e,t,n,r,i,a=.5,o={})=>{let c=o.key?`${o.key}|${s}`:``,l=c?jm.get(c):void 0;if(l){u.push({geo:l,slot:t,tear:o.tear,shared:!0});return}let d=e.mesh(n*s);o.hide&&_p(d,o.hide),!(!d.attributes.position||d.attributes.position.count===0||!d.index||d.index.count===0)&&(e.skin(d,r,i),Jd(d,a),c&&jm.set(c,d),u.push({geo:d,slot:t,tear:o.tear,shared:!!c}))},f=(e,t)=>(n,r,i)=>(yp(n*t,r*t,i*t)-.5)*e,p=!!e.jacket,m=new Y;m.add(q([0,1.3,.008],[.152*i,.165,.104*r]),Q.chest,.06),m.add(q([0,1.13,0],[.134*i,.13,.09*r]),Q.spine,.07),m.add(q([0,.99,.006],p?[.147*i,.09,.1*r]:[.136*i,.09,.09*r]),Q.hips,.06),m.add(pp([-.162*i,1.424,.012],.05*r,[.162*i,1.424,.012],.05*r),Q.chest,.05);for(let e of[-1,1])m.add(pp([0,1.478,.014],.052,[e*.15*i,1.43,.012],.05*r),Q.chest,.04),m.add(q([e*.066*i,1.338,-.072*r],[.068*i,.055,.04*r]),Q.chest,.05),m.add(q([e*.07*i,1.3,.07*r],[.07*i,.11,.04*r]),Q.chest,.06);e.belly&&m.add(q([0,1.11,-.055*r],[.15*i,.15,.12*r]),Q.spine,.08),m.sub(pp([0,1.62,.012],.05,[0,1.42,.012],.057),.012),m.and(gp([0,-1,0],[0,p?.9:.95,0]),.008),m.offset=p?.012:.003,m.detail=f(o?0:.004,38),d(m,Tm.top,.028,.035,Q.chest,.5,{tear:!0});let h=m.field();if(!o){let e=new Y;if(e.add(mp([0,1.485,.012],.068,p?.017:.008,[-.3,0,0],.068,.062),Q.chest,.01),e.w(fp([0,1.5,.01],.08),Q.neck,.35),d(e,Tm.top,p?.012:.007,.02,Q.chest,.3,{hide:[h]}),p){let e=new Y;for(let t of[-1,1]){let n=m.hit([t*.085*i,1.02,-.4],[0,0,1],.6);n&&e.add(J([n[0],n[1],n[2]+.004],[.05,.045,.01],.006),Q.spine,.004)}let t=m.hit([-.075*i,1.33,-.4],[0,0,1],.6);t&&e.add(J([t[0],t[1],t[2]+.004],[.042,.04,.009],.005),Q.chest,.004),e.prims.length&&d(e,Tm.top,.014,.03,Q.spine,.3,{hide:[h]})}}for(let t of[-1,1]){let n=t<0?Q.armL:Q.armR,i=t<0?Q.foreL:Q.foreR,s=t<0?Q.handL:Q.handR,c=Em(n),l=Em(i),u=Em(s),m=r,h=[u[0]-l[0],u[1]-l[1],u[2]-l[2]],g=e.bareArms?Dm(l,u,.14):Dm(l,u,.84),_=new Y;_.add(q([t*.188,1.424,.008],[.062*m,.072,.067*m]),n,.04),_.add(pp([c[0],1.42,0],.054*m,l,.044*m),n,.03),_.add(q([t*.21,1.29,-.016],[.042*m,.08,.038*m]),n,.03),_.add(q([t*.212,1.3,.02],[.043*m,.09,.04*m]),n,.03),_.add(pp(l,.046*m,g,(e.bareArms?.045:.041)*m),i,.025),_.and(gp(h,g),.004),_.w(q([t*.15,1.45,.01],[.07,.04,.07]),Q.chest,.7),_.offset=p?.008:.002,_.detail=f(o?0:.004,45),d(_,Tm.top,.022,.022,n,.5,{tear:!0});let v=new Y;e.bareArms?(v.add(pp(Dm(l,u,.05),.043*m,u,.031*Math.sqrt(m)),i,.02),v.add(q(Om(Dm(l,u,.3),t*.006,0,-.008),[.04*m,.07,.036*m]),i,.03),v.w(fp(l,.06),n,.5)):v.add(pp(Dm(l,u,.7),.035,u,.03),i,.01),d(v,Tm.skin,.014,.02,i,.3,e.bareArms?{}:{hide:[_.field()]});let y=new Y,b=u[0]+t*.004,x=u[1],S=u[2];if(y.add(pp([b,x+.025,S],.027,[b,x-.012,S-.002],.029),i,.012,.6),y.add(J([b,x-.05,S-.004],[.034,.045,.0135],.012),s,.014),o)y.add(J([b,x-.113,S+.002],[.032,.03,.012],.011,[.25,0,0]),s,.012);else{let e=[.074,.08,.076,.061];for(let n=0;n<4;n++){let r=[b+t*(-.024+n*.016),x-.088,S-.004],i=a?.12:.25,o=[.43,.32,.25],c=.0088-n*5e-4;for(let t of o){i+=a?.22:.5;let o=e[n]*t,l=[r[0],r[1]-Math.cos(i)*o,r[2]+Math.sin(i)*o];y.add(pp(r,c,l,c*.88),s,.006),r=l,c*=.88}}}let C=[b-t*.028,x-.022,S-.006],w=a?[b-t*.042,x-.058,S-.024]:[b-t*.036,x-.056,S+.004],T=a?[b-t*.045,x-.086,S-.034]:[b-t*.026,x-.08,S+.018];y.add(pp(C,.0125,w,.0105),s,.01),y.add(pp(w,.0102,T,.0085),s,.006),d(y,Tm.skin,.0085,.012,s,.25,{key:`hand${t}${a?`z`:``}`})}let g=new Y;g.add(q([0,.955,.005],[.155*i,.1,.112*r]),Q.hips,.05);for(let e of[-1,1]){let t=e<0?Q.thighL:Q.thighR,n=e<0?Q.shinL:Q.shinR,a=.086*r,o=e*Math.max(.1,a+.015);g.add(q([e*.064*i,.885,.052*r],[.074*i,.085,.065*r]),Q.hips,.05),g.add(pp([o,.93,.002],a,[e*.1,.5,-.008],.058*r),t,.03),g.add(q([o*.98,.72,-.02],[.064*r,.13,.064*r]),t,.03),g.add(fp([e*.1,.5,-.014],.056*r),n,.025,.8),g.add(pp([e*.1,.5,-.006],.057*r,[e*.1,.17,0],.05*r),n,.03),g.add(q([e*.1,.37,.022],[.047*r,.1,.05*r]),n,.03),g.w(fp([e*.1,.52,-.005],.06),t,.7)}g.and(gp([0,-1,0],[0,.2,0]),.006),g.and(gp([0,1,0],[0,p?.97:1.035,0]),.006),g.offset=.004,g.detail=f(o?0:.005,32),d(g,Tm.bottom,.028,.028,Q.hips,.5,{hide:[h]});let _=g.field();if(!p&&(!o||r>1.2)){let e=new Y;if(e.add(hp([0,0,.006],.158*i,.117*r,.966,.998,.006),Q.hips,.004),d(e,Tm.dark,.011,.02,Q.hips,.3,{hide:[_]}),!o){let e=new Y,t=g.hit([0,.984,-.4],[0,0,1],.6);e.add(J([0,.984,(t?t[2]:-.11)-.008],[.024,.018,.005],.004),Q.hips,.002),d(e,Tm.metal,.006,.02,Q.hips,.2,{hide:[_]})}}for(let e of[-1,1]){let t=e<0?Q.shinL:Q.shinR,n=e<0?Q.footL:Q.footR,r=e*.1,i=new Y;i.add(pp([r,.27,.004],.051,[r,.1,0],.053),t,.03),i.add(J([r,.058,-.04],[.047,.044,.116],.034),n,.04),i.add(q([r,.046,-.146],[.05,.037,.046]),n,.03),i.add(J([r,.012,-.042],[.054,.012,.134],.008),n,.006),i.w(fp([r,.1,0],.06),n,.6),o||(i.detail=(e,t,n)=>(n<-.05&&t>.06&&t<.2?Math.sin(t*260)*.0015:0)+(yp(e*60,t*60,n*60)-.5)*.002),d(i,Tm.dark,.019,.016,n,.3,{key:`boot${e}`})}let v=1+(l()-.5)*.08,y=a?.94:1+(l()-.5)*.1,b=1+(l()-.5)*.25,x=new Y,S=Q.head;x.add(q([0,1.712,.014],[.077*v,.09,.097]),S,.04),x.add(q([0,1.656,-.03],[.064*v*y,.066,.068]),S,.045);for(let e of[-1,1])x.add(q([e*.053*v*y,1.63,-.006],[.022,.026,.032]),S,.025),x.add(q([e*.043*v,1.648,-.058],[.027,.028,.024]),S,.03),x.add(q([e*.046*v,1.672,-.056],[.025,.017,.022]),S,.022);x.add(q([0,1.593,-.066],[.025,.02,.022]),S,.022),x.add(pp([-.042,1.716,-.074],.012,[.042,1.716,-.074],.012),S,.022);for(let e of[-1,1])x.sub(q([e*.033,1.694,-.08],a?[.023,.017,.022]:[.02,.014,.017]),a?.016:.012);for(let e of[-1,1])x.add(q([e*.033,1.7005,-.0705],[.0145,.0072,.0105],[.35,0,0]),S,.004),x.add(q([e*.033,1.6868,-.0712],[.0135,.005,.0095],[-.3,0,0]),S,.004);x.add(pp([0,1.703,-.088],.0085,[0,1.661,-.113],.0102*b),S,.012),x.add(fp([0,1.658,-.113],.012*b),S,.01);for(let e of[-1,1])x.add(fp([e*.0122,1.654,-.104],.009),S,.008);if(x.add(q([0,1.6315,-.093],[.021,.006,.0072]),S,.008),x.add(q([0,1.622,-.0905],[.018,.0068,.0072]),S,.008),a){x.sub(q([0,1.621,-.1],[.019,.012,.026]),.006);for(let e of[-1,1])x.sub(q([e*.052,1.643,-.08],[.02,.022,.02]),.02)}else x.sub(q([0,1.6265,-.103],[.02,.0021,.012]),.003);for(let e of[-1,1])x.add(q([e*.077,1.688,.012],[.011,.029,.019],[0,e*.25,e*.12]),S,.008),o||x.sub(q([e*.085,1.686,.01],[.007,.018,.011],[0,e*.25,0]),.005);x.add(pp([0,1.625,.022],.05,[0,1.45,.014],.056),Q.neck,.016),x.w(q([0,1.44,.01],[.09,.03,.08]),Q.chest,1),x.and(gp([0,-1,0],[0,1.43,0])),o||(x.detail=(e,t,n)=>(yp(e*120,t*120,n*120)-.5)*(a?.0024:8e-4)),d(x,Tm.skin,.0105,.012,S,.25,{key:`head${c}`});let C=x.field(),w=(e,t)=>{let n=e.attributes.position.count,r=new Uint16Array(n*4),i=new Float32Array(n*4);for(let e=0;e<n;e++)r[e*4]=S,i[e*4]=1;e.setAttribute(`skinIndex`,new Zr(r,4)),e.setAttribute(`skinWeight`,new U(i,4)),u.push({geo:e,slot:t})};for(let e of[-1,1]){let t=new Xo(.0118,o?6:12,o?4:9);t.translate(e*.033,1.694,-.0665),w(t,Tm.white);let n=new Xo(.0062,o?5:10,o?4:7);n.scale(1,1,.55),n.translate(e*.033,1.694,-.0765),w(n,Tm.eyes)}if(a&&!o){let e=new Y;e.add(fp([0,1.623,-.08],.015),S,.01),d(e,Tm.dark,.007,.02,S,.2,{key:`mouth${c}`})}if(!a&&!o){let e=new Y;for(let t of[-1,1])e.add(pp([t*.015,1.7195,-.0868],.0042,[t*.05,1.7185,-.0795],.0034),S,.004);d(e,Tm.hair,.004,.02,S,.1,{key:`brows${c}`})}let T=e.hair??`short`,E=(e,t,n)=>(yp(e*70,t*25,n*70)-.5)*.006;if(T===`short`||T===`long`){let e=new Y;e.add(q([0,1.716,.016],[.083*v,.096,.104]),S,.03),e.and(gp([0,-1,-.55],[0,1.7,0]),.012);for(let t of[-1,1])e.sub(q([t*.08,1.688,.012],[.02,.034,.026]),.01);if(o||(e.detail=E),d(e,Tm.hair,.011,.03,S,.15,{key:`hair${c}`,hide:[C]}),T===`long`){let e=new Y;e.add(q([0,1.6,.062],[.088,.13,.055]),S,.03),e.add(q([0,1.69,.04],[.086,.07,.07]),S,.03),e.and(gp([0,0,-1],[0,0,0]),.02),o||(e.detail=E),d(e,Tm.hair,.011,.03,S,.15,{key:`long${c}`,hide:[C]})}}else if(T===`beanie`){let e=new Y;e.add(q([0,1.722,.016],[.087,.104,.107]),S,.03),e.and(gp([0,-1,-.25],[0,1.712,0]),.006),e.add(mp([0,1.714,.016],.088,.012,[.245,0,0],.088,.108),S,.006),o||(e.detail=(e,t,n)=>Math.sin(Math.atan2(e,n-.016)*36)*.0012),d(e,Tm.gear,.011,.03,S,.15,{key:`beanie${c}`,hide:[C]})}else if(T===`cap`){let e=new Y;e.add(q([0,1.728,.016],[.085,.092,.104]),S,.03),e.and(gp([0,-1,-.2],[0,1.724,0]),.004),e.add(J([0,1.731,-.112],[.068,.0045,.045],.004,[-.12,0,0]),S,.006),d(e,Tm.gear,.009,.03,S,.15,{key:`cap${c}`,hide:[C]})}else if(T===`hood`){let e=new Y;e.add(q([0,1.69,.03],[.108,.125,.125]),S,.03),e.add(q([0,1.52,.03],[.13,.06,.11]),Q.chest,.05),e.sub(q([0,1.662,-.11],[.072,.098,.07]),.02),e.and(gp([0,-1,0],[0,1.47,0]),.01),e.detail=f(o?0:.004,40),d(e,Tm.top,.012,.03,S,.4,{hide:[C,h]})}if(e.armor){let e=new Y;e.add(q([0,1.726,.016],[.091,.1,.112]),S,.03),e.and(gp([0,-1,-.3],[0,1.695,0]),.004),e.add(mp([0,1.7,.02],.093,.008,[.3,0,0],.093,.113),S,.004),d(e,Tm.metal,.01,.03,S,.3,{key:`helmet${c}`,hide:[C]})}if(e.backpack){let e=new Y;e.add(J([0,1.24,.17*r],[.15,.19,.072],.045),Q.chest,.02),e.add(J([0,1.14,.245*r],[.11,.08,.03],.025),Q.chest,.012);for(let t of[-1,1])e.add(J([t*.155,1.18,.17*r],[.022,.07,.05],.018),Q.chest,.01);e.add(J([0,1.415,.18*r],[.13,.025,.07],.02),Q.chest,.012),e.detail=f(o?0:.003,50),d(e,Tm.gear,.022,.03,Q.chest,.4,{hide:[h]});let t=new Y;if(t.add(pp([-.14,1.47,.165*r],.042,[.14,1.47,.165*r],.042),Q.chest,.01),d(t,Tm.dark,.02,.03,Q.chest,.3),!o){let e=new Y;for(let t of[-1,1]){let n=[];for(let[e,r]of[[1.4,1],[1.47,0],[1.36,-1],[1.2,-1]]){let a=[t*.1*i,e,r>0?.3:r<0?-.3:.012],o=r>0?[0,0,-1]:r<0?[0,0,1]:[0,-1,0],s=r===0?m.hit([t*.1*i,1.6,.012],[0,-1,0],.3):m.hit(a,o,.5);s&&n.push([s[0],s[1]+(r===0?.008:0),s[2]+(r>0?.008:r<0?-.008:0)])}for(let t=0;t+1<n.length;t++)e.add(pp(n[t],.011,n[t+1],.011),Q.chest,.01)}e.prims.length&&d(e,Tm.dark,.012,.03,Q.chest,.3,{hide:[h]})}}if(e.armor){let e=new Y,t=m.hit([0,1.28,-.4],[0,0,1],.6),n=m.hit([0,1.28,.4],[0,0,-1],.6);e.add(J([0,1.27,(t?t[2]:-.11)-.012],[.15*i,.16,.022],.02),Q.chest,.01),e.add(J([0,1.28,(n?n[2]:.11)+.012],[.145*i,.16,.02],.02),Q.chest,.01);for(let t of[-1,1])e.add(q([t*.2,1.455,.005],[.075,.03,.078],[0,0,t*.35]),t<0?Q.armL:Q.armR,.01);d(e,Tm.metal,.014,.02,Q.chest,.4,{hide:[h]})}let D=e.torn??0,O=e.seed??1,k=[];for(let e of u){if(!(e.tear&&D>0)){k.push(e);continue}let t=e.geo.index,n=e.geo.attributes.position,r=[],i=[];for(let e=0;e<t.count;e+=3){let a=t.getX(e),o=t.getX(e+1),s=t.getX(e+2),c=(n.getX(a)+n.getX(o)+n.getX(s))/3,l=(n.getY(a)+n.getY(o)+n.getY(s))/3,u=(n.getZ(a)+n.getZ(o)+n.getZ(s))/3,d=l<1.3?1:.4;((yp(c*6+O,l*5,u*6-O)*.75+yp(c*19,l*19+O,u*19)*.25)*d>1-D*.9?i:r).push(a,o,s)}let a=(t,n)=>{if(!t.length)return;let r=e.geo.clone();r.setIndex(t),k.push({geo:r,slot:n})};a(r,e.slot),a(i,Tm.skin),e.shared||e.geo.dispose()}k.sort((e,t)=>e.slot-t.slot);let A=[],ee=0;for(let e of k){if(!e.shared)for(let t of Object.keys(e.geo.attributes))[`position`,`normal`,`uv`,`skinIndex`,`skinWeight`].includes(t)||e.geo.deleteAttribute(t);let t=e.geo.index.count,n=A[A.length-1];n&&n.slot===e.slot?n.count+=t:A.push({start:ee,count:t,slot:e.slot}),ee+=t}let te=lf(k.map(e=>e.geo),!1);for(let e of k)e.shared||e.geo.dispose();te.clearGroups();for(let e of A)te.addGroup(e.start,e.count,e.slot);return te.computeBoundingSphere(),te.userData.shared=!0,te}function Nm(){let e=Cm.map(()=>new Ji);return Cm.forEach((t,n)=>{let r=wm[n],i=e[n];if(r>=0){let n=Cm[r];i.position.set(t[0]-n[0],t[1]-n[1],t[2]-n[2]),e[r].add(i)}else i.position.set(t[0],t[1],t[2])}),{bones:e,skeleton:new Qi(e)}}var Pm=new Map;function Fm(e,t,n,r,i,a,o){e.add(J([0,t,n],[o,r,i],Math.min(r,i)*.9),-1,.003),e.sub(J([0,t,n],[o*3,r-a,i-a],Math.min(r,i)*.8),.002)}function Im(e,t,n,r,i=[],a=.12){let o=n.mesh(r);i.length&&_p(o,i,8e-4),!(!o.index||o.index.count===0)&&(Jd(o,a),o.userData.shared=!0,e.push({mat:t,geo:o}))}function Lm(){let e=[],t=new Y;t.add(J([0,.036,-.06],[.0145,.016,.095],.004)),t.sub(J([.013,.043,-.036],[.006,.0065,.018],.002),.002),t.sub(pp([0,.034,-.17],.0048,[0,.034,-.13],.0048),.001),t.add(J([0,.055,-.145],[.0022,.004,.0035],.001),-1,.002),t.add(J([0,.055,.02],[.0095,.004,.004],.0015),-1,.002),t.sub(J([0,.06,.02],[.0022,.0045,.006],5e-4),.001),t.detail=(e,t,n)=>n>-.005&&n<.03&&Math.abs(e)>.01?Math.max(0,Math.sin(n*650))*7e-4:0,Im(e,`gunMetal`,t,.0028);let n=new Y;n.add(J([0,.01,-.05],[.0135,.0115,.085],.004)),n.add(J([0,-.045,.014],[.0145,.05,.022],.008,[.22,0,0]),-1,.008),Fm(n,-.012,-.03,.016,.024,.004,.0055),n.add(J([0,-.096,.026],[.016,.005,.024],.003,[.22,0,0]),-1,.003),n.detail=(e,t,n)=>t<-.012&&t>-.088?(yp(e*900,t*900,n*900)-.5)*9e-4:0,Im(e,`polymer`,n,.0028,[t.field()]);let r=new Y;return r.add(pp([0,0,-.029],.0026,[0,-.018,-.024],.0022)),Im(e,`gunMetal`,r,.0016,[n.field()]),e}function Rm(){let e=[],t=new Y;t.add(J([0,.03,-.06],[.017,.022,.13],.005)),t.add(J([0,.056,-.08],[.0085,.0045,.135],.0015),-1,.004),t.add(J([0,-.004,-.045],[.016,.02,.085],.005),-1,.006),t.add(pp([0,.03,-.37],.0095,[0,.03,-.53],.0085),-1,.004),t.add(pp([0,.03,-.528],.012,[0,.03,-.566],.012),-1,.002),t.sub(pp([0,.03,-.58],.0045,[0,.03,-.54],.0045),.001),t.add(J([0,.072,.03],[.008,.012,.012],.003),-1,.004),t.add(J([0,.063,-.36],[.004,.02,.006],.002),-1,.004),t.add(pp([0,.02,.07],.014,[0,.02,.24],.014),-1,.006),t.detail=(e,t,n)=>t>.054&&n>-.21&&n<.05?Math.max(0,Math.sin(n*420))*.0012:0,Im(e,`gunMetal`,t,.0038);let n=new Y;n.add(J([0,.028,-.28],[.022,.025,.1],.012));for(let e=0;e<6;e++)for(let t of[-1,1])n.sub(J([t*.022,.03,-.35+e*.028],[.006,.011,.007],.004),.003);n.add(J([0,-.06,-.075],[.012,.05,.025],.004,[-.15,0,0]),-1,.006),n.add(J([0,-.112,-.062],[.012,.026,.024],.004,[-.35,0,0]),-1,.006),n.add(J([0,-.045,.055],[.014,.045,.019],.007,[.3,0,0]),-1,.006),Fm(n,-.03,-.01,.014,.026,.004,.006),n.add(J([0,.012,.225],[.02,.036,.075],.012),-1,.01),Im(e,`polymer`,n,.0038,[t.field()]);let r=new Y;return r.add(J([0,.004,.306],[.021,.044,.008],.006)),Im(e,`boot`,r,.0035,[n.field()]),e}function zm(){let e=[],t=new Y;t.add(J([0,.016,-.03],[.021,.03,.1],.008)),t.add(pp([0,.032,-.12],.0135,[0,.032,-.69],.0135),-1,.004),t.sub(pp([0,.032,-.71],.0105,[0,.032,-.67],.0105),.001),t.add(J([0,.0465,-.4],[.004,.0022,.28],.0015),-1,.003),t.add(fp([0,.05,-.68],.003),-1,.002),t.add(pp([0,0,-.12],.0115,[0,0,-.585],.0115),-1,.004),t.sub(J([.02,.026,-.04],[.006,.01,.03],.003),.002),Fm(t,-.024,-.005,.015,.024,.004,.006),Im(e,`gunMetal`,t,.0045);let n=new Y;n.add(J([0,.006,-.34],[.022,.024,.085],.016)),n.add(pp([0,-.012,.07],.02,[0,-.032,.18],.022),-1,.012),n.add(J([0,-.036,.27],[.021,.042,.11],.015,[-.1,0,0]),-1,.02),n.detail=(e,t,n)=>(n<-.27&&n>-.41?Math.max(0,Math.sin(n*300))*.0016:0)+(yp(e*140,t*140,n*30)-.5)*6e-4,Im(e,`stock`,n,.0045,[t.field()],.3);let r=new Y;return r.add(J([0,-.048,.384],[.022,.05,.008],.007,[-.1,0,0])),Im(e,`boot`,r,.004,[n.field()]),e}function Bm(){let e=[],t=new Y;t.add(J([0,-.04,0],[.011,.055,.015],.008)),t.add(fp([0,-.098,0],.013),-1,.006),t.detail=(e,t)=>Math.max(0,Math.sin(t*260))*.0012,Im(e,`boot`,t,.0026);let n=new Y;n.add(J([0,.018,0],[.03,.005,.016],.004)),Im(e,`gunMetal`,n,.0022,[t.field()]);let r=new io;r.moveTo(-.012,0),r.lineTo(.012,0),r.lineTo(.011,.13),r.quadraticCurveTo(.004,.17,-.011,.195),r.lineTo(-.012,.13),r.closePath();let i=new Uo(r,{depth:.0012,bevelEnabled:!0,bevelThickness:9e-4,bevelSize:.0012,bevelSegments:2,curveSegments:10});return i.translate(0,.022,-6e-4),i.computeVertexNormals(),Jd(i,.1),i.userData.shared=!0,e.push({mat:`blade`,geo:i}),e}function Vm(e){let t=Pm.get(e);return t||Pm.set(e,t=e===`pistol`?Lm():e===`rifle`?Rm():e===`shotgun`?zm():Bm()),t}new fn;var Hm=Cm.map((e,t)=>{let n=wm[t];if(n<0)return new z(...e);let r=Cm[n];return new z(e[0]-r[0],e[1]-r[1],e[2]-r[2])}),Um=Cm.map((e,t)=>{let n=wm.indexOf(t);return n<0?new z(0,-1,0):Hm[n].clone().normalize()}),Wm=Cm.map((e,t)=>{let n=wm.indexOf(t);return n<0?.1:Hm[n].length()}),Gm=new fn,Km=new fn,qm=new z,Jm=new z,Ym=new z,Xm=new Wn;new z(0,1,0);function Zm(e,t,n,r,i=`XYZ`){return Xm.set(e,t,n,i),r.setFromEuler(Xm)}function Qm(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}var $m=new Map(Am().map(e=>[e.key,e.spec])),eh=new Map,th=1.15;function nh(e){th=e}function rh(e){let t=eh.get(e);if(!t){let n=$m.get(e),r=Mm(n,1);eh.set(e,t=[th===null?r:Mm(n,0,th),r])}return t}function ih(e){let t=new ui;for(let[n,r]of Object.entries(e.attrs))t.setAttribute(n,new Xr(r.array,r.itemSize));t.setIndex(new Xr(e.index,1));for(let n of e.groups)t.addGroup(n.start,n.count,n.materialIndex);return t.computeBoundingSphere(),t.userData.shared=!0,t}function ah(){return new Promise(e=>{let t=Am().filter(e=>!eh.has(e.key)).map(e=>({key:e.key,spec:e.spec,near:th}));if(!t.length||typeof Worker>`u`)return e();let n;try{n=new Worker(new URL(`/assets/bodyWorker-CHEKhqXs.js`,``+import.meta.url),{type:`module`})}catch{return e()}n.onmessage=t=>{let r=t.data;if(r.done)return n.terminate(),e();if(!eh.has(r.key)){let e=ih(r.far);eh.set(r.key,[r.near?ih(r.near):e,e])}},n.onerror=()=>{n.terminate(),e()},n.postMessage({jobs:t})})}var oh=12;function sh(e){oh=e}var ch=new z(0,-1e4,0);function lh(e){ch.copy(e)}var uh={walker:1,runner:.97,crawler:.95,screamer:1,spitter:1,brute:1.3,armored:1.05},dh=new ls({color:1839624,roughness:.12,metalness:0}),fh=new ls({color:14209736,roughness:.2,metalness:0}),ph=new ls({color:10127962,roughness:.35,metalness:0}),mh=new ls({color:4198408,emissive:16733472,emissiveIntensity:2.6,roughness:.4}),hh=new Map;function gh(e){let t=hh.get(e);return t||hh.set(e,t=new ls({color:e,roughness:.55,metalness:0})),t}function _h(e,t,n,r,i){let a=new sr;a.name=t,a.position.set(n,r,i),e.add(a)}var vh=new wi({color:16766362,transparent:!0,opacity:.95,blending:2,depthWrite:!1,toneMapped:!1});function yh(e,t,n){let r=new cr;r.name=`muzzle`,r.position.set(0,.02,t);let i=new Jo(n,n);for(let e=0;e<3;e++){let t=new W(i,vh);t.rotation.set(0,e*Math.PI/3,Math.PI/4),r.add(t)}let a=new Ta(n*.25,n*1.4,6,1,!0);a.rotateX(-Math.PI/2),a.translate(0,0,-n*.6),r.add(new W(a,vh)),r.visible=!1,e.add(r)}function bh(e){let t=new cr;t.name=e;let n={gunMetal:Yd.gunMetal,polymer:Yd.polymer,stock:Yd.stock,boot:Yd.boot,blade:Yd.blade};for(let r of Vm(e)){let e=new W(r.geo,n[r.mat]);e.castShadow=!0,t.add(e)}return e===`pistol`?(_h(t,`grip`,0,-.04,.015),_h(t,`fore`,.012,-.05,0),yh(t,-.17,.16)):e===`shotgun`?(_h(t,`grip`,0,-.045,.1),_h(t,`fore`,0,-.015,-.34),yh(t,-.7,.32)):e===`rifle`?(_h(t,`grip`,0,-.04,.055),_h(t,`fore`,0,-.005,-.27),yh(t,-.56,.24)):_h(t,`grip`,0,-.04,0),t.scale.setScalar(e===`knife`?1.2:1.12),t}var xh=class{root=new cr;mesh;meshFar;bones;kind;scale;fall=new cr;weaponPivot=new sr;weapons=new Map;weaponId=null;knifeHolder=new sr;rq=Cm.map(()=>new fn);rp=Cm.map(()=>new z);lq=Cm.map(()=>new fn);lp=Hm.map(e=>e.clone());phase=Math.random();speedS=0;mdx=0;mdz=-1;t=Math.random()*100;hitAmt=0;hitX=0;hitZ=0;atkT=-1;atkSide=1;deathT=-1;deathX=0;deathZ=1;lookYaw=0;lookT=0;reach;limp;tilt;aimP=0;aimW=0;sprintW=0;workW=0;screamW=0;corpse=0;constructor(e,t){this.kind=e;let n=e!==`player`&&e!==`survivor`,r,i=1;e===`player`?r=rh(`player`):e===`survivor`?r=rh(`survivor-${t.seed%4}`):(r=rh(`z-${e}`),i=uh[e]),this.scale=i;let{bones:a,skeleton:o}=Nm();this.bones=a;let s=n?of(t.skin):af(t.skin),c=[];c[Tm.skin]=s,c[Tm.top]=sf(t.top),c[Tm.bottom]=sf(t.bottom),c[Tm.dark]=Yd.boot,c[Tm.hair]=gh(t.hair),c[Tm.eyes]=n?mh:dh,c[Tm.metal]=Yd.metal,c[Tm.gear]=sf(e===`player`?4868660:3815994),c[Tm.white]=n?ph:fh,this.mesh=new qi(r[0],c),this.mesh.add(a[0]),a[0].updateMatrixWorld(!0),this.mesh.bind(o),this.meshFar=new qi(r[1],c),this.meshFar.bind(o,this.mesh.bindMatrix),this.meshFar.visible=!1;for(let e of[this.mesh,this.meshFar])e.castShadow=!0,e.receiveShadow=!0,e.boundingSphere=new ni(new z(0,.9,0),1.6),e.frustumCulled=!0,this.fall.add(e);this.fall.scale.setScalar(i),this.root.add(this.fall);let l=e=>{let n=Math.sin(t.seed*12.9898+e*78.233)*43758.5453;return n-Math.floor(n)};this.reach=n?l(1)<.55?1:l(1)<.8?.5:0:0,this.limp=n?l(2)*.8:0,this.tilt=n?(l(3)-.5)*.6:0,this.atkSide=l(4)<.5?1:-1,(e===`player`||e===`survivor`)&&(a[Q.chest].add(this.weaponPivot),a[Q.handR].add(this.knifeHolder),this.knifeHolder.position.set(.004,-.08,-.01),this.knifeHolder.rotation.set(-1.4,0,0))}setWeapon(e){if(this.weaponId=e,e&&!this.weapons.has(e)){let t=bh(e);this.weapons.set(e,t),e===`knife`?this.knifeHolder.add(t):this.weaponPivot.add(t)}for(let[t,n]of this.weapons)n.visible=t===e}flash(e){if(!this.weaponId)return;let t=this.weapons.get(this.weaponId)?.getObjectByName(`muzzle`);t&&(t.visible=e,e&&(t.rotation.z=Math.random()*Math.PI))}muzzleWorld(e){if(!this.weaponId||this.weaponId===`knife`)return null;let t=this.weapons.get(this.weaponId)?.getObjectByName(`muzzle`);return t?t.getWorldPosition(e):null}hit(e,t,n){let r=this.root.rotation.y,i=this.root.position.x-e,a=this.root.position.z-t,o=Math.max(.001,Math.hypot(i,a)),s=i/o,c=a/o;this.hitX=s*Math.cos(r)-c*Math.sin(r),this.hitZ=s*Math.sin(r)+c*Math.cos(r),this.hitAmt=Math.min(1.2,this.hitAmt+n)}attack(){this.atkT=0,this.atkSide=-this.atkSide}die(e,t){let n=this.root.rotation.y,r=this.root.position.x-e,i=this.root.position.z-t,a=Math.hypot(r,i),o=a>.001?r/a:Math.sin(n),s=a>.001?i/a:Math.cos(n),c=(Math.random()-.5)*.9,l=Math.cos(c),u=Math.sin(c);[o,s]=[o*l-s*u,o*u+s*l],this.deathX=o*Math.cos(n)-s*Math.sin(n),this.deathZ=o*Math.sin(n)+s*Math.cos(n),this.deathT=0,this.corpse=0}revive(){this.deathT=-1,this.hitAmt=0,this.atkT=-1,this.corpse=0,this.fall.rotation.set(0,0,0),this.fall.position.set(0,0,0)}get dead(){return this.deathT>=0}get corpseTime(){return this.corpse}update(e){let t=Math.min(.1,e.dt);this.t+=t;let n=this.root.position.distanceToSquared(ch)>oh*oh;this.meshFar.visible!==n&&(this.meshFar.visible=n,this.mesh.visible=!n);let r=this.kind!==`player`&&this.kind!==`survivor`,i=this.kind,a=e.yaw,o=Math.cos(a),s=Math.sin(a),c=e.vx*o-e.vz*s,l=e.vx*s+e.vz*o,u=this.deathT>=0?0:Math.hypot(c,l)/this.scale;this.speedS+=(u-this.speedS)*Math.min(1,t*10),u>.15&&(this.mdx+=(c/(u*this.scale)-this.mdx)*Math.min(1,t*8),this.mdz+=(l/(u*this.scale)-this.mdz)*Math.min(1,t*8));let d=Math.max(.001,Math.hypot(this.mdx,this.mdz)),f=this.mdx/d,p=this.mdz/d,m=this.speedS,h=Qm((m-.05)/.9),g=Qm((m-3.2)/2.5),_=(i===`brute`?.62:i===`runner`?.9:r?.42:.62)*(1+g*.55);this.phase=(this.phase+m*t/(2*_))%1;let v=this.phase*Math.PI*2;this.aimW+=(+!!e.aiming-this.aimW)*Math.min(1,t*14),this.sprintW+=(+!!e.sprint-this.sprintW)*Math.min(1,t*8),this.workW+=(+!!e.work-this.workW)*Math.min(1,t*3),this.screamW+=(+!!e.scream-this.screamW)*Math.min(1,t*6),this.aimP+=((e.aimPitch??0)-this.aimP)*Math.min(1,t*18),this.hitAmt*=Math.exp(-t*7),this.atkT>=0&&(this.atkT+=t/(i===`brute`?.75:.42),this.atkT>=1&&(this.atkT=-1)),this.lookT-=t,this.lookT<=0&&(this.lookT=2+Math.random()*4,this.lookYaw=(Math.random()-.5)*(r?.8:1.1)*(1-h));for(let e=0;e<this.lq.length;e++)this.lq[e].identity(),this.lp[e].copy(Hm[e]);let y=(i===`brute`?.06:g>.5?.05:.03)*h,b=(e.crouch??0)*.25+this.workW*.38+this.aimW*.03,x=this.lp[Q.hips];x.y=Cm[Q.hips][1]-b-y*(.5+.5*Math.cos(v*2))+Math.sin(this.t*1.6)*.004*(1-h),x.x=Math.sin(v)*(i===`brute`?.05:.025)*h+Math.sin(this.t*.4)*.01*(1-h);let S=Math.sin(v)*.12*h,C=(.08+g*.3)*h,w=0,T=-S*.9,E=0,D=0;r&&(C+=i===`runner`?.2:.28,D=this.tilt+Math.sin(this.t*7.3)*.04*(this.limp>.4),this.limp>.3&&(E=Math.sin(v)*.08*this.limp*h),i===`brute`&&(C=.2+h*.1)),this.workW>.01&&(C+=this.workW*.55),this.screamW>.01&&(C-=this.screamW*.5);let O=-f*.08*h;C*=1-Math.max(0,p)*.6;let k=this.aimP*(.35+this.aimW*.3);w+=-k*.45,Zm(-C*.35,S,O,this.lq[Q.hips]),Zm(-C*.45+w*.5,T*.5,E*.5,this.lq[Q.spine]),Zm(-C*.3+w*.5+Math.sin(this.t*1.7)*.012,T*.5,E*.5,this.lq[Q.chest]);let A=-k*.4+C*.55+(r?-.1:0)-this.screamW*.6;if(Zm(A*.5,this.lookYaw*.4,D*.6,this.lq[Q.neck]),Zm(A*.5,this.lookYaw*.6,D*.4,this.lq[Q.head]),this.hitAmt>.01){let e=this.hitAmt;Gm.copy(Zm(this.hitZ*e*.35,0,-this.hitX*e*.3,Km)),this.lq[Q.spine].premultiply(Gm),this.lq[Q.head].premultiply(Zm(this.hitZ*e*.45,0,-this.hitX*e*.4,Km)),x.x+=this.hitX*e*.04,x.z+=this.hitZ*e*.05}if(this.atkT>=0&&i===`brute`){let e=this.atkT,t=e<.55?Qm(e/.55):1-Qm((e-.55)/.2);this.lq[Q.spine].premultiply(Zm(t*.35-(e>.55?.4*(1-Qm((e-.75)/.25)):0),0,0,Km))}this.fk();let ee=e.ground,te=this.root.position.y,j=(i===`brute`?.16:g>.5?.2:r?.07:.12)*h,ne=_*1,M=0,re=[];for(let e of[-1,1]){let t=e<0?Q.thighL:Q.thighR,n=(this.phase+(e<0?0:.5+this.limp*.08))%1,i,a;if(n<.5)i=.5-n*2,a=0;else{let e=(n-.5)*2;i=-.5+Qm(e),a=Math.sin(e*Math.PI)}let c=r&&e>0?1-this.limp*.75:1,l=Cm[t],u=new z(l[0]*1.15+f*i*ne*h,Cm[Q.footL][1]+a*j*c,p*i*ne*h-.01);if(this.workW>.01&&(u.z+=(e<0?-.18:.22)*this.workW,u.y+=0),ee){let e=(ee(this.root.position.x+(u.x*o+u.z*s)*this.scale,this.root.position.z+(-u.x*s+u.z*o)*this.scale)-te)/this.scale,t=Math.max(-.35,Math.min(.35,e));u.y+=t,M=Math.min(M,t)}re.push(u)}M<0&&(this.lp[Q.hips].y+=M*.85,this.fk()),this.solveLimb(Q.thighL,Q.shinL,Q.footL,re[0],Ym.set(0,0,-1)),this.solveLimb(Q.thighR,Q.shinR,Q.footR,re[1],Ym.set(0,0,-1));for(let[e,t]of[[Q.footL,-1],[Q.footR,1]]){let n=(this.phase+(t<0?0:.5))%1,r=n>.42&&n<.62?Math.sin((n-.42)/.2*Math.PI)*.4*h:0,i=this.rq[wm[e]];this.lq[e].copy(i).invert().multiply(Zm(r,0,0,Km))}let ie=this.weaponId;ie&&ie!==`knife`&&!r&&this.deathT<0?this.poseArmed(e,h,v):this.poseArms(e,r,h,v,g),this.applyDeath(t),this.writeBones()}poseArms(e,t,n,r,i){let a=this.kind,o=Math.sin(r)*(.35+i*.5)*n;for(let s of[-1,1]){let c=s<0?Q.armL:Q.armR,l=s<0?Q.foreL:Q.foreR,u=s<0?Q.handL:Q.handR,d=-o*s*.9,f=0,p=s*(.08+n*.04),m=.25+n*.25+i*.6;if(t){if((this.reach>=1||this.reach>0&&s>0)&&a!==`brute`&&a!==`crawler`?(d=1.25+Math.sin(this.t*2.1+s)*.1+o*.2,p=s*.12,m=.2):a===`brute`?(d=-o*s*.5,p=s*.25,m=.35):(d=o*.4*s,m=.15+Math.sin(this.t*3+s)*.05),a===`runner`&&(d=-Math.sin(r)*s*1.1*n+.3,m=1.1,p=s*.3),this.atkT>=0){let e=this.atkT;a===`brute`?(d=e<.55?Qm(e/.55)*2.8:2.8-Qm((e-.55)/.15)*3.2,m=.4,p=s*.2):s===this.atkSide&&(d=e<.35?-Qm(e/.35)*.9:-.9+Qm((e-.35)/.25)*2.6,f=s*.4,m=.3)}this.screamW>.01&&(d=d*(1-this.screamW)+.6*this.screamW,p=p*(1-this.screamW)+s*1.2*this.screamW)}if(!t&&this.weaponId===`knife`&&s>0&&(d=.35+this.aimW*.6,m=1.2,e.melee!==void 0&&e.melee>=0)){let t=e.melee;d=t<.3?.4+Qm(t/.3)*1.3:1.7-Qm((t-.3)/.4)*1.9,f=t<.3?-.6:-.6+Qm((t-.3)/.4)*1.4,m=t<.3?1.6:.4}this.workW>.01&&(d=d*(1-this.workW)+(1+Math.sin(this.t*3+s*1.7)*.25)*this.workW,m=m*(1-this.workW)+.8*this.workW),Zm(d,f,p,this.lq[c]),Zm(m,0,0,this.lq[l]),Zm(-.15,0,s*.1,this.lq[u])}this.fk()}poseArmed(e,t,n){let r=this.weaponId,i=r===`pistol`,a=this.aimW,o=this.sprintW*(1-a),s=e.reload!==void 0&&e.reload>=0?e.reload:-1,c=e.recoil??0,l=this.weaponPivot,u=i?new z(.07,.02,-.34):new z(.1,.04,-.26),d=i?new z(.11,.21,-.42):new z(.11,.2,-.22),f=i?new z(.14,-.08,-.12):new z(.05,.02,-.18);l.position.copy(u).lerp(d,a).lerp(f,o),l.position.y+=Math.sin(n*2)*.008*t,l.position.z+=c*.06;let p=-.32*(1-a)+this.aimP*.2*a-o*.55+c*.25,m=o*(i?.2:.75)+(1-a)*(i?.08:.25),h=o*(i?0:.5),g=p,_=h;if(s>=0){let e=Math.sin(s*Math.PI);g+=e*.35,_+=e*.55,l.position.y-=e*.05}l.rotation.set(g,m,_,`YXZ`);let v=this.rq[Q.chest],y=this.rp[Q.chest],b=Gm.setFromEuler(l.rotation),x=v.clone().multiply(b),S=l.position.clone().applyQuaternion(v).add(y),C=this.weapons.get(r),w=C.scale.x,T=C.getObjectByName(`grip`),E=C.getObjectByName(`fore`),D=T.position.clone().multiplyScalar(w).applyQuaternion(x).add(S),O=E.position.clone().multiplyScalar(w).applyQuaternion(x).add(S);if(s>=0){let e=Math.sin(s*Math.PI);O.lerp(D.clone().add(new z(-.04,-.12,.02)),e)}this.solveLimb(Q.armR,Q.foreR,Q.handR,D,Ym.set(.6,-.5,.6)),this.solveLimb(Q.armL,Q.foreL,Q.handL,O,Ym.set(-.7,-.6,.4));for(let e of[Q.handR,Q.handL]){let t=this.rq[wm[e]];this.lq[e].copy(t).invert().multiply(x).multiply(Zm(Math.PI/2-.2,0,e===Q.handL?-.6:.3,Km))}}applyDeath(e){if(this.deathT<0){this.kind===`crawler`&&(this.fall.rotation.set(-1.25,0,0),this.fall.position.set(0,.32*this.scale,.55*this.scale));return}this.deathT=Math.min(1,this.deathT+e/.85),this.deathT>=1&&(this.corpse+=e);let t=this.deathT,n=t*t*(3-2*t),r=n*(Math.PI/2-.05),i=this.kind===`crawler`?-1.25:0;this.fall.rotation.set(i*(1-n)+this.deathZ*r,0,-this.deathX*r,`XYZ`);let a=t>.85?Math.sin((t-.85)/.15*Math.PI)*.04:0;this.fall.position.set(0,(.12*n+a)*this.scale-Math.max(0,this.corpse-6)*.15,0);let o=Math.min(1,t*2.2);for(let e of[Q.shinL,Q.shinR])this.lq[e].premultiply(Zm(-o*.9*(1-n*.6),0,0,Km));for(let[e,t]of[[Q.armL,-1],[Q.armR,1]])this.lq[e].premultiply(Zm(this.deathZ*n*1.4,0,t*n*1.2,Km));this.lq[Q.head].premultiply(Zm(this.deathZ*n*.5,0,.4*n,Km)),this.fk()}fk(){for(let e=0;e<this.lq.length;e++){let t=wm[e];t<0?(this.rq[e].copy(this.lq[e]),this.rp[e].copy(this.lp[e])):(this.rq[e].multiplyQuaternions(this.rq[t],this.lq[e]),this.rp[e].copy(this.lp[e]).applyQuaternion(this.rq[t]).add(this.rp[t]))}}solveLimb(e,t,n,r,i){let a=Wm[e],o=Wm[t],s=this.rp[e],c=qm.copy(r).sub(s),l=c.length();l=Math.max(Math.abs(a-o)+.001,Math.min(a+o-.001,l));let u=c.normalize(),d=(a*a+l*l-o*o)/(2*a*l),f=Math.sqrt(Math.max(0,1-d*d)),p=Jm.copy(i).sub(u.clone().multiplyScalar(i.dot(u)));p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let m=s.clone().addScaledVector(u,a*d).addScaledVector(p,a*f),h=this.rq[wm[e]],g=m.clone().sub(s).normalize(),_=Gm.setFromUnitVectors(Um[e],g.applyQuaternion(h.clone().invert()));this.lq[e].copy(_),this.fk();let v=s.clone().addScaledVector(u,l).sub(m).normalize().applyQuaternion(this.rq[e].clone().invert());this.lq[t].setFromUnitVectors(Um[t],v),this.fk()}writeBones(){for(let e=0;e<this.bones.length;e++){let t=this.bones[e];t.quaternion.copy(this.lq[e]),t.position.copy(this.lp[e])}}dispose(){this.root.parent?.remove(this.root);for(let e of this.weapons.values())e.traverse(e=>{let t=e;t.isMesh&&t.geometry.dispose()})}},Sh={walker:{skin:[11843744,10792080,12365984],top:[7236190,8284756,5662846,9079414],bottom:[4081240,5655612]},runner:{skin:[12626072,11575440],top:[9058864,5921370],bottom:[3815994,4868704]},crawler:{skin:[10528912,9739398],top:[8026732,6707790],bottom:[4737086]},screamer:{skin:[13154468,12365468],top:[11048558,8812186],bottom:[5263450]},spitter:{skin:[10533014,9612428],top:[6715992],bottom:[5395012]},brute:{skin:[10524292,9472634],top:[5658188,6967868],bottom:[4079160]},armored:{skin:[10133650],top:[5660746,6185042],bottom:[4739134]}};function Ch(e,t){let n=Sh[e],r=(e,n)=>e[Math.abs(Math.floor(t*7919+n*31))%e.length];return{skin:r(n.skin,1),top:r(n.top,2),bottom:r(n.bottom,3),hair:r([1709072,2760728,3815992],4),seed:t}}var wh=1;function Th(e){let t=s[e],n=new xh(e,Ch(e,wh++)),r=n.root;return r.visible=!1,{alive:!1,kind:e,group:r,rig:n,hp:t.hp,maxHp:t.hp,x:0,y:0,z:0,yaw:0,vx:0,vz:0,atk:0,anim:0,scream:0,screamT:0,raid:!1,alert:0,lastX:0,lastZ:0,flinch:0,dying:0,spit:2,slow:0,growl:Math.random()*6,detour:0,detourT:0,senseT:Math.random()*.3,sees:!1}}function Eh(e){e.parent?.remove(e),e.traverse(e=>{let t=e;t.isMesh&&!t.geometry.userData.shared&&t.geometry.dispose();let n=e;n.isSkinnedMesh&&n.skeleton.dispose()})}function $(e,t,n,r=0,i=0,a=0,o=0,s=0,c=0){let l=new xa(e,t,n);return l.rotateX(o),l.rotateZ(c),l.rotateY(s),l.translate(r,i+t/2,a),l}function Dh(e,t,n,r=0,i=0,a=0,o=8,s=0,c=0){let l=new wa(e,t,n,o);return l.rotateX(s),l.rotateZ(c),l.translate(r,i+n/2,a),l}function Oh(e,t=1.2){let n=new cr,r=new Map;for(let[n,i,a]of e){let e=typeof n==`string`?Yd[n]:n;i.attributes.normal||i.computeVertexNormals();let o=i.index?i.toNonIndexed():i;o!==i&&i.dispose(),Jd(o,a??t);for(let e of Object.keys(o.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&o.deleteAttribute(e);let s=r.get(e);s||r.set(e,s=[]),s.push(o),o=o}for(let[e,t]of r){let r=lf(t,!1);for(let e of t)e.dispose();let i=new W(r,e);i.castShadow=!0,i.receiveShadow=!0,n.add(i)}return n}var kh=null;function Ah(e){let t=b[e],n=[],r=[];if(e===`hearth`){for(let e=0;e<11;e++){let t=e/11*Math.PI*2,r=new Da(.2+e%3*.03,1);r.scale(1.2,.75,1),r.rotateY(t*2),r.translate(Math.cos(t)*.74,.12,Math.sin(t)*.74),n.push([`stone`,r,.8])}for(let e=0;e<5;e++){let t=new wa(.07,.09,1,7);t.rotateX(Math.PI/2-.42),t.rotateY(e/5*Math.PI*2),t.translate(0,.25,0),n.push([`bark`,t,.8])}n.push([`ember`,Dh(.42,.48,.07,0,.02,0,12)]);let e=Oh(n),t=new cr;t.name=`flame`,kh||=[16734740,16747050,16758858,16770720].map(e=>new wi({color:e,transparent:!0,opacity:.75,blending:2,depthWrite:!1,fog:!1}));let r=(e,n,r,i,a=0,o=0)=>{let s=new W(new Ta(e,n,8,1,!0),kh[r]);s.position.set(a,i,o),t.add(s)};return r(.28,.75,0,.5),r(.16,.6,1,.5,.1,.05),r(.15,.55,1,.48,-.1,-.06),r(.09,.42,3,.44),e.add(t),e}if(e===`wall`){for(let e=0;e<6;e++){let r=-t.w/2+(e+.5)*(t.w/6),i=t.h-.3+Math.sin(e*7.1)*.15;n.push([`bark`,Dh(.17,.19,i,r,-.25,0,8),1.2]);let a=new Ta(.17,.42,8);a.translate(r,i-.25+.21,0),n.push([`planks`,a,.6])}for(let e of[.55,t.h-.75])n.push([`planks`,$(t.w,.14,.1,0,e,-.2)]);return Oh(n)}if(e===`gate`){for(let e of[-t.w/2+.15,t.w/2-.15])n.push([`bark`,Dh(.2,.22,t.h+.4,e,-.2,0,8)]);for(let e=0;e<9;e++){let r=-t.w/2+.4+(e+.5)*((t.w-.8)/9);n.push([`planks`,$((t.w-.8)/9-.02,t.h-.2,.12,r,.05,0)])}for(let e of[.45,t.h*.5,t.h-.6])n.push([`darkMetal`,$(t.w-.7,.1,.14,0,e,0)]);return n.push([`planks`,$(t.w-.8,.12,.14,0,t.h*.25,.02,0,0,Math.atan2(t.h*.5,t.w-.8))]),Oh(n)}if(e===`tower`){let e=t.h-1.6;for(let[t,r]of[[1.05,1.05],[-1.05,1.05],[1.05,-1.05],[-1.05,-1.05]])n.push([`bark`,Dh(.12,.14,e+1.8,t,-.2,r,7),1.4]);n.push([`planks`,$(t.w+.3,.14,t.d+.3,0,e,0)]);for(let[r,i,a,o]of[[t.w+.3,.08,0,t.d/2+.1],[t.w+.3,.08,0,-t.d/2-.1],[.08,t.d+.3,t.w/2+.1,0],[.08,t.d+.3,-t.w/2-.1,0]])n.push([`planks`,$(r,.12,i,a,e+.95,o)]),n.push([`planks`,$(r,.12,i,a,e+.45,o)]);let r=new Ta(t.w*1,1,4,1);r.rotateY(Math.PI/4),r.translate(0,e+2.3,0),n.push([`corrugated`,r]);for(let t of[1,-1])n.push([`planks`,$(.08,Math.hypot(2.1,e),.08,0,0,t*1.05,0,0,t*Math.atan2(2.1,e))]);for(let t of[-.25,.25])n.push([`planks`,$(.07,e+.2,.07,t,0,1.35,-.12)]);for(let t=.4;t<e;t+=.4)n.push([`planks`,$(.55,.05,.05,0,t,1.35+t*.12-.02)]);return Oh(n)}if(e===`spikes`){for(let e=0;e<12;e++){let t=(e%4-1.5)*.52,r=(Math.floor(e/4)-1)*.6,i=new Ta(.06,.95,6);i.translate(0,.47,0),i.rotateX(-.55+Math.sin(e*3.7)*.1),i.rotateY(Math.sin(e)*.2),i.translate(t,0,r),n.push([`planks`,i,.5])}return n.push([`bark`,Dh(.07,.07,t.w,0,.1,0,6,0,Math.PI/2)]),Oh(n)}if(e===`farm`||e===`greenhouse`){n.push([`dirt`,$(t.w,.16,t.d,0,-.04,0),1.4]);for(let e=0;e<4;e++)n.push([`dirt`,$(t.w*.85,.12,.26,0,.1,-t.d*.35+e*(t.d*.7)/3),1.4]);if(n.push([`planks`,$(t.w+.1,.22,.08,0,0,t.d/2)]),n.push([`planks`,$(t.w+.1,.22,.08,0,0,-t.d/2)]),n.push([`planks`,$(.08,.22,t.d,t.w/2,0,0)]),n.push([`planks`,$(.08,.22,t.d,-t.w/2,0,0)]),e===`greenhouse`){for(let e of[-t.w/2,0,t.w/2])for(let r of[-t.d/2,t.d/2])n.push([`darkMetal`,$(.06,t.h,.06,e,0,r)]);n.push([`darkMetal`,$(t.w,.06,.06,0,t.h,0)])}let r=Oh(n),i=new cr;i.name=`crop`;let a=new sa(fm(.62),Yd.crop,28),o=new sr,s=0;for(let e=0;e<4;e++)for(let n=0;n<7;n++)o.position.set(-t.w*.38+n*(t.w*.76)/6,.15,-t.d*.35+e*(t.d*.7)/3),o.rotation.set((Math.random()-.5)*.3,Math.random()*6,(Math.random()-.5)*.3),o.scale.set(1,.7+Math.random()*.6,1),o.updateMatrix(),a.setMatrixAt(s++,o.matrix);if(a.castShadow=!0,i.add(a),r.add(i),e===`greenhouse`){let e=new W(new xa(t.w,t.h,t.d),Yd.glass);e.position.y=t.h/2,e.castShadow=!1,r.add(e)}return r}if(e===`well`){n.push([`metal`,Dh(.8,.8,1.15,0,0,0,16)]);for(let e of[.2,.6,1]){let t=new Zo(.81,.025,4,20);t.rotateX(Math.PI/2),t.translate(0,e,0),n.push([`darkMetal`,t])}let e=new wa(.95,.2,.4,14,1,!0);e.translate(0,1.4,0),n.push([`darkMetal`,e]);for(let e of[0,2.1,4.2])n.push([`planks`,Dh(.05,.05,2,Math.cos(e)*.9,0,Math.sin(e)*.9,6)]);return Oh(n)}if(e===`turret`){for(let e=0;e<3;e++)for(let t=0;t<8;t++){let r=t/8*Math.PI*2+e*.4,i=new sp(.55,.2,.32,2,.07);i.rotateY(-r),i.translate(Math.cos(r)*.62,.1+e*.19,Math.sin(r)*.62),n.push([`sandbag`,i,.6])}n.push([`darkMetal`,Dh(.06,.08,.8,0,.3,0,8)]);let e=Oh(n),t=new cr;t.name=`gun`,t.position.y=1.15;let r=Oh([[`gunMetal`,$(.22,.2,.5,0,-.1,0)],[`gunMetal`,Dh(.035,.04,.9,0,0,0,10,Math.PI/2)],[`darkMetal`,$(.6,.35,.04,0,-.12,-.15)],[`darkMetal`,$(.12,.16,.16,.14,-.15,.05)]],.8);return r.children.forEach(e=>e.position.z-=.2),t.add(r),e.add(t),e}if(e===`radio`){n.push([`concrete`,$(1.3,.25,1.3,0,-.05,0)]),n.push([`darkMetal`,$(.8,.6,.6,.15,.2,.25)]);let e=t.h;for(let[t,r]of[[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]])n.push([`metal`,$(.05,e,.05,t*.7,.2,r*.7,r*.03,0,-t*.03)]);for(let t=.6;t<e;t+=.7){let r=.46*(1-t/e/3);n.push([`metal`,$(r,.03,.03,0,t,r/2)]),n.push([`metal`,$(r,.03,.03,0,t,-r/2)]),n.push([`metal`,$(.03,.03,r,r/2,t,0)]),n.push([`metal`,$(.03,.03,r,-r/2,t,0)])}n.push([`metal`,Dh(.015,.02,1.6,0,e+.2,0,6)]);let r=new Xo(.42,14,6,0,Math.PI*2,0,.7);r.rotateX(Math.PI/2),r.translate(0,e*.7,-.35),n.push([`metal`,r]);let i=Oh(n),a=new W(new Xo(.07,8,6),Yd.glow);return a.name=`beacon`,a.position.y=e+1.85,i.add(a),i}if(e===`generator`){n.push([`paintYellow`,$(t.w*.8,.8,t.d*.6,0,.05,0)]),n.push([`darkMetal`,$(t.w*.84,.08,t.d*.64,0,.85,0)]),n.push([`darkMetal`,$(t.w*.9,.12,t.d*.7,0,-.05,0)]),n.push([`darkMetal`,Dh(.06,.06,.7,t.w*.25,.85,-t.d*.15,8)]),n.push([`paintRed`,$(.25,.32,.16,-t.w*.55,-.05,t.d*.3)]);for(let e=0;e<5;e++)n.push([`darkMetal`,$(.02,.4,.3,-t.w*.25+e*.08,.25,t.d*.31)]);let e=Oh(n),r=new W(new xa(.1,.06,.1),Yd.glow);return r.name=`lamp`,r.position.set(-t.w*.25,.92,-t.d*.15),e.add(r),e}if(e===`bed`){for(let[e,r]of[[t.w/2-.06,t.d/2-.06],[-t.w/2+.06,t.d/2-.06],[t.w/2-.06,-t.d/2+.06],[-t.w/2+.06,-t.d/2+.06]])n.push([`planks`,$(.08,.45,.08,e,0,r)]);n.push([`planks`,$(t.w,.08,t.d,0,.3,0)]);let e=new sp(t.w*.95,.14,t.d*.9,2,.05);e.translate(0,.45,0),n.push([Yd.canvasWhite,e,1]);let r=new sp(t.w*.97,.06,t.d*.6,2,.03);r.translate(0,.53,-t.d*.12),n.push([Yd.canvasOlive,r,1]);let i=new sp(.42,.1,.32,2,.05);return i.translate(0,.56,t.d*.3),n.push([Yd.canvasWhite,i,1]),Oh(n)}if(e===`clinic`){let e=t.w/2,r=t.h,i=Math.hypot(e,r*.6),a=Math.atan2(r*.6,e);for(let o of[1,-1]){let s=new xa(i,.04,t.d);s.rotateZ(-o*a),s.translate(o*e/2,r*.4+r*.3,0),n.push([Yd.canvasWhite,s,1.5]),n.push([Yd.canvasWhite,$(.04,r*.4,t.d,o*e,0,0),1.5])}for(let e of[t.d/2,-t.d/2])n.push([`darkMetal`,Dh(.04,.04,r,0,0,e,6)]);let o=Oh(n),s=new W(new Jo(.9,.9),new ls({map:cf(`+`,{w:128,h:128,fg:`#b01818`,font:`bold 150px Arial`}),transparent:!0,roughness:.8}));return s.position.set(0,r*.62,t.d/2+.02),o.add(s),o}let i=t.w,a=t.d,o=t.h-.4,s=e===`kitchen`?`planks`:e===`workshop`?`corrugated`:`planks`;n.push([`concrete`,$(i+.2,.15,a+.2,0,-.05,0)]),n.push([s,$(i,o,.1,0,.1,-a/2+.05)]),n.push([s,$(.1,o,a,-i/2+.05,.1,0)]),n.push([s,$(.1,o,a,i/2-.05,.1,0)]);for(let e of[-i/2+.05,i/2-.05])n.push([`bark`,Dh(.07,.08,o+.5,e,0,a/2-.05,7)]);let c=new xa(i+.5,.08,a+.6);if(c.rotateX(.12),c.translate(0,o+.38,0),n.push([`corrugated`,c]),e===`kitchen`)n.push([`rock`,$(.9,.7,.6,-i*.25,.1,-a*.25),.6]),n.push([`darkMetal`,Dh(.08,.08,o+.8,-i*.25,.8,-a*.3,8)]),n.push([`planks`,$(1.2,.08,.6,i*.2,.85,-a*.3)]);else if(e===`workshop`){n.push([`planks`,$(1.8,.08,.7,0,.9,-a/2+.45)]);for(let e of[-.8,.8])n.push([`planks`,$(.08,.9,.6,e,0,-a/2+.45)]);n.push([`darkMetal`,$(.3,.2,.2,-.4,.98,-a/2+.4)]),n.push([`paintRed`,$(.5,.3,.25,.5,.98,-a/2+.45)]),n.push([`planks`,$(1.4,.9,.04,0,1.3,-a/2+.13)])}else{for(let e=0;e<5;e++)n.push([`crate`,$(.7,.7,.7,-i*.3+e%3*.75,Math.floor(e/3)*.7+.1,-a*.25),.7]);n.push([`paintBlue`,Dh(.28,.28,.85,i*.3,.1,-a*.2,12)])}let l=Oh(n);if(e===`kitchen`||e===`workshop`){let e=new W(new xa(.2,.08,.2),Yd.glow);e.position.set(0,o+.15,0),l.add(e)}r=[];for(let e of r)l.add(e);return l}function jh(e){let t=new Rp;Up(t,()=>0,0,0,Math.PI,e===`truck`?`paintRed`:`paintBlue`,{van:e===`truck`});let n=new cr;t.build(n);for(let e of n.children)e.matrixAutoUpdate=!0;return n}function Mh(e,t){e.rotation.y=t}function Nh(e,t){for(let n of Object.keys(t))if((e[n]??0)<(t[n]??0))return!1;return!0}function Ph(e,t){for(let n of Object.keys(t))e[n]-=t[n]??0}function Fh(e,t){for(let n of Object.keys(t))e[n]=Math.min(999,e[n]+(t[n]??0))}function Ih(e){return Object.entries(e).filter(([,e])=>(e??0)>0).map(([e,t])=>`${t} ${e}`).join(` · `)}function Lh(e){return Object.entries(e).filter(([,e])=>(e??0)>0).map(([e,t])=>`+${t} ${e}`).join(`  `)}function Rh(e,t){let n=b[e].hp;return t.has(`walls`)&&(e===`wall`||e===`gate`||e===`tower`)?Math.round(n*1.6):n}function zh(e){return 80+e.filter(e=>e.kind===`storage`).length*40}function Bh(e,t,n=1){let r={},i=(e,i,a)=>{let o=Math.round((i+t()*(a-i))*n);o>0&&(r[e]=(r[e]??0)+o)},a=e.toLowerCase();return a.includes(`supply drop`)?(i(`ammo`,24,36),i(`meds`,4,7),i(`food`,8,12),i(`fuel`,4,7)):a.includes(`cache`)?(i(`ammo`,30,44),i(`metal`,6,10),i(`meds`,2,5)):a.includes(`med`)||a.includes(`pharmacy`)||a.includes(`hospital`)||a.includes(`fridge`)||a.includes(`ward`)?(i(`meds`,3,7),i(`food`,1,4)):a.includes(`ammo`)||a.includes(`armory`)||a.includes(`checkpoint`)?(i(`ammo`,16,30),i(`metal`,2,5)):a.includes(`fuel`)||a.includes(`glove`)||a.includes(`parts`)||a.includes(`garage`)?(i(`fuel`,3,8),i(`metal`,3,7)):a.includes(`rubble`)||a.includes(`quarry`)||a.includes(`lookout`)?(i(`stone`,5,10),i(`metal`,0,3)):a.includes(`timber`)||a.includes(`hunter`)||a.includes(`toolbox`)||a.includes(`barn`)?(i(`wood`,8,16),i(`food`,2,6),t()>.5&&i(`stone`,2,4)):a.includes(`lake`)||a.includes(`fishing`)||a.includes(`pump`)?(i(`water`,10,18),i(`food`,3,8)):a.includes(`shop`)||a.includes(`store`)||a.includes(`diner`)?(i(`food`,6,12),i(`water`,4,10),t()>.4&&i(`ammo`,6,14)):(i(`food`,2,7),i(`wood`,2,8),t()>.5&&i(`metal`,1,5),t()>.6&&i(`ammo`,4,12),t()>.7&&i(`water`,3,8)),r}function Vh(e){return .5+Math.max(0,Math.min(100,e.morale))/200}function Hh(e,t){let{survivors:n,builds:r,res:i,rng:a}=t,o={power:0,log:[],dead:[],scavReturns:[]},s=n.filter(e=>!e.recruitable),c=s.filter(e=>!e.away),l=r.filter(e=>e.kind===`farm`||e.kind===`greenhouse`),u=r.filter(e=>e.kind===`well`).length,d=r.filter(e=>e.kind===`generator`).length,f=r.some(e=>e.kind===`clinic`),p=r.some(e=>e.kind===`kitchen`),m=r.filter(e=>e.kind===`bed`).length,h=p?c.filter(e=>e.job===`cook`).length:0;d>0&&i.fuel>0&&(i.fuel=Math.max(0,i.fuel-3*d*e),o.power=d);let g=c.filter(e=>e.job===`farm`&&e.hp>15).sort((e,t)=>t.farm-e.farm),_=0;for(let n of l){let r=g[Math.floor(_/2)];_++;let a=r?(.65+r.farm*.06)*Vh(r):0,o=r?1.1*a:.3;n.kind===`greenhouse`?o*=1.5:t.weather===1?o*=1.15:t.weather===2&&(o*=.5),n.grow=Math.min(1,n.grow+e*o),n.grow>=1&&(i.food+=n.kind===`greenhouse`?10:6,n.grow=0)}i.water+=u*12*(t.weather===1?2:1)*e;let v=Math.max(0,s.length-m),y=h>0?.6:1;for(let n of c){n.hunger=Math.max(0,n.hunger-60*t.needs*e),i.water=Math.max(0,i.water-1*t.needs*e),n.hunger<50&&i.food>=y&&(i.food-=y,n.hunger=Math.min(100,n.hunger+30));let o=v--<=0;n.job===`sleep`?(n.fatigue=Math.max(0,n.fatigue-(o?320:160)*e),n.fatigue<15&&(n.job=n.prevJob??Uh(n))):(n.fatigue=Math.min(100,n.fatigue+70*e),(n.fatigue>90&&n.job!==`guard`||n.fatigue>=100)&&(n.prevJob=n.job,n.job=`sleep`));let c=0;if(n.hunger<20?(c-=25,n.hp-=18*e):n.hunger>40&&(c+=5),o||(c-=10),n.job===`idle`&&(c+=4),t.isNight&&n.job===`guard`&&(c+=2),i.water<=0&&(c-=20,n.hp-=14*e),n.morale=Math.max(0,Math.min(100,n.morale+c*e)),n.job===`heal`&&i.meds>0){let t=s.filter(e=>e.hp<95&&!e.away).sort((e,t)=>e.hp-t.hp)[0];t&&(t.hp=Math.min(100,t.hp+32*(f?2:1)*(n.medical/6)*Vh(n)*e),i.meds=Math.max(0,i.meds-.6*e))}if(n.job===`build`&&i.wood>.1){let t=r.filter(e=>e.hp<e.maxHp).sort((e,t)=>e.hp/e.maxHp-t.hp/t.maxHp)[0];if(t){let r=70*(n.build/5)*Vh(n)*e;t.hp=Math.min(t.maxHp,t.hp+r),i.wood=Math.max(0,i.wood-r/15)}}n.job===`scavenge`&&!n.away&&n.restT<=0&&n.hp>30&&(n.away=!0,n.awayT=.28+a()*.12),n.restT=Math.max(0,n.restT-e)}for(let n of s){if(!n.away||(n.awayT-=e,n.hunger=Math.max(20,n.hunger-30*e),n.awayT>0))continue;n.away=!1,n.restT=.06;let r=t.isNight?1.6:1,s=t.upgrades.has(`scavenge`)?.5:1;if(a()<.035*r*s){n.hp=0,o.log.push(`${n.name} did not come back from the ruins`);continue}let c=(.7+n.combat*.05)*(t.upgrades.has(`packs`)?1.5:1),l=[`ruins`,`shop shelves`,`garage`,`barn loft`,`quarry rubble`,`ward`],u=Bh(l[Math.floor(a()*l.length)],a,c);Fh(i,u),o.scavReturns.push({s:n,gain:u}),a()<.22*r*s?(n.hp-=30,n.morale-=8,o.log.push(`${n.name} came back bleeding  ·  ${Lh(u)}`)):o.log.push(`${n.name} is back from the ruins  ·  ${Lh(u)}`)}let b=zh(r);i.food>b&&(i.food=b),i.water>b&&(i.water=b);for(let e of s)e.hp=Math.min(100,e.hp),e.hp<=0&&o.dead.push(e);return o}function Uh(e){let t=Math.max(e.farm,e.combat,e.build,e.medical);return t===e.farm?`farm`:t===e.combat?`guard`:t===e.medical?`heal`:`build`}function Wh(n,r,i,a,o,s=!1,c=new Set){let l=k.filter(e=>!c.has(e)),u=l.length?l:k,d=u[Math.floor(r()*u.length)],f=t[Math.floor(r()*t.length)],p={id:n,name:d,role:f,trait:e[Math.floor(r()*e.length)],combat:2+Math.floor(r()*7),farm:2+Math.floor(r()*7),build:2+Math.floor(r()*7),medical:1+Math.floor(r()*7),hp:100,hunger:70+r()*20,fatigue:r()*30,morale:55+r()*25,job:`idle`,x:i,z:a,yaw:r()*6,anim:0,group:o,recruitable:s,away:!1,awayT:0,restT:0,atk:0},m={Farmer:`farm`,Guard:`combat`,Builder:`build`,Medic:`medical`,Hunter:`combat`,Mechanic:`build`}[f];return m&&(p[m]=Math.min(10,p[m]+3)),p.job=Uh(p),p}function Gh(e,t,n){let r=[];t.survivors>=2&&r.push([`dispute`,1]),(t.freeBeds>0||t.day<=3)&&r.push([`lost`,t.freeBeds>0?1.4:.6]),t.day>=2&&r.push([`merchant`,t.res.meds<3||t.res.ammo<20?1.8:1]),t.day>=2&&t.survivors>=1&&r.push([`sick`,.8]),t.day>=3&&r.push([`horde`,1]),t.day>=3&&!t.radioMarked&&r.push([`radio`,1.6]),t.day>=4&&r.push([`raiders`,t.res.food>20?1.2:.5]),t.day>=2&&!t.dropActive&&r.push([`drop`,.9]);let i=r.filter(([e])=>e!==n);if(!i.length)return null;let a=i.reduce((e,[,t])=>e+t,0),o=e()*a;for(let[e,t]of i)if(o-=t,o<=0)return e;return i[0][0]}var Kh={bg:`#14160f`,land:`#38402a`,road:`#6a6852`,water:`#3f6b78`,home:`rgba(201,163,106,0.14)`,homeEdge:`rgba(201,163,106,0.55)`,text:`#ebe6d6`,muted:`#9a9484`,danger:`#c45c42`,growth:`#7a9a62`,accent:`#c9a36a`,build:`#b8a07a`,hurt:`#c45c42`};function qh(e,t,n,r,i,a,o,s){let c=e=>t/2+(e-r)*a,l=e=>n/2+(e-i)*a;e.save(),e.fillStyle=Kh.bg,e.fillRect(0,0,t,n),e.fillStyle=Kh.land,e.fillRect(c(-210),l(-210),420*a,420*a),e.strokeStyle=Kh.water,e.lineWidth=Math.max(2,10*a),e.beginPath();for(let t=-210;t<=210;t+=6){let n=Af(t);t===-210?e.moveTo(c(t),l(n)):e.lineTo(c(t),l(n))}e.stroke(),e.fillStyle=Kh.water,e.beginPath(),e.ellipse(c(-152),l(12),36*a,25*a,0,0,Math.PI*2),e.fill(),e.strokeStyle=Kh.road,e.lineWidth=Math.max(1.5,8*a);let d=(t,n,r,i)=>{let a=Math.sin(r)*i*.5,o=Math.cos(r)*i*.5;e.beginPath(),e.moveTo(c(t-a),l(n-o)),e.lineTo(c(t+a),l(n+o)),e.stroke()};d(0,0,0,400),d(0,0,Math.PI/2,400),d(60,-60,.4,220),d(-40,80,-.3,180),e.fillStyle=Kh.home,e.strokeStyle=Kh.homeEdge,e.lineWidth=1,e.beginPath(),e.arc(c(A.x),l(A.z),46*a,0,Math.PI*2),e.fill(),e.setLineDash([4,4]),e.stroke(),e.setLineDash([]);for(let t of o.builds){let n=Math.max(2,t.w*a),r=Math.max(2,t.d*a);e.fillStyle=t.kind===`hearth`?Kh.accent:t.hp<.4?Kh.hurt:Kh.build,e.fillRect(c(t.x)-n/2,l(t.z)-r/2,n,r)}if(s){e.font=`600 11px Barlow, system-ui, sans-serif`,e.textAlign=`center`;for(let t of u){let n=c(t.x),r=l(t.z);e.fillStyle=t.danger>=4?Kh.danger:t.danger>=3?Kh.accent:Kh.growth,e.beginPath(),e.arc(n,r,4,0,Math.PI*2),e.fill(),e.fillStyle=Kh.text,e.fillText(t.name.toUpperCase(),n,r-9),e.fillStyle=Kh.muted,e.font=`500 9px Barlow, system-ui, sans-serif`,e.fillText(`danger `+`▮`.repeat(t.danger),n,r+15),e.font=`600 11px Barlow, system-ui, sans-serif`}}for(let t of o.loots)if(t.special){let n=4+Math.sin(o.t*5)*2;e.strokeStyle=Kh.accent,e.lineWidth=2,e.beginPath(),e.arc(c(t.x),l(t.z),n+3,0,Math.PI*2),e.stroke(),e.fillStyle=Kh.accent,e.fillRect(c(t.x)-3,l(t.z)-3,6,6)}else e.fillStyle=`rgba(201,163,106,0.75)`,e.fillRect(c(t.x)-2,l(t.z)-2,4,4);for(let t of o.vehicles)e.fillStyle=t.wrecked?`#5a5650`:`#9aa8b0`,e.fillRect(c(t.x)-3,l(t.z)-3,6,6);for(let t of o.survivors)e.fillStyle=t.recruit?Kh.accent:Kh.growth,e.beginPath(),e.arc(c(t.x),l(t.z),t.recruit?4:3,0,Math.PI*2),e.fill(),t.recruit&&(e.strokeStyle=Kh.text,e.lineWidth=1,e.stroke());for(let t of o.zombies)e.fillStyle=t.raid?`#e0603c`:`rgba(196,92,66,0.8)`,e.beginPath(),e.arc(c(t.x),l(t.z),t.raid?2.6:2,0,Math.PI*2),e.fill();if(o.objective){let t=c(o.objective.x),n=l(o.objective.z);e.strokeStyle=Kh.text,e.lineWidth=1.5;let r=7+Math.sin(o.t*4)*1.5;e.beginPath(),e.moveTo(t,n-r),e.lineTo(t+r,n),e.lineTo(t,n+r),e.lineTo(t-r,n),e.closePath(),e.stroke()}e.translate(c(o.px),l(o.pz)),e.rotate(-o.yaw),e.fillStyle=Kh.text,e.strokeStyle=Kh.bg,e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-8),e.lineTo(5.5,6),e.lineTo(0,3),e.lineTo(-5.5,6),e.closePath(),e.fill(),e.stroke(),e.restore()}var Jh=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Yh=`
uniform sampler2D tDepth;
uniform mat4 uProjInv;
uniform vec2 uTexel;
uniform float uRadius;
uniform float uIntensity;
uniform float uBias;
uniform float uProjScale;
uniform float uFrame;
varying vec2 vUv;

vec3 viewPos(vec2 uv) {
  float d = texture2D(tDepth, uv).x;
  vec4 p = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  return p.xyz / p.w;
}

void main() {
  float d = texture2D(tDepth, vUv).x;
  if (d >= 0.99999) {
    gl_FragColor = vec4(1.0);
    return;
  }
  vec3 P = viewPos(vUv);
  vec3 r = viewPos(vUv + vec2(uTexel.x, 0.0));
  vec3 l = viewPos(vUv - vec2(uTexel.x, 0.0));
  vec3 t = viewPos(vUv + vec2(0.0, uTexel.y));
  vec3 b = viewPos(vUv - vec2(0.0, uTexel.y));
  vec3 dx = abs(r.z - P.z) < abs(P.z - l.z) ? r - P : P - l;
  vec3 dy = abs(t.z - P.z) < abs(P.z - b.z) ? t - P : P - b;
  vec3 N = normalize(cross(dx, dy));

  float ssR = min(uProjScale * uRadius / -P.z, 90.0);
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uFrame * 5.588238, vec2(0.06711056, 0.00583715))));
  float rot = ign * 6.2831853;
  float r2 = uRadius * uRadius;
  float sum = 0.0;
  const int N_SAMPLES = 14;
  for (int i = 0; i < N_SAMPLES; i++) {
    float a = (float(i) + 0.5) / float(N_SAMPLES);
    float ang = a * 43.98 + rot;
    vec2 off = vec2(cos(ang), sin(ang)) * a * ssR * uTexel;
    vec3 Q = viewPos(vUv + off);
    vec3 v = Q - P;
    float vv = dot(v, v);
    float vn = dot(v, N);
    float f = max(r2 - vv, 0.0);
    sum += f * f * f * max((vn - uBias) / (0.01 + vv), 0.0);
  }
  float ao = max(0.0, 1.0 - sum * uIntensity / (r2 * r2 * r2) * (5.0 / float(N_SAMPLES)));
  gl_FragColor = vec4(ao, ao, ao, 1.0);
}
`,Xh=`
uniform sampler2D tAO;
uniform sampler2D tDepth;
uniform vec2 uDir;
uniform float uNear;
uniform float uFar;
varying vec2 vUv;
float lin(float d) {
  return uNear * uFar / (uFar - d * (uFar - uNear));
}
void main() {
  float zc = lin(texture2D(tDepth, vUv).x);
  float sum = 0.0;
  float wsum = 0.0;
  for (int i = -3; i <= 3; i++) {
    vec2 uv = vUv + uDir * float(i);
    float z = lin(texture2D(tDepth, uv).x);
    float w = exp(-float(i * i) * 0.18) * max(0.0, 1.0 - abs(z - zc) / (0.05 * zc + 0.1));
    sum += texture2D(tAO, uv).r * w;
    wsum += w;
  }
  float ao = sum / max(wsum, 1e-4);
  gl_FragColor = vec4(ao, ao, ao, 1.0);
}
`,Zh=`
uniform sampler2D tIn;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
uniform float uExposure;
varying vec2 vUv;
${Vd}
vec3 karis(vec3 c) {
  return c / (1.0 + kLuma(c));
}
vec3 thresh(vec3 c) {
  // Threshold on exposed brightness, but keep the result in scene units: exposure is applied once, in the grade.
  vec3 e = c * uExposure;
  float br = max(e.r, max(e.g, e.b));
  float rq = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  rq = rq * rq / (4.0 * uKnee + 1e-4);
  float w = max(rq, br - uThreshold) / max(br, 1e-4);
  return c * w;
}
void main() {
  vec2 t = uTexel;
  vec3 a = thresh(texture2D(tIn, vUv + t * vec2(-1.0, -1.0)).rgb);
  vec3 b = thresh(texture2D(tIn, vUv + t * vec2(1.0, -1.0)).rgb);
  vec3 c = thresh(texture2D(tIn, vUv + t * vec2(-1.0, 1.0)).rgb);
  vec3 d = thresh(texture2D(tIn, vUv + t * vec2(1.0, 1.0)).rgb);
  // Karis-weighted average suppresses single-pixel fireflies.
  float wa = 1.0 / (1.0 + kLuma(a));
  float wb = 1.0 / (1.0 + kLuma(b));
  float wc = 1.0 / (1.0 + kLuma(c));
  float wd = 1.0 / (1.0 + kLuma(d));
  vec3 col = (a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd);
  gl_FragColor = vec4(min(col, vec3(64.0)), 1.0);
}
`,Qh=`
uniform sampler2D tIn;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 a = texture2D(tIn, vUv + t * vec2(-2.0, -2.0)).rgb;
  vec3 b = texture2D(tIn, vUv + t * vec2(0.0, -2.0)).rgb;
  vec3 c = texture2D(tIn, vUv + t * vec2(2.0, -2.0)).rgb;
  vec3 d = texture2D(tIn, vUv + t * vec2(-2.0, 0.0)).rgb;
  vec3 e = texture2D(tIn, vUv).rgb;
  vec3 f = texture2D(tIn, vUv + t * vec2(2.0, 0.0)).rgb;
  vec3 g = texture2D(tIn, vUv + t * vec2(-2.0, 2.0)).rgb;
  vec3 h = texture2D(tIn, vUv + t * vec2(0.0, 2.0)).rgb;
  vec3 i = texture2D(tIn, vUv + t * vec2(2.0, 2.0)).rgb;
  vec3 j = texture2D(tIn, vUv + t * vec2(-1.0, -1.0)).rgb;
  vec3 k = texture2D(tIn, vUv + t * vec2(1.0, -1.0)).rgb;
  vec3 l = texture2D(tIn, vUv + t * vec2(-1.0, 1.0)).rgb;
  vec3 m = texture2D(tIn, vUv + t * vec2(1.0, 1.0)).rgb;
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(col, 1.0);
}
`,$h=`
uniform sampler2D tIn;
uniform vec2 uTexel;
uniform float uScatter;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 col = texture2D(tIn, vUv).rgb * 4.0;
  col += (texture2D(tIn, vUv + vec2(-t.x, 0.0)).rgb + texture2D(tIn, vUv + vec2(t.x, 0.0)).rgb
        + texture2D(tIn, vUv + vec2(0.0, -t.y)).rgb + texture2D(tIn, vUv + vec2(0.0, t.y)).rgb) * 2.0;
  col += texture2D(tIn, vUv + vec2(-t.x, -t.y)).rgb + texture2D(tIn, vUv + vec2(t.x, -t.y)).rgb
       + texture2D(tIn, vUv + vec2(-t.x, t.y)).rgb + texture2D(tIn, vUv + vec2(t.x, t.y)).rgb;
  gl_FragColor = vec4(col / 16.0 * uScatter, 1.0);
}
`,eg=`
uniform sampler2D tIn;
uniform sampler2D tDepth;
uniform vec2 uSun;
uniform float uAspect;
varying vec2 vUv;
void main() {
  float d = texture2D(tDepth, vUv).x;
  float sky = step(0.99999, d);
  vec3 c = min(texture2D(tIn, vUv).rgb, vec3(12.0));
  float r = length((vUv - uSun) * vec2(uAspect, 1.0));
  gl_FragColor = vec4(c * sky * clamp(1.0 - r * 1.25, 0.0, 1.0), 1.0);
}
`,tg=`
uniform sampler2D tIn;
uniform vec2 uSun;
uniform float uDensity;
uniform float uDecay;
varying vec2 vUv;
void main() {
  const int N = 40;
  vec2 delta = (vUv - uSun) * uDensity / float(N);
  vec2 tc = vUv;
  vec3 acc = vec3(0.0);
  float illum = 1.0;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  tc -= delta * ign;
  for (int i = 0; i < N; i++) {
    tc -= delta;
    acc += texture2D(tIn, tc).rgb * illum;
    illum *= uDecay;
  }
  gl_FragColor = vec4(acc / float(N), 1.0);
}
`,ng=`
uniform sampler2D tIn;
uniform vec2 uTexel;
varying vec2 vUv;
${Vd}
void main() {
  float s = 0.0;
  for (int y = -1; y <= 2; y++) {
    for (int x = -1; x <= 2; x++) {
      vec3 c = texture2D(tIn, vUv + (vec2(float(x), float(y)) - 0.5) * uTexel).rgb;
      s += log(max(kLuma(c), 1e-4));
    }
  }
  float l = s / 16.0;
  gl_FragColor = vec4(l, l, l, 1.0);
}
`,rg=`
uniform sampler2D tIn;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  float s = 0.0;
  for (int y = -1; y <= 2; y++) {
    for (int x = -1; x <= 2; x++) {
      s += texture2D(tIn, vUv + (vec2(float(x), float(y)) - 0.5) * uTexel).r;
    }
  }
  float l = s / 16.0;
  gl_FragColor = vec4(l, l, l, 1.0);
}
`,ig=`
uniform sampler2D tPrev;
uniform sampler2D tCur;
uniform float uRate;
varying vec2 vUv;
void main() {
  float p = texture2D(tPrev, vec2(0.5)).r;
  float c = texture2D(tCur, vec2(0.5)).r;
  float l = p + (c - p) * uRate;
  gl_FragColor = vec4(l, l, l, 1.0);
}
`,ag=`
  c *= mix(1.0, texture2D(tAO, uv).r, uAOAmt);
  c += texture2D(tBloom, uv).rgb * uBloom;
  c += texture2D(tGod, uv).rgb * uGodCol * uGodAmt;
`,og=`
uniform sampler2D tScene;
uniform sampler2D tAO;
uniform sampler2D tBloom;
uniform sampler2D tGod;
uniform float uAOAmt;
uniform float uBloom;
uniform float uGodAmt;
uniform vec3 uGodCol;
varying vec2 vUv;
void main() {
  vec2 uv = vUv;
  vec3 c = texture2D(tScene, uv).rgb;
  ${ag}
  gl_FragColor = vec4(c, 1.0);
}
`,sg=`
uniform sampler2D tIn;
uniform sampler2D tDepth;
uniform vec2 uTexel;
uniform float uFocus;
uniform float uScale;
uniform float uMaxBlur;
uniform float uNear;
uniform float uFar;
varying vec2 vUv;
float lin(float d) {
  return uNear * uFar / (uFar - d * (uFar - uNear));
}
float coc(float z) {
  return clamp(abs(1.0 / uFocus - 1.0 / z) * uScale, 0.0, 1.0) * uMaxBlur;
}
void main() {
  float cz = lin(texture2D(tDepth, vUv).x);
  float cs = coc(cz);
  vec3 col = texture2D(tIn, vUv).rgb;
  float tot = 1.0;
  float radius = 0.9;
  float ang = 0.0;
  for (int i = 0; i < 90; i++) {
    if (radius >= uMaxBlur) break;
    vec2 tc = vUv + vec2(cos(ang), sin(ang)) * uTexel * radius;
    vec3 sc = texture2D(tIn, tc).rgb;
    float sz = lin(texture2D(tDepth, tc).x);
    float ss = coc(sz);
    if (sz > cz) ss = clamp(ss, 0.0, cs * 2.0);
    float m = smoothstep(radius - 0.5, radius + 0.5, ss);
    col += mix(col / tot, sc, m);
    tot += 1.0;
    radius += 0.9 / radius;
    ang += 2.39996323;
  }
  gl_FragColor = vec4(col / tot, 1.0);
}
`,cg=`
uniform sampler2D tIn;
uniform sampler2D tDepth;
uniform mat4 uInvViewProj;
uniform mat4 uPrevViewProj;
uniform float uStrength;
uniform float uNear;
uniform float uFar;
varying vec2 vUv;
float lin(float d) {
  return uNear * uFar / (uFar - d * (uFar - uNear));
}
void main() {
  float d = texture2D(tDepth, vUv).x;
  vec4 wp = uInvViewProj * vec4(vUv * 2.0 - 1.0, min(d, 0.99999) * 2.0 - 1.0, 1.0);
  wp /= wp.w;
  vec4 pp = uPrevViewProj * vec4(wp.xyz, 1.0);
  vec2 puv = pp.xy / pp.w * 0.5 + 0.5;
  vec2 vel = (vUv - puv) * uStrength;
  float len = length(vel);
  if (len > 0.035) vel *= 0.035 / len;
  vel *= smoothstep(3.5, 8.0, lin(d));
  vec3 col = vec3(0.0);
  const int N = 10;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  for (int i = 0; i < N; i++) {
    float t = (float(i) + ign) / float(N) - 0.5;
    col += texture2D(tIn, vUv + vel * t).rgb;
  }
  gl_FragColor = vec4(col / float(N), 1.0);
}
`,lg=`
uniform sampler2D tScene;
uniform sampler2D tAO;
uniform sampler2D tBloom;
uniform sampler2D tGod;
uniform sampler2D tLum;
uniform float uAOAmt;
uniform float uBloom;
uniform float uGodAmt;
uniform vec3 uGodCol;
uniform float uExposure;
uniform float uAdapt;
uniform vec3 uWB;
uniform float uContrast;
uniform float uSat;
uniform float uLookPow;
uniform vec3 uLift;
uniform vec3 uGain;
uniform vec3 uShadowTint;
uniform vec3 uHighTint;
uniform float uVignette;
uniform float uGrain;
uniform float uCA;
uniform float uTime;
uniform float uLowHealth;
uniform float uHurt;
uniform float uFade;
uniform float uLetterbox;
uniform float uAspect;
varying vec2 vUv;
${Vd}
${Rd}

const mat3 SRGB_TO_2020 = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
const mat3 R2020_TO_SRGB = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
const mat3 AGX_IN = mat3(
  vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
  vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
  vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
const mat3 AGX_OUT = mat3(
  vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
  vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
  vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));

vec3 agxCurve(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}

vec3 agx(vec3 c) {
  c = AGX_IN * (SRGB_TO_2020 * c);
  c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.500999, 0.0, 1.0);
  c = agxCurve(c);
  // Look: a little punch in the sigmoid domain.
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = pow(max(c, 0.0), vec3(uLookPow));
  c = l + uSat * (c - l);
  c = AGX_OUT * c;
  c = pow(max(c, 0.0), vec3(2.2));
  return clamp(R2020_TO_SRGB * c, 0.0, 1.0);
}

void main() {
  vec2 uv = vUv;
  vec2 dc = uv - 0.5;
  float r2 = dot(dc * vec2(uAspect, 1.0), dc * vec2(uAspect, 1.0));
  vec3 c;
  if (uCA > 0.0) {
    vec2 off = dc * r2 * uCA * 0.0035;
    c = vec3(texture2D(tScene, uv + off).r, texture2D(tScene, uv).g, texture2D(tScene, uv - off).b);
  } else {
    c = texture2D(tScene, uv).rgb;
  }
  #ifdef COMBINE
  ${ag}
  #endif

  float avg = exp(texture2D(tLum, vec2(0.5)).r);
  float adapt = clamp(pow(0.16 / max(avg, 1e-4), 0.5), 0.72, 1.75);
  c *= uExposure * mix(1.0, adapt, uAdapt);
  c *= uWB;

  // Danger: drain colour and pull the edges red.
  float hl = kLuma(c);
  c = mix(c, vec3(hl), uLowHealth * 0.55);

  c = agx(c);

  // Grade in display (sRGB-encoded) space so contrast, tints and grain behave perceptually.
  c = kToSrgb(c);
  float l = kLuma(c);
  c = mix(c, c * uShadowTint, 1.0 - smoothstep(0.0, 0.5, l));
  c = mix(c, c * uHighTint, smoothstep(0.55, 1.0, l));
  c = (c - 0.45) * uContrast + 0.45;
  c = c * uGain + uLift * (1.0 - c);

  float vig = smoothstep(1.0, 0.3, sqrt(r2) * 1.05);
  c *= mix(1.0, vig, uVignette);
  float edge = smoothstep(0.25, 0.9, sqrt(r2));
  float pulse = 0.65 + 0.35 * sin(uTime * 5.5);
  c = mix(c, vec3(0.42, 0.04, 0.03), edge * (uLowHealth * 0.5 * pulse + uHurt * 0.6));

  if (uGrain > 0.0) {
    float n = kHash12(gl_FragCoord.xy + fract(uTime * 13.7) * 431.0) + kHash12(gl_FragCoord.yx * 1.37 + fract(uTime * 7.3) * 97.0) - 1.0;
    c += n * uGrain * (1.0 - 0.5 * smoothstep(0.2, 0.9, kLuma(c)));
  }
  c *= 1.0 - uFade;
  float bar = uLetterbox * 0.11;
  if (uv.y < bar || uv.y > 1.0 - bar) c = vec3(0.0);
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}
`,ug=`
uniform sampler2D tIn;
uniform vec2 uTexel;
uniform float uSharpen;
uniform float uFxaa;
varying vec2 vUv;
${Rd}
float lum(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}
vec3 fxaa(vec2 uv) {
  vec2 r = uTexel;
  vec3 nw = texture2D(tIn, uv + vec2(-1.0, -1.0) * r).rgb;
  vec3 ne = texture2D(tIn, uv + vec2(1.0, -1.0) * r).rgb;
  vec3 sw = texture2D(tIn, uv + vec2(-1.0, 1.0) * r).rgb;
  vec3 se = texture2D(tIn, uv + vec2(1.0, 1.0) * r).rgb;
  vec3 m = texture2D(tIn, uv).rgb;
  float lNW = lum(nw);
  float lNE = lum(ne);
  float lSW = lum(sw);
  float lSE = lum(se);
  float lM = lum(m);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) return m;
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
  float red = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
  float rcpMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + red);
  dir = clamp(dir * rcpMin, vec2(-8.0), vec2(8.0)) * r;
  vec3 a = 0.5 * (texture2D(tIn, uv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tIn, uv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 b = a * 0.5 + 0.25 * (texture2D(tIn, uv - dir * 0.5).rgb + texture2D(tIn, uv + dir * 0.5).rgb);
  float lb = lum(b);
  return (lb < lMin || lb > lMax) ? a : b;
}
void main() {
  vec3 c = uFxaa > 0.5 ? fxaa(vUv) : texture2D(tIn, vUv).rgb;
  if (uSharpen > 0.0) {
    vec3 n = texture2D(tIn, vUv + vec2(0.0, -uTexel.y)).rgb;
    vec3 s = texture2D(tIn, vUv + vec2(0.0, uTexel.y)).rgb;
    vec3 e = texture2D(tIn, vUv + vec2(uTexel.x, 0.0)).rgb;
    vec3 w = texture2D(tIn, vUv + vec2(-uTexel.x, 0.0)).rgb;
    vec3 mn = min(c, min(min(n, s), min(e, w)));
    vec3 mx = max(c, max(max(n, s), max(e, w)));
    // Contrast-adaptive: sharpen less where the local range is already high.
    vec3 amp = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, 1e-4), 0.0, 1.0));
    vec3 wgt = -amp * uSharpen * 0.2;
    c = clamp((c + (n + s + e + w) * wgt) / (1.0 + 4.0 * wgt), 0.0, 1.0);
  }
  c += (kHash12(gl_FragCoord.xy) + kHash12(gl_FragCoord.xy + 17.0) - 1.0) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}
`;function dg(e,t,n={}){let r=new Mn(Math.max(1,e),Math.max(1,t),{type:n.half===!1?ce:he,format:Ce,depthBuffer:!!n.depth,stencilBuffer:!1,samples:n.samples??0,minFilter:n.nearest?M:ae,magFilter:n.nearest?M:ae,generateMipmaps:!1});return r.texture.colorSpace=``,n.depth&&(r.depthTexture=new va(Math.max(1,e),Math.max(1,t),pe),r.depthTexture.minFilter=M,r.depthTexture.magFilter=M),r}function fg(e,t,n={}){return new ss({vertexShader:Jh,fragmentShader:e,uniforms:t,defines:n,depthTest:!1,depthWrite:!1})}function pg(){return{exposure:1,wb:new H(1,1,1),contrast:1.04,saturation:1.12,lift:new H(0,0,0),gain:new H(1,1,1),shadowTint:new H(1,1,1),highTint:new H(1,1,1),vignette:.32,lowHealth:0,hurt:0,fade:0,letterbox:0,focus:10,dofAmount:0,sunColor:new H(1,.9,.7),sunDir:new z(0,1,0),shafts:1}}var mg=class{renderer;params=pg();frameMs=16;scale=1;cfg;quad;ortho=new Hs(-1,1,1,-1,0,1);sceneRT;hdrA;hdrB;ldrRT;aoA;aoB;bloom=[];godA;godB;lum64;lum16;lum4;lum1;adaptA;adaptB;adaptFresh=!0;w=0;h=0;outW=0;outH=0;frame=0;prevVP=new V;curVP=new V;invVP=new V;hasPrev=!1;resizeHold=0;slowT=0;fastT=0;tmpV=new z;sunScreen=new R(.5,.5);sizeV=new R;mSAO;mAOBlur;mBloomPre;mDown;mUp;mGodMask;mGodBlur;mLum;mLumDown;mAdapt;mCombine;mDOF;mMB;mGrade;mGradeC;mOut;white;black;constructor(e,t){this.renderer=e,this.cfg=t;let n=new ui;n.setAttribute(`position`,new U([-1,-1,0,3,-1,0,-1,3,0],3)),n.setAttribute(`uv`,new U([0,0,2,0,0,2],2)),this.quad=new W(n),this.quad.frustumCulled=!1,this.white=new Yi(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0,this.black=new Yi(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0;let r=()=>({value:new R});this.mSAO=fg(Yh,{tDepth:{value:null},uProjInv:{value:new V},uTexel:r(),uRadius:{value:1.4},uIntensity:{value:1.15},uBias:{value:.025},uProjScale:{value:500},uFrame:{value:0}}),this.mAOBlur=fg(Xh,{tAO:{value:null},tDepth:{value:null},uDir:r(),uNear:{value:.1},uFar:{value:600}}),this.mBloomPre=fg(Zh,{tIn:{value:null},uTexel:r(),uThreshold:{value:1.6},uKnee:{value:.8},uExposure:{value:1}}),this.mDown=fg(Qh,{tIn:{value:null},uTexel:r()}),this.mUp=fg($h,{tIn:{value:null},uTexel:r(),uScatter:{value:.8}}),this.mUp.blending=2,this.mUp.transparent=!0,this.mGodMask=fg(eg,{tIn:{value:null},tDepth:{value:null},uSun:{value:new R(.5,.5)},uAspect:{value:1}}),this.mGodBlur=fg(tg,{tIn:{value:null},uSun:{value:new R(.5,.5)},uDensity:{value:.9},uDecay:{value:.97}}),this.mLum=fg(ng,{tIn:{value:null},uTexel:r()}),this.mLumDown=fg(rg,{tIn:{value:null},uTexel:r()}),this.mAdapt=fg(ig,{tPrev:{value:null},tCur:{value:null},uRate:{value:1}});let i=()=>({tScene:{value:null},tAO:{value:this.white},tBloom:{value:this.black},tGod:{value:this.black},uAOAmt:{value:0},uBloom:{value:0},uGodAmt:{value:0},uGodCol:{value:new H}});this.mCombine=fg(og,i()),this.mDOF=fg(sg,{tIn:{value:null},tDepth:{value:null},uTexel:r(),uFocus:{value:10},uScale:{value:8},uMaxBlur:{value:9},uNear:{value:.1},uFar:{value:600}}),this.mMB=fg(cg,{tIn:{value:null},tDepth:{value:null},uInvViewProj:{value:new V},uPrevViewProj:{value:new V},uStrength:{value:.5},uNear:{value:.1},uFar:{value:600}});let a=()=>({...i(),tLum:{value:this.black},uExposure:{value:1},uAdapt:{value:1},uWB:{value:new H(1,1,1)},uContrast:{value:1},uSat:{value:1},uLookPow:{value:1.3},uLift:{value:new H(0,0,0)},uGain:{value:new H(1,1,1)},uShadowTint:{value:new H(1,1,1)},uHighTint:{value:new H(1,1,1)},uVignette:{value:.3},uGrain:{value:.03},uCA:{value:.6},uTime:{value:0},uLowHealth:{value:0},uHurt:{value:0},uFade:{value:0},uLetterbox:{value:0},uAspect:{value:1}});this.mGrade=fg(lg,a()),this.mGradeC=fg(lg,a(),{COMBINE:`1`}),this.mOut=fg(ug,{tIn:{value:null},uTexel:r(),uSharpen:{value:0},uFxaa:{value:1}}),this.setSize(!0)}configure(e){let t=e.msaa!==this.cfg.msaa;this.cfg=e,this.scale=Math.min(this.scale,e.renderScale),e.dynamicRes||(this.scale=e.renderScale),this.setSize(t)}setSize(e=!1){this.renderer.getDrawingBufferSize(this.sizeV);let t=Math.max(1,Math.round(this.sizeV.x)),n=Math.max(1,Math.round(this.sizeV.y)),r=Math.max(16,Math.round(t*this.scale)),i=Math.max(16,Math.round(n*this.scale));if(!e&&r===this.w&&i===this.h&&t===this.outW&&n===this.outH)return;this.dispose(!1),this.w=r,this.h=i,this.outW=t,this.outH=n;let a=this.renderer.capabilities.maxSamples;this.sceneRT=dg(r,i,{depth:!0,samples:this.cfg.msaa?Math.min(4,a):0}),this.hdrA=dg(r,i),this.hdrB=dg(r,i),this.ldrRT=dg(r,i,{half:!1});let o=Math.ceil(r/2),s=Math.ceil(i/2);this.aoA=dg(o,s,{half:!1}),this.aoB=dg(o,s,{half:!1}),this.bloom=[];let c=o,l=s;for(let e=0;e<6;e++)this.bloom.push(dg(c,l)),c=Math.max(1,Math.ceil(c/2)),l=Math.max(1,Math.ceil(l/2));let u=Math.ceil(r/4),d=Math.ceil(i/4);this.godA=dg(u,d),this.godB=dg(u,d),this.lum64=dg(64,64),this.lum16=dg(16,16),this.lum4=dg(4,4),this.lum1=dg(1,1,{nearest:!0}),this.adaptA||(this.adaptA=dg(1,1,{nearest:!0}),this.adaptB=dg(1,1,{nearest:!0}),this.adaptFresh=!0)}get sceneTarget(){return this.sceneRT}compile(){let e=this.renderer;if(!this.hdrA)return;let t=e.getRenderTarget(),n=[this.mSAO,this.mAOBlur,this.mBloomPre,this.mDown,this.mUp,this.mGodMask,this.mGodBlur,this.mLum,this.mLumDown,this.mAdapt,this.mCombine,this.mDOF,this.mMB,this.mGrade,this.mGradeC];e.setRenderTarget(this.hdrA);for(let t of n)this.quad.material=t,e.compile(this.quad,this.ortho);e.setRenderTarget(null),this.quad.material=this.mOut,e.compile(this.quad,this.ortho),e.setRenderTarget(t)}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quad,this.ortho)}render(e,t,n,r,i){let a=this.renderer,o=this.cfg,s=this.params;this.frame++,this.trackFrame(r),a.info.autoReset=!1,a.info.reset(),a.setRenderTarget(this.sceneRT),a.autoClear=!1,a.setClearColor(0,1),a.clear(!0,!0,!1),n.render(t),a.clearDepth(),a.render(e,t);let c=this.sceneRT.depthTexture,l=this.sceneRT.texture,u=t.near,d=t.far,f=this.white;if(o.ssao){let e=this.mSAO.uniforms;e.tDepth.value=c,e.uProjInv.value.copy(t.projectionMatrixInverse),e.uTexel.value.set(1/this.w,1/this.h),e.uProjScale.value=t.projectionMatrix.elements[5]*this.h/2,e.uFrame.value=this.frame%16,this.pass(this.mSAO,this.aoA);let n=this.mAOBlur.uniforms;n.tDepth.value=c,n.uNear.value=u,n.uFar.value=d,n.tAO.value=this.aoA.texture,n.uDir.value.set(1/this.aoA.width,0),this.pass(this.mAOBlur,this.aoB),n.tAO.value=this.aoB.texture,n.uDir.value.set(0,1/this.aoA.height),this.pass(this.mAOBlur,this.aoA),f=this.aoA.texture}let p=this.black;if(o.bloom){let e=this.mBloomPre.uniforms;e.tIn.value=l,e.uTexel.value.set(1/this.w,1/this.h),e.uExposure.value=s.exposure,this.pass(this.mBloomPre,this.bloom[0]);for(let e=1;e<this.bloom.length;e++){let t=this.bloom[e-1];this.mDown.uniforms.tIn.value=t.texture,this.mDown.uniforms.uTexel.value.set(1/t.width,1/t.height),this.pass(this.mDown,this.bloom[e])}for(let e=this.bloom.length-1;e>0;e--){let t=this.bloom[e];this.mUp.uniforms.tIn.value=t.texture,this.mUp.uniforms.uTexel.value.set(1/t.width,1/t.height),this.pass(this.mUp,this.bloom[e-1])}p=this.bloom[0].texture}let m=this.black,h=0;if(o.godRays&&s.shafts>.01){this.tmpV.copy(s.sunDir).multiplyScalar(1e3).add(t.position).project(t);let e=+(this.tmpV.z<1),n=this.tmpV.x*.5+.5,r=this.tmpV.y*.5+.5,i=Math.max(Math.abs(n-.5),Math.abs(r-.5));if(h=e*dn.clamp(1.3-i*1.4,0,1)*s.shafts,h>.01){this.sunScreen.set(n,r);let e=this.mGodMask.uniforms;e.tIn.value=l,e.tDepth.value=c,e.uSun.value.copy(this.sunScreen),e.uAspect.value=this.w/this.h,this.pass(this.mGodMask,this.godA);let t=this.mGodBlur.uniforms;t.uSun.value.copy(this.sunScreen),t.tIn.value=this.godA.texture,t.uDensity.value=.95,t.uDecay.value=.965,this.pass(this.mGodBlur,this.godB),t.tIn.value=this.godB.texture,t.uDensity.value=.45,t.uDecay.value=.985,this.pass(this.mGodBlur,this.godA),m=this.godA.texture}}let g=this.mLum.uniforms;g.tIn.value=l,g.uTexel.value.set(1/64,1/64),this.pass(this.mLum,this.lum64);let _=this.mLumDown.uniforms;_.tIn.value=this.lum64.texture,_.uTexel.value.set(1/64,1/64),this.pass(this.mLumDown,this.lum16),_.tIn.value=this.lum16.texture,_.uTexel.value.set(1/16,1/16),this.pass(this.mLumDown,this.lum4),_.tIn.value=this.lum4.texture,_.uTexel.value.set(1/4,1/4),this.pass(this.mLumDown,this.lum1);let v=this.mAdapt.uniforms;v.tPrev.value=this.adaptA.texture,v.tCur.value=this.lum1.texture,v.uRate.value=this.adaptFresh?1:1-Math.exp(-r*1.4),this.adaptFresh=!1,this.pass(this.mAdapt,this.adaptB),[this.adaptA,this.adaptB]=[this.adaptB,this.adaptA];let y=o.dof||s.dofAmount>.01,b=o.motionBlur&&this.hasPrev;this.curVP.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let x=s.sunColor,S=this.mGradeC,C=l;if(y||b){let e=this.mCombine.uniforms;e.tScene.value=l,e.tAO.value=f,e.uAOAmt.value=o.ssao?.85:0,e.tBloom.value=p,e.uBloom.value=o.bloom?.07:0,e.tGod.value=m,e.uGodAmt.value=h*.55,e.uGodCol.value.copy(x),this.pass(this.mCombine,this.hdrA);let t=this.hdrA,n=this.hdrB;if(y){let e=this.mDOF.uniforms;e.tIn.value=t.texture,e.tDepth.value=c,e.uTexel.value.set(1/this.w,1/this.h),e.uFocus.value=Math.max(.5,s.focus);let r=Math.max(o.dof?.35:0,s.dofAmount);e.uScale.value=2+r*18,e.uMaxBlur.value=3+r*9*(this.h/1080+.4),e.uNear.value=u,e.uFar.value=d,this.pass(this.mDOF,n),[t,n]=[n,t]}if(b){let e=this.mMB.uniforms;e.tIn.value=t.texture,e.tDepth.value=c,e.uInvViewProj.value.copy(this.invVP.copy(this.curVP).invert()),e.uPrevViewProj.value.copy(this.prevVP),e.uStrength.value=dn.clamp(1/60/Math.max(r,.001)*.5,.15,.6),e.uNear.value=u,e.uFar.value=d,this.pass(this.mMB,n),[t,n]=[n,t]}C=t.texture,S=this.mGrade}this.prevVP.copy(this.curVP),this.hasPrev=!0;let w=S.uniforms;w.tScene.value=C,S===this.mGradeC&&(w.tAO.value=f,w.uAOAmt.value=o.ssao?.85:0,w.tBloom.value=p,w.uBloom.value=o.bloom?.07:0,w.tGod.value=m,w.uGodAmt.value=h*.55,w.uGodCol.value.copy(x)),w.tLum.value=this.adaptA.texture,w.uExposure.value=s.exposure,w.uWB.value.copy(s.wb),w.uContrast.value=s.contrast,w.uSat.value=s.saturation,w.uLift.value.copy(s.lift),w.uGain.value.copy(s.gain),w.uShadowTint.value.copy(s.shadowTint),w.uHighTint.value.copy(s.highTint),w.uVignette.value=s.vignette,w.uGrain.value=o.filmic?.012:0,w.uCA.value=o.filmic?.55:0,w.uTime.value=i,w.uLowHealth.value=s.lowHealth,w.uHurt.value=s.hurt,w.uFade.value=s.fade,w.uLetterbox.value=s.letterbox,w.uAspect.value=this.w/this.h,this.pass(S,this.ldrRT);let T=this.mOut.uniforms;T.tIn.value=this.ldrRT.texture,T.uTexel.value.set(1/this.w,1/this.h),T.uSharpen.value=this.scale<.98?.9:.35,T.uFxaa.value=1,this.pass(this.mOut,null),a.autoClear=!0}trackFrame(e){let t=Math.min(100,e*1e3);this.frameMs+=(t-this.frameMs)*.05,this.cfg.dynamicRes&&(this.resizeHold=Math.max(0,this.resizeHold-e),this.frameMs>21?(this.slowT+=e,this.fastT=0):this.frameMs<15.5?(this.fastT+=e,this.slowT=0):(this.slowT=0,this.fastT=0),!(this.resizeHold>0)&&(this.slowT>.6&&this.scale>.55?(this.scale=Math.max(.55,this.scale-.08),this.slowT=0,this.resizeHold=1.2,this.setSize()):this.fastT>2.5&&this.scale<this.cfg.renderScale&&(this.scale=Math.min(this.cfg.renderScale,this.scale+.05),this.fastT=0,this.resizeHold=1.5,this.setSize())))}get internalSize(){return{w:this.w,h:this.h}}dispose(e=!0){let t=[this.sceneRT,this.hdrA,this.hdrB,this.ldrRT,this.aoA,this.aoB,this.godA,this.godB,this.lum64,this.lum16,this.lum4,this.lum1,...this.bloom];for(let e of t)e&&(e.depthTexture?.dispose(),e.dispose());if(this.bloom=[],e){this.adaptA?.dispose(),this.adaptB?.dispose();for(let e of[this.mSAO,this.mAOBlur,this.mBloomPre,this.mDown,this.mUp,this.mGodMask,this.mGodBlur,this.mLum,this.mLumDown,this.mAdapt,this.mCombine,this.mDOF,this.mMB,this.mGrade,this.mGradeC,this.mOut])e.dispose();this.quad.geometry.dispose(),this.white.dispose(),this.black.dispose()}}},hg=45*Math.PI/180,gg=8*Math.PI/180,_g=[{e:-18,zenith:[.0035,.0055,.014],horizon:[.009,.012,.024],glow:[.01,.012,.022],cloudLit:[.018,.022,.036],cloudShade:[.007,.009,.016],stars:1,exposure:2.3},{e:-8,zenith:[.011,.018,.045],horizon:[.035,.04,.065],glow:[.11,.065,.06],cloudLit:[.055,.055,.085],cloudShade:[.018,.022,.036],stars:.65,exposure:2},{e:-3,zenith:[.045,.075,.17],horizon:[.24,.15,.13],glow:[.65,.28,.14],cloudLit:[.48,.26,.23],cloudShade:[.075,.065,.095],stars:.15,exposure:1.55},{e:0,zenith:[.11,.17,.36],horizon:[.68,.4,.26],glow:[1.55,.68,.28],cloudLit:[1.15,.58,.38],cloudShade:[.17,.13,.17],stars:0,exposure:1.25},{e:4,zenith:[.17,.29,.58],horizon:[.92,.68,.48],glow:[1.9,1.05,.56],cloudLit:[1.75,1.15,.82],cloudShade:[.34,.31,.37],stars:0,exposure:1.1},{e:10,zenith:[.19,.36,.78],horizon:[.93,.83,.73],glow:[1.55,1.17,.82],cloudLit:[1.95,1.65,1.35],cloudShade:[.48,.5,.58],stars:0,exposure:1.02},{e:25,zenith:[.17,.38,.92],horizon:[.83,.9,.98],glow:[1.25,1.17,1.02],cloudLit:[2.3,2.2,2.1],cloudShade:[.62,.67,.78],stars:0,exposure:.95},{e:60,zenith:[.14,.36,.98],horizon:[.78,.88,1.02],glow:[1.15,1.1,1.02],cloudLit:[2.5,2.45,2.4],cloudShade:[.68,.73,.84],stars:0,exposure:.92}],vg=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}
`,yg=`
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uGlow;
uniform vec3 uSunCol;
uniform vec3 uCloudLit;
uniform vec3 uCloudShade;
uniform float uSunVis;
uniform float uMoonVis;
uniform float uStars;
uniform float uCover;
uniform float uTime;
uniform float uFlash;
uniform float uEnvPass;
uniform vec2 uWind;
varying vec3 vDir;
${zd}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  float sd = dot(d, uSunDir);
  float md = dot(d, uMoonDir);

  float t = pow(clamp(h, 0.0, 1.0), 0.42);
  vec3 col = mix(uHorizon, uZenith, t);
  vec2 dh = normalize(d.xz + vec2(1e-5));
  vec2 sh = normalize(uSunDir.xz + vec2(1e-5));
  float az = max(dot(dh, sh), 0.0);
  float band = exp(-max(h, 0.0) * 7.0);
  col += uGlow * band * pow(az, 5.0) * 0.55;
  col += uGlow * (pow(max(sd, 0.0), 10.0) * 0.32 + pow(max(sd, 0.0), 160.0) * 1.1) * uSunVis;

  // Stars and moon sit behind the clouds.
  vec3 back = vec3(0.0);
  if (uStars > 0.001 && uEnvPass < 0.5 && h > -0.05) {
    vec3 sp = d * 230.0;
    vec3 ci = floor(sp);
    float r = kHash13(ci);
    if (r > 0.9972) {
      vec3 c = ci + 0.5 + (kHash33(ci) - 0.5) * 0.7;
      float dd = length(sp - c);
      float tw = 0.55 + 0.45 * sin(uTime * (1.5 + r * 6.0) + r * 91.0);
      vec3 tint = mix(vec3(1.0, 0.85, 0.7), vec3(0.75, 0.85, 1.0), kHash13(ci + 3.0));
      back += tint * smoothstep(0.34, 0.0, dd) * tw * uStars * 3.0 * smoothstep(-0.02, 0.18, h);
    }
    // Faint galactic band.
    float gal = kFbm(vec2(atan(d.z, d.x) * 3.0, d.y * 6.0), 4);
    back += vec3(0.012, 0.014, 0.022) * smoothstep(0.45, 0.8, gal) * uStars * exp(-abs(dot(d, normalize(vec3(0.3, 0.6, -0.74)))) * 4.0);
  }
  if (uMoonVis > 0.001) {
    float ang = acos(clamp(md, -1.0, 1.0));
    float disc = smoothstep(0.034, 0.03, ang);
    vec3 mt = normalize(cross(uMoonDir, vec3(0.0, 1.0, 0.0)) + 1e-4);
    vec3 mb = cross(mt, uMoonDir);
    vec2 mp = vec2(dot(d, mt), dot(d, mb)) * 60.0;
    float crater = kFbm(mp * 1.7 + 3.0, 4);
    back += vec3(0.75, 0.8, 0.95) * disc * (0.65 + 0.5 * crater) * 1.6 * uMoonVis;
    col += vec3(0.05, 0.06, 0.09) * pow(max(md, 0.0), 60.0) * uMoonVis;
  }
  col += back;

  float sunAng = acos(clamp(sd, -1.0, 1.0));
  float disc = smoothstep(0.0105, 0.0085, sunAng);
  col += uSunCol * disc * 38.0 * uSunVis;

  // Clouds: a drifting fbm deck projected onto a plane above the valley.
  if (h > 0.0 && uCover > 0.01) {
    vec2 cuv = d.xz / (h + 0.085) * 0.5 + uWind * uTime;
    float n = kFbm(cuv * 1.1, uEnvPass > 0.5 ? 3 : 5);
    float thr = 1.0 - uCover;
    float dens = smoothstep(thr - 0.06, thr + 0.34, n);
    float n2 = kFbm((cuv + uSunDir.xz * 0.09) * 1.1, 3);
    float lit = clamp(0.55 + (n - n2) * 3.6, 0.0, 1.0);
    vec3 cc = mix(uCloudShade, uCloudLit, lit);
    cc += uGlow * pow(max(sd, 0.0), 5.0) * (1.0 - dens * 0.55) * 0.9 * uSunVis;
    cc += vec3(0.7, 0.78, 1.0) * uFlash * (2.0 + 4.0 * lit);
    float fade = smoothstep(0.0, 0.14, h);
    col = mix(col, cc, dens * fade * 0.97);
  }
  col += vec3(0.5, 0.55, 0.7) * uFlash * 0.35;

  float below = smoothstep(0.015, -0.07, h);
  col = mix(col, uGround, below);
  gl_FragColor = vec4(col, 1.0);
}
`,bg=`
attribute float aHaze;
attribute vec3 color;
varying vec3 vN;
varying vec3 vCol;
varying float vHaze;
varying float vH;
void main() {
  vN = normalize(mat3(modelMatrix) * normal);
  vCol = color;
  vHaze = aHaze;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vH = position.y;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,xg=`
uniform vec3 uSunDir;
uniform vec3 uSunLight;
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform vec3 uFog;
uniform float uFlash;
varying vec3 vN;
varying vec3 vCol;
varying float vHaze;
varying float vH;
void main() {
  vec3 n = normalize(vN);
  float diff = max(dot(n, uSunDir), 0.0);
  vec3 amb = mix(uHorizon * 0.35, uZenith * 0.6, n.y * 0.5 + 0.5);
  vec3 col = vCol * (uSunLight * diff * 0.9 + amb + vec3(0.6, 0.65, 0.8) * uFlash);
  float haze = clamp(vHaze + (1.0 - smoothstep(-40.0, 60.0, vH)) * 0.35, 0.0, 1.0);
  col = mix(col, uFog, haze);
  gl_FragColor = vec4(col, 1.0);
}
`;function Sg(e,t,n,r){return r.setRGB(e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n)}function Cg(e,t,n,r,i,a){let o=[],s=[],c=[],l=[],u=e=>{let t=Math.sin(e*12.9898+i*78.233)*43758.5453;return t-Math.floor(t)},d=e=>{let t=Math.floor(e),n=e-t,r=n*n*(3-2*n);return u(t%512)*(1-r)+u((t+1)%512)*r},f=e=>{let r=0,i=1,a=3;for(let t=0;t<6;t++){let n=d(e/(Math.PI*2)*a*8+t*13);r+=(1-Math.abs(n*2-1))*i,i*=.5,a*=2.03}return n+r*t};for(let t=0;t<=220;t++){let n=t/220*Math.PI*2,i=f(n),d=Math.cos(n)*e,p=Math.sin(n)*e,m=e+60;o.push(d,i,p,Math.cos(n)*m,-90,Math.sin(n)*m);let h=.85+u(t*3.7)*.3;if(s.push(a.r*h*1.15,a.g*h*1.15,a.b*h*1.15,a.r*.6,a.g*.6,a.b*.6),c.push(r,Math.min(1,r+.5)),t<220){let e=t*2;l.push(e,e+1,e+2,e+1,e+3,e+2)}}let p=new ui;return p.setAttribute(`position`,new U(o,3)),p.setAttribute(`color`,new U(s,3)),p.setAttribute(`aHaze`,new U(c,1)),p.setIndex(l),p.computeVertexNormals(),p}var wg=class{renderer;sun;hemi;world;scene=new _r;camera=new zs(60,1,5,9e3);state={sunDir:new z(.3,.8,.2),moonDir:new z(-.3,.5,-.2),elev:30,daylight:1,exposure:1,zenith:new H,horizon:new H,glow:new H};fogBoost=1;dome;domeMat;mountMat;cubeRT;cubeCam;envT=0;lastEnvElev=999;lastEnvWeather=-1;cover=.3;wet=0;puddles=0;flash=0;flashDir=new z(.2,1,.1).normalize();tmpC=new H;tmpC2=new H;ground=new H;sunCol=new H;cloudLit=new H;cloudShade=new H;sunLight=new H;fogCol=new H;constructor(e,t,n,r){this.renderer=e,this.sun=t,this.hemi=n,this.world=r,this.domeMat=new ss({vertexShader:vg,fragmentShader:yg,side:1,depthWrite:!1,depthTest:!1,uniforms:{uSunDir:{value:this.state.sunDir},uMoonDir:{value:this.state.moonDir},uZenith:{value:this.state.zenith},uHorizon:{value:this.state.horizon},uGround:{value:this.ground},uGlow:{value:this.state.glow},uSunCol:{value:this.sunCol},uCloudLit:{value:this.cloudLit},uCloudShade:{value:this.cloudShade},uSunVis:{value:1},uMoonVis:{value:0},uStars:{value:0},uCover:{value:.3},uTime:{value:0},uFlash:{value:0},uEnvPass:{value:0},uWind:{value:new R(.0035,.0012)}}}),this.dome=new W(new Xo(4e3,48,24),this.domeMat),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.scene.add(this.dome),this.mountMat=new ss({vertexShader:bg,fragmentShader:xg,uniforms:{uSunDir:{value:this.state.sunDir},uSunLight:{value:this.sunLight},uHorizon:{value:this.state.horizon},uZenith:{value:this.state.zenith},uFog:{value:this.fogCol},uFlash:{value:0}}});for(let[e,t,n,r,i]of[[3200,520,40,.72,3],[2100,300,10,.52,7],[1150,150,-20,.3,11]]){let a=new W(Cg(e,t,n,r,i,new H(.11,.13,.11)),this.mountMat);a.frustumCulled=!1,this.scene.add(a)}this.cubeRT=new Gc(128,{type:he,generateMipmaps:!1}),this.cubeCam=new Js(5,9e3,this.cubeRT),this.scene.add(this.cubeCam),this.world.environment=this.cubeRT.texture}update(e,t,n,r,i,a){let o=this.state,s=(e-.5)*Math.PI*2,c=(e,t,n)=>{let r=-Math.cos(t)*Math.sin(e),i=Math.sin(hg)*Math.sin(t)+Math.cos(hg)*Math.cos(t)*Math.cos(e),a=Math.cos(hg)*Math.sin(t)-Math.sin(hg)*Math.cos(t)*Math.cos(e);return n.set(r,i,-a).normalize()};c(s,gg,o.sunDir),c(s+Math.PI*.94,-4*Math.PI/180,o.moonDir),o.elev=Math.asin(dn.clamp(o.sunDir.y,-1,1))*180/Math.PI,o.daylight=dn.smoothstep(o.elev,-6,8);let l=0;for(;l<_g.length-2&&o.elev>_g[l+1].e;)l++;let u=_g[l],d=_g[l+1],f=dn.clamp((o.elev-u.e)/(d.e-u.e),0,1);Sg(u.zenith,d.zenith,f,o.zenith),Sg(u.horizon,d.horizon,f,o.horizon),Sg(u.glow,d.glow,f,o.glow),Sg(u.cloudLit,d.cloudLit,f,this.cloudLit),Sg(u.cloudShade,d.cloudShade,f,this.cloudShade);let p=u.stars+(d.stars-u.stars)*f;o.exposure=u.exposure+(d.exposure-u.exposure)*f;let m=t===2?1:t===1?.86:.32;this.cover+=(m-this.cover)*Math.min(1,n*.25);let h=dn.smoothstep(this.cover,.4,1),g=(e,t,n)=>{let r=e.r*.2126+e.g*.7152+e.b*.0722;e.lerp(this.tmpC.setRGB(r,r*1.02,r*1.08),t).multiplyScalar(n)},_=1-h*(t===2?.62:.42);g(o.zenith,h*.85,_),g(o.horizon,h*.75,_),g(o.glow,h*.8,_*.8),g(this.cloudLit,h*.6,_*(1-h*.3)),g(this.cloudShade,h*.4,_*.9);let v=t===2?1:t===1?.8:0;this.wet+=(v-this.wet)*Math.min(1,n*(v>this.wet?.05:.012)),this.puddles+=(+(t>0)-this.puddles)*Math.min(1,n*(t>0?.02:.006)),this.ground.setRGB(.06,.055,.042).multiplyScalar(.25+o.daylight*.9).lerp(o.horizon,.12);let y=dn.smoothstep(o.elev,-1.5,9)*(1-h*(t===2?.88:.68)),b=(1-dn.smoothstep(o.elev,-9,-2))*dn.smoothstep(o.moonDir.y,.02,.3)*(1-h*.75),x=dn.smoothstep(o.elev,1,28);this.sunCol.setRGB(1,.42+x*.52,.2+x*.68);let S=y>=b,C=S?o.sunDir:o.moonDir;if(this.sun.position.copy(C),S?(this.sun.color.copy(this.sunCol),this.sun.intensity=4.8*y):(this.sun.color.setRGB(.55,.66,1),this.sun.intensity=.55*b),this.sunLight.copy(this.sun.color).multiplyScalar(this.sun.intensity*.35),xf(df.sunDir,C.x,C.y,C.z),this.flash>0){this.flash=Math.max(0,this.flash-n*3.2);let e=this.flash*this.flash;e>this.sun.intensity*.3&&(this.sun.position.copy(this.flashDir),this.sun.color.setRGB(.8,.86,1),this.sun.intensity=Math.max(this.sun.intensity,4.5*e))}this.hemi.color.copy(o.zenith).multiplyScalar(1.4).lerp(this.tmpC2.setRGB(.32,.38,.55),1-o.daylight).multiplyScalar(1),this.hemi.groundColor.copy(this.ground).multiplyScalar(1.6),this.hemi.intensity=.18+(1-o.daylight)*.62+this.flash*1.2,this.world.environmentIntensity=.42+h*.35+(1-o.daylight)*.5;let w=Math.max(0,1-Math.abs(e-.235)/.045)*(t===0?1:.5),T=(8e-4+w*.006+h*(t===2?.013:.0045)+(1-o.daylight)*.0012)*this.fogBoost;df.params[0]=T,df.params[1]=.055+w*.09,df.params[2]=0,df.wet[0]=this.wet,df.wet[1]=this.puddles,df.wet[2]=r,df.wet[3]=t===2?1:t===1?.6:0,df.wind[0]=.83,df.wind[1]=.55,df.wind[2]=.35+h*.45+(t===2?.6:0),df.wind[3]=r,this.fogCol.copy(o.horizon).lerp(o.zenith,.18);let E=this.world.fog;E&&(E.color.copy(this.fogCol),E.near=t===2?90:240,E.far=t===2?320:t===1?650:1150),this.tmpC.copy(this.fogCol).lerp(o.glow,.65),xf(df.sunCol,this.tmpC.r,this.tmpC.g,this.tmpC.b);let D=this.domeMat.uniforms;D.uSunVis.value=dn.smoothstep(o.sunDir.y,-.06,.02),D.uMoonVis.value=dn.smoothstep(o.moonDir.y,-.03,.05)*(1-o.daylight*.85),D.uStars.value=p*(1-h),D.uCover.value=this.cover,D.uTime.value=r,D.uFlash.value=this.flash*this.flash,this.mountMat.uniforms.uFlash.value=this.flash*this.flash*.6,this.placeShadow(i,a),this.envT-=n,this.envT<=0&&(Math.abs(o.elev-this.lastEnvElev)>.6||t!==this.lastEnvWeather)&&(this.envT=.8,this.lastEnvElev=o.elev,this.lastEnvWeather=t,this.captureEnv())}lightning(){this.flash=1,this.flashDir.set(Math.random()-.5,1,Math.random()-.5).normalize(),this.envT=0,this.lastEnvElev=999}get flashAmount(){return this.flash*this.flash}snapM=new V;snapInv=new V;snapV=new z;placeShadow(e,t){let n=this.sun.shadow.camera.right,r=this.sun.shadow.mapSize.x||1024,i=n*2/r,a=this.sun.position.clone().normalize();this.snapM.lookAt(a,new z(0,0,0),new z(0,1,0)),this.snapInv.copy(this.snapM).invert(),this.snapV.set(e,0,t).applyMatrix4(this.snapInv),this.snapV.x=Math.round(this.snapV.x/i)*i,this.snapV.y=Math.round(this.snapV.y/i)*i,this.snapV.applyMatrix4(this.snapM),this.sun.target.position.copy(this.snapV),this.sun.position.copy(this.snapV).addScaledVector(a,90),this.sun.target.updateMatrixWorld()}captureEnv(){let e=this.domeMat.uniforms;e.uEnvPass.value=1;let t=this.dome.position.clone();this.dome.position.set(0,0,0),this.cubeCam.position.set(0,2,0),this.cubeCam.update(this.renderer,this.scene),this.cubeRT.texture.needsPMREMUpdate=!0,this.dome.position.copy(t),e.uEnvPass.value=0}render(e){this.camera.fov=e.fov,this.camera.aspect=e.aspect,this.camera.updateProjectionMatrix(),this.camera.position.copy(e.position),this.camera.quaternion.copy(e.quaternion),this.camera.updateMatrixWorld(),this.dome.position.copy(e.position),this.renderer.render(this.scene,this.camera)}dispose(){this.cubeRT.dispose(),this.domeMat.dispose(),this.mountMat.dispose(),this.dome.geometry.dispose(),this.scene.traverse(e=>{let t=e;t.isMesh&&t.geometry.dispose()})}},Tg={smoke0:0,smoke1:1,smoke2:2,smoke3:3,flame0:4,flame1:5,flame2:6,flame3:7,glow:8,streak:9,drop:10,splat:11,dust:12,chunk:13,star:14,ring:15};function Eg(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=e=>[e%4*256,Math.floor(e/4)*256],r=(()=>{let e=1234567;return()=>(e=e*16807%2147483647,e/2147483647)})();for(let e=0;e<4;e++){let[i,a]=n(e);for(let e=0;e<26;e++){let e=r()*Math.PI*2,n=r()*256*.22,o=i+128+Math.cos(e)*n,s=a+128+Math.sin(e)*n,c=256*(.12+r()*.2),l=t.createRadialGradient(o,s,0,o,s,c);l.addColorStop(0,`rgba(255,255,255,${.16+r()*.12})`),l.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=l,t.fillRect(i,a,256,256)}}for(let e=0;e<4;e++){let[i,a]=n(4+e);t.save(),t.beginPath(),t.rect(i,a,256,256),t.clip();for(let e=0;e<14;e++){let e=i+128+(r()-.5)*256*.25,n=a+256*(.55+r()*.2),o=t.createRadialGradient(e,n,0,e,n-25.6,256*(.18+r()*.12));o.addColorStop(0,`rgba(255,255,255,0.5)`),o.addColorStop(.5,`rgba(255,255,255,0.2)`),o.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=o,t.beginPath(),t.ellipse(e,n-30.72,30.72,256*(.28+r()*.12),(r()-.5)*.4,0,Math.PI*2),t.fill()}t.restore()}let i=(e,r,i=1,a=1)=>{let[o,s]=n(e);t.save(),t.translate(o+128,s+128),t.scale(i,a);let c=t.createRadialGradient(0,0,0,0,0,128);for(let[e,t]of r)c.addColorStop(e,t);t.fillStyle=c,t.fillRect(-128,-128,256,256),t.restore()};i(Tg.glow,[[0,`rgba(255,255,255,1)`],[.25,`rgba(255,255,255,0.55)`],[1,`rgba(255,255,255,0)`]]),i(Tg.streak,[[0,`rgba(255,255,255,1)`],[.5,`rgba(255,255,255,0.4)`],[1,`rgba(255,255,255,0)`]],.14,1),i(Tg.drop,[[0,`rgba(255,255,255,1)`],[.55,`rgba(255,255,255,0.9)`],[.75,`rgba(255,255,255,0.2)`],[1,`rgba(255,255,255,0)`]]);{let[e,i]=n(Tg.splat);t.fillStyle=`rgba(255,255,255,0.95)`,t.beginPath(),t.arc(e+128,i+128,51.2,0,Math.PI*2),t.fill();for(let n=0;n<22;n++){let n=r()*Math.PI*2,a=256*(.12+r()*.3);t.globalAlpha=.5+r()*.5,t.beginPath(),t.arc(e+128+Math.cos(n)*a,i+128+Math.sin(n)*a,256*(.015+r()*.06),0,Math.PI*2),t.fill()}t.globalAlpha=1}i(Tg.dust,[[0,`rgba(255,255,255,0.5)`],[.6,`rgba(255,255,255,0.18)`],[1,`rgba(255,255,255,0)`]]);{let[e,i]=n(Tg.chunk);t.fillStyle=`#fff`,t.beginPath();for(let n=0;n<7;n++){let a=n/7*Math.PI*2,o=256*(.22+r()*.18),s=e+128+Math.cos(a)*o,c=i+128+Math.sin(a)*o;n===0?t.moveTo(s,c):t.lineTo(s,c)}t.closePath(),t.fill()}{let[e,a]=n(Tg.star);t.save(),t.translate(e+128,a+128);for(let e=0;e<6;e++){t.rotate(Math.PI/3+(r()-.5)*.3);let e=t.createLinearGradient(0,0,128,0);e.addColorStop(0,`rgba(255,255,255,1)`),e.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=e,t.beginPath(),t.moveTo(0,-10.24),t.lineTo(256*(.3+r()*.2),0),t.lineTo(0,10.24),t.fill()}t.restore(),i(Tg.star,[[0,`rgba(255,255,255,0.9)`],[.3,`rgba(255,255,255,0.15)`],[1,`rgba(255,255,255,0)`]])}{let[e,r]=n(Tg.ring);t.strokeStyle=`rgba(255,255,255,0.9)`,t.lineWidth=12.8,t.beginPath(),t.arc(e+128,r+128,97.28,0,Math.PI*2),t.stroke()}let a=new _a(e);return a.colorSpace=``,a.generateMipmaps=!0,a.minFilter=se,a}var Dg=`
attribute vec3 iPos;
attribute vec4 iColor;
attribute vec4 iParams;
attribute vec3 iVel;
varying vec2 vUv;
varying vec4 vColor;
#include <fog_pars_vertex>
void main() {
  float size = iParams.x;
  float rot = iParams.y;
  float frame = iParams.z;
  float stretch = iParams.w;
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 camFwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  vec3 corner;
  if (stretch > 0.0) {
    vec3 v = iVel - camFwd * dot(iVel, camFwd);
    float vl = length(v);
    vec3 ax = vl > 1e-4 ? v / vl : camUp;
    vec3 side = normalize(cross(ax, camFwd));
    corner = ax * position.y * size * (1.0 + stretch * vl) + side * position.x * size;
  } else {
    float c = cos(rot);
    float s = sin(rot);
    vec2 p = vec2(c * position.x - s * position.y, s * position.x + c * position.y) * size;
    corner = camRight * p.x + camUp * p.y;
  }
  vec3 wp = iPos + corner;
  vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  float fx = mod(frame, 4.0);
  float fy = floor(frame / 4.0);
  vUv = (vec2(fx, 3.0 - fy) + (position.xy + 0.5)) / 4.0;
  // Fade particles that get right up against the camera.
  float near = smoothstep(0.25, 1.6, -mvPosition.z);
  vColor = vec4(iColor.rgb, iColor.a * near);
  #include <fog_vertex>
}
`,Og=`
uniform sampler2D tAtlas;
uniform vec3 uLight;
varying vec2 vUv;
varying vec4 vColor;
#include <fog_pars_fragment>
void main() {
  vec4 t = texture2D(tAtlas, vUv);
  #ifdef KD_ADDITIVE
    vec3 c = vColor.rgb * t.a * vColor.a;
    gl_FragColor = vec4(c, 1.0);
  #else
    float a = t.a * vColor.a;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor.rgb * uLight, a);
  #endif
  #include <fog_fragment>
}
`;function kg(e){return{n:0,max:e,px:new Float32Array(e),py:new Float32Array(e),pz:new Float32Array(e),vx:new Float32Array(e),vy:new Float32Array(e),vz:new Float32Array(e),life:new Float32Array(e),maxLife:new Float32Array(e),s0:new Float32Array(e),s1:new Float32Array(e),rot:new Float32Array(e),rv:new Float32Array(e),c0:new Float32Array(e*4),c1:new Float32Array(e*4),frame:new Uint8Array(e),grav:new Float32Array(e),drag:new Float32Array(e),stretch:new Float32Array(e),ground:new Uint8Array(e)}}var Ag=class{ground;group=new cr;emitters=[];add;alpha;addB;alphaB;atlas;light=new H(1,1,1);order;dist;decals;decalT;decalLife;decalNext=0;decalMat;dummy=new sr;rnd=Math.random;constructor(e){this.ground=e,this.atlas=Eg(),this.add=kg(1600),this.alpha=kg(1800),this.addB=this.batch(this.add.max,!0),this.alphaB=this.batch(this.alpha.max,!1),this.order=new Uint16Array(this.alpha.max),this.dist=new Float32Array(this.alpha.max);let t=new Jo(1,1);t.rotateX(-Math.PI/2);let n=this.atlas.clone();n.repeat.set(.25,.25),n.offset.set(3/4,.25),n.needsUpdate=!0,this.decalMat=new ls({color:16777215,map:n,transparent:!0,depthWrite:!1,roughness:.25,metalness:0,polygonOffset:!0,polygonOffsetFactor:-4,vertexColors:!1}),this.decals=new sa(t,this.decalMat,96),this.decals.count=96,this.decals.frustumCulled=!1,this.decals.renderOrder=1,this.decalT=new Float32Array(96),this.decalLife=new Float32Array(96);let r=new V().makeScale(0,0,0);for(let e=0;e<96;e++)this.decals.setMatrixAt(e,r),this.decals.setColorAt(e,new H(4851718));this.group.add(this.decals,this.alphaB.mesh,this.addB.mesh)}batch(e,t){let n=new Gs;n.setAttribute(`position`,new U([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(e*3),i=new Float32Array(e*4),a=new Float32Array(e*4),o=new Float32Array(e*3),s=(e,t)=>{let n=new $i(e,t);return n.setUsage(wt),n};n.setAttribute(`iPos`,s(r,3)),n.setAttribute(`iColor`,s(i,4)),n.setAttribute(`iParams`,s(a,4)),n.setAttribute(`iVel`,s(o,3)),n.instanceCount=0;let c=new W(n,new ss({vertexShader:Dg,fragmentShader:Og,uniforms:{...bf(),tAtlas:{value:this.atlas},uLight:{value:this.light}},transparent:!0,depthWrite:!1,blending:t?2:1,fog:!0,defines:t?{KD_ADDITIVE:``}:{}}));return c.frustumCulled=!1,c.renderOrder=t?4:3,{mesh:c,geo:n,pos:r,col:i,par:a,vel:o,max:e}}setLight(e,t,n){this.light.setRGB(e,t,n)}spawn(e,t){let n=t?this.add:this.alpha,r;r=n.n<n.max?n.n++:Math.floor(this.rnd()*n.max),n.px[r]=e.x,n.py[r]=e.y,n.pz[r]=e.z,n.vx[r]=e.vx??0,n.vy[r]=e.vy??0,n.vz[r]=e.vz??0,n.life[r]=0,n.maxLife[r]=e.life,n.s0[r]=e.size,n.s1[r]=e.size1??e.size,n.rot[r]=e.rot??this.rnd()*Math.PI*2,n.rv[r]=e.spin??0;let i=e.color1??e.color;for(let t=0;t<4;t++)n.c0[r*4+t]=e.color[t],n.c1[r*4+t]=i[t];n.frame[r]=e.frame,n.grav[r]=e.gravity??0,n.drag[r]=e.drag??0,n.stretch[r]=e.stretch??0,n.ground[r]=+!!e.ground}muzzle(e,t,n,r,i,a,o){let s=this.rnd;this.spawn({x:e,y:t,z:n,life:.06,size:.32*o,size1:.5*o,color:[9,6.5,3.2,1],color1:[4,2,.6,0],frame:Tg.star},!0),this.spawn({x:e+r*.1,y:t+i*.1,z:n+a*.1,life:.08,size:.5*o,size1:.2,color:[5,3,1.2,.7],color1:[2,.8,.2,0],frame:Tg.glow},!0);for(let c=0;c<4+o*3;c++){let o=10+s()*16;this.spawn({x:e,y:t,z:n,vx:(r+(s()-.5)*.35)*o,vy:(i+(s()-.5)*.35)*o,vz:(a+(s()-.5)*.35)*o,life:.08+s()*.1,size:.025,color:[8,5,2,1],color1:[4,1.2,.2,0],frame:Tg.streak,stretch:.06,drag:2},!0)}for(let c=0;c<2+o;c++)this.spawn({x:e+r*.2,y:t+i*.2,z:n+a*.2,vx:r*(1+s())+(s()-.5)*.4,vy:.35+s()*.3,vz:a*(1+s())+(s()-.5)*.4,life:.9+s()*.8,size:.12*o,size1:.7*o,color:[.72,.7,.68,.3],color1:[.6,.6,.6,0],frame:Tg.smoke0+Math.floor(s()*4),drag:2.2,spin:(s()-.5)*1.5},!1)}tracer(e,t,n,r,i,a){let o=r-e,s=i-t,c=a-n,l=Math.max(.1,Math.hypot(o,s,c));this.spawn({x:e+o/l*1.2,y:t+s/l*1.2,z:n+c/l*1.2,vx:o/l*260,vy:s/l*260,vz:c/l*260,life:Math.min(.5,l/260),size:.03,color:[7,5.5,3,.9],color1:[5,3,1.2,.6],frame:Tg.streak,stretch:.012},!0)}blood(e,t,n,r,i,a){let o=this.rnd;this.spawn({x:e,y:t,z:n,vx:r*.6,vy:.2,vz:i*.6,life:.45,size:.18,size1:.55*a,color:[.32,.02,.015,.55],color1:[.2,.01,.01,0],frame:Tg.smoke1,drag:3},!1);let s=Math.round(6+a*10);for(let a=0;a<s;a++){let a=1.5+o()*4.5;this.spawn({x:e,y:t,z:n,vx:(r+(o()-.5)*1.2)*a,vy:(.4+o()*.9)*a*.6,vz:(i+(o()-.5)*1.2)*a,life:.5+o()*.5,size:.035+o()*.04,color:[.42,.02,.02,1],color1:[.3,.01,.01,.8],frame:Tg.drop,gravity:14,stretch:.05,ground:!0},!1)}o()<.35*a&&this.decal(e+r*(.4+o()*.8),n+i*(.4+o()*.8),.5+o()*.7*a,3802629,40)}dust(e,t,n,r=[.55,.5,.42]){let i=this.rnd,a=this.ground(e,t);for(let o=0;o<Math.round(2+n*5);o++){let o=i()*Math.PI*2,s=.4+i()*1.4*n;this.spawn({x:e+Math.cos(o)*.15,y:a+.08,z:t+Math.sin(o)*.15,vx:Math.cos(o)*s,vy:.25+i()*.6,vz:Math.sin(o)*s,life:.9+i()*1.1,size:.2*n+.1,size1:.9*n+.4,color:[r[0],r[1],r[2],.35],color1:[r[0],r[1],r[2],0],frame:Tg.dust,drag:2.5,spin:i()-.5},!1)}}impact(e,t,n,r,i,a,o){let s=this.rnd;this.spawn({x:e,y:t,z:n,vx:r*.6,vy:i*.6+.2,vz:a*.6,life:.7,size:.1,size1:.6,color:[.5,.47,.42,.45],color1:[.5,.47,.42,0],frame:Tg.dust,drag:3},!1);for(let o=0;o<5;o++){let o=2+s()*4;this.spawn({x:e,y:t,z:n,vx:(r+(s()-.5))*o,vy:(i+s()*.8)*o,vz:(a+(s()-.5))*o,life:.5+s()*.4,size:.03+s()*.03,color:[.25,.22,.2,1],frame:Tg.chunk,gravity:14,spin:(s()-.5)*20,ground:!0},!1)}if(o||s()<.3)for(let o=0;o<6;o++){let o=3+s()*6;this.spawn({x:e,y:t,z:n,vx:(r+(s()-.5)*1.4)*o,vy:(i+s())*o,vz:(a+(s()-.5)*1.4)*o,life:.2+s()*.3,size:.02,color:[9,6,2.5,1],color1:[4,1.2,.2,0],frame:Tg.streak,stretch:.05,gravity:9},!0)}}splinters(e,t,n,r){let i=this.rnd,a=r?26:6;for(let o=0;o<a;o++){let a=(r?3:1.5)+i()*(r?6:3),o=i()*Math.PI*2;this.spawn({x:e+(i()-.5)*(r?2:.5),y:t+i()*(r?2:.6),z:n+(i()-.5)*(r?2:.5),vx:Math.cos(o)*a,vy:2+i()*a,vz:Math.sin(o)*a,life:.9+i()*.8,size:.05+i()*(r?.14:.07),color:[.36,.26,.16,1],frame:Tg.chunk,gravity:14,spin:(i()-.5)*16,ground:!0},!1)}for(let a=0;a<(r?14:2);a++)this.spawn({x:e+(i()-.5)*(r?3:.6),y:t+i()*(r?2:.5),z:n+(i()-.5)*(r?3:.6),vx:(i()-.5)*2,vy:.4+i(),vz:(i()-.5)*2,life:1.5+i()*2,size:r?.8:.3,size1:r?3.5:1,color:[.5,.46,.4,r?.5:.35],color1:[.5,.46,.4,0],frame:Tg.smoke0+Math.floor(i()*4),drag:1.5,spin:i()-.5},!1)}acid(e,t,n,r){let i=this.rnd;if(!r){this.spawn({x:e,y:t,z:n,vx:(i()-.5)*.3,vy:i()*.3,vz:(i()-.5)*.3,life:.35,size:.14,size1:.04,color:[.9,2.4,.3,.8],color1:[.3,1,.1,0],frame:Tg.glow},!0);return}for(let r=0;r<14;r++){let r=i()*Math.PI*2,a=1+i()*3;this.spawn({x:e,y:t+.1,z:n,vx:Math.cos(r)*a,vy:1+i()*3,vz:Math.sin(r)*a,life:.5+i()*.4,size:.05,color:[.5,1.4,.2,1],color1:[.3,.8,.1,0],frame:Tg.drop,gravity:12,ground:!0},!0)}this.spawn({x:e,y:t+.3,z:n,vy:.5,life:1.4,size:.4,size1:1.6,color:[.4,.6,.25,.4],color1:[.4,.5,.3,0],frame:Tg.smoke2,drag:1},!1),this.decal(e,n,1.1,3824144,12)}decal(e,t,n,r,i){let a=this.decalNext;this.decalNext=(this.decalNext+1)%this.decalT.length;let o=this.ground(e,t)+.035;this.dummy.position.set(e,o,t),this.dummy.rotation.set(0,this.rnd()*Math.PI*2,0),this.dummy.scale.set(n,1,n),this.dummy.updateMatrix(),this.decals.setMatrixAt(a,this.dummy.matrix),this.decals.setColorAt(a,new H(r)),this.decals.instanceMatrix.needsUpdate=!0,this.decals.instanceColor&&(this.decals.instanceColor.needsUpdate=!0),this.decalT[a]=i,this.decalLife[a]=i}addEmitter(e,t,n,r=1){let i={kind:e,pos:t.clone(),rate:n,scale:r,acc:0,on:!0};return this.emitters.push(i),i}removeEmitter(e){let t=this.emitters.indexOf(e);t>=0&&this.emitters.splice(t,1)}emit(e,t,n,r){let i=this.rnd;e.acc+=t*e.rate;let a=e.pos,o=e.scale;for(;e.acc>=1;)if(--e.acc,e.kind===`fire`){let e=i()*Math.PI*2,t=i()*.28*o,s=3+i()*2;this.spawn({x:a.x+Math.cos(e)*t,y:a.y+.05,z:a.z+Math.sin(e)*t,vx:(i()-.5)*.3+n*.25,vy:1+i()*1.2*o,vz:(i()-.5)*.3+r*.25,life:.45+i()*.45,size:(.32+i()*.3)*o,size1:.08*o,color:[s*1.3,s*.75,s*.25,.95],color1:[1.6,.35,.06,0],frame:Tg.flame0+Math.floor(i()*4),drag:.6,rot:(i()-.5)*.4,spin:(i()-.5)*.8},!0),i()<.25&&this.spawn({x:a.x+(i()-.5)*.3*o,y:a.y+.3,z:a.z+(i()-.5)*.3*o,vx:(i()-.5)*.8+n*.5,vy:1.5+i()*2.5,vz:(i()-.5)*.8+r*.5,life:1.2+i()*1.6,size:.025,color:[8,3.5,.8,1],color1:[3,.6,.1,0],frame:Tg.glow,drag:.3,gravity:-.3},!0),i()<.16&&this.spawn({x:a.x,y:a.y+.8*o,z:a.z,vx:n*.8+(i()-.5)*.3,vy:.9+i()*.6,vz:r*.8+(i()-.5)*.3,life:4+i()*3,size:.35*o,size1:2.6*o,color:[.22,.2,.19,.45],color1:[.4,.4,.4,0],frame:Tg.smoke0+Math.floor(i()*4),drag:.25,spin:(i()-.5)*.5},!1)}else e.kind===`smoke`||e.kind===`chimney`?this.spawn({x:a.x+(i()-.5)*.2,y:a.y,z:a.z+(i()-.5)*.2,vx:n*.9,vy:.7+i()*.5,vz:r*.9,life:4+i()*3,size:.25*o,size1:2.2*o,color:e.kind===`chimney`?[.55,.53,.5,.35]:[.3,.29,.28,.4],color1:[.5,.5,.5,0],frame:Tg.smoke0+Math.floor(i()*4),drag:.3,spin:(i()-.5)*.4},!1):this.spawn({x:a.x,y:a.y,z:a.z,vx:n*.5+(i()-.5)*.3,vy:.4+i()*.3,vz:r*.5+(i()-.5)*.3,life:1.6+i(),size:.12*o,size1:.9*o,color:[.25,.24,.24,.35],color1:[.4,.4,.4,0],frame:Tg.smoke1,drag:.8},!1)}fireflies(e,t,n){let r=this.rnd;if(r()>n)return;let i=r()*Math.PI*2,a=4+r()*22,o=e+Math.cos(i)*a,s=t+Math.sin(i)*a;this.spawn({x:o,y:this.ground(o,s)+.4+r()*1.4,z:s,vx:(r()-.5)*.4,vy:(r()-.5)*.2,vz:(r()-.5)*.4,life:2+r()*3,size:.05,color:[2.2,3.2,.6,0],color1:[2.2,3.2,.6,0],frame:Tg.glow,drag:.2},!0)}update(e,t,n,r,i){for(let t of this.emitters)t.on&&i(t.pos)&&this.emit(t,e,n,r);this.sim(this.add,e,n,r,!0),this.sim(this.alpha,e,n,r,!1),this.upload(this.add,this.addB,t,!1),this.upload(this.alpha,this.alphaB,t,!0);for(let t=0;t<this.decalT.length;t++)this.decalT[t]<=0||(this.decalT[t]-=e,this.decalT[t]<=0&&(this.decals.setMatrixAt(t,new V().makeScale(0,0,0)),this.decals.instanceMatrix.needsUpdate=!0))}sim(e,t,n,r,i){let a=0;for(;a<e.n;){if(e.life[a]+=t,e.life[a]>=e.maxLife[a]){this.kill(e,a);continue}let o=Math.exp(-e.drag[a]*t);if(e.vx[a]=e.vx[a]*o+n*(1-o)*.6,e.vz[a]=e.vz[a]*o+r*(1-o)*.6,e.vy[a]=e.vy[a]*o-e.grav[a]*t,e.px[a]+=e.vx[a]*t,e.py[a]+=e.vy[a]*t,e.pz[a]+=e.vz[a]*t,e.rot[a]+=e.rv[a]*t,e.ground[a]){let t=this.ground(e.px[a],e.pz[a])+.02;e.py[a]<t&&(e.py[a]=t,e.vy[a]=0,e.vx[a]*=.3,e.vz[a]*=.3,e.rv[a]=0,!i&&e.frame[a]===Tg.drop&&(e.stretch[a]=0))}a++}}kill(e,t){let n=--e.n;if(t!==n){e.px[t]=e.px[n],e.py[t]=e.py[n],e.pz[t]=e.pz[n],e.vx[t]=e.vx[n],e.vy[t]=e.vy[n],e.vz[t]=e.vz[n],e.life[t]=e.life[n],e.maxLife[t]=e.maxLife[n],e.s0[t]=e.s0[n],e.s1[t]=e.s1[n],e.rot[t]=e.rot[n],e.rv[t]=e.rv[n];for(let r=0;r<4;r++)e.c0[t*4+r]=e.c0[n*4+r],e.c1[t*4+r]=e.c1[n*4+r];e.frame[t]=e.frame[n],e.grav[t]=e.grav[n],e.drag[t]=e.drag[n],e.stretch[t]=e.stretch[n],e.ground[t]=e.ground[n]}}upload(e,t,n,r){let i=e.n,a=null;if(r&&i>1){let t=n.position.x,r=n.position.y,o=n.position.z;for(let n=0;n<i;n++)this.order[n]=n,this.dist[n]=(e.px[n]-t)**2+(e.py[n]-r)**2+(e.pz[n]-o)**2;let s=this.order.subarray(0,i);s.sort((e,t)=>this.dist[t]-this.dist[e]),a=s}for(let n=0;n<i;n++){let r=a?a[n]:n,i=e.life[r]/e.maxLife[r];t.pos[n*3]=e.px[r],t.pos[n*3+1]=e.py[r],t.pos[n*3+2]=e.pz[r],t.vel[n*3]=e.vx[r],t.vel[n*3+1]=e.vy[r],t.vel[n*3+2]=e.vz[r];let o=Math.min(1,i*12);for(let a=0;a<4;a++){let s=e.c0[r*4+a]+(e.c1[r*4+a]-e.c0[r*4+a])*i;t.col[n*4+a]=a===3?s*o:s}t.par[n*4]=e.s0[r]+(e.s1[r]-e.s0[r])*Math.sqrt(i),t.par[n*4+1]=e.rot[r],t.par[n*4+2]=e.frame[r],t.par[n*4+3]=e.stretch[r]}t.geo.instanceCount=i;for(let e of[`iPos`,`iColor`,`iParams`,`iVel`]){let n=t.geo.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,i*n.itemSize),n.needsUpdate=!0}}clear(){this.add.n=0,this.alpha.n=0}dispose(){this.atlas.dispose(),this.addB.geo.dispose(),this.alphaB.geo.dispose(),this.addB.mesh.material.dispose(),this.alphaB.mesh.material.dispose(),this.decals.geometry.dispose(),this.decalMat.dispose()}},jg=class{n;cell;ox=0;oz=0;cost;extra;solid;heap;heapCost;heapN=0;gx=0;gz=0;constructor(e=170,t=1.25){this.cell=t,this.n=Math.ceil(e/t);let n=this.n*this.n;this.cost=new Float32Array(n),this.extra=new Float32Array(n),this.solid=new Uint8Array(n),this.heap=new Int32Array(n*4),this.heapCost=new Float32Array(n*4)}idx(e,t){return t*this.n+e}rasterize(e,t,n){let r=this.cell,i=Math.max(0,Math.floor((e.minx-t-this.ox)/r)),a=Math.min(this.n-1,Math.floor((e.maxx+t-this.ox)/r)),o=Math.max(0,Math.floor((e.minz-t-this.oz)/r)),s=Math.min(this.n-1,Math.floor((e.maxz+t-this.oz)/r));for(let e=o;e<=s;e++)for(let t=i;t<=a;t++)n(this.idx(t,e))}build(e,t,n,r){let i=this.n,a=i*this.cell/2;this.ox=e-a,this.oz=t-a,this.solid.fill(0),this.extra.fill(0);for(let e of n)e.maxy-e.miny<.5||e.maxx<this.ox||e.minx>this.ox+i*this.cell||e.maxz<this.oz||e.minz>this.oz+i*this.cell||this.rasterize(e,.3,e=>this.solid[e]=1);for(let e of r){if(e.passable){e.spikes&&this.rasterize(e.box,0,e=>this.extra[e]=Math.max(this.extra[e],2.5));continue}let t=6+e.hp/12;this.rasterize(e.box,.25,e=>this.extra[e]=Math.max(this.extra[e],t))}this.cost.fill(1/0),this.gx=Math.floor((e-this.ox)/this.cell),this.gz=Math.floor((t-this.oz)/this.cell);let o=this.idx(this.gx,this.gz);this.cost[o]=0,this.heapN=0,this.push(o,0);let s=Math.SQRT2;for(;this.heapN>0;){let[e,t]=this.pop();if(t>this.cost[e])continue;let n=e%i,r=e/i|0;for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++){if(!a&&!e)continue;let o=n+a,c=r+e;if(o<0||c<0||o>=i||c>=i)continue;let l=this.idx(o,c);if(this.solid[l]||a&&e&&(this.solid[this.idx(n+a,r)]||this.solid[this.idx(n,r+e)]))continue;let u=t+(a&&e?s:1)+this.extra[l];u<this.cost[l]&&(this.cost[l]=u,this.push(l,u))}}}push(e,t){let n=this.heapN++;for(this.heap[n]=e,this.heapCost[n]=t;n>0;){let e=n-1>>1;if(this.heapCost[e]<=this.heapCost[n])break;[this.heap[e],this.heap[n]]=[this.heap[n],this.heap[e]],[this.heapCost[e],this.heapCost[n]]=[this.heapCost[n],this.heapCost[e]],n=e}}pop(){let e=this.heap[0],t=this.heapCost[0],n=--this.heapN;this.heap[0]=this.heap[n],this.heapCost[0]=this.heapCost[n];let r=0;for(;;){let e=r*2+1,t=e+1,n=r;if(e<this.heapN&&this.heapCost[e]<this.heapCost[n]&&(n=e),t<this.heapN&&this.heapCost[t]<this.heapCost[n]&&(n=t),n===r)break;[this.heap[n],this.heap[r]]=[this.heap[r],this.heap[n]],[this.heapCost[n],this.heapCost[r]]=[this.heapCost[r],this.heapCost[n]],r=n}return[e,t]}dir(e,t,n){let r=this.n,i=Math.floor((e-this.ox)/this.cell),a=Math.floor((t-this.oz)/this.cell);if(i<1||a<1||i>=r-1||a>=r-1)return!1;let o=this.cost[this.idx(i,a)],s=0,c=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){if(!t&&!e)continue;let n=this.cost[this.idx(i+t,a+e)];n<o&&(o=n,s=t,c=e)}if(!isFinite(o)||s===0&&c===0)return!1;let l=Math.hypot(s,c);return n.x=s/l,n.z=c/l,!0}},Mg=`
uniform vec3 uCam;
uniform float uTime;
uniform float uAmount;
uniform vec4 uWindR;
varying float vAlpha;
${Rd}
${Wf}
#include <fog_pars_vertex>
void main() {
  float id = float(gl_InstanceID);
  vec3 r = kHash33(vec3(id * 0.137, id * 0.0731, id * 0.0193));
  // Only part of the pool falls in light rain.
  float keep = step(r.z * 0.999, uAmount);
  const vec3 BOX = vec3(36.0, 24.0, 36.0);
  float speed = 11.0 + r.x * 3.0;
  vec3 wind = vec3(uWindR.x, 0.0, uWindR.y) * uWindR.z * 4.0;
  vec3 vel = vec3(wind.x, -speed, wind.z);
  vec3 p = r * BOX;
  p.y = mod(p.y - uTime * speed, BOX.y);
  p.xz = mod(p.xz + wind.xz * uTime * 0.35 - uCam.xz, BOX.xz) - BOX.xz * 0.5 + uCam.xz;
  p.y += uCam.y - BOX.y * 0.35;
  float ground = terrainH(p.xz);
  float above = step(ground, p.y);
  vec3 dir = normalize(vel);
  vec3 camFwd = normalize(p - cameraPosition);
  vec3 side = normalize(cross(dir, camFwd));
  float len = 0.55 + r.y * 0.3;
  vec3 wp = p + dir * position.y * len + side * position.x * 0.02;
  vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  float dist = length(p - cameraPosition);
  vAlpha = keep * above * (1.0 - smoothstep(10.0, 18.0, dist)) * smoothstep(0.4, 1.5, dist) * (0.5 - position.y);
  #include <fog_vertex>
}
`,Ng=`
uniform vec3 uColor;
varying float vAlpha;
#include <fog_pars_fragment>
void main() {
  if (vAlpha < 0.01) discard;
  gl_FragColor = vec4(uColor, vAlpha * 0.55);
  #include <fog_fragment>
}
`,Pg=class{mesh;u;amount=0;constructor(e,t){let n=new Gs;n.setAttribute(`position`,new U([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]),n.instanceCount=t,this.u={...bf(),uCam:{value:new z},uTime:{value:0},uAmount:{value:0},uWindR:{value:df.wind},uColor:{value:new H(.6,.65,.72)},tHeight:{value:e.heightTex},uTerrBox:{value:e.box}};let r=new ss({vertexShader:Mg,fragmentShader:Ng,uniforms:this.u,transparent:!0,depthWrite:!1,fog:!0});this.mesh=new W(n,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1}update(e,t,n,r,i,a){let o=n===2?1:n===1?.55:0;if(this.amount+=(o-this.amount)*Math.min(1,e*.15),this.mesh.visible=this.amount>.01,!this.mesh.visible)return;this.u.uCam.value.copy(t.position),this.u.uTime.value=r,this.u.uAmount.value=this.amount;let s=.25+i*.6+a*2;this.u.uColor.value.setRGB(.62*s,.66*s,.74*s)}setCount(e){this.mesh.geometry.instanceCount=e}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};vf();var Fg=1/60,Ig=0,Lg=1.15,Rg=[`knife`,`pistol`,`shotgun`,`rifle`],zg=new R(0,.08),Bg=class{renderer;post;skySys;sun;hemi;scene=new _r;camera;input=new Pd;audio=new Md;world;texgen;terrain;lightPool=[];lightPoolT=0;pushV=new z;staticLootCount=0;canvas;acc=0;last=0;running=!1;disposed=!1;booted=!1;phase=`title`;pre=`playing`;rng;seed=1;difficulty=`survivor`;settings;player;px=2;py=0;pz=7;vy=0;bodyYaw=0;camYaw=0;camPitch=.32;grounded=!0;stamina=100;health=100;hunger=85;thirst=85;speed=0;bob=0;invuln=0;medCool=0;warnedHunger=!1;warnedThirst=!1;knockX=0;knockZ=0;vehicles=[];driving=null;driveYaw=0;driveSpd=0;weapon=`pistol`;mag={knife:0,pistol:12,shotgun:6,rifle:24};owned=[`knife`,`pistol`];cool=0;reloadT=0;recoil=0;ads=!1;lastWep=`pistol`;res={...v};zombies=[];survivors=[];builds=[];hearth=null;upgrades=new Set;power=0;nextId=1;nellId=-1;objIndex=0;stats={...g};radioMarked=!1;broadcastActive=!1;broadcastProgress=0;recruitTimer=0;ghost;ghostKind=null;buildId=null;buildYaw=0;buildValid=!1;buildReason=``;buildBlock=``;ghostX=0;ghostZ=0;homeRing;matOk=new wi({color:10276714,transparent:!0,opacity:.45,depthWrite:!1});matBad=new wi({color:14178108,transparent:!0,opacity:.45,depthWrite:!1});day=1;tod=.25;weather=0;raidActive=!1;raidQueue=[];raidSpawnT=0;raidWarn=``;raidBonus=1;broadcastPackT=60;lostThisNight=!1;toasts=[];toastExp=new Map;toastId=1;banner=``;bannerSub=``;bannerT=0;interact=null;eventId=``;lastEvent=``;eventAcc=95;hudAcc=0;simAcc=0;spawnAcc=3;hitT=0;killT=0;dmgDir=0;dmgT=0;deathReason=``;shake=0;flashT=0;titleT=0;time=0;camPos=new z;lookAt=new z;fwd=new z;right=new z;tmp=new z;tmp2=new z;ray=new lc;groundPlane=new da(new z(0,1,0),0);qbuf=[];col={x:0,z:0,hit:null,blocked:!1};muzLight;playerRig;pvx=0;pvz=0;sprinting=!1;kickT=0;meleeT=-1;aimHoldT=0;lastHitX=0;lastHitZ=0;animFrame=0;muzzleV=new z;groundFn=(e,t)=>this.terrain.heightAt(e,t);fireLight;spits=[];fx;worldEmitters=[];buildEmitters=new Map;stepDustT=0;walkVX=0;walkVZ=0;hitStop=0;photo=!1;photoYaw=0;photoPitch=.25;photoDist=4;photoSaveReq=!1;flow=new jg;rain;flowDirty=!0;flowT=0;flowV={x:0,z:0};recoilPitch=0;camCol=99;deathCamA=0;letterboxT=0;letterboxK=0;lightningT=8;captionT=0;captionText=``;perfT=0;threatK=0;constructor(e){this.canvas=e,this.settings=y.getState().settings,this.renderer=new kd({canvas:e,antialias:!1,powerPreference:`high-performance`,alpha:!1,stencil:!1,depth:!1}),this.renderer.outputColorSpace=vt,this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.camera=new zs(this.settings.fov,1,.15,1600),this.scene.add(this.camera),this.sun=new Ws(16773328,3),this.sun.castShadow=!0;let t=this.sun.shadow.camera;t.near=1,t.far=200,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=2.2,this.scene.add(this.sun,this.sun.target),this.hemi=new Ds(13162736,4866096,.4),this.scene.add(this.hemi),this.scene.fog=new gr(9085096,150,430),this.seed=Math.random()*1e9|0,this.rng=r(this.seed),this.skySys=new wg(this.renderer,this.sun,this.hemi,this.scene),this.post=new mg(this.renderer,this.settings.gfx)}async boot(e=()=>{}){let t=async()=>{if(await new Promise(e=>setTimeout(e,0)),this.disposed)throw Error(`boot cancelled`)};e(.04,`Mixing paint`);let n=this.settings.gfx.preset;nh(n===`low`?null:n===`medium`?1.5:n===`high`?1.15:1);let r=ah();await t(),this.texgen=new Gd(this.renderer,this.settings.gfx.texRes),$d(this.texgen),e(.28,`Raising the hills`),await t(),this.terrain=new Uf(this.texgen),this.terrain.mesh.castShadow=!1,this.scene.add(this.terrain.mesh),e(.48,`Building the valley`),await t(),this.world=xm(this.scene,this.seed,this.worldCtx());for(let e=0;e<4;e++){let e=new Vs(16761466,0,18,1.8);this.scene.add(e),this.lightPool.push(e)}this.staticLootCount=this.world.loots.length,e(.68,`Waking the dead`),await Promise.race([r,new Promise(e=>setTimeout(e,2e4))]),await t(),this.playerRig=new xh(`player`,{skin:12885124,top:6188618,bottom:4082274,hair:2760728,seed:7}),this.playerRig.setWeapon(`pistol`),this.player=this.playerRig.root,this.scene.add(this.player),this.muzLight=new Vs(16761994,0,9,2),this.scene.add(this.muzLight),this.fireLight=new Vs(16751168,9,26,1.6),this.fireLight.position.set(A.x,this.groundY(A.x,A.z)+1.3,A.z),this.fireLight.shadow.mapSize.set(512,512),this.fireLight.shadow.bias=-.002,this.fireLight.shadow.camera.near=.3,this.fireLight.shadow.camera.far=26,this.scene.add(this.fireLight),this.fx=new Ag(this.groundFn),this.scene.add(this.fx.group),this.rain=new Pg(this.terrain,8e3),this.scene.add(this.rain.mesh),this.spawnWorldEmitters();let i=new Xo(.13,10,8),a=new wi({color:new H(.7,1.6,.25),toneMapped:!1});for(let e=0;e<12;e++){let e=new W(i,a);e.visible=!1,this.scene.add(e),this.spits.push({mesh:e,vx:0,vy:0,vz:0,live:!1,dmg:0})}this.ghost=new cr,this.scene.add(this.ghost);let o=new Yo(45.6,46,96);o.rotateX(-Math.PI/2),this.homeRing=new W(o,new wi({color:13214570,transparent:!0,opacity:.55,depthWrite:!1})),this.homeRing.position.set(A.x,this.groundY(A.x,A.z)+.15,A.z),this.homeRing.visible=!1,this.scene.add(this.homeRing),this.makeVehicles(),this.setupBase(!0),this.audio.onCaption=(e,t)=>{this.settings.captions&&(this.captionText=`${t<-.2?`◀  `:``}${e}${t>.2?`  ▶`:``}`,this.captionT=2.6)},this.input.attach(this.canvas),this.applySettings(this.settings),this.fit(),window.addEventListener(`resize`,this.onResize);for(let e of Object.keys(s)){let t=Th(e);this.scene.add(t.group),this.zombies.push(t)}e(.84,`Compiling shaders`),await t();try{this.renderer.setRenderTarget(this.post.sceneTarget),this.renderer.extensions.has(`KHR_parallel_shader_compile`)?(await this.renderer.compileAsync(this.scene,this.camera),await this.renderer.compileAsync(this.skySys.scene,this.skySys.camera)):(this.renderer.compile(this.scene,this.camera),this.renderer.compile(this.skySys.scene,this.skySys.camera)),this.renderer.setRenderTarget(null),this.post.compile()}catch{this.renderer.setRenderTarget(null)}e(1,`Ready`),this.booted=!0,window.__controlsTest={getYaw:()=>this.driving?this.driveYaw:this.bodyYaw,getSpeed:()=>this.speed,getPitch:()=>this.camPitch,getPosition:()=>({x:this.px,y:this.py,z:this.pz}),setKeys:e=>this.input.setKeys(e),step:e=>{let t=Math.round(e/Fg);for(let e=0;e<t;e++)this.fixed(Fg),this.input.clearEdges();this.visuals(e),this.syncHud()},cmd:e=>w.push(e),debug:()=>({eventId:this.eventId,kills:this.stats.kills,target:this.aimTarget()?.kind??null,phase:this.phase,day:this.day,tod:this.tod,health:this.health,hearth:this.hearth?.hp,zombies:this.liveCount(),raiders:this.liveCount(!0),queue:this.raidQueue.length,builds:this.builds.length,survivors:this.survivors.map(e=>`${e.name}:${e.job}:${Math.round(e.hp)}${e.away?`:away`:``}`),res:{...this.res},driving:!!this.driving,objIndex:this.objIndex,weapon:this.weapon,mag:this.mag[this.weapon],player:[Math.round(this.px),Math.round(this.pz)],zpos:this.zombies.filter(e=>e.alive).map(e=>`${e.kind[0]}${e.raid?`R`:``}@${Math.round(e.x)},${Math.round(e.z)}`),spos:this.survivors.map(e=>`${e.name}@${Math.round(e.x)},${Math.round(e.z)}`)})}}start(){if(this.running)return;this.running=!0,this.last=performance.now(),this.renderer.setAnimationLoop(this.frame);let e=T();S({phase:`title`,coarse:this.input.coarse,hasSave:!!e,saveDay:e?.day??0,seed:this.seed})}dispose(){if(this.disposed=!0,this.running=!1,this.renderer.setAnimationLoop(null),window.removeEventListener(`resize`,this.onResize),this.input.dispose(),this.audio.dispose(),!this.booted){this.post.dispose(),this.skySys.dispose(),this.renderer.dispose();return}this.world.dispose(),this.fx.dispose(),this.rain.dispose(),this.terrain.dispose(),this.texgen.dispose(),this.post.dispose(),this.skySys.dispose(),this.renderer.dispose(),delete window.__controlsTest}onResize=()=>this.fit();fit(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.post?.setSize()}applySettings(e){let t=e.gfx;this.settings=e,sh({low:0,medium:8,high:12,ultra:18,cinematic:24}[t.preset]??12),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.pixelCap));let n=t.shadows;if(this.renderer.shadowMap.enabled=n>0||t.fireShadows,this.sun.castShadow=n>0,n>0){let e=p[n],t=f[n];this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.sun.shadow.mapSize.set(e,e));let r=this.sun.shadow.camera;r.left=r.bottom=-t,r.right=r.top=t,r.updateProjectionMatrix(),this.sun.shadow.radius=n>=3?2.6:2}this.fireLight.castShadow=t.fireShadows,this.rain?.setCount([2500,4500,7e3,9e3][t.foliage]??6e3),this.world?.foliage.setGrass(t.foliage),this.camera.fov=e.fov,this.camera.updateProjectionMatrix(),this.audio.setVolume(e.volume,e.musicVolume),this.fit(),this.post.configure(t)}frame=e=>{if(this.disposed)return;let t=Math.max(0,Math.min((e-this.last)/1e3,.1));for(this.last=e,this.hitStop>0&&(this.hitStop-=t,t*=.12),this.acc+=t;this.acc>=Fg;)this.fixed(Fg),this.input.clearEdges(),this.acc-=Fg;this.visuals(this.photo?0:t),this.post.render(this.scene,this.camera,this.skySys,t,this.time),this.photoSaveReq&&(this.photoSaveReq=!1,this.savePhoto()),this.syncHud(),this.input.endFrame(t)};isActive(){return this.phase===`playing`||this.phase===`build`}setPhase(e){e!==this.phase&&(this.phase===`build`&&this.leaveBuild(),this.phase=e,e===`playing`?this.input.requestLock():this.input.exitLock(),e!==`playing`&&(this.ads=!1))}openPanel(e){this.isActive()&&(this.pre=this.phase),this.setPhase(e)}closePanel(){(this.pre===`build`?`build`:`playing`)==`build`?this.enterBuild(this.buildId??`wall`):this.setPhase(`playing`)}drain(){for(;w.length;){let e=w.shift();switch(e.type){case`start`:this.audio.unlock(),this.newGame(e.difficulty);break;case`continue`:this.audio.unlock(),this.loadGame();break;case`pause`:this.isActive()&&this.openPanel(`paused`);break;case`resume`:this.phase===`paused`?this.closePanel():this.phase===`playing`&&this.input.requestLock();break;case`quit`:this.setPhase(`title`),this.refreshTitle();break;case`save`:this.saveGame(!0);break;case`open`:e.panel===`build`?this.phase===`build`?this.setPhase(`playing`):this.isActive()&&!this.driving&&this.enterBuild(this.buildId??`wall`):this.phase===e.panel?this.closePanel():this.isActive()||this.phase===`settle`||this.phase===`map`||this.phase===`inventory`?(this.isActive()&&(this.pre=this.phase),this.setPhase(e.panel)):this.phase===`paused`&&this.setPhase(e.panel);break;case`closePanel`:this.closePanel();break;case`buildPick`:this.enterBuild(e.id);break;case`buildRotate`:this.buildYaw=(this.buildYaw+Math.PI/2)%(Math.PI*2);break;case`buildDemolish`:this.demolishAtGhost();break;case`buildPlace`:this.placeGhost();break;case`job`:{let t=this.survivors.find(t=>t.id===e.id);if(t&&!t.recruitable){if(e.job===`cook`&&!this.has(`kitchen`)){this.toast(`A cook needs a kitchen`,`bad`);break}t.job=e.job,t.prevJob=e.job,this.audio.ui()}break}case`event`:this.resolveEvent(e.choice);break;case`switch`:this.switchWeapon(e.weapon);break;case`consume`:this.consume(e.what);break;case`craft`:this.craft(e.id);break;case`upgrade`:this.buyUpgrade(e.id);break;case`settings`:d(e.settings),this.applySettings(e.settings),S({settings:e.settings});break;case`touchMove`:this.input.touchMX=e.x,this.input.touchMY=e.y;break;case`touchLook`:this.input.lookX+=e.dx*1.6,this.input.lookY+=e.dy*1.6;break;case`touchFire`:this.input.touchFire=e.down,e.down&&(this.input.fireClick=!0);break;case`touchAim`:this.input.touchAim=e.down;break;case`touchSprint`:this.input.touchSprint=e.on;break;case`touchJump`:this.input.jumpBuf=.14;break;case`touchReload`:this.input.just.add(`KeyR`);break;case`touchInteract`:this.input.just.add(`KeyE`);break;case`photo`:(this.photo||this.phase===`playing`&&!this.driving)&&this.togglePhoto();break;case`photoSave`:this.photo&&(this.photoSaveReq=!0)}}}makeVehicles(){for(let e of this.vehicles)Eh(e.mesh);this.vehicles=[];for(let e of this.world.vehicles){let t=jh(e.kind);t.rotation.y=e.yaw,this.seatVehicle(t,e.x,e.z,e.yaw),this.scene.add(t),this.vehicles.push({kind:e.kind,mesh:t,hp:100})}}rebuildWorld(e){this.world.dispose(),this.seed=e,this.world=xm(this.scene,e,this.worldCtx()),this.spawnWorldEmitters(),this.staticLootCount=this.world.loots.length,this.applySettings(this.settings),this.makeVehicles()}clearActors(){for(let e of this.zombies)Eh(e.group);this.zombies=[];for(let e of this.survivors)Eh(e.group);this.survivors=[];for(let e of this.builds){Eh(e.group);for(let t of this.buildEmitters.get(e)??[])this.fx.removeEmitter(t)}this.buildEmitters.clear(),this.builds=[],this.fx.clear(),this.hearth=null;for(let e of this.spits)e.live=!1,e.mesh.visible=!1;for(let e of[...this.world.loots])e.special&&this.world.removeCrate(e);for(let e of this.world.loots)e.taken=!1,e.mesh.visible=!0}resetState(e){this.difficulty=e,this.rng=r(this.seed^1597463007),this.clearActors(),this.px=2,this.py=0,this.pz=8,this.vy=0,this.knockX=this.knockZ=0,this.bodyYaw=0,this.camYaw=0,this.camPitch=.32,this.health=100,this.stamina=100,this.hunger=85,this.thirst=85,this.driving=null,this.driveSpd=0,this.res={...v},this.weapon=`pistol`,this.owned=[`knife`,`pistol`],this.mag={knife:0,pistol:12,shotgun:6,rifle:24},this.reloadT=0,this.cool=0,this.day=1,this.tod=.25,this.weather=0,this.raidActive=!1,this.raidQueue=[],this.raidWarn=``,this.raidBonus=1,this.upgrades=new Set,this.power=0,this.objIndex=0,this.stats={...g},this.radioMarked=!1,this.broadcastActive=!1,this.broadcastProgress=0,this.eventAcc=110,this.lastEvent=``,this.recruitTimer=0,this.toasts=[],this.deathReason=``,this.nextId=1,this.playerRig.revive(),this.playerRig.setWeapon(`pistol`),this.lastHitX=this.px,this.lastHitZ=this.pz+1,this.makeVehicles()}setupBase(e){this.spawnBuild(`hearth`,A.x,A.z,0,!0),this.spawnBuild(`bed`,-3.3,-1.1,0,!0),this.spawnBuild(`bed`,3.3,-1.1,0,!0),this.spawnBuild(`farm`,-8,8,0,!0);let t=this.survivorRig(1,14200976,6979218,4868698),n=this.survivorRig(2,11041370,9330256,4082274),r=Wh(this.nextId++,this.rng,-4,6,t),i=Wh(this.nextId++,this.rng,5,5,n);Object.assign(r,{name:`Mara`,role:`Farmer`,farm:8,combat:3,build:4,medical:2,job:`farm`,trait:`Careful`}),Object.assign(i,{name:`Cal`,role:`Guard`,farm:2,combat:8,build:5,medical:2,job:`guard`,trait:`Blunt`}),this.survivors.push(r,i);let a=this.survivorRig(3,12884600,8031326,5918784),o=Wh(this.nextId++,this.rng,-40,84,a,!0,new Set([`Mara`,`Cal`]));if(Object.assign(o,{name:`Nell`,role:`Medic`,medical:9,job:`heal`,trait:`Kind`}),this.nellId=o.id,this.survivors.push(o),e)for(let e=0;e<4;e++){let t=this.acquireZombie(e===3?`runner`:`walker`);if(!t)break;let n=.6+e*.5;t.x=Math.cos(n)*26,t.z=Math.sin(n)*26,t.alive=!0,t.group.visible=!0,t.y=this.groundY(t.x,t.z),t.group.position.set(t.x,t.y,t.z)}}newGame(e){this.resetState(e),this.setupBase(!1),x(),this.setPhase(`playing`),this.showBanner(`Day 1`,`The fire still takes`,4),this.toast(`Scavenge, build, survive the night. The hearth must not go out.`,`info`),this.audio.dawn()}refreshTitle(){let e=T();S({phase:`title`,hasSave:!!e,saveDay:e?.day??0})}saveGame(e){if(this.phase===`title`||this.phase===`dead`||this.phase===`won`)return!1;if(e&&this.raidActive)return this.toast(`Not while the dead are at the fence`,`bad`),!1;let t={version:3,seed:this.seed,difficulty:this.difficulty,day:this.day,tod:this.tod,weather:this.weather,res:{...this.res},player:{x:this.px,z:this.pz,health:this.health,hunger:this.hunger,thirst:this.thirst,weapon:this.weapon,owned:[...this.owned],mag:{...this.mag}},builds:this.builds.map(e=>({kind:e.kind,x:e.x,z:e.z,yaw:e.yaw,hp:e.hp,grow:e.grow})),survivors:this.survivors.map(e=>{let{group:t,...n}=e;return n}),takenStatic:this.world.loots.slice(0,this.staticLootCount).map(e=>e.taken),specials:this.world.loots.filter(e=>e.special&&!e.taken).map(e=>({x:e.x,z:e.z,label:e.label,special:e.special})),vehicles:this.vehicles.map(e=>({x:e.mesh.position.x,z:e.mesh.position.z,yaw:e.mesh.rotation.y,hp:e.hp})),objIndex:this.objIndex,stats:{...this.stats},upgrades:[...this.upgrades],broadcast:{active:this.broadcastActive,progress:this.broadcastProgress},radioMarked:this.radioMarked,nellId:this.nellId,nextId:this.nextId,savedAt:Date.now()},n=E(t);return e&&this.toast(n?`Saved by the fire`:`Could not save — storage is full or blocked`,n?`good`:`bad`),S({hasSave:n,saveDay:this.day}),n}loadGame(){let e=T();if(!e){this.newGame(`survivor`);return}e.seed!==this.seed&&this.rebuildWorld(e.seed),this.resetState(e.difficulty),this.day=e.day,this.tod=e.tod,this.weather=e.weather,this.res={...v,...e.res},this.px=A.x+2,this.pz=A.z+5,this.health=Math.max(60,e.player.health),this.hunger=Math.max(50,e.player.hunger),this.thirst=Math.max(50,e.player.thirst),this.weapon=e.player.weapon,this.playerRig.setWeapon(this.weapon),this.owned=[...e.player.owned],this.mag={...e.player.mag};for(let t of e.builds){let e=this.spawnBuild(t.kind,t.x,t.z,t.yaw,!0);e&&(e.hp=t.hp,e.grow=t.grow)}this.upgrades=new Set(e.upgrades);for(let e of this.builds)e.maxHp=Rh(e.kind,this.upgrades),e.hp=Math.min(e.hp,e.maxHp);for(let t of e.survivors){let e=this.survivorRig(t.id);this.survivors.push({...t,group:e})}e.takenStatic.forEach((e,t)=>{let n=this.world.loots[t];n&&(n.taken=e,n.mesh.visible=!e)});for(let t of e.specials)this.world.spawnCrate(t.x,t.z,t.label,t.special);e.vehicles.forEach((e,t)=>{let n=this.vehicles[t];n&&(this.seatVehicle(n.mesh,e.x,e.z,e.yaw),n.hp=e.hp)}),this.objIndex=e.objIndex,this.stats={...g,...e.stats},this.broadcastActive=e.broadcast.active,this.broadcastProgress=e.broadcast.progress,this.radioMarked=e.radioMarked,this.nellId=e.nellId,this.nextId=Math.max(e.nextId,this.nextId),this.setPhase(`playing`),this.showBanner(`Day ${this.day}`,`The fire was waiting`,3),this.audio.dawn()}has(e){return this.builds.some(t=>t.kind===e)}footprint(e,t,n,r){let i=b[e],a=Math.round(r/(Math.PI/2))%2!=0,o=a?i.d:i.w,s=a?i.w:i.d;return{minx:t-o/2,maxx:t+o/2,minz:n-s/2,maxz:n+s/2,miny:0,maxy:i.h}}spawnBuild(e,t,n,r,i=!1){if(!i&&this.builds.length>=90)return this.toast(`The homestead can hold no more`,`bad`),null;let a=b[e];if(!i&&!Nh(this.res,a.cost))return this.toast(`Need ${Ih(a.cost)}`,`bad`),null;i||Ph(this.res,a.cost);let o=Ah(e);o.position.set(t,this.groundY(t,n),n),o.rotation.y=r,this.scene.add(o);let s=Rh(e,this.upgrades),c={id:this.nextId++,kind:e,x:t,z:n,yaw:r,hp:s,maxHp:s,group:o,grow:e===`farm`||e===`greenhouse`?.2:0,box:this.footprint(e,t,n,r),hitT:0};return this.builds.push(c),this.flowDirty=!0,e===`hearth`&&(this.hearth=c),this.attachEmitters(c),i||(this.audio.build(),this.stats.built++,this.debris(t,n,6)),c}removeBuild(e,t){let n=this.builds.indexOf(e);if(!(n<0)){this.builds.splice(n,1),this.flowDirty=!0,Eh(e.group);for(let t of this.buildEmitters.get(e)??[])this.fx.removeEmitter(t);if(this.buildEmitters.delete(e),e===this.hearth&&(this.hearth=null),t){this.debris(e.x,e.z,14);let t=this.panOf(e.x,e.z);this.audio.crash(t,this.at(e.x,e.z,1)),this.toast(`${b[e.kind].name} destroyed`,`bad`),this.shake=Math.max(this.shake,.25/Math.max(1,Math.hypot(e.x-this.px,e.z-this.pz)/10)),e.kind===`radio`&&this.broadcastActive&&(this.broadcastActive=!1,this.toast(`The mast is down. The broadcast stops.`,`bad`))}}}damageBuild(e,t){if(e.hp-=t,e.hitT=.25,e.kind===`hearth`){e.hp<=0&&(e.hp=0,this.die(`The hearth went out`));return}e.hp<=0&&this.removeBuild(e,!0)}enterBuild(e){if(this.driving){this.toast(`Step out of the vehicle to build`,`bad`);return}b[e].buildable&&(this.isActive()&&(this.pre=this.phase),this.buildId=e,this.phase=`build`,this.input.exitLock(),this.homeRing.visible=!0,this.ghostKind!==e&&this.swapGhost(e),this.ghost.visible=!0)}leaveBuild(){this.ghost.visible=!1,this.homeRing.visible=!1}swapGhost(e){Eh(this.ghost),this.ghost=Ah(e),this.ghostKind=e,this.ghost.traverse(e=>{let t=e;t.isMesh&&(t.material=this.matOk,t.castShadow=!1,t.receiveShadow=!1)}),this.scene.add(this.ghost)}setGhostMat(e){let t=e?this.matOk:this.matBad;this.ghost.traverse(e=>{let n=e;n.isMesh&&n.material!==t&&(n.material=t)})}structureAt(e,t){for(let n of this.builds){let r=n.box;if(e>=r.minx-.3&&e<=r.maxx+.3&&t>=r.minz-.3&&t<=r.maxz+.3)return n}return null}updateBuild(){let e=this.buildId;if(!e)return;let t=!this.input.coarse&&this.input.hasPointer&&!this.input.dragLook;this.ray.setFromCamera(new R(t?this.input.ndcX:0,t?this.input.ndcY:0),this.camera),this.groundPlane.constant=-this.groundY(this.px,this.pz);let n=this.ray.ray.intersectPlane(this.groundPlane,this.tmp),r=this.px+this.fwd.x*8,i=this.pz+this.fwd.z*8;if(n){let e=Math.hypot(n.x-this.px,n.z-this.pz),t=e>34?34/e:1;r=this.px+(n.x-this.px)*t,i=this.pz+(n.z-this.pz)*t}let a=Math.round(r/h)*h,o=Math.round(i/h)*h;this.ghostX=a,this.ghostZ=o,this.ghost.position.set(a,this.groundY(a,o)+.02,o),this.ghost.rotation.y=this.buildYaw;let s=b[e],l=this.footprint(e,a,o,this.buildYaw),u=``;if(Math.hypot(a-A.x,o-A.z)>46)u=`Too far from the hearth`;else if(this.builds.length>=90)u=`The homestead is full`;else{for(let e of this.builds)if(Vg(l,e.box,.02)){u=`Blocked by ${b[e.kind].name.toLowerCase()}`;break}if(!u){let e=this.world.grid.query(a,o,Math.max(s.w,s.d),this.qbuf);for(let t of e)if(t.maxy>=.4&&Vg(l,t,.02)){u=`Blocked`;break}}if(!u&&!s.passable){let e=c+.1;this.px+e>l.minx&&this.px-e<l.maxx&&this.pz+e>l.minz&&this.pz-e<l.maxz&&(u=`You're standing there`)}!u&&!Nh(this.res,s.cost)&&(u=`Need ${Object.keys(s.cost).filter(e=>this.res[e]<(s.cost[e]??0)).map(e=>`${Math.ceil((s.cost[e]??0)-this.res[e])} ${e}`).join(`, `)}`)}this.buildValid=!u,this.buildBlock=u;let d=this.structureAt(a,o);this.buildReason=u||`${s.name}  ·  ${Ih(s.cost)}`,d&&u.startsWith(`Blocked by`)&&(this.buildReason=`${b[d.kind].name} ${Math.ceil(d.hp)}/${d.maxHp}${d.kind===`hearth`?``:`  ·  X to demolish`}`),this.setGhostMat(this.buildValid),(this.input.fireClick||this.input.just.has(`KeyE`)||this.input.just.has(`Enter`))&&this.placeGhost(),this.input.just.has(`KeyR`)&&(this.buildYaw=(this.buildYaw+Math.PI/2)%(Math.PI*2)),(this.input.just.has(`KeyX`)||this.input.just.has(`Delete`))&&this.demolishAtGhost()}placeGhost(){if(!(this.phase!==`build`||!this.buildId)){if(!this.buildValid){this.toast(this.buildBlock||`Can't build here`,`bad`),this.audio.dry();return}this.spawnBuild(this.buildId,this.ghostX,this.ghostZ,this.buildYaw)}}demolishAtGhost(){let e=this.structureAt(this.ghostX,this.ghostZ);if(!e||e.kind===`hearth`){this.toast(`Nothing to take down here`,`info`);return}let t=b[e.kind].cost,n=.5*(e.hp/e.maxHp),r={};for(let e of Object.keys(t))r[e]=Math.floor((t[e]??0)*n);Fh(this.res,r),this.removeBuild(e,!1),this.debris(e.x,e.z,8),this.audio.build();let i=Lh(r);this.toast(`Took down ${b[e.kind].name.toLowerCase()}${i?`  ·  `+i:``}`,`info`)}collide(e,t,n,r){let i=this.world.grid.query(e,t,n+.5,this.qbuf),a=Sm(e,t,n,i),o=a.x!==e||a.z!==t;e=a.x,t=a.z;let s=null;for(let i of this.builds){if(b[i.kind].passable||r===`player`&&i.kind===`gate`)continue;let a=i.box;if(e+n<a.minx||e-n>a.maxx||t+n<a.minz||t-n>a.maxz)continue;let o=Sm(e,t,n,[a]);(o.x!==e||o.z!==t)&&(s=i),e=o.x,t=o.z}return this.col.x=Math.max(-210,Math.min(210,e)),this.col.z=Math.max(-210,Math.min(210,t)),this.col.hit=s,this.col.blocked=o,this.col}fixed(e){if(this.drain(),this.photo){this.photoInput();return}this.time+=e,this.input.lostLock&&(this.input.lostLock=!1,this.phase===`playing`&&this.openPanel(`paused`));let t=Ld(2.4);if((this.input.just.has(`Escape`)||t?.pause)&&(this.isActive()?this.phase===`build`?this.setPhase(`playing`):this.openPanel(`paused`):(this.phase===`paused`||this.phase===`settle`||this.phase===`map`||this.phase===`inventory`)&&this.closePanel()),this.tickToasts(e),this.phase===`title`){this.titleT+=e,this.tod=.76+Math.sin(this.titleT*.05)*.015;for(let t of this.zombies){if(!t.alive)continue;let n=Math.atan2(t.z,t.x)+e*.035,r=Math.cos(n)*26,i=Math.sin(n)*26;t.vx=(r-t.x)/e,t.vz=(i-t.z)/e,t.x=r,t.z=i,t.yaw=Math.atan2(-t.vx,-t.vz),t.y=this.groundY(t.x,t.z),t.group.position.set(t.x,t.y,t.z),Mh(t.group,t.yaw)}this.placeSurvivors();return}if(!this.isActive()){(this.phase===`map`&&(this.input.just.has(`KeyM`)||t?.map)||this.phase===`inventory`&&this.input.just.has(`KeyI`)||this.phase===`settle`&&(this.input.just.has(`KeyT`)||this.input.just.has(`Tab`)))&&this.closePanel();return}let n=this.input.just;if((n.has(`KeyB`)||t?.build)&&(this.phase===`build`?this.setPhase(`playing`):this.driving||this.enterBuild(this.buildId??`wall`)),(n.has(`Tab`)||n.has(`KeyT`))&&this.openPanel(`settle`),(n.has(`KeyM`)||t?.map)&&this.openPanel(`map`),n.has(`KeyI`)&&this.openPanel(`inventory`),n.has(`KeyP`)&&this.phase===`playing`&&!this.driving&&this.togglePhoto(),n.has(`Digit1`)&&this.switchWeapon(`knife`),n.has(`Digit2`)&&this.switchWeapon(`pistol`),n.has(`Digit3`)&&this.switchWeapon(`shotgun`),n.has(`Digit4`)&&this.switchWeapon(`rifle`),this.phase===`playing`&&(this.input.wheel&&this.cycleWeapon(this.input.wheel>0?1:-1),t?.nextWeapon&&this.cycleWeapon(1),t?.prevWeapon&&this.cycleWeapon(-1),n.has(`KeyQ`)&&this.consume(`auto`),n.has(`KeyH`)&&this.consume(`meds`)),!this.isActive())return;let r=this.input.consumeLook(this.settings.sens,this.settings.invertY),i=this.ads?.55:1;if(this.driving||(this.camYaw-=r.x*i+(t?t.lookX*e*i:0),this.camPitch+=r.y*i+(t?t.lookY*e*i:0)),this.camPitch=Math.max(Ig,Math.min(Lg,this.camPitch)),this.phase===`build`&&this.input.wheel&&(this.camPitch=Math.max(Ig,Math.min(Lg,this.camPitch+this.input.wheel*.06))),this.fwd.set(-Math.sin(this.camYaw),0,-Math.cos(this.camYaw)),this.right.set(Math.cos(this.camYaw),0,-Math.sin(this.camYaw)),this.driving?this.updateDrive(e,t):this.updateWalk(e,t),this.phase===`build`&&this.updateBuild(),this.cool=Math.max(0,this.cool-e),this.invuln=Math.max(0,this.invuln-e),this.medCool=Math.max(0,this.medCool-e),this.recoil=Math.max(0,this.recoil-e*3),this.recoilPitch>0){let t=this.recoilPitch*(1-Math.exp(-e*7));this.recoilPitch-=t,this.camPitch=Math.min(Lg,this.camPitch+t)}if(this.bannerT=Math.max(0,this.bannerT-e),this.bannerT<=0&&(this.banner=``),this.shake=Math.max(0,this.shake-e*2.5),this.hitT=Math.max(0,this.hitT-e),this.killT=Math.max(0,this.killT-e),this.dmgT=Math.max(0,this.dmgT-e),this.phase===`playing`){this.ads=!this.driving&&(this.input.adsHeld||this.input.touchAim||!!t?.aim),(n.has(`KeyE`)||t?.interact)&&this.interact&&this.interact.run();let e=this.input.fireHeld||this.input.fireClick||this.input.touchFire||!!t?.fire;!this.driving&&e&&this.shoot(),(n.has(`KeyR`)||t?.reload)&&this.startReload()}this.reloadT>0&&(this.reloadT-=e,this.reloadT<=0&&this.finishReload()),this.updateZombies(e),this.updateSurvivors(e),this.updateTurrets(e),this.updateSpits(e),this.updateTime(e),this.isActive()&&(this.updateNeeds(e),this.simAcc+=e,this.simAcc>=.5&&(this.colonyTick(this.simAcc/300),this.simAcc=0),this.eventAcc-=e,this.eventAcc<=0&&this.phase===`playing`&&!this.raidActive&&(this.eventAcc=80+this.rng()*60,this.maybeEvent()),this.spawnAcc-=e,this.spawnAcc<=0&&(this.spawnAcc=this.isNight()?3:5,this.spawnAmbient()),this.checkObjectives(),this.updateBroadcast(e),this.interact=this.findInteract(),this.player.position.set(this.px,this.py,this.pz),Mh(this.player,this.bodyYaw),this.player.visible=!this.driving,this.flashT=Math.max(0,this.flashT-e),this.updateFx(e))}togglePhoto(){this.photo=!this.photo,this.photo&&(this.photoYaw=this.camYaw+Math.PI,this.photoPitch=.2,this.photoDist=4,this.ads=!1),this.audio.ui()}photoInput(){let e=this.input.just;if(e.has(`KeyP`)||e.has(`Escape`)){this.togglePhoto();return}e.has(`Enter`)&&(this.photoSaveReq=!0);let t=this.input.consumeLook(this.settings.sens,this.settings.invertY);this.photoYaw-=t.x,this.photoPitch=Math.max(-.2,Math.min(1.3,this.photoPitch+t.y)),this.input.wheel&&(this.photoDist=Math.max(1.4,Math.min(14,this.photoDist*(this.input.wheel>0?1.12:.89))))}savePhoto(){this.canvas.toBlob(e=>{if(!e)return;let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`kindling-day${this.day}-${Date.now()}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)},`image/png`),this.toast(`Photo saved`,`good`)}isNight(){return this.tod<.22||this.tod>.78}updateWalk(e,t){let n=0,r=0,a=this.input.keys;(a.has(`KeyW`)||a.has(`ArrowUp`))&&(r+=1),(a.has(`KeyS`)||a.has(`ArrowDown`))&&--r,(a.has(`KeyD`)||a.has(`ArrowRight`))&&(n+=1),(a.has(`KeyA`)||a.has(`ArrowLeft`))&&--n,n+=this.input.touchMX,r+=this.input.touchMY,t&&(n+=t.mx,r+=t.my);let s=Math.hypot(n,r);s>1&&(n/=s,r/=s);let l=s>.1,u=(a.has(`ShiftLeft`)||a.has(`ShiftRight`)||this.input.touchSprint||!!t?.sprint)&&l&&!this.ads&&this.stamina>3&&this.phase===`playing`;this.stamina=u?Math.max(0,this.stamina-20*e):Math.min(100,this.stamina+(l?12:20)*e);let d=(u?o:i)*(r<-.1?.7:1)*(this.grounded?1:.85);this.ads&&(d*=.55),(this.hunger<10||this.thirst<10)&&(d*=.8),-.32-this.groundY(this.px,this.pz)>.3&&(d*=u?.5:.62);let f=1-Math.exp(-e*(this.grounded?16:4));this.walkVX+=((this.fwd.x*r+this.right.x*n)*d-this.walkVX)*f,this.walkVZ+=((this.fwd.z*r+this.right.z*n)*d-this.walkVZ)*f;let p=this.walkVX+this.knockX,m=this.walkVZ+this.knockZ;this.knockX*=Math.exp(-e*8),this.knockZ*=Math.exp(-e*8),this.speed=Math.hypot(p,m),this.pvx=p,this.pvz=m,this.sprinting=u;let h=Math.atan2(Math.sin(this.camYaw-this.bodyYaw),Math.cos(this.camYaw-this.bodyYaw));this.bodyYaw+=h*Math.min(1,e*12),this.speed>.4&&(this.bob+=e*(u?12:8)),this.audio.footsteps(e,this.speed>.5&&this.grounded,u,this.surfaceAt(this.px,this.pz)),this.stepDustT-=e,u&&this.grounded&&this.stepDustT<=0&&this.weather===0&&(this.stepDustT=.3,this.fx.dust(this.px-this.fwd.x*.3,this.pz-this.fwd.z*.3,.28)),u&&this.makeNoise(this.px,this.pz,12),this.vy-=22*e,(this.input.jumpBuf>0||this.input.just.has(`Space`)||t?.jump)&&this.grounded&&this.stamina>8&&(this.vy=7,this.grounded=!1,this.input.jumpBuf=0,this.stamina-=8);let g=this.collide(this.px+p*e,this.pz+m*e,c,`player`);this.px=g.x,this.pz=g.z;let _=this.groundY(this.px,this.pz),v=this.py+this.vy*e;this.grounded&&this.vy<=0&&v>_&&v-_<.5&&(v=_),v<=_?(this.py=_,this.vy=0,this.grounded=!0):(this.py=v,this.grounded=!1)}updateDrive(e,t){let n=this.driving,r=this.input.keys,i=0;(r.has(`KeyA`)||r.has(`ArrowLeft`))&&(i+=1),(r.has(`KeyD`)||r.has(`ArrowRight`))&&--i,i-=this.input.touchMX,t&&(i-=t.mx),i=Math.max(-1,Math.min(1,i));let a=0;(r.has(`KeyW`)||r.has(`ArrowUp`))&&(a+=1),(r.has(`KeyS`)||r.has(`ArrowDown`))&&--a,a+=this.input.touchMY,t&&(a+=t.my),a=Math.max(-1,Math.min(1,a)),this.res.fuel<=0&&(a=0);let o=n.kind===`sedan`?22:18;this.driveSpd+=(a*16-this.driveSpd*1.9)*e,this.driveSpd=Math.max(-8,Math.min(o,this.driveSpd));let c=Math.abs(this.driveSpd);c>.4&&(this.driveYaw+=i*1.7*Math.min(1,c/6)*(this.driveSpd>=0?1:-1)*e);let l=-Math.sin(this.driveYaw),u=-Math.cos(this.driveYaw),d=this.px+l*this.driveSpd*e,f=this.pz+u*this.driveSpd*e,p=this.collide(d,f,1.15,`vehicle`);(p.blocked||p.hit)&&c>7&&(n.hp-=c*.6,this.shake=Math.max(this.shake,.3),this.audio.thud(0,1),p.hit&&this.damageBuild(p.hit,c*2),this.driveSpd*=-.3),this.px=p.x,this.pz=p.z,this.bodyYaw=this.driveYaw;let m=Math.atan2(Math.sin(this.driveYaw-this.camYaw),Math.cos(this.driveYaw-this.camYaw));if(this.camYaw+=m*Math.min(1,e*3),this.speed=c,c>1&&(this.res.fuel=Math.max(0,this.res.fuel-e*.06*(c/10))),this.audio.setEngine(Math.min(1,c/o)),this.seatVehicle(n.mesh,this.px,this.pz,this.driveYaw),this.py=n.mesh.position.y,c>4)for(let e of this.zombies){if(!e.alive||e.dying>0)continue;let t=e.x-this.px,r=e.z-this.pz;if(t*t+r*r<(1.6+s[e.kind].r)**2){let t=c*(n.kind===`truck`?9:7);this.damageZombie(e,t,this.px,this.pz,!1),e.x+=l*2,e.z+=u*2,n.hp-=e.kind===`brute`?8:1.5,this.driveSpd*=e.kind===`brute`?.4:.9,this.audio.thud(0,.8),this.shake=Math.max(this.shake,.15)}}if(n.hp<=0){n.hp=0,this.toast(`The ${n.kind} is wrecked`,`bad`),this.exitVehicle();return}(this.input.just.has(`KeyF`)||this.input.just.has(`KeyE`))&&this.exitVehicle()}exitVehicle(){if(!this.driving)return;this.driving=null,this.driveSpd=0,this.audio.setEngine(0);let e=-Math.cos(this.driveYaw),t=Math.sin(this.driveYaw),n=this.collide(this.px+e*2,this.pz+t*2,c,`player`);this.px=n.x,this.pz=n.z,this.camYaw=this.driveYaw,this.toast(`On foot`,`info`)}updateNeeds(e){let t=m[this.difficulty].needs;this.hunger=Math.max(0,this.hunger-e*.3*t),this.thirst=Math.max(0,this.thirst-e*.36*t),this.hunger<=0&&(this.health-=e*.6),this.thirst<=0&&(this.health-=e*.8);let n=this.input.coarse?`open the Pack`:`press Q`;this.hunger<25&&!this.warnedHunger?(this.warnedHunger=!0,this.toast(`You're hungry — ${n} to eat`,`bad`)):this.hunger>40&&(this.warnedHunger=!1),this.thirst<25&&!this.warnedThirst?(this.warnedThirst=!0,this.toast(`You're thirsty — ${n} to drink`,`bad`)):this.thirst>40&&(this.warnedThirst=!1),this.hunger>55&&this.thirst>55&&this.health<100&&(this.health=Math.min(100,this.health+e*.35));let r=this.builds.find(e=>e.kind===`clinic`);r&&Math.hypot(r.x-this.px,r.z-this.pz)<6&&this.health<100&&(this.health=Math.min(100,this.health+e*2.2)),this.health<=0&&this.die(`You fell`)}die(e){this.phase!==`dead`&&(this.deathReason=e,this.health=Math.max(0,this.health),this.driving&&this.exitVehicle(),this.playerRig.die(this.lastHitX,this.lastHitZ),this.setPhase(`dead`),this.audio.death(),this.audio.setEngine(0))}consume(e){let t=e;if(t===`auto`&&(t=this.health<45&&this.res.meds>=1&&this.hunger>30&&this.thirst>30?`meds`:this.thirst<this.hunger?`water`:`food`),t===`food`){if(this.hunger>92)return this.toast(`Not hungry`,`info`);if(this.res.food<1)return this.toast(`No food in the stores`,`bad`);--this.res.food,this.hunger=Math.min(100,this.hunger+30),this.toast(`Ate  ·  −1 food`,`info`)}else if(t===`water`){if(this.thirst>92)return this.toast(`Not thirsty`,`info`);if(this.res.water<1)return this.toast(`No water in the stores`,`bad`);--this.res.water,this.thirst=Math.min(100,this.thirst+35),this.toast(`Drank  ·  −1 water`,`info`)}else if(t===`meds`){if(this.health>95)return this.toast(`You're not hurt`,`info`);if(this.res.meds<1)return this.toast(`No medicine`,`bad`);if(this.medCool>0)return;--this.res.meds,this.health=Math.min(100,this.health+40),this.medCool=1.2,this.toast(`Patched up  ·  −1 meds`,`good`)}this.audio.pickup()}switchWeapon(e){!this.owned.includes(e)||e===this.weapon||(this.weapon=e,this.reloadT=0,this.cool=Math.max(this.cool,.25),this.playerRig.setWeapon(e),this.lastWep=e,this.audio.ui())}cycleWeapon(e){let t=Rg.filter(e=>this.owned.includes(e)),n=t[(t.indexOf(this.weapon)+e+t.length)%t.length];n&&this.switchWeapon(n)}startReload(){let e=a[this.weapon];if(!(e.melee||this.reloadT>0||this.mag[this.weapon]>=e.mag)){if(this.res.ammo<1){this.toast(`No ammunition in the stores`,`bad`),this.audio.dry();return}this.reloadT=e.reload,this.audio.reload(e.reload)}}finishReload(){let e=a[this.weapon].mag-this.mag[this.weapon],t=Math.min(e,Math.floor(this.res.ammo));this.mag[this.weapon]+=t,this.res.ammo-=t}aimRay(){return this.ray.setFromCamera(zg,this.camera),this.ray.ray}shoot(){let e=a[this.weapon];if(this.cool>0||this.reloadT>0)return;if(!e.melee&&this.mag[this.weapon]<=0){this.res.ammo>=1?this.startReload():(this.audio.dry(),this.cool=.35,(this.input.fireClick||this.input.touchFire)&&this.toast(`Out of ammo — switch to the knife (1)`,`bad`));return}if(this.cool=60/e.rpm,this.flashT=e.melee?0:.05,e.melee?this.meleeT=0:(this.kickT=1,this.aimHoldT=.9),this.shake=Math.max(this.shake,e.kick*.6),e.melee){this.audio.melee(),this.meleeSwing();return}this.mag[this.weapon]--,this.stats.shots++,this.audio.shot(this.weapon),this.makeNoise(this.px,this.pz,e.noise);let t=this.aimRay(),n=Math.min(1,this.speed/i),r=(this.ads?e.adsSpread:e.spread)+this.recoil*.03+n*(this.ads?.008:.025);this.recoil=Math.min(1.5,this.recoil+e.kick);let o=e.kick*(this.ads?.05:.08);this.camPitch=Math.max(Ig,this.camPitch-o),this.recoilPitch+=o*.8,this.camYaw+=(this.rng()-.5)*e.kick*.03;let c=this.tmp2.set(this.px,this.py+1.4,this.pz).sub(t.origin).dot(t.direction),l=this.playerRig.muzzleWorld(new z)??new z(this.px,this.py+1.45,this.pz).addScaledVector(this.fwd,.6).addScaledVector(this.right,.25),u=!1,d=!1,f=!1,p=new Map,m=this.weapon===`shotgun`?1.6:this.weapon===`rifle`?1.1:.8;this.fx.muzzle(l.x,l.y,l.z,t.direction.x,t.direction.y,t.direction.z,m);for(let n=0;n<e.pellets;n++){let i=t.direction.clone();if(r>0){let e=this.rng()*Math.PI*2,t=Math.sqrt(this.rng())*r,n=new z(0,1,0),a=new z().crossVectors(i,n).normalize(),o=new z().crossVectors(a,i).normalize();i.addScaledVector(a,Math.cos(e)*t).addScaledVector(o,Math.sin(e)*t).normalize()}let a=this.traceShot(t.origin,i,Math.max(0,c-.2),c+e.range),o=null,d=1/0,m=0;for(let n of this.zombies){if(!n.alive||n.dying>0)continue;let r=s[n.kind],l=this.tmp.set(n.x,n.y+r.h*.55,n.z).sub(t.origin).dot(i);if(l<c-.3||a&&l>a.t+r.r)continue;let u=t.origin.x+i.x*l,f=t.origin.y+i.y*l,p=t.origin.z+i.z*l;if(Math.hypot(n.x-this.px,n.z-this.pz)>e.range)continue;let h=r.r*1.35+.08;(u-n.x)**2+(p-n.z)**2>h*h||f<n.y-.1||f>n.y+r.h+.25||l<d&&(d=l,o=n,m=f)}if(!o){let e=2.6;for(let t of this.zombies){if(!t.alive||t.dying>0)continue;let n=t.x-this.px,r=t.z-this.pz,i=Math.hypot(n,r);i<e&&(n*this.fwd.x+r*this.fwd.z)/Math.max(.01,i)>.55&&(e=i,o=t)}}let h=new z;if(o){let t=s[o.kind],n=Math.hypot(o.x-this.px,o.z-this.pz),r=n<e.range*.35?1:1-(1-e.falloff)*((n-e.range*.35)/(e.range*.65)),i=o.kind!==`crawler`&&m>o.y+t.h*.83,a=i?o.kind===`armored`?1.25:2.2:1;i&&(f=!0),p.set(o,(p.get(o)??0)+e.dmg*r*a),h.set(o.x,o.y+t.h*(i?.9:.55),o.z),u=!0}else a?(h.copy(a.p),this.fx.impact(a.p.x,a.p.y,a.p.z,a.n.x,a.n.y,a.n.z,a.metal)):h.copy(t.origin).addScaledVector(i,c+e.range);n<3&&this.tracer(l,h)}for(let[e,t]of p)if(this.damageZombie(e,t,this.px,this.pz,!0)&&(d=!0),this.weapon===`shotgun`){let t=e.x-this.px,n=e.z-this.pz,r=Math.max(.5,Math.hypot(t,n));e.x+=t/r*.6,e.z+=n/r*.6}d&&(f||[...p.keys()].some(e=>e.kind===`brute`))&&(this.hitStop=this.settings.reduceMotion?0:.06),u&&(this.hitT=f?.2:.12,this.audio.hit(d,f))}meleeSwing(){let e=a.knife,t=this.tmp2.set(-Math.sin(this.bodyYaw),0,-Math.cos(this.bodyYaw)),n=null,r=e.range+.5;for(let i of this.zombies){if(!i.alive||i.dying>0)continue;let a=i.x-this.px,o=i.z-this.pz,c=Math.hypot(a,o);c>e.range+s[i.kind].r||(a*t.x+o*t.z)/Math.max(.01,c)<.45||c<r&&(r=c,n=i)}if(n){let t=this.damageZombie(n,e.dmg,this.px,this.pz,!0);this.hitT=.12,this.audio.hit(t);let i=Math.max(.3,r);n.x+=(n.x-this.px)/i*.4,n.z+=(n.z-this.pz)/i*.4}}damageZombie(e,t,n,r,i){if(!e.alive||e.dying>0)return!1;let a=s[e.kind];if(a.frontArmor<1){let o=-Math.sin(e.yaw),s=-Math.cos(e.yaw),c=n-e.x,l=r-e.z,u=Math.max(.01,Math.hypot(c,l));(o*c+s*l)/u>.3&&(t*=a.frontArmor,i&&this.audio.armor())}return e.hp-=t,e.flinch=.18,e.rig.hit(n,r,Math.min(1,.25+t/45)),i&&(e.alert=Math.max(e.alert,10),e.raid=e.raid&&Math.hypot(e.x-this.px,e.z-this.pz)>30),this.spray(e.x,e.y+a.h*.6,e.z,t>40?7:4,n,r),e.hp<=0&&(this.killZ(e,i,n,r),!0)}killZ(e,t,n=e.x+1,r=e.z){e.dying=9,e.rig.die(n,r),e.hp=0,this.stats.kills++,t&&(this.killT=.25);let i={},a=m[this.difficulty].loot;for(let t of s[e.kind].salvage)this.rng()<t.chance*a&&(i[t.res]=(i[t.res]??0)+t.min+Math.floor(this.rng()*(t.max-t.min+1)));Object.keys(i).length&&Math.hypot(e.x-this.px,e.z-this.pz)<60&&(Fh(this.res,i),this.toast(`${s[e.kind].name}  ·  ${Lh(i)}`,`loot`))}makeNoise(e,t,n){let r=n*n;for(let n of this.zombies)!n.alive||n.dying>0||(n.x-e)**2+(n.z-t)**2<r&&(n.alert=Math.max(n.alert,8),n.lastX=e+(this.rng()-.5)*4,n.lastZ=t+(this.rng()-.5)*4)}canSee(e,t,n){if(this.phase===`dead`||this.phase===`title`)return!1;let r=this.weather===2?.6:this.weather===1?.8:1,i=(n?20:34)*r;if(n&&Math.hypot(this.px-A.x,this.pz-A.z)<9&&(i+=12),this.flashT>0&&(i+=25),t>i)return!1;if(t>3.5&&e.alert<=0){let n=-Math.sin(e.yaw),r=-Math.cos(e.yaw);if((n*(this.px-e.x)+r*(this.pz-e.z))/t<.26)return!1}return!this.world.grid.segmentBlocked(e.x,e.z,this.px,this.pz,this.py+1.4)}acquireZombie(e){let t=this.zombies.find(t=>!t.alive&&t.kind===e);if(t||=this.zombies.find(t=>t.alive&&t.dying>0&&t.dying<3&&t.kind===e),t&&(t.alive=!1,t.dying=0),!t&&this.zombies.length<40&&(t=Th(e),this.scene.add(t.group),this.zombies.push(t)),!t){let n=this.zombies.findIndex(e=>!e.alive);if(n<0){let e=1/0;this.zombies.forEach((t,r)=>{t.dying>0&&t.dying<e&&(e=t.dying,n=r)})}if(n<0)return null;Eh(this.zombies[n].group),t=Th(e),this.scene.add(t.group),this.zombies[n]=t}return t}spawnZombie(e,t,n,r){let i=this.collide(t,n,s[e].r,`zombie`),a=this.acquireZombie(e);if(!a)return null;let o=s[e].hp*(1+(this.day-1)*.07)*m[this.difficulty].zombieHp;return Object.assign(a,{hp:o,maxHp:o,x:i.x,z:i.z,y:0,alive:!0,raid:r,alert:0,flinch:0,dying:0,spit:2+this.rng()*2,slow:0,atk:.6,scream:2}),a.group.visible=!0,a.group.rotation.set(0,0,0),a.rig.revive(),a.anim=0,a.y=this.groundY(a.x,a.z),a.group.position.set(a.x,a.y,a.z),a}kindPool(e){let t=this.day,n=[`walker`,`walker`,`walker`];return(!e||t>=2)&&n.push(`runner`),t>=2&&n.push(`runner`,`crawler`),t>=3&&n.push(`screamer`,`walker`),t>=4&&n.push(`spitter`),t>=5&&n.push(`brute`,`armored`),t>=7&&n.push(`brute`,`armored`,`spitter`),e&&t>=3&&n.push(`runner`),n}liveCount(e){let t=0;for(let n of this.zombies)n.alive&&n.dying<=0&&(e===void 0||n.raid===e)&&t++;return t}spawnAmbient(){let e=Math.hypot(this.px-A.x,this.pz-A.z),t=bm(this.px,this.pz),n=this.isNight(),r=e<46?n?3:1:4+Math.min(10,this.day)+t.danger*2+(n?5:0);this.broadcastActive&&(r+=3);let i=40-this.liveCount(!0)-this.raidQueue.length-2;r=Math.min(r,i);let a=this.liveCount(!1),o=Math.min(3,r-a),s=this.kindPool(!1),c=0;for(;o>0&&c++<12;){let e=this.rng()*Math.PI*2,n=32+this.rng()*34,r=this.px+Math.cos(e)*n,i=this.pz+Math.sin(e)*n;t.danger>=3&&this.rng()>.45&&(r=t.x+(this.rng()-.5)*40,i=t.z+(this.rng()-.5)*40,Math.hypot(r-this.px,i-this.pz)<22)||Math.hypot(r-A.x,i-A.z)<54||Math.abs(r)>206||Math.abs(i)>206||(this.spawnZombie(s[Math.floor(this.rng()*s.length)],r,i,!1),o--)}}planRaid(){let e=m[this.difficulty],t=Math.round((3+this.day*2.3)*e.raid*this.raidBonus*(this.broadcastActive?1.5:1));t=Math.max(3,Math.min(30,t));let n=[{n:`north`,a:-Math.PI/2},{n:`east`,a:0},{n:`south`,a:Math.PI/2},{n:`west`,a:Math.PI}],r=n[Math.floor(this.rng()*4)],i=this.day>=4?n[(n.indexOf(r)+1+Math.floor(this.rng()*3))%4]:null,a=this.kindPool(!0);this.raidQueue=[];for(let e=0;e<t;e++){let t=(i&&e%2==1?i:r).a+(this.rng()-.5)*.5,n=78+this.rng()*14,o=a[Math.floor(this.rng()*a.length)];e===0&&this.day>=5&&(o=`brute`),this.raidQueue.push({kind:o,x:A.x+Math.cos(t)*n,z:A.z+Math.sin(t)*n})}this.raidWarn=i?`from the ${r.n} and ${i.n}`:`from the ${r.n}`}updateZombies(e){let t=this.isNight(),n=this.weather===2?.65:this.weather===1?.82:1,r=(t?40:24)*n,i=m[this.difficulty],a=this.hearth?.x??A.x,o=this.hearth?.z??A.z,c=this.zombies;this.flowT-=e,this.flowT<=0&&(this.flowDirty||this.raidActive)&&(this.flowT=this.raidActive?2.5:.5,this.flowDirty=!1,this.flow.build(a,o,this.world.colliders,this.builds.filter(e=>e.kind!==`hearth`).map(e=>({box:e.box,hp:e.hp,passable:!!b[e.kind].passable,spikes:e.kind===`spikes`}))));for(let n of c){if(!n.alive)continue;if(n.dying>0){let t=n.dying;n.dying-=e,n.vx=n.vz=0,t>8.2&&n.dying<=8.2&&this.fx.dust(n.x,n.z,n.kind===`brute`?1.6:.9),n.dying<=0&&(n.alive=!1,n.group.visible=!1,n.rig.revive());continue}let l=n.x,u=n.z,d=s[n.kind];n.alert=Math.max(0,n.alert-e),n.flinch=Math.max(0,n.flinch-e),n.slow=Math.max(0,n.slow-e);let f=this.px-n.x,p=this.pz-n.z,m=Math.hypot(f,p);if(!n.raid&&m>135){n.alive=!1,n.group.visible=!1;continue}n.senseT-=e,n.senseT<=0&&(n.senseT=.2+this.rng()*.15,n.sees=m<r*1.6&&this.canSee(n,m,t),n.sees&&(n.alert=Math.max(n.alert,7),n.lastX=this.px,n.lastZ=this.pz));let h=n.x,g=n.z,_=`wander`,v=null,y=n.sees&&(!n.raid||m<16),b=Math.hypot(n.lastX-n.x,n.lastZ-n.z);if(y&&this.phase!==`dead`)_=`player`,h=this.px,g=this.pz;else if(n.alert>0&&!n.raid&&b>1.5)_=`search`,h=n.lastX,g=n.lastZ;else if(n.raid||m<60){let e=n.raid?14:9;for(let t of this.survivors){if(t.recruitable||t.away)continue;let r=Math.hypot(t.x-n.x,t.z-n.z);r<e&&(e=r,v=t)}v?(_=`survivor`,h=v.x,g=v.z):n.raid&&(_=`hearth`,h=a,g=o)}let x=h-n.x,S=g-n.z,C=Math.max(.001,Math.hypot(x,S));x/=C,S/=C,_===`hearth`&&C>3&&this.flow.dir(n.x,n.z,this.flowV)&&(x=this.flowV.x,S=this.flowV.z),_===`search`&&C<2&&(n.alert=Math.max(0,n.alert-e*2));let w=d.spd*(t?1.12:1);n.slow>0&&(w*=.45),n.flinch>0&&(w*=.25);let T=d.r+(_===`hearth`?1.2:.95);if(_!==`wander`){if(_===`search`&&(w*=.75),n.kind===`spitter`&&C<16&&(n.spit-=e,C<10&&(w=0),n.spit<=0&&C>3&&(n.spit=2.8,this.launchSpit(n,h,g,d.dmg*i.zombieDmg))),n.kind===`screamer`&&m<24&&(n.scream-=e,n.scream<=0&&(n.scream=7,this.audio.growl(this.panOf(n.x,n.z),1.4,this.at(n.x,n.z,1.6),`screamer`,this.occluded(n.x,n.z)),this.makeNoise(n.x,n.z,40),this.spawnAcc=Math.min(this.spawnAcc,.3),this.toast(`A screamer calls the dead`,`bad`))),C>T){let t=0,r=0;for(let e of c){if(e===n||!e.alive||e.dying>0)continue;let i=n.x-e.x,a=n.z-e.z,o=i*i+a*a,c=d.r+s[e.kind].r+.15;if(o<c*c&&o>1e-6){let e=Math.sqrt(o);t+=i/e*(c-e),r+=a/e*(c-e)}}let a=x,o=S;if(n.detour){a+=-S*n.detour*1.4,o+=x*n.detour*1.4;let t=Math.hypot(a,o);a/=t,o/=t,n.detourT-=e,n.detourT<=0&&(n.detour=0)}let l=n.x+a*w*e+t*.5,u=n.z+o*w*e+r*.5,f=this.collide(l,u,d.r,`zombie`),p=Math.hypot(f.x-n.x,f.z-n.z);if(n.x=f.x,n.z=f.z,f.hit){if(n.atk-=e,n.atk<=0){n.atk=1.1;let e=d.dmg*d.siege*i.zombieDmg*.9;this.damageBuild(f.hit,e),this.debris(n.x+x*.6,n.z+S*.6,2),Math.hypot(n.x-this.px,n.z-this.pz)<50&&this.audio.thud(this.panOf(n.x,n.z),.7,this.at(n.x,n.z,1),this.occluded(n.x,n.z))}}else f.blocked&&p<w*e*.3&&!n.detour&&(n.detour=this.rng()>.5?1:-1,n.detourT=1.2+this.rng())}else if(n.atk-=e,n.atk<=(n.kind===`brute`?.5:.28)&&n.anim===0&&(n.anim=1,n.rig.attack()),n.atk<=0){n.anim=0,n.atk=n.kind===`runner`?.8:1.1;let e=d.dmg*i.zombieDmg;_===`player`?this.hurtPlayer(e,n):_===`survivor`&&v?this.hurtSurvivor(v,e):_===`hearth`&&this.hearth&&(this.damageBuild(this.hearth,e*d.siege*.8),this.debris(a,o,2))}let t=Math.atan2(-x,-S);n.yaw+=Math.atan2(Math.sin(t-n.yaw),Math.cos(t-n.yaw))*Math.min(1,e*8)}else{n.screamT+=e;let t=Math.sin(n.screamT*.3+n.maxHp)*.5,r=Math.cos(n.screamT*.21+n.maxHp)*.3,i=this.collide(n.x+t*e,n.z+r*e,d.r,`zombie`);if(n.x=i.x,n.z=i.z,Math.hypot(t,r)>.05){let i=Math.atan2(-t,-r);n.yaw+=Math.atan2(Math.sin(i-n.yaw),Math.cos(i-n.yaw))*Math.min(1,e*2)}}n.vx=(n.x-l)/e,n.vz=(n.z-u)/e;for(let t of this.builds)if(t.kind===`spikes`&&Math.abs(n.x-t.x)<1.3&&Math.abs(n.z-t.z)<1.3){if(n.slow=.4,n.hp-=16*e,t.hp-=1.5*e,t.hp<=0){this.removeBuild(t,!0);break}if(n.hp<=0){this.killZ(n,!1,t.x,t.z);break}}n.growl-=e,n.growl<=0&&(n.growl=4+this.rng()*8,m<40&&this.audio.growl(this.panOf(n.x,n.z),.9,this.at(n.x,n.z,1.5),n.kind,this.occluded(n.x,n.z))),n.y=this.groundY(n.x,n.z),n.group.position.set(n.x,n.y,n.z),Mh(n.group,n.yaw)}}hurtPlayer(e,t,n,r){if(this.invuln>0||this.phase===`dead`)return;let i=t?t.x:n??this.px,a=t?t.z:r??this.pz;this.driving&&(this.driving.hp-=e*.6,e*=.25),this.health-=e,this.invuln=.45,this.lastHitX=i,this.lastHitZ=a,this.driving||this.playerRig.hit(i,a,.55),this.shake=Math.max(this.shake,.35);let o=Math.atan2(i-this.px,a-this.pz),s=Math.atan2(this.fwd.x,this.fwd.z);if(this.dmgDir=o-s,this.dmgT=1,this.audio.hurt(this.panOf(i,a)*.6),t&&t.kind===`brute`&&!this.driving){let e=this.px-t.x,n=this.pz-t.z,r=Math.max(.3,Math.hypot(e,n));this.knockX=e/r*9,this.knockZ=n/r*9,this.shake=.6}this.health<=0&&this.die(`You fell`)}hurtSurvivor(e,t){e.hp-=t,e.morale=Math.max(0,e.morale-2),this.spray(e.x,this.groundY(e.x,e.z)+1.2,e.z,3),e.hp<=0&&this.loseSurvivor(e,`${e.name} was dragged down`)}loseSurvivor(e,t){let n=this.survivors.indexOf(e);if(!(n<0)){this.survivors.splice(n,1),Eh(e.group),this.stats.lost++,this.lostThisNight=!0;for(let e of this.survivors)e.recruitable||(e.morale=Math.max(0,e.morale-15));t&&this.toast(t,`bad`)}}launchSpit(e,t,n,r){let i=this.spits.find(e=>!e.live);if(!i)return;let a=t-e.x,o=n-e.z,s=Math.max(1,Math.hypot(a,o))/12;i.live=!0,i.dmg=r,i.mesh.visible=!0,i.mesh.position.set(e.x,e.y+1.5,e.z),i.vx=a/s,i.vz=o/s,i.vy=(6*s*s-.5)/s,this.audio.spit(this.panOf(e.x,e.z),this.at(e.x,e.z,1.5))}updateSpits(e){for(let t of this.spits){if(!t.live)continue;t.vy-=12*e;let n=t.mesh.position;n.x+=t.vx*e,n.y+=t.vy*e,n.z+=t.vz*e,this.fx.acid(n.x,n.y,n.z,!1);let r=n.y<=this.groundY(n.x,n.z)+.05;if(!r&&Math.hypot(n.x-this.px,n.z-this.pz)<.9&&n.y<this.py+2&&(this.hurtPlayer(t.dmg,null,n.x-t.vx,n.z-t.vz),r=!0),!r){for(let e of this.survivors)if(!(e.recruitable||e.away)&&Math.hypot(n.x-e.x,n.z-e.z)<.8&&n.y<2){this.hurtSurvivor(e,t.dmg),r=!0;break}}if(!r){let e=this.structureAt(n.x,n.z);e&&n.y<b[e.kind].h&&(this.damageBuild(e,t.dmg),r=!0)}r&&(t.live=!1,t.mesh.visible=!1,this.fx.acid(n.x,Math.max(this.groundY(n.x,n.z),n.y),n.z,!0))}}placeSurvivors(){for(let e of this.survivors){e.group.visible=!e.away,e.group.position.set(e.x,this.groundY(e.x,e.z),e.z),Mh(e.group,e.yaw);let t=e.group.userData;t.vx=t.vz=0}}survivorRig(e,t,n,r){let i=t=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)},a=[14202016,12621956,10254436,7228988,13674644],o=[6979218,9330256,8031326,10521190,5664906,11029048,8026726],s=[4082274,5918784,4210752,6971984],c=[1709072,3810324,6965802,10518608,9079432],l=new xh(`survivor`,{skin:t??a[Math.floor(i(1)*a.length)],top:n??o[Math.floor(i(2)*o.length)],bottom:r??s[Math.floor(i(3)*s.length)],hair:c[Math.floor(i(4)*c.length)],seed:e});return l.root.userData={rig:l,vx:0,vz:0,work:!1,aimT:0},this.scene.add(l.root),l.root}jobSpot(e,t){let n=A.x,r=A.z,i=(e,t)=>({x:n+Math.cos(t)*e,z:r+Math.sin(t)*e});switch(e.job){case`farm`:{let n=this.builds.filter(e=>e.kind===`farm`||e.kind===`greenhouse`),r=n[t%Math.max(1,n.length)];return r?{x:r.x+1.4,z:r.z+1.4}:i(4,e.id)}case`guard`:{let n=this.builds.filter(e=>e.kind===`tower`),r=n[t%Math.max(1,n.length)];return r?{x:r.x,z:r.z+1.8}:i(11,this.time*.05+e.id*2.1)}case`build`:{let t=this.builds.filter(e=>e.hp<e.maxHp).sort((e,t)=>e.hp/e.maxHp-t.hp/t.maxHp)[0];return t?{x:t.x+1,z:t.z+1}:i(5,e.id)}case`cook`:{let t=this.builds.find(e=>e.kind===`kitchen`);return t?{x:t.x,z:t.z+2}:i(3,e.id)}case`heal`:{let t=this.builds.find(e=>e.kind===`clinic`);return t?{x:t.x,z:t.z+2}:i(2.6,e.id)}case`sleep`:{let n=this.builds.filter(e=>e.kind===`bed`),r=n[t%Math.max(1,n.length)];return r?{x:r.x,z:r.z}:i(3,e.id)}default:return i(3.2,e.id*1.7)}}updateSurvivors(e){let t=new Map;for(let n of this.survivors){if(n.away){n.group.visible=!1;continue}n.group.visible=!0;let r=n.x,i=n.z;if(n.recruitable)n.anim+=e,r=n.x,i=n.z,n.yaw=Math.atan2(-(this.px-n.x),-(this.pz-n.z));else{let e=t.get(n.job)??0;t.set(n.job,e+1);let a=this.jobSpot(n,e);if(r=a.x,i=a.z,n.job===`guard`&&!this.builds.some(e=>e.kind===`tower`&&Math.hypot(e.x-n.x,e.z-n.z)<3)){let e=null,t=30;for(let n of this.zombies){if(!n.alive||n.dying>0)continue;let r=Math.hypot(n.x-A.x,n.z-A.z);r<t&&(t=r,e=n)}if(e){let t=e.x-n.x,a=e.z-n.z,o=Math.hypot(t,a);o>9?(r=n.x+t/o*(o-8),i=n.z+a/o*(o-8)):(r=n.x,i=n.z)}}if(n.job!==`guard`){for(let e of this.zombies)if(!(!e.alive||e.dying>0)&&Math.hypot(e.x-n.x,e.z-n.z)<7){r=A.x+Math.cos(n.id)*2,i=A.z-4+Math.sin(n.id);break}}}let a=r-n.x,o=i-n.z,s=Math.hypot(a,o),c=n.group.userData;if(c.vx=c.vz=0,s>.4){let t=s>6?3.6:2.2;c.vx=a/s*t,c.vz=o/s*t,n.x+=c.vx*e,n.z+=c.vz*e;let r=Math.atan2(-a,-o);n.yaw+=Math.atan2(Math.sin(r-n.yaw),Math.cos(r-n.yaw))*Math.min(1,e*9)}if(c.work=!n.recruitable&&s<=.4&&(n.job===`farm`||n.job===`cook`||n.job===`heal`||n.job===`build`),c.aimT=Math.max(0,c.aimT-e),n.group.position.set(n.x,this.groundY(n.x,n.z),n.z),Mh(n.group,n.yaw),!n.recruitable&&n.job===`guard`&&n.hp>10&&(n.atk-=e,n.atk<=0)){let e=this.builds.find(e=>e.kind===`tower`&&Math.hypot(e.x-n.x,e.z-n.z)<3),t=e?20:14,r=null,i=t;for(let e of this.zombies){if(!e.alive||e.dying>0)continue;let t=Math.hypot(e.x-n.x,e.z-n.z);t<i&&(i=t,r=e)}if(r&&this.res.ammo>=.5){n.atk=.8,this.res.ammo-=.5;let t=(9+n.combat*2.2)*(e?1.5:1)*(.6+n.morale/250);this.damageZombie(r,t,n.x,n.z,!1),this.tracer(new z(n.x,this.groundY(n.x,n.z)+(e?5.4:1.4),n.z),new z(r.x,r.y+1.1,r.z)),n.yaw=Math.atan2(-(r.x-n.x),-(r.z-n.z)),n.group.userData.aimT=1.4,Math.hypot(n.x-this.px,n.z-this.pz)<90&&this.audio.shot(`pistol`,this.at(n.x,n.z,1.4),this.occluded(n.x,n.z))}else n.atk=.3}}}updateTurrets(e){let t=this.upgrades.has(`sentries`);for(let n of this.builds){if(n.kind!==`turret`||this.power<=0||this.res.ammo<.3||(n.grow-=e,n.grow>0))continue;let r=null,i=24;for(let e of this.zombies){if(!e.alive||e.dying>0)continue;let t=Math.hypot(e.x-n.x,e.z-n.z);t<i&&(i=t,r=e)}if(!r){n.grow=.2;continue}n.grow=.32,this.res.ammo-=t?.2:.3,this.damageZombie(r,t?22:14,n.x,n.z,!1),n.group.getObjectByName(`gun`)&&(n.group.rotation.y=Math.atan2(-(r.x-n.x),-(r.z-n.z))),this.tracer(new z(n.x,n.group.position.y+1,n.z),new z(r.x,r.y+1.1,r.z)),Math.hypot(n.x-this.px,n.z-this.pz)<90&&this.audio.shot(`rifle`,this.at(n.x,n.z,1.1),this.occluded(n.x,n.z))}}colonyTick(e){let t=Hh(e,{survivors:this.survivors,builds:this.builds,res:this.res,isNight:this.isNight(),weather:this.weather,upgrades:this.upgrades,needs:m[this.difficulty].needs,rng:this.rng});this.power=t.power;for(let e of t.log)this.toast(e,e.includes(`bleeding`)||e.includes(`did not`)?`bad`:`loot`);for(let e of t.dead){let n=t.log.some(t=>t.startsWith(e.name));this.loseSurvivor(e,n?``:`${e.name} died`)}for(let e of t.scavReturns)e.s.x=A.x+2,e.s.z=A.z+3;for(let e of this.builds){if(e.kind!==`farm`&&e.kind!==`greenhouse`)continue;let t=e.group.getObjectByName(`crop`);t&&(t.scale.y=.25+e.grow*1.1)}}updateTime(e){let t=this.tod;this.tod+=e/300;let n=e=>t<e&&this.tod>=e;if(n(.74)&&(this.planRaid(),this.letterboxT=4,this.showBanner(`The herd is coming`,this.raidWarn,4),this.toast(`Dusk. ${this.raidQueue.length} of the dead are coming ${this.raidWarn}.`,`bad`),this.audio.horn()),n(.78)&&(this.raidActive=!0,this.raidSpawnT=0,this.lostThisNight=!1),this.tod>=1&&(--this.tod,this.day++),t<.22&&this.tod>=.22&&t<this.tod&&this.dawn(),this.raidQueue.length&&(this.raidSpawnT-=e,this.raidActive&&this.raidSpawnT<=0)){this.raidSpawnT=1.6;for(let e=0;e<2&&this.raidQueue.length;e++){let e=this.raidQueue.shift();this.liveCount()>=40&&this.cullFarAmbient(),this.spawnZombie(e.kind,e.x,e.z,!0)}}this.raidActive&&!this.raidQueue.length&&this.liveCount(!0)===0&&!this.isNight()&&(this.raidActive=!1)}cullFarAmbient(){let e=null,t=0;for(let n of this.zombies){if(!n.alive||n.raid)continue;let r=Math.hypot(n.x-this.px,n.z-this.pz);r>t&&(t=r,e=n)}e&&(e.alive=!1,e.group.visible=!1)}dawn(){if(!(this.hearth&&this.phase!==`dead`))return;this.stats.nights++,this.raidBonus=1,this.raidQueue=[];for(let e of this.zombies)e.alive&&e.raid&&(e.raid=!1);this.raidActive=!1;for(let e of this.survivors)e.recruitable||(e.morale=Math.min(100,e.morale+(this.lostThisNight?0:8)));this.weather=this.rng()>.65?this.rng()>.55?1:2:0;let e=this.weather===2?`A storm rolls in.`:this.weather===1?`Rain on the roofs.`:`Clear skies.`;this.letterboxT=3.5,this.showBanner(`Day ${this.day}`,this.lostThisNight?`The fire held. Not everyone did.`:`The fire held`,4),this.toast(`Dawn. ${e}`,`info`),this.audio.dawn();let t=0;for(let e of this.world.loots)!e.taken||e.special||Math.hypot(e.x-this.px,e.z-this.pz)<60||this.rng()<.35&&(e.taken=!1,e.mesh.visible=!0,t++);t&&this.toast(`${t} caches look worth another visit`,`info`),this.recruitTimer++;let n=this.survivors.filter(e=>e.recruitable).length;if(this.recruitTimer>=2&&n<2){this.recruitTimer=0;let e=u.filter(e=>e.id!==`home`&&e.danger<=3),t=e[Math.floor(this.rng()*e.length)],n=this.survivorRig(this.nextId),r=Wh(this.nextId++,this.rng,t.x,t.z+10,n,!0,new Set(this.survivors.map(e=>e.name)));this.survivors.push(r),this.toast(`Smoke over ${t.name}. Someone is alive out there.`,`good`)}for(let e of[...this.survivors])e.recruitable||e.morale>15||this.rng()<.4&&this.loseSurvivor(e,`${e.name} left in the night. Morale was too low.`);this.saveGame(!1)}maybeEvent(){let e=this.survivors.filter(e=>!e.recruitable&&!e.away),t=Gh(this.rng,{day:this.day,survivors:e.length,freeBeds:this.builds.filter(e=>e.kind===`bed`).length-e.length,radioMarked:this.radioMarked,dropActive:this.world.loots.some(e=>e.special===`drop`&&!e.taken),res:this.res},this.lastEvent);t&&(this.lastEvent=t,this.eventId=t,this.pre=this.phase,this.setPhase(`event`),this.audio.event())}resolveEvent(e){let t=this.eventId;if(!t)return;let n=D[t].choices[e];if(!n)return;if(n.cost&&!Nh(this.res,n.cost)){this.toast(`Can't afford: ${Ih(n.cost)}`,`bad`);return}n.cost&&Ph(this.res,n.cost);let r=this.survivors.filter(e=>!e.recruitable&&!e.away);if(t===`horde`){if(e===0){this.raidBonus=1.5;for(let e of r)e.morale=Math.min(100,e.morale+8);this.toast(`Tonight will be heavy. Your people stand taller.`,`info`)}else this.raidBonus=.6,this.toast(`The bait is laid. Fewer will come.`,`good`)}else if(t===`merchant`)e===0?(Fh(this.res,{meds:5}),this.toast(`Traded  ·  +5 meds`,`good`)):e===1?(Fh(this.res,{ammo:24}),this.toast(`Traded  ·  +24 ammo`,`good`)):this.toast(`The van rattles away`,`info`);else if(t===`lost`){if(e===0){let e=this.survivorRig(this.nextId),t=Wh(this.nextId++,this.rng,A.x+3,A.z+4,e,!1,new Set(this.survivors.map(e=>e.name)));this.survivors.push(t),this.stats.recruited++,this.toast(`${t.name} takes a bunk  ·  ${t.role}, ${t.trait.toLowerCase()}`,`good`)}else this.toast(`You send them down the road`,`info`)}else if(t===`dispute`){let t=r[Math.floor(this.rng()*r.length)],n=r.find(e=>e!==t);t&&n&&(e===0?(t.morale=Math.min(100,t.morale+10),n.morale=Math.max(0,n.morale-10),this.toast(`${t.name} is pleased. ${n.name} sulks.`,`info`)):(t.morale=Math.min(100,t.morale+5),n.morale=Math.min(100,n.morale+5),this.toast(`${t.name} and ${n.name} shake on it`,`good`)))}else if(t===`sick`){let t=r[Math.floor(this.rng()*r.length)];t&&(e===0?(t.hp=Math.min(100,t.hp+25),this.toast(`${t.name} sleeps it off`,`good`)):(this.hurtSurvivor(t,30),t.morale=Math.max(0,t.morale-10),this.survivors.includes(t)&&this.toast(`${t.name} burns with fever`,`bad`)))}else if(t===`raiders`){if(e===0)this.toast(`Tithe paid. Engines fade.`,`info`);else{let e=this.kindPool(!0);for(let t=0;t<5+Math.floor(this.day/2);t++){let t=(this.rng()-.5)*.8;this.spawnZombie(e[Math.floor(this.rng()*e.length)],A.x+Math.cos(t)*70,A.z+Math.sin(t)*70,!0)}this.raidActive=!0,this.toast(`The Iron Dogs drove the dead to your fence. From the east.`,`bad`),this.audio.horn()}}else if(t===`radio`){if(e===0){this.radioMarked=!0;let e=u.find(e=>e.id===`checkpoint`);this.world.spawnCrate(e.x-4,e.z+2,`military cache`,`cache`),this.toast(`A cache waits at the Checkpoint. It's on your map.`,`good`)}else this.toast(`Silence is a kind of safety`,`info`)}else if(t===`drop`){if(e===0){let e=u.filter(e=>e.danger>=3),t=e[Math.floor(this.rng()*e.length)],n=t.x+(this.rng()-.5)*20,r=t.z+14;this.world.spawnCrate(n,r,`supply drop`,`drop`);let i=this.kindPool(!1);for(let e=0;e<5;e++)this.spawnZombie(i[Math.floor(this.rng()*i.length)],n+(this.rng()-.5)*16,r+(this.rng()-.5)*16,!1);this.toast(`The crate came down near ${t.name}. So did the dead.`,`good`)}else this.toast(`You let it rot`,`info`)}this.eventId=``,this.closePanel()}findInteract(){if(this.phase!==`playing`)return null;if(this.driving)return{label:`Leave the ${this.driving.kind}`,key:`F`,run:()=>this.exitVehicle()};let e=null,t=1/0,n=(n,r,i)=>{n<r&&n<t&&(t=n,e=i)};for(let e of this.world.loots)e.taken||n(Math.hypot(e.x-this.px,e.z-this.pz),2.4,{label:`Scavenge ${e.label}`,key:`E`,run:()=>this.lootCrate(e)});for(let e of this.survivors)e.recruitable&&n(Math.hypot(e.x-this.px,e.z-this.pz),2.6,{label:this.res.food>=4?`Recruit ${e.name} (${e.role})  ·  4 food`:`${e.name} wants a meal first  ·  4 food`,key:`E`,run:()=>this.recruit(e)});for(let e of this.vehicles){let t=Math.hypot(e.mesh.position.x-this.px,e.mesh.position.z-this.pz);e.hp<=0?n(t,3.2,{label:`Repair the ${e.kind}  ·  6 metal`,key:`E`,run:()=>this.repairVehicle(e)}):n(t,3.2,{label:this.res.fuel>0?`Drive the ${e.kind}`:`Drive the ${e.kind} (no fuel)`,key:`E`,run:()=>this.enterVehicle(e)})}for(let e of this.builds){let t=Math.max(0,Math.hypot(e.x-this.px,e.z-this.pz)-Math.max(e.box.maxx-e.box.minx,e.box.maxz-e.box.minz)/2);if(e.kind===`radio`){n(t,2.2,{label:this.broadcastActive?`Broadcasting  ·  ${Math.floor(this.broadcastProgress*100)}%`:this.power>0?`Start the broadcast`:`The mast needs a fuelled generator`,key:`E`,run:()=>this.startBroadcast()});continue}if(e.kind===`hearth`&&n(t,1.6,{label:this.raidActive?`The hearth  ·  hold the line`:`Sit by the fire  ·  save`,key:`E`,run:()=>this.saveGame(!0)}),e.kind===`workshop`&&n(t,1.8,{label:`Workshop  ·  craft & upgrade`,key:`E`,run:()=>this.openPanel(`settle`)}),e.hp<e.maxHp-1&&e.kind!==`hearth`){let r=Math.max(1,Math.ceil((e.maxHp-e.hp)/15));n(t-.01,1.8,{label:`Repair ${b[e.kind].name.toLowerCase()} ${Math.ceil(e.hp)}/${e.maxHp}  ·  ${r} wood`,key:`E`,run:()=>this.repair(e)})}if(e.kind===`hearth`&&e.hp<e.maxHp-1){let r=Math.max(1,Math.ceil((e.maxHp-e.hp)/25));n(t-.01,1.6,{label:`Feed the fire ${Math.ceil(e.hp)}/${e.maxHp}  ·  ${r} wood`,key:`E`,run:()=>this.repair(e)})}}return e}lootCrate(e){e.taken=!0,e.mesh.visible=!1;let t=m[this.difficulty].loot,n=Bh(e.label,this.rng,t);Fh(this.res,n),this.stats.scavenged++,this.toast(`${e.label}  ·  ${Lh(n)||`empty`}`,`loot`),this.audio.pickup();let r=e.label.toLowerCase();(r.includes(`shop`)||r.includes(`diner`))&&!this.owned.includes(`shotgun`)&&(this.owned.push(`shotgun`),this.mag.shotgun=6,this.toast(`Found the Breacher — a shotgun. Press 3.`,`good`)),(r.includes(`ammo`)||r.includes(`armory`)||r.includes(`cache`))&&!this.owned.includes(`rifle`)&&(this.owned.push(`rifle`),this.mag.rifle=24,this.toast(`Found the Carbine — a rifle. Press 4.`,`good`)),e.special&&this.world.removeCrate(e)}recruit(e){if(this.res.food<4){this.toast(`${e.name} wants a meal first  ·  4 food`,`bad`);return}this.res.food-=4,e.recruitable=!1,e.x=A.x+2,e.z=A.z+3,this.stats.recruited++,this.toast(`${e.name} heads for the farm. ${e.trait}.`,`good`),this.audio.pickup()}repair(e){let t=e.kind===`hearth`?25:15,n=Math.ceil((e.maxHp-e.hp)/t),r=Math.min(n,Math.floor(this.res.wood));if(r<=0){this.toast(`Need wood`,`bad`);return}this.res.wood-=r,e.hp=Math.min(e.maxHp,e.hp+r*t),this.audio.build(),this.debris(e.x,e.z,3),this.toast(`Repaired  ·  −${r} wood`,`info`)}enterVehicle(e){this.driving=e,this.driveYaw=e.mesh.rotation.y,this.driveSpd=0,this.px=e.mesh.position.x,this.pz=e.mesh.position.z,this.reloadT=0,this.toast(this.res.fuel>0?`WASD to drive  ·  run them down  ·  F to get out`:`No fuel in the stores`,this.res.fuel>0?`info`:`bad`)}repairVehicle(e){if(this.res.metal<6){this.toast(`Need 6 metal`,`bad`);return}this.res.metal-=6,e.hp=100,this.toast(`The ${e.kind} coughs back to life`,`good`),this.audio.build()}craft(e){if(!this.has(`workshop`))return this.toast(`Build a workshop first`,`bad`);let t=n.find(t=>t.id===e);if(t){if(!Nh(this.res,t.cost))return this.toast(`Need ${Ih(t.cost)}`,`bad`);Ph(this.res,t.cost),Fh(this.res,t.gain),this.toast(`${t.name}  ·  ${Lh(t.gain)}`,`good`),this.audio.build()}}buyUpgrade(e){if(!this.has(`workshop`))return this.toast(`Build a workshop first`,`bad`);if(this.upgrades.has(e))return;let t=_[e];if(!Nh(this.res,t.cost))return this.toast(`Need ${Ih(t.cost)}`,`bad`);Ph(this.res,t.cost),this.upgrades.add(e);for(let e of this.builds){let t=e.maxHp;e.maxHp=Rh(e.kind,this.upgrades),e.hp+=e.maxHp-t}this.toast(`${t.name} — done`,`good`),this.audio.objective()}startBroadcast(){if(this.broadcastActive){this.toast(`Broadcasting  ·  ${Math.floor(this.broadcastProgress*100)}%${this.power>0?``:`  ·  no power!`}`,`info`);return}if(this.power<=0){this.toast(this.has(`generator`)?`The generator is out of fuel`:`Build a generator and keep it fuelled`,`bad`);return}this.broadcastActive=!0,this.broadcastPackT=50,this.showBanner(`On the air`,`Hold until someone answers. The dead will hear it too.`,4.5),this.audio.horn()}updateBroadcast(e){if(this.broadcastActive){if(!this.has(`radio`)){this.broadcastActive=!1;return}if(this.power>0&&(this.broadcastProgress+=e/300/C),this.broadcastPackT-=e,this.broadcastPackT<=0&&!this.isNight()){this.broadcastPackT=70+this.rng()*30;let e=this.rng()*Math.PI*2,t=this.kindPool(!0),n=3+Math.floor(this.day/3);for(let r=0;r<n;r++)this.spawnZombie(t[Math.floor(this.rng()*t.length)],A.x+Math.cos(e+r*.1)*75,A.z+Math.sin(e+r*.1)*75,!0);this.toast(`They heard the signal. More are coming.`,`bad`)}this.broadcastProgress>=1&&(this.broadcastProgress=1,this.broadcastActive=!1,this.objIndex=O.length,x(),this.setPhase(`won`),this.audio.victory())}}checkObjectives(){for(let e=0;e<3;e++){let e=O[this.objIndex];if(!e||!this.objectiveDone(e.id))return;e.reward&&Fh(this.res,e.reward),this.toast(`Done: ${e.title}${e.reward?`  ·  `+Lh(e.reward):``}`,`good`),this.audio.objective(),this.objIndex++}}objectiveProgress(){let e=O[this.objIndex];return e?e.id===`scavenge`?Math.min(e.target??0,this.stats.scavenged):e.id===`walls`?Math.min(e.target??0,this.builds.filter(e=>e.kind===`wall`||e.kind===`gate`).length):e.id===`rescue`?this.broadcastProgress:0:0}objectiveDone(e){switch(e){case`scavenge`:return this.stats.scavenged>=3;case`walls`:return this.builds.filter(e=>e.kind===`wall`||e.kind===`gate`).length>=4;case`recruit`:return!this.survivors.some(e=>e.id===this.nellId&&e.recruitable);case`night`:return this.stats.nights>=1;case`generator`:return this.has(`generator`);case`mast`:return this.has(`radio`);case`broadcast`:return this.broadcastActive||this.broadcastProgress>0;case`rescue`:return this.broadcastProgress>=1}}objectiveTarget(){let e=O[this.objIndex];if(!e)return null;if(e.id===`scavenge`){let e=null,t=1/0;for(let n of this.world.loots){if(n.taken)continue;let r=Math.hypot(n.x-this.px,n.z-this.pz);r<t&&(t=r,e=n)}return e?{x:e.x,z:e.z}:null}if(e.id===`recruit`){let e=this.survivors.find(e=>e.id===this.nellId);return e?{x:e.x,z:e.z}:null}if(e.id===`generator`)return{x:108,z:98};if(e.id===`broadcast`||e.id===`rescue`){let e=this.builds.find(e=>e.kind===`radio`);return e?{x:e.x,z:e.z}:null}return e.id===`mast`?{x:6,z:-172}:{x:A.x,z:A.z}}toast(e,t){let n=this.toasts[this.toasts.length-1];if(n&&n.text===e){this.toastExp.set(n.id,this.time+4);return}let r=this.toastId++;this.toasts=[...this.toasts.slice(-4),{id:r,text:e,tone:t}],this.toastExp.set(r,this.time+(t===`bad`||t===`good`?5:4))}tickToasts(e){if(!this.toasts.length)return;let t=this.toasts.filter(e=>(this.toastExp.get(e.id)??0)>this.time);if(t.length!==this.toasts.length){for(let e of this.toasts)t.includes(e)||this.toastExp.delete(e.id);this.toasts=t}}showBanner(e,t,n){this.banner=e,this.bannerSub=t,this.bannerT=n}panOf(e,t){let n=e-this.px,r=t-this.pz,i=Math.max(.01,Math.hypot(n,r));return(n*this.right.x+r*this.right.z)/i}spray(e,t,n,r,i=e-1,a=n){let o=e-i,s=n-a,c=Math.max(.001,Math.hypot(o,s));this.fx.blood(e,t,n,o/c,s/c,Math.min(1.6,r/5))}debris(e,t,n){this.fx.splinters(e,this.groundY(e,t)+.7,t,n>=10)}tracer(e,t){this.fx.tracer(e.x,e.y,e.z,t.x,t.y,t.z)}updateFx(e){for(let t of this.builds)if(t.hitT>0){t.hitT-=e;let n=Math.max(0,t.hitT)*.08;t.group.position.x=t.x+(this.rng()-.5)*n}else t.group.position.x!==t.x&&(t.group.position.x=t.x)}spawnWorldEmitters(){for(let e of this.worldEmitters)this.fx.removeEmitter(e);this.worldEmitters=this.world.fires.map(e=>this.fx.addEmitter(`fire`,e,26,.62))}attachEmitters(e){let t=[],n=e.group.position.y;if(e.kind===`hearth`&&t.push(this.fx.addEmitter(`fire`,new z(e.x,n+.12,e.z),60,1.15)),e.kind===`kitchen`){let r=b.kitchen,i=Math.cos(e.yaw),a=Math.sin(e.yaw),o=-r.w*.25,s=-r.d*.3;t.push(this.fx.addEmitter(`chimney`,new z(e.x+o*i+s*a,n+r.h+1.1,e.z-o*a+s*i),3,.8))}if(e.kind===`generator`){let r=b.generator,i=Math.cos(e.yaw),a=Math.sin(e.yaw),o=r.w*.25,s=-r.d*.15;t.push(this.fx.addEmitter(`exhaust`,new z(e.x+o*i+s*a,n+1.6,e.z-o*a+s*i),5,.6))}t.length&&this.buildEmitters.set(e,t)}traceShot(e,t,n,r){let i=e.x+t.x*n,a=e.y+t.y*n,o=e.z+t.z*n,s=r-n,c=1/0,l=new z(0,1,0),u=!1,d=this.world.grid.rayCast(i,a,o,t.x,t.y,t.z,s);d&&(c=d.t,l.set(d.nx,d.ny,d.nz),u=this.rng()<.25);for(let e of this.builds){let n=b[e.kind];if(n.passable)continue;let r={...e.box,miny:e.group.position.y,maxy:e.group.position.y+n.h},d=vm(i,a,o,t.x,t.y,t.z,r,Math.min(s,c));d&&d.t<c&&(c=d.t,l.set(d.nx,d.ny,d.nz),u=e.kind===`turret`||e.kind===`generator`||e.kind===`radio`)}let f=0;for(let e=0;e<Math.min(s,c);e+=.6){let n=i+t.x*e,r=a+t.y*e,s=o+t.z*e;if(r<this.groundY(n,s)){let n=f,r=e;for(let e=0;e<6;e++){let e=(n+r)/2;a+t.y*e<this.groundY(i+t.x*e,o+t.z*e)?r=e:n=e}c=r,this.terrain.normalAt(i+t.x*r,o+t.z*r,l),u=!1;break}f=e}return isFinite(c)?{t:n+c,p:new z(i+t.x*c,a+t.y*c,o+t.z*c),n:l,metal:u}:null}groundY(e,t){return this.terrain.heightAt(e,t)}at(e,t,n=1){return{x:e,y:this.groundY(e,t)+n,z:t}}occluded(e,t){let n=this.camera.position;return this.world.grid.segmentBlocked(n.x,n.z,e,t,this.groundY(e,t)+1.8)}surfaceAt(e,t){let n=this.groundY(e,t);if(-.32-n>.08)return`water`;if(Mf(e,t)<.2)return`road`;if(Math.abs(this.py-n)>.05&&this.py>n)return`wood`;let[r,i,a]=this.terrain.ctrlAt(e,t);return r+a+i*.6>.5?`dirt`:`grass`}updateAudio(e){let t=this.camera;t.getWorldDirection(this.tmp),this.audio.setListener(t.position,this.tmp),this.audio.setWeather(this.weather,df.wind[2]),this.hearth?this.audio.setFire(this.at(this.hearth.x,this.hearth.z,.4),Math.max(.25,this.hearth.hp/this.hearth.maxHp)):this.audio.setFire(null,0);let n=this.zombies.filter(e=>e.alive&&e.dying<=0&&(e.sees||e.alert>0)&&Math.hypot(e.x-this.px,e.z-this.pz)<35).length,r=Math.min(1,n/5+(this.raidActive?.35:0)+(this.health<35?.2:0));this.threatK=r;let i=this.tod>=.74&&this.tod<.78,a=this.phase===`title`?0:i?.85:this.isNight()?.5:this.broadcastActive?.6:0;this.audio.tick(e,this.phase===`title`||this.phase===`dead`?0:r,a);let o=bm(this.px,this.pz),s=Math.hypot(o.x-this.px,o.z-this.pz)<35&&(o.kind===`town`||o.kind===`hospital`||o.kind===`industrial`);this.audio.setSpace(+!!s),this.weather===2&&this.phase!==`title`&&(this.lightningT-=e,this.lightningT<=0&&(this.lightningT=5+this.rng()*14,this.skySys.lightning(),this.audio.thunder(300+this.rng()*2200))),this.captionT=Math.max(0,this.captionT-e)}worldCtx(){return{terrain:this.terrain,gen:this.texgen,foliage:this.settings.gfx.foliage}}seatVehicle(e,t,n,r){let i=1.5,a=.85,o=Math.sin(r),s=Math.cos(r),c=this.groundY(t+o*i,n+s*i),l=this.groundY(t-o*i,n-s*i),u=this.groundY(t+s*a,n-o*a),d=this.groundY(t-s*a,n+o*a);e.position.set(t,(c+l+u+d)/4,n),e.rotation.set(-Math.atan2(c-l,i*2),r,Math.atan2(u-d,a*2),`YXZ`)}updateLightPool(e){let t=this.world.lights;this.lightPoolT-=e;let n=1-this.skySys.state.daylight;if(this.lightPoolT<=0){this.lightPoolT=.25;let e=this.camera.position,n=t.map((t,n)=>({i:n,d:t.pos.distanceToSquared(e)})).sort((e,t)=>e.d-t.d).slice(0,this.lightPool.length);this.lightPool.forEach((e,r)=>{let i=n[r];e.userData.src=i&&i.d<8100?t[i.i]:null})}this.lightPool.forEach((e,t)=>{let r=e.userData.src;if(!r){e.intensity=0;return}let i=r.flicker>.2?1:dn.smoothstep(n,.25,.7);e.position.copy(r.pos),e.color.setHex(r.color),e.distance=r.range;let a=1+Math.sin(this.time*13+t*2.1)*r.flicker*.4+Math.sin(this.time*31+t)*r.flicker*.25;e.intensity=r.intensity*i*a});let r=ef(`lampGlow`);r.emissiveIntensity=.6+dn.smoothstep(n,.25,.7)*9}lowHealthK=0;updateLook(e){let t=this.skySys;t.update(this.tod,this.weather,e,this.time,this.px,this.pz);let n=t.state,r=this.post.params,i=1-n.daylight,a=Math.max(0,1-Math.abs(n.elev-3)/9),o=this.weather===2?1:this.weather===1?.6:0;r.exposure=n.exposure,r.wb.setRGB(1+a*.07-i*.1-o*.03,1+a*.01-i*.025,1-a*.1+i*.12+o*.05),r.saturation=1.22+a*.08-i*.3-o*.2,r.contrast=1.1+i*.04-o*.04,r.shadowTint.setRGB(.96,.99,1.05),r.highTint.setRGB(1.03+a*.04,1,.96-a*.05),r.lift.setRGB(.006,.008,.016).multiplyScalar(.35+i*.65),r.gain.setRGB(1,1,1),r.vignette=.22+i*.12;let s=n.elev>-3;r.sunDir.copy(s?n.sunDir:n.moonDir),r.sunColor.copy(s?n.glow:this.tmpColor.setRGB(.4,.48,.7)),r.shafts=(s?1:.4)*(this.weather===2?0:this.weather===1?.3:1);let c=this.phase===`dead`,l=c?.85:dn.clamp((42-this.health)/34,0,1);this.lowHealthK+=(l-this.lowHealthK)*Math.min(1,e*3),r.lowHealth=this.lowHealthK,r.hurt=Math.max(0,this.dmgT-.6)*2.5*Math.min(1,this.settings.shake+.3),this.phase===`title`?(r.dofAmount=.32,r.focus=this.camera.position.distanceTo(this.tmp.set(0,1.2,1.5))):c?(r.dofAmount=.45,r.focus=this.camera.position.distanceTo(this.tmp.set(this.px,this.py+.8,this.pz))):(r.dofAmount=0,r.focus=this.ads?14:9),this.audio.setNight(this.isNight())}tmpColor=new H;animate(e){this.animFrame++;let t=this.camera.position,n=this.groundFn;if(this.phase!==`title`){this.kickT=Math.max(0,this.kickT-e*9),this.aimHoldT=Math.max(0,this.aimHoldT-e),this.meleeT>=0&&(this.meleeT+=e/.38,this.meleeT>=1&&(this.meleeT=-1));let t=a[this.weapon];this.playerRig.update({dt:e,yaw:this.bodyYaw,vx:this.driving?0:this.pvx,vz:this.driving?0:this.pvz,aimPitch:(this.camPitch-.42)*.95,aiming:this.phase===`playing`&&(this.ads||this.aimHoldT>0)&&this.weapon!==`knife`,sprint:this.sprinting,weapon:this.weapon,reload:this.reloadT>0&&!t.melee?1-this.reloadT/t.reload:-1,recoil:this.kickT,melee:this.meleeT,ground:n}),this.playerRig.flash(this.flashT>0);let r=this.playerRig.muzzleWorld(this.muzzleV);r&&this.muzLight.position.copy(r),this.muzLight.intensity=this.flashT>0?16:0}for(let r=0;r<this.zombies.length;r++){let i=this.zombies[r];if(!i.alive||!i.group.visible)continue;let a=(i.x-t.x)**2+(i.z-t.z)**2,o=a>3025;o&&(this.animFrame+r)%2==1||i.rig.update({dt:o?e*2:e,yaw:i.yaw,vx:i.vx,vz:i.vz,ground:a<2025?n:void 0,scream:i.kind===`screamer`&&i.scream>6.2})}for(let t of this.survivors){if(t.away)continue;let r=t.group.userData;if(!r.rig)continue;let i=t.job===`guard`&&!t.recruitable;r.rig.setWeapon(i?`pistol`:null),r.rig.update({dt:e,yaw:t.yaw,vx:r.vx,vz:r.vz,work:r.work,aiming:r.aimT>0,weapon:i?`pistol`:null,aimPitch:.05,ground:n})}}visuals(e){lh(this.camera.position),this.updateLook(e),this.animate(e),this.updateLightPool(e),this.updateAudio(e),this.rain.update(e,this.camera,this.weather,this.time,this.skySys.state.daylight,this.skySys.flashAmount),this.world.foliage.update(this.camera,this.pushV.set(this.px,this.py,this.pz));let t=this.hearth?.group.getObjectByName(`flame`),n=this.hearth?Math.max(.25,this.hearth.hp/this.hearth.maxHp):0;if(t){let e=1+Math.sin(this.time*13)*.08+Math.sin(this.time*7.3)*.06;t.scale.set(n*e,n*(e+.1),n*e)}if(this.fireLight.intensity=this.hearth?(6+Math.sin(this.time*11)*1.2+Math.sin(this.time*23.7)*.6)*n:0,t&&(t.visible=!1),this.hearth){let e=this.buildEmitters.get(this.hearth)?.[0];e&&(e.rate=18+52*n,e.scale=.55+.6*n)}for(let[e,t]of this.buildEmitters)if(e.kind===`generator`)for(let e of t)e.on=this.power>0;{let t=1-this.skySys.state.daylight,n=.16+this.skySys.state.daylight*.95;this.fx.setLight(n*1.02,n,n*.97),t>.6&&this.weather===0&&this.phase!==`title`&&this.fx.fireflies(this.px,this.pz,.35*t);let r=df.wind[2]*1.6,i=this.camera.position;this.fx.update(e,this.camera,df.wind[0]*r,df.wind[1]*r,e=>e.distanceToSquared(i)<14400)}if(this.phase===`title`){let e=this.titleT;this.camera.position.set(Math.sin(e*.08)*16,7.5,18+Math.cos(e*.07)*5),this.camera.lookAt(0,1.2,1);return}let r=this.phase===`build`,i=this.phase===`dead`,a=this.settings.reduceMotion;this.letterboxT=Math.max(0,this.letterboxT-e);let s=i||this.phase===`won`||this.letterboxT>0?1:0;if(this.letterboxK+=(s-this.letterboxK)*Math.min(1,e*2.5),this.post.params.letterbox=this.letterboxK,this.photo){let e=this.photoDist,t=Math.cos(this.photoPitch);this.camPos.set(this.px+Math.sin(this.photoYaw)*t*e,this.py+1.2+Math.sin(this.photoPitch)*e,this.pz+Math.cos(this.photoYaw)*t*e),this.camPos.y=Math.max(this.camPos.y,this.groundY(this.camPos.x,this.camPos.z)+.3),this.camera.position.copy(this.camPos),this.camera.lookAt(this.px,this.py+1.1,this.pz),this.post.params.dofAmount=.5,this.post.params.focus=e,this.post.params.letterbox=0,this.drawMaps();return}if(i){this.deathCamA+=e*.22;let t=4.2;this.camPos.set(this.px+Math.cos(this.deathCamA)*t,this.py+2.3,this.pz+Math.sin(this.deathCamA)*t),this.camPos.y=Math.max(this.camPos.y,this.groundY(this.camPos.x,this.camPos.z)+.6),this.camera.position.lerp(this.camPos,1-Math.exp(-e*2)),this.camera.lookAt(this.px,this.py+.4,this.pz),this.drawMaps();return}let c=r?17:this.driving?9:this.ads?2.5:4.3,l=r?12:this.driving?2.6:this.ads?1.5:1.55,u=r?0:1.35,d=r?0:this.ads?.72:.82;if(this.tmp.copy(this.fwd).multiplyScalar(-Math.cos(this.camPitch)*c),this.camPos.set(this.px,this.py+l+Math.sin(this.camPitch)*c*.55,this.pz).add(this.tmp),this.camPos.x+=this.right.x*d,this.camPos.z+=this.right.z*d,!r){let t=this.tmp2.set(this.px+this.right.x*d*.5,this.py+1.6,this.pz+this.right.z*d*.5),n=this.tmp.copy(this.camPos).sub(t),r=n.length();n.divideScalar(Math.max(1e-4,r));let i=r,a=this.world.grid.rayCast(t.x,t.y,t.z,n.x,n.y,n.z,r);a&&(i=Math.min(i,a.t));for(let e of this.builds){let r=b[e.kind];if(r.passable||r.h<1.5)continue;let a={...e.box,miny:e.group.position.y,maxy:e.group.position.y+r.h},o=vm(t.x,t.y,t.z,n.x,n.y,n.z,a,i);o&&(i=Math.min(i,o.t))}let o=Math.max(.6,i-.3);this.camCol+=(o-this.camCol)*(o<this.camCol?1:Math.min(1,e*2.5)),this.camCol=Math.min(this.camCol,r),this.camPos.copy(t).addScaledVector(n,this.camCol)}if(!a&&!r&&!this.driving&&this.grounded&&this.speed>.6){let e=Math.min(1,this.speed/o)*(this.ads?.3:1);this.camPos.y+=Math.sin(this.bob*2)*.035*e,this.camPos.x+=this.right.x*Math.sin(this.bob)*.025*e,this.camPos.z+=this.right.z*Math.sin(this.bob)*.025*e}let f=Math.min(1,this.shake*1.6)*this.settings.shake*(a?.35:1),p=f*f,m=this.time,h=Math.sin(m*37.1)*.6+Math.sin(m*59.3+1.3)*.4,g=Math.sin(m*41.7+2.1)*.6+Math.sin(m*67.9+.7)*.4,_=Math.sin(m*29.3+4.2)*.7+Math.sin(m*51.1)*.3;this.camPos.x+=this.right.x*h*p*.18,this.camPos.z+=this.right.z*h*p*.18,this.camPos.y+=g*p*.12,this.camPos.y=Math.max(this.camPos.y,this.groundY(this.camPos.x,this.camPos.z)+.45),this.camera.position.lerp(this.camPos,1-Math.exp(-e*(this.ads?16:10))),this.lookAt.set(this.px+this.fwd.x*(r?6:2.4)+this.right.x*d*.4,this.py+u-(this.camPitch-.5)*.8,this.pz+this.fwd.z*(r?6:2.4)+this.right.z*d*.4),this.camera.lookAt(this.lookAt),p>.001&&(this.camera.rotateZ(_*p*.04),this.camera.rotateX(g*p*.015));let v=this.settings.fov*(this.ads?.78:1)+(this.sprinting&&!this.ads?7:0)*(a?.4:1)+(this.driving?Math.min(8,this.speed*.4):0)+this.dmgT*2.5*!a;Math.abs(this.camera.fov-v)>.05&&(this.camera.fov+=(v-this.camera.fov)*Math.min(1,e*9),this.camera.updateProjectionMatrix()),this.drawMaps()}mapData(){return{px:this.px,pz:this.pz,yaw:this.camYaw,builds:this.builds.map(e=>({x:e.x,z:e.z,w:e.box.maxx-e.box.minx,d:e.box.maxz-e.box.minz,hp:e.hp/e.maxHp,kind:e.kind})),zombies:this.zombies.filter(e=>e.alive&&e.dying<=0&&(e.raid||Math.hypot(e.x-this.px,e.z-this.pz)<70)).map(e=>({x:e.x,z:e.z,raid:e.raid})),survivors:this.survivors.filter(e=>!e.away).map(e=>({x:e.x,z:e.z,recruit:!!e.recruitable})),loots:this.world.loots.filter(e=>!e.taken).map(e=>({x:e.x,z:e.z,special:!!e.special})),vehicles:this.vehicles.map(e=>({x:e.mesh.position.x,z:e.mesh.position.z,wrecked:e.hp<=0})),objective:this.objectiveTarget(),t:this.time}}drawMaps(){if(this.hudAcc%6!=0)return;let e=l.mini,t=this.phase===`map`?l.big:null;if(!e&&!t)return;let n=this.mapData();if(e&&e.isConnected){let t=e.getContext(`2d`);if(t){let r=Math.min(2,window.devicePixelRatio||1),i=Math.round(e.clientWidth*r),a=Math.round(e.clientHeight*r);(e.width!==i||e.height!==a)&&(e.width=i,e.height=a),qh(t,i,a,this.px,this.pz,1.5*r,n,!1)}}if(t&&t.isConnected){let e=t.getContext(`2d`);if(e){let r=Math.min(2,window.devicePixelRatio||1),i=Math.round(t.clientWidth*r),a=Math.round(t.clientHeight*r);(t.width!==i||t.height!==a)&&(t.width=i,t.height=a),qh(e,i,a,0,0,Math.min(i,a)/430,n,!0)}}}perfPatch(){if(!this.settings.gfx.perfHud||this.time-this.perfT<.5)return{};this.perfT=this.time;let e=this.renderer.info.render,t=this.post.internalSize;return{perf:{fps:Math.round(1e3/Math.max(1,this.post.frameMs)),ms:Math.round(this.post.frameMs*10)/10,scale:Math.round(this.post.scale*100)/100,draws:e.calls,tris:e.triangles,res:`${t.w}×${t.h}`}}}clock(){let e=Math.floor(this.tod*24),t=Math.floor((this.tod*24-e)*60);return`${String(e).padStart(2,`0`)}:${String(t).padStart(2,`0`)}`}aimTarget(){if(this.phase!==`playing`||this.driving)return null;let e=this.aimRay(),t=this.tmp2.set(this.px,this.py+1.4,this.pz).sub(e.origin).dot(e.direction),n=null,r=1/0;for(let i of this.zombies){if(!i.alive||i.dying>0)continue;let a=s[i.kind],o=this.tmp.set(i.x,i.y+a.h*.55,i.z).sub(e.origin).dot(e.direction);if(o<t||o>70)continue;let c=e.origin.x+e.direction.x*o,l=e.origin.z+e.direction.z*o;(c-i.x)**2+(l-i.z)**2>(a.r*1.6)**2||o<r&&(r=o,n=i)}return n}syncHud(){if(this.hudAcc++,this.hudAcc%4!=0&&this.phase===`playing`||this.phase===`title`&&this.hudAcc%30!=0)return;let e=bm(this.px,this.pz),t=this.survivors.filter(e=>!e.recruitable),n=a[this.weapon],r=this.aimTarget(),i={};for(let e of Object.keys(this.res))i[e]=Math.floor(this.res[e]);S({phase:this.phase,day:this.day,clock:this.clock(),tod:this.tod,isNight:this.isNight(),weather:this.weather===2?`Storm`:this.weather===1?`Rain`:`Clear`,place:Math.hypot(this.px-A.x,this.pz-A.z)<46?`Hearth Farm`:e.name,placeDanger:Math.hypot(this.px-A.x,this.pz-A.z)<46?1:e.danger,health:this.health,stamina:this.stamina,hunger:this.hunger,thirst:this.thirst,weaponId:this.weapon,ammo:this.mag[this.weapon],mag:n.mag,reloading:this.reloadT>0?1-this.reloadT/n.reload:0,owned:[...this.owned],ads:this.ads,driving:!!this.driving,pop:t.length+1,morale:t.reduce((e,t)=>e+t.morale,0)/Math.max(1,t.length),res:i,cap:zh(this.builds),power:this.power,beds:this.builds.filter(e=>e.kind===`bed`).length,hearthHp:this.hearth?.hp??0,hearthMax:this.hearth?.maxHp??1,damaged:this.builds.filter(e=>e.kind!==`hearth`&&e.hp<e.maxHp*.5).length,raidActive:this.raidActive,raidLeft:this.liveCount(!0)+this.raidQueue.length,raidWarn:this.tod>=.74&&this.tod<.78?this.raidWarn:``,toasts:this.toasts,banner:this.banner,bannerSub:this.bannerSub,interact:this.interact?.label??(this.phase===`build`?this.buildReason:``),interactKey:this.interact?.key??``,eventId:this.eventId,survivors:t.map(e=>({id:e.id,name:e.name,role:e.role,job:e.job,hp:e.hp,morale:e.morale,hunger:e.hunger,fatigue:e.fatigue,trait:e.trait,combat:e.combat,farm:e.farm,build:e.build,medical:e.medical,away:e.away,awayLeft:e.away?Math.ceil(e.awayT*300):0})),objIndex:this.objIndex,objProgress:this.objectiveProgress(),coarse:this.input.coarse,locked:this.input.pointerLocked,buildId:this.buildId,buildValid:this.buildValid,buildReason:this.buildReason,seed:this.seed,difficulty:this.difficulty,stats:{...this.stats},target:r?{name:s[r.kind].name,hp:Math.max(0,r.hp),max:r.maxHp,armored:s[r.kind].frontArmor<1}:null,hitT:this.hitT,killT:this.killT,dmgDir:this.dmgDir,dmgT:this.dmgT,broadcastActive:this.broadcastActive,broadcastProgress:this.broadcastProgress,broadcastPowered:this.power>0,upgrades:[...this.upgrades],hasWorkshop:this.has(`workshop`),hasKitchen:this.has(`kitchen`),deathReason:this.deathReason,caption:this.captionT>0?this.captionText:``,photo:this.photo,...this.perfPatch()})}};function Vg(e,t,n){return e.minx<t.maxx-n&&e.maxx>t.minx+n&&e.minz<t.maxz-n&&e.maxz>t.minz+n}export{Bg as Game};