(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ci=1e3,cf=1001,pp=1002,mp=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,ee=33779,te=35840,F=35841,I=35842,ne=35843,L=36196,re=37492,ie=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,et=37817,tt=37818,nt=37819,rt=37820,it=37821,at=36492,ot=36494,st=36495,ct=36283,lt=36284,ut=36285,dt=36286,ft=2300,pt=2301,mt=2302,ht=2303,R=2400,gt=2401,_t=2402,en=3200,tn=`srgb`,z=`srgb-linear`,nn=`linear`,B=`srgb`,V=7680,rn=35044,an=`300 es`,on=2e3;function sn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var cn={};function ln(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function un(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=un(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=un(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dn(...e){let t=e.join(` `);t in cn||(cn[t]=!0,H(...e))}var fn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},mn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),hn=Math.PI/180,gn=180/Math.PI;function _n(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(mn[e&255]+mn[e>>8&255]+mn[e>>16&255]+mn[e>>24&255]+`-`+mn[t&255]+mn[t>>8&255]+`-`+mn[t>>16&15|64]+mn[t>>24&255]+`-`+mn[n&63|128]+mn[n>>8&255]+`-`+mn[n>>16&255]+mn[n>>24&255]+mn[r&255]+mn[r>>8&255]+mn[r>>16&255]+mn[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function er(e,t,n){return(1-n)*e+n*t}function tr(e){return 2**Math.floor(Math.log2(e))}function nr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function rr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=nr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ir(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=nr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ar=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return or.copy(this).projectOnVector(e),this.sub(or)}reflect(e){return this.sub(or.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},or=new K,sr=new ar,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cr.makeScale(e,t)),this}rotate(e){return dn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cr.makeRotation(-e)),this}translate(e,t){return dn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cr=new q,lr=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ur=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),dr=function(){let e={enabled:!0,workingColorSpace:z,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fr(e.r),e.g=fr(e.g),e.b=fr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pr(e.r),e.g=pr(e.g),e.b=pr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?nn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[z]:{primaries:t,whitePoint:r,transfer:nn,toXYZ:lr,fromXYZ:ur,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:r,transfer:B,toXYZ:lr,fromXYZ:ur,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),e}();function fr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mr,hr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=sn(`canvas`)),mr.width=e.width,mr.height=e.height;let t=mr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=sn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fr(t[e]/255)*255):t[e]=fr(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gr=0,_r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=_n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ei(r[t].image)):e.push(ei(r[t]))}else e=ei(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ei(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var ti=0,ni=new K,ri=class e extends pn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=cf,i=cf,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=_n(),this.name=``,this.source=new _r(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ni).x}get height(){return this.source.getSize(ni).y}get depth(){return this.source.getSize(ni).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x-=Math.floor(e.x);break;case cf:e.x=e.x<0?0:1;break;case pp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y-=Math.floor(e.y);break;case cf:e.y=e.y<0?0:1;break;case pp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null,ri.DEFAULT_MAPPING=300,ri.DEFAULT_ANISOTROPY=1;var ii=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ai=class extends pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ii(0,0,e,t),this.scissorTest=!1,this.viewport=new ii(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ri({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},oi=class extends ai{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},si=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mp,this.minFilter=mp,this.wrapR=cf,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mp,this.minFilter=mp,this.wrapR=cf,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},li=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ui.setFromMatrixColumn(e,0).length(),i=1/ui.setFromMatrixColumn(e,1).length(),a=1/ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fi,e,pi)}lookAt(e,t,n){let r=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),mi.crossVectors(n,gi),mi.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),mi.crossVectors(n,gi)),mi.normalize(),hi.crossVectors(gi,mi),r[0]=mi.x,r[4]=hi.x,r[8]=gi.x,r[1]=mi.y,r[5]=hi.y,r[9]=gi.y,r[2]=mi.z,r[6]=hi.z,r[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ui.set(r[0],r[1],r[2]).length(),o=ui.set(r[4],r[5],r[6]).length(),s=ui.set(r[8],r[9],r[10]).length();i<0&&(a=-a),di.copy(this);let c=1/a,l=1/o,u=1/s;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=l,di.elements[5]*=l,di.elements[6]*=l,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ui=new K,di=new li,fi=new K(0,0,0),pi=new K(1,1,1),mi=new K,hi=new K,gi=new K,_i=new li,ea=new ar,ta=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _i.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_i,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ea.setFromEuler(this),this.setFromQuaternion(ea,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ta.DEFAULT_ORDER=`XYZ`;var na=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ra=0,ia=new K,aa=new ar,oa=new li,sa=new K,ca=new K,la=new K,ua=new ar,da=new K(1,0,0),fa=new K(0,1,0),pa=new K(0,0,1),ma={type:`added`},ha={type:`removed`},ga={type:`childadded`,child:null},_a={type:`childremoved`,child:null},eo=!0,to=!0,no=class e extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ra++}),this.uuid=_n(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new ta,r=new ar,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new li},normalMatrix:{value:new q}}),this.matrix=new li,this.matrixWorld=new li,this.matrixAutoUpdate=eo,this.matrixWorldAutoUpdate=to,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(da,e)}rotateY(e){return this.rotateOnAxis(fa,e)}rotateZ(e){return this.rotateOnAxis(pa,e)}translateOnAxis(e,t){return ia.copy(e).applyQuaternion(this.quaternion),this.position.add(ia.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(da,e)}translateY(e){return this.translateOnAxis(fa,e)}translateZ(e){return this.translateOnAxis(pa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oa.lookAt(ca,sa,this.up):oa.lookAt(sa,ca,this.up),this.quaternion.setFromRotationMatrix(oa),r&&(oa.extractRotation(r.matrixWorld),aa.setFromRotationMatrix(oa),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ma),ga.child=e,this.dispatchEvent(ga),ga.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ha),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ma),ga.child=e,this.dispatchEvent(ga),ga.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,la),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,ua,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),eo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),eo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),to}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),to=e}};no.DEFAULT_UP=new K(0,1,0);var ro=class extends no{constructor(){super(),this.isGroup=!0,this.type=`Group`}},io={type:`move`},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ro,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ro,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ro,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(io)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ro;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},so={h:0,s:0,l:0},co={h:0,s:0,l:0};function lo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var uo=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dr.workingColorSpace){return this.r=e,this.g=t,this.b=n,dr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dr.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=lo(i,r,e+1/3),this.g=lo(i,r,e),this.b=lo(i,r,e-1/3)}return dr.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=oo[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return dr.workingToColorSpace(fo.copy(this),e),Math.round(W(fo.r*255,0,255))*65536+Math.round(W(fo.g*255,0,255))*256+Math.round(W(fo.b*255,0,255))}getHexString(e=tn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dr.workingColorSpace){dr.workingToColorSpace(fo.copy(this),t);let n=fo.r,r=fo.g,i=fo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=dr.workingColorSpace){return dr.workingToColorSpace(fo.copy(this),t),e.r=fo.r,e.g=fo.g,e.b=fo.b,e}getStyle(e=tn){dr.workingToColorSpace(fo.copy(this),e);let t=fo.r,n=fo.g,r=fo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(so),this.setHSL(so.h+e,so.s+t,so.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(so),e.getHSL(co),so.s===0&&(so.h=co.h),co.s===0&&(co.h=so.h);let n=er(so.h,co.h,t),r=er(so.s,co.s,t),i=er(so.l,co.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fo=new uo;uo.NAMES=oo;var po=class extends no{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mo=new K,ho=new K,go=new K,_o=new K,es=new K,ts=new K,ns=new K,rs=new K,is=new K,as=new K,os=new ii,ss=new ii,cs=new ii,ls=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mo.subVectors(e,t),r.cross(mo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mo.subVectors(r,t),ho.subVectors(n,t),go.subVectors(e,t);let a=mo.dot(mo),o=mo.dot(ho),s=mo.dot(go),c=ho.dot(ho),l=ho.dot(go),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_o)!==null&&_o.x>=0&&_o.y>=0&&_o.x+_o.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_o)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_o.x),s.addScaledVector(a,_o.y),s.addScaledVector(o,_o.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return os.setScalar(0),ss.setScalar(0),cs.setScalar(0),os.fromBufferAttribute(e,t),ss.fromBufferAttribute(e,n),cs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(os,i.x),a.addScaledVector(ss,i.y),a.addScaledVector(cs,i.z),a}static isFrontFacing(e,t,n,r){return mo.subVectors(n,t),ho.subVectors(e,t),mo.cross(ho).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mo.subVectors(this.c,this.b),ho.subVectors(this.a,this.b),mo.cross(ho).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;es.subVectors(r,n),ts.subVectors(i,n),rs.subVectors(e,n);let s=es.dot(rs),c=ts.dot(rs);if(s<=0&&c<=0)return t.copy(n);is.subVectors(e,r);let l=es.dot(is),u=ts.dot(is);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(es,a);as.subVectors(e,i);let f=es.dot(as),p=ts.dot(as);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ts,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ns.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ns,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},us=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fs):fs.fromBufferAttribute(r,t),fs.applyMatrix4(e.matrixWorld),this.expandByPoint(fs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ps.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ps.copy(e.boundingBox)),ps.applyMatrix4(e.matrixWorld),this.union(ps)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fs),fs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(nc),rc.subVectors(this.max,nc),ms.subVectors(e.a,nc),hs.subVectors(e.b,nc),gs.subVectors(e.c,nc),!sc(oc,ms,hs,gs,rc)))return!1;_s.subVectors(hs,ms),ec.subVectors(gs,hs),tc.subVectors(ms,gs);let t=[0,-_s.z,_s.y,0,-ec.z,ec.y,0,-tc.z,tc.y,_s.z,0,-_s.x,ec.z,0,-ec.x,tc.z,0,-tc.x,-_s.y,_s.x,0,-ec.y,ec.x,0,-tc.y,tc.x,0];return sc(t,ms,hs,gs,rc)?(ic.crossVectors(_s,ec),t=[ic.x,ic.y,ic.z],sc(t,ms,hs,gs,rc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ds)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ds=[new K,new K,new K,new K,new K,new K,new K,new K],fs=new K,ps=new us,ms=new K,hs=new K,gs=new K,_s=new K,ec=new K,tc=new K,nc=new K,rc=new K,ic=new K,ac=new K,oc=[1,0,0,0,1,0,0,0,1];function sc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ac.fromArray(e,a);let o=i.x*Math.abs(ac.x)+i.y*Math.abs(ac.y)+i.z*Math.abs(ac.z),s=t.dot(ac),c=n.dot(ac),l=r.dot(ac);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var cc=new K,lc=new G,uc=0,dc=class extends pn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=rn,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:nr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXY(t,lc.x,lc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix4(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyNormalMatrix(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.transformDirection(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?rr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ir(e,this.array):Math.round(e*t)}},fc=class extends dc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},pc=class extends dc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},mc=class extends dc{constructor(e,t,n){super(new Float32Array(e),t,n)}},hc=new us,gc=new K,_c=new K,el=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?hc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gc.subVectors(e,this.center);let t=gc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(gc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gc.copy(e.center).add(_c)),this.expandByPoint(gc.copy(e.center).sub(_c)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tl=0,nl=new li,rl=new no,il=new K,al=new us,ol=new us,sl=new K,cl=new K,ll=new K,ul=class e extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tl++}),this.uuid=_n(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?pc:fc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nl.makeRotationFromQuaternion(e),this.applyMatrix4(nl),this}rotateX(e){return nl.makeRotationX(e),this.applyMatrix4(nl),this}rotateY(e){return nl.makeRotationY(e),this.applyMatrix4(nl),this}rotateZ(e){return nl.makeRotationZ(e),this.applyMatrix4(nl),this}translate(e,t,n){return nl.makeTranslation(e,t,n),this.applyMatrix4(nl),this}scale(e,t,n){return nl.makeScale(e,t,n),this.applyMatrix4(nl),this}lookAt(e){return rl.lookAt(e),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(il).negate(),this.translate(il.x,il.y,il.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new mc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];al.setFromBufferAttribute(n),this.morphTargetsRelative?(cl.addVectors(this.boundingBox.min,al.min),ll.addVectors(this.boundingBox.max,al.max),this.boundingBox.expandByPoint(cl),this.boundingBox.expandByPoint(ll)):(this.boundingBox.expandByPoint(al.min),this.boundingBox.expandByPoint(al.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new el);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(al.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ol.setFromBufferAttribute(n),this.morphTargetsRelative?(cl.addVectors(al.min,ol.min),ll.addVectors(al.max,ol.max),al.expandByPoint(cl),al.expandByPoint(ll)):(al.expandByPoint(ol.min),al.expandByPoint(ol.max))}al.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)sl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(sl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)sl.fromBufferAttribute(a,t),o&&(il.fromBufferAttribute(e,t),sl.add(il)),r=Math.max(r,n.distanceToSquared(sl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new dc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new dc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sl.fromBufferAttribute(e,t),sl.normalize(),e.setXYZ(t,sl.x,sl.y,sl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new dc(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},dl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=rn,this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fl(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=_n()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var pl=new K,ml=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:nr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix4(e),this.setXYZ(t,pl.x,pl.y,pl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.applyNormalMatrix(e),this.setXYZ(t,pl.x,pl.y,pl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.transformDirection(e),this.setXYZ(t,pl.x,pl.y,pl.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ln(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new dc(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ln(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?rr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ir(e,this.data.array):Math.round(e*t)}},hl=new K,gl=new K,_l=new q,eu=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hl.subVectors(n,t).cross(gl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(hl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_l.getNormalMatrix(e),r=this.coplanarPoint(hl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tu=0,nu=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=_n(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new uo(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=V,this.stencilZFail=V,this.stencilZPass=V,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new uo().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new eu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ru=new K,iu=new K,au=new K,ou=new K,su=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ru)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ru.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ru.copy(this.origin).addScaledVector(this.direction,t),ru.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){iu.copy(e).add(t).multiplyScalar(.5),au.copy(t).sub(e).normalize(),ou.copy(this.origin).sub(iu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(au),o=ou.dot(this.direction),s=-ou.dot(au),c=ou.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(iu).addScaledVector(au,d),f}intersectSphere(e,t){if(e.radius<0)return null;ru.subVectors(e.center,this.origin);let n=ru.dot(this.direction),r=ru.dot(ru)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ru)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,F=T-P*D,I=E-ee*D,ne=O-P*A,L=k-ee*A,re=j-P*N,ie=M-ee*N,ae=re*L-ie*ne,oe=F*ie-I*re,se=ne*I-L*F;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=te*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cu=class extends nu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new uo(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lu=new li,uu=new su,du=new el,fu=new K,pu=new K,mu=new K,hu=new K,gu=new K,_u=new K,ed=new K,td=new G,nd=new G,rd=new G,id=new ii,ad=new ii,od=new K,sd=new K,cd=class extends no{constructor(e=new ul,t=new cu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ad.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(id.fromBufferAttribute(a[e],t),o?ad.addScaledVector(id,r):ad.addScaledVector(id.sub(n),r))}n.add(ad)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),du.copy(n.boundingSphere),du.applyMatrix4(i),uu.copy(e.ray).recast(e.near),du.containsPoint(uu.origin)===!1&&(uu.intersectSphere(du,fu)===null||uu.origin.distanceToSquared(fu)>(e.far-e.near)**2)||(lu.copy(i).invert(),uu.copy(e.ray).applyMatrix4(lu),(n.boundingBox===null||uu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,uu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ld(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ld(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ld(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ld(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ld(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,pu),e.getVertexAttribute(`position`,c,mu),e.getVertexAttribute(`position`,l,hu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;sd.copy(s),sd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(sd);return c<n.near||c>n.far?null:{distance:c,point:sd.clone(),object:e}}(e,t,n,r,pu,mu,hu,od);if(u){let t=new K;ls.getBarycoord(od,pu,mu,hu,t),i&&(e.getVertexAttribute(`uv`,s,td),e.getVertexAttribute(`uv`,c,nd),e.getVertexAttribute(`uv`,l,rd),u.uv=new G().addScaledVector(td,t.x).addScaledVector(nd,t.y).addScaledVector(rd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,td),e.getVertexAttribute(`uv1`,c,nd),e.getVertexAttribute(`uv1`,l,rd),u.uv1=new G().addScaledVector(td,t.x).addScaledVector(nd,t.y).addScaledVector(rd,t.z)),o&&(e.getVertexAttribute(`normal`,s,gu),e.getVertexAttribute(`normal`,c,_u),e.getVertexAttribute(`normal`,l,ed),u.normal=new K().addScaledVector(gu,t.x).addScaledVector(_u,t.y).addScaledVector(ed,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};ls.getNormal(pu,mu,hu,n.normal),u.face=n,u.barycoord=t}return u}var ud=class extends ri{constructor(e=null,t=1,n=1,r,i,a,o,s,c=mp,l=mp,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dd=new el,fd=new G(.5,.5),pd=new K,md=class{constructor(e=new eu,t=new eu,n=new eu,r=new eu,i=new eu,a=new eu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dd)}intersectsSprite(e){return dd.center.set(0,0,0),dd.radius=.7071067811865476+fd.distanceTo(e.center),dd.applyMatrix4(e.matrixWorld),this.intersectsSphere(dd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pd.x=r.normal.x>0?e.max.x:e.min.x,pd.y=r.normal.y>0?e.max.y:e.min.y,pd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hd=new li,gd=class e{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new md),n[e].setFromProjectionMatrix(hd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new md),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_d=class extends ri{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ef=class extends ri{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tf=class extends ri{constructor(e,t,n=m,r,i,a,o=mp,s=mp,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nf=class extends tf{constructor(e,t=m,n=301,r,i,a=mp,o=mp,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rf=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},af=class e extends ul{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new mc(c,3)),this.setAttribute(`normal`,new mc(l,3)),this.setAttribute(`uv`,new mc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},of=class e extends ul{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new mc(p,3)),this.setAttribute(`normal`,new mc(m,3)),this.setAttribute(`uv`,new mc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function sf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lf(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function t(e){let t={};for(let n=0;n<e.length;n++){let r=sf(e[n]);for(let e in r)t[e]=r[e]}return t}function lf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dr.workingColorSpace}var df={clone:sf,merge:t},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mf=class extends nu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new uo().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ii().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new li().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hf=class extends mf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gf=class extends nu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=en,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_f=class extends nu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ep(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function tp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var np=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rp=class extends np{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:R,endingEnd:R}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gt:i=e,o=2*t-n;break;case _t:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gt:a=e,s=2*n-t;break;case _t:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ip=class extends np{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ap=class extends np{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},op=class extends np{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=lp(n,t,g,y,r);i[p]=sp(x,o,_,b,m)}return i}};function sp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function cp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function lp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=sp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=cp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var up=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ep(t,this.TimeBufferType),this.values=ep(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ep(e.times,Array),values:ep(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),tp(e.settings)&&(n.settings={inTangents:ep(e.settings.inTangents,Array),outTangents:ep(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new op(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ft:t=this.InterpolantFactoryMethodDiscrete;break;case pt:t=this.InterpolantFactoryMethodLinear;break;case mt:t=this.InterpolantFactoryMethodSmooth;break;case ht:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ft;case this.InterpolantFactoryMethodLinear:return pt;case this.InterpolantFactoryMethodSmooth:return mt;case this.InterpolantFactoryMethodBezier:return ht}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;tp(this.settings)&&(dp(this.settings.inTangents,e),dp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;tp(this.settings)&&(fp(this.settings.inTangents,e),fp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,tp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function dp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function fp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}up.prototype.ValueTypeName=``,up.prototype.TimeBufferType=Float32Array,up.prototype.ValueBufferType=Float32Array,up.prototype.DefaultInterpolation=pt;var n=class extends up{constructor(e,t,n){super(e,t,n)}};n.prototype.ValueTypeName=`bool`,n.prototype.ValueBufferType=Array,n.prototype.DefaultInterpolation=ft,n.prototype.InterpolantFactoryMethodLinear=void 0,n.prototype.InterpolantFactoryMethodSmooth=void 0;var r=class extends up{constructor(e,t,n,r){super(e,t,n,r)}};r.prototype.ValueTypeName=`color`;var hp=class extends up{constructor(e,t,n,r){super(e,t,n,r)}};hp.prototype.ValueTypeName=`number`;var gp=class extends np{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ar.slerpFlat(i,0,a,c-o,a,c,s);return i}},_p=class extends up{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gp(this.times,this.values,this.getValueSize(),e)}};_p.prototype.ValueTypeName=`quaternion`,_p.prototype.InterpolantFactoryMethodSmooth=void 0;var em=class extends up{constructor(e,t,n){super(e,t,n)}};em.prototype.ValueTypeName=`string`,em.prototype.ValueBufferType=Array,em.prototype.DefaultInterpolation=ft,em.prototype.InterpolantFactoryMethodLinear=void 0,em.prototype.InterpolantFactoryMethodSmooth=void 0;var tm=class extends up{constructor(e,t,n,r){super(e,t,n,r)}};tm.prototype.ValueTypeName=`vector`;var nm=new K,rm=new ar,im=new K,am=class extends no{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new li,this.projectionMatrix=new li,this.projectionMatrixInverse=new li,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nm,rm,im),im.x===1&&im.y===1&&im.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nm,rm,im.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(nm,rm,im),im.x===1&&im.y===1&&im.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nm,rm,im.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},om=new K,sm=new G,cm=new G,lm=class extends am{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gn*2*Math.atan(Math.tan(hn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){om.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(om.x,om.y).multiplyScalar(-e/om.z),om.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(om.x,om.y).multiplyScalar(-e/om.z)}getViewSize(e,t){return this.getViewBounds(e,sm,cm),t.subVectors(cm,sm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},um=class extends am{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dm=-90,fm=1,pm=class extends no{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new lm(dm,fm,e,t);r.layers=this.layers,this.add(r);let i=new lm(dm,fm,e,t);i.layers=this.layers,this.add(i);let a=new lm(dm,fm,e,t);a.layers=this.layers,this.add(a);let o=new lm(dm,fm,e,t);o.layers=this.layers,this.add(o);let s=new lm(dm,fm,e,t);s.layers=this.layers,this.add(s);let c=new lm(dm,fm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mm=class extends lm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hm=RegExp(`[\\[\\]\\.:\\/]`,`g`),gm=`[^\\[\\]\\.:\\/]`,_m=`((?:WC+[\\/:])*)`.replace(`WC`,gm),eh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gm),th=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gm),nh=RegExp(`^`+_m+`([^\\[\\]:\\/]+)?`+eh+th+`$`),rh=[`material`,`materials`,`bones`,`map`],ih=[`__proto__`,`constructor`,`prototype`],ah=class{constructor(e,t,n){let r=n||oh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},oh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hm,``)}static parseTrackName(e){let t=nh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ih.includes(r)||ih.includes(n.objectIndex)||ih.includes(i)||ih.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oh.Composite=ah,oh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},oh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},oh.prototype.GetterByBindingType=[oh.prototype._getValue_direct,oh.prototype._getValue_array,oh.prototype._getValue_arrayElement,oh.prototype._getValue_toArray],oh.prototype.SetterByBindingTypeAndVersioning=[[oh.prototype._setValue_direct,oh.prototype._setValue_direct_setNeedsUpdate,oh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oh.prototype._setValue_array,oh.prototype._setValue_array_setNeedsUpdate,oh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oh.prototype._setValue_arrayElement,oh.prototype._setValue_arrayElement_setNeedsUpdate,oh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oh.prototype._setValue_fromArray,oh.prototype._setValue_fromArray_setNeedsUpdate,oh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sh=new li,ch=class{constructor(e,t,n=0,r=1/0){this.ray=new su(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return sh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sh),this}intersectObject(e,t=!0,n=[]){return uh(e,this,n,t),n.sort(lh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)uh(e[r],this,n,t);return n.sort(lh),n}};function lh(e,t){return e.distance-t.distance}function uh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)uh(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var dh=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),fh=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&H(`DataUtils.toHalfFloat(): Value out of range.`),e=W(e,-65504,65504),dh.floatView[0]=e;let t=dh.uint32View[0],n=t>>23&511;return dh.baseTable[n]+((t&8388607)>>dh.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return dh.uint32View[0]=dh.mantissaTable[dh.offsetTable[t]+(e&1023)]+dh.exponentTable[t],dh.floatView[0]}(e)}};function ph(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case ne:return Math.max(e,16)*Math.max(t,8)/4;case te:case I:return Math.max(e,8)*Math.max(t,8)/2;case L:case re:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case at:case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function mh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},gh=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _d(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new af(5,5,5),i=new mf({name:`CubemapFromEquirect`,uniforms:sf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new cd(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new pm(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_h=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pm(1,10,null),this._boxMesh=new cd(new af(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ng(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ng(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eg(e,t,n){return new gh(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:z,depthBuffer:n})}function tg(e,t,n){return new mf({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ng(e){return tg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function rg(e){return tg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ig=256,ag=256,og=512,sg=class{constructor(e){this._cubeMapGenerator=new _h(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(tr(6/i),16),ig),s=Math.min(2*a,ag),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=eg(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tr(n),ag),og);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new uo(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new uo(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new uo(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new uo(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},cg={basic:{uniforms:t([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:t([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new uo(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:t([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new uo(0)},specular:{value:new uo(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:t([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new uo(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:t([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new uo(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:t([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:t([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:t([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:t([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:t([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:t([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:t([Y.common,Y.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:t([Y.lights,Y.fog,{color:{value:new uo(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};cg.physical={uniforms:t([cg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new uo(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new uo(0)},specularColor:{value:new uo(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var lg={r:0,b:0,g:0},ug=new li,dg=new q;dg.set(-1,0,0,0,1,0,0,0,1);function fg(e,t,n,r,i,a){let o=new uo(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new sg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(lg,uf(e)),n.buffers.color.setClear(lg.r,lg.g,lg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new cd(new af(1,1,1),new mf({name:`BackgroundCubeMaterial`,uniforms:sf(cg.backgroundCube.uniforms),vertexShader:cg.backgroundCube.vertexShader,fragmentShader:cg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dg),l.material.toneMapped=dr.getTransfer(i.colorSpace)!==B,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new cd(new of(2,2),new mf({name:`BackgroundMaterial`,uniforms:sf(cg.background.uniforms),vertexShader:cg.background.vertexShader,fragmentShader:cg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=dr.getTransfer(i.colorSpace)!==B,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function pg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function mg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function hg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function gg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new eu,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _g=256,e_=3,t_=20,n_=256,r_=16,i_=3,a_=new K,o_=new uo,s_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _h(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=a_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(o_));let h=new pm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_g,tr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_g:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=eg(e,!1,!1),n=Math.log2(e)-e_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${n_}u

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
	`),this._integrationMaterial=tg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r_}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/r_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-i_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(n_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t_}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function c_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new s_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new s_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new gh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function l_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function u_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?pc:fc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function d_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function f_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function p_(e,t,n){let r=new WeakMap,i=new ii;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new si(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function m_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var h_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function g_(e,t,n,r,i,a){let o=new oi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ul;u.setAttribute(`position`,new mc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new mc([0,2,0,0,2,0],2));let d=new hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new cd(u,d),p=new um(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new oi(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new oi(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new tf(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},dr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=h_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var __=new ri,e1=new tf(1,1),t1=new nf(1),n1=new si,r1=new e,i1=new _d,a1=[],o1=[],s1=new Float32Array(16),c1=new Float32Array(9),l1=new Float32Array(4);function u1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=a1[i];if(a===void 0&&(a=new Float32Array(i),a1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function d1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function f1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function p1(e,t){let n=o1[t];n===void 0&&(n=new Int32Array(t),o1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function m1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d1(n,t))return;e.uniform2fv(this.addr,t),f1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(d1(n,t))return;e.uniform3fv(this.addr,t),f1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d1(n,t))return;e.uniform4fv(this.addr,t),f1(n,t)}}function e0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),f1(n,t)}else{if(d1(n,r))return;l1.set(r),e.uniformMatrix2fv(this.addr,!1,l1),f1(n,r)}}function t0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),f1(n,t)}else{if(d1(n,r))return;c1.set(r),e.uniformMatrix3fv(this.addr,!1,c1),f1(n,r)}}function n0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),f1(n,t)}else{if(d1(n,r))return;s1.set(r),e.uniformMatrix4fv(this.addr,!1,s1),f1(n,r)}}function r0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function i0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d1(n,t))return;e.uniform2iv(this.addr,t),f1(n,t)}}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d1(n,t))return;e.uniform3iv(this.addr,t),f1(n,t)}}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d1(n,t))return;e.uniform4iv(this.addr,t),f1(n,t)}}function s0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d1(n,t))return;e.uniform2uiv(this.addr,t),f1(n,t)}}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d1(n,t))return;e.uniform3uiv(this.addr,t),f1(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d1(n,t))return;e.uniform4uiv(this.addr,t),f1(n,t)}}function d0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function f0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?d0(e1):__,n.setTexture2D(t||a,i)}function p0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||r1,i)}function m0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?d0(t1):i1,n.setTextureCube(t||a,i)}function h0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||n1,i)}function g0(e,t){e.uniform1fv(this.addr,t)}function _0(e,t){let n=u1(t,this.size,2);e.uniform2fv(this.addr,n)}function ev(e,t){let n=u1(t,this.size,3);e.uniform3fv(this.addr,n)}function tv(e,t){let n=u1(t,this.size,4);e.uniform4fv(this.addr,n)}function nv(e,t){let n=u1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function rv(e,t){let n=u1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function iv(e,t){let n=u1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function av(e,t){e.uniform1iv(this.addr,t)}function ov(e,t){e.uniform2iv(this.addr,t)}function sv(e,t){e.uniform3iv(this.addr,t)}function cv(e,t){e.uniform4iv(this.addr,t)}function lv(e,t){e.uniform1uiv(this.addr,t)}function uv(e,t){e.uniform2uiv(this.addr,t)}function dv(e,t){e.uniform3uiv(this.addr,t)}function fv(e,t){e.uniform4uiv(this.addr,t)}function pv(e,t,n){let r=this.cache,i=t.length,a=p1(n,i),o;d1(r,a)||(e.uniform1iv(this.addr,a),f1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?d0(e1):__;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function mv(e,t,n){let r=this.cache,i=t.length,a=p1(n,i);d1(r,a)||(e.uniform1iv(this.addr,a),f1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||r1,a[e])}function hv(e,t,n){let r=this.cache,i=t.length,a=p1(n,i),o;d1(r,a)||(e.uniform1iv(this.addr,a),f1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?d0(t1):i1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function gv(e,t,n){let r=this.cache,i=t.length,a=p1(n,i);d1(r,a)||(e.uniform1iv(this.addr,a),f1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||n1,a[e])}var _v=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return m1;case 35664:return h1;case 35665:return g1;case 35666:return _1;case 35674:return e0;case 35675:return t0;case 35676:return n0;case 5124:case 35670:return r0;case 35667:case 35671:return i0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return s0;case 36294:return c0;case 36295:return l0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return h0}}(t.type)}},ey=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return g0;case 35664:return _0;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return rv;case 35676:return iv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return sv;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return gv}}(t.type)}},ty=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ny=/(\w+)(\])?(\[|\.)?/g;function ry(e,t){e.seq.push(t),e.map[t.id]=t}function iy(e,t,n){let r=e.name,i=r.length;for(ny.lastIndex=0;;){let a=ny.exec(r),o=ny.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ry(n,l===void 0?new _v(s,e,t):new ey(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ty(s),ry(n,e)),n=e}}}var ay=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);iy(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function oy(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sy=37297,cy=0,ly=new q;function uy(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var dy={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},fy=new K;function py(e){return e!==``}function my(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function _y(e){return e.replace(gy,e2)}function e2(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _y(n)}var t2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n2(e){return e.replace(t2,r2)}function r2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function i2(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var a2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},o2={302:`ENVMAP_MODE_REFRACTION`},s2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function c2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return a2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:o2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:s2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(py).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(py).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(py).join(`
`)).length>0&&(g+=`
`)):(h=[i2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(py).join(`
`),g=[i2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=dy[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=function(e){dr._getMatrix(ly,dr.workingColorSpace,e);let t=`mat3( ${ly.elements.map(e=>e.toFixed(4))} )`;switch(dr.getTransfer(e)){case nn:return[t,`LinearTransferOETF`];case B:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(dr.getLuminanceCoefficients(fy),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${fy.x.toFixed(4)}, ${fy.y.toFixed(4)}, ${fy.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(py).join(`
`)),o=_y(o),o=my(o,n),o=hy(o,n),s=_y(s),s=my(s,n),s=hy(s,n),o=n2(o),s=n2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=oy(i,i.VERTEX_SHADER,v),x=oy(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=uy(i,b,`vertex`),n=uy(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ay(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,sy)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var l2=0,u2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new d2(e),t.set(e,n)),n}},d2=class{constructor(e){this.id=l2++,this.code=e,this.usedTimes=0}};function f2(e,t,n,r,i,a){let o=new na,s=new u2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=cg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,ne=!!i.aoMap,L=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,et=ue&&!!i.clearcoatMap,tt=ue&&!!i.clearcoatNormalMap,nt=ue&&!!i.clearcoatRoughnessMap,rt=de&&!!i.diffuseRoughnessMap,it=me&&!!i.iridescenceMap,at=me&&!!i.iridescenceThicknessMap,ot=he&&!!i.sheenColorMap,st=he&&!!i.sheenRoughnessMap,ct=!!i.specularMap,lt=!!i.specularColorMap,ut=!!i.specularIntensityMap,dt=ge&&!!i.transmissionMap,ft=ge&&!!i.thicknessMap,pt=!!i.gradientMap,mt=!!i.alphaMap,ht=i.alphaTest>0,R=!!i.alphaHash,gt=!!i.extensions,_t=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(_t=e.toneMapping);let en=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,tn={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:dr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?en.length-1:null,envMapSize:I?en[0].width:null,aoMap:ne,lightMap:L,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:de,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:it,iridescenceThicknessMap:at,sheen:he,sheenColorMap:ot,sheenRoughnessMap:st,specularMap:ct,specularColorMap:lt,specularIntensityMap:ut,transmission:ge,transmissionMap:dt,thicknessMap:ft,gradientMap:pt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:mt,alphaTest:ht,alphaHash:R,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:et&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:tt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(i.sheenRoughnessMap.channel),specularMapUv:ct&&p(i.specularMap.channel),specularColorMapUv:lt&&p(i.specularColorMap.channel),specularIntensityMapUv:ut&&p(i.specularIntensityMap.channel),transmissionMapUv:dt&&p(i.transmissionMap.channel),thicknessMapUv:ft&&p(i.thicknessMap.channel),alphaMapUv:mt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||mt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:_t,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&dr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&dr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:gt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(gt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return tn.vertexUv1s=c.has(1),tn.vertexUv2s=c.has(2),tn.vertexUv3s=c.has(3),c.clear(),tn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=cg[t];n=df.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new c2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function p2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function m2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||m2),r.length>1&&r.sort(t||h2),i.length>1&&i.sort(t||h2)}}}function _2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new g2,e.set(t,[i])):n>=r.length?(i=new g2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function e4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new uo};break;case`SpotLight`:n={position:new K,direction:new K,color:new uo,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new uo,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new uo,groundColor:new uo};break;case`RectAreaLight`:n={color:new uo,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var t4=0;function n4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function r4(e){let t=new e4,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new li,o=new li;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(n4);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=t4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function i4(e){let t=new r4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function a4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new i4(e),t.set(n,[a])):r>=i.length?(a=new i4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var o4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s4=`uniform sampler2D shadow_pass;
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
}`,c4=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],l4=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],u4=new li,d4=new K,f4=new K;function p4(e,t,n){let r=new md,i=new G,a=new G,s=new ii,c=new gf,l=new _f,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new mf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:o4,fragmentShader:s4}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new ul;v.setAttribute(`position`,new dc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new cd(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){H(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new oi(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new tf(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=mp,f.map.depthTexture.magFilter=mp}else u.isPointLight?(f.map=new gh(i.x),f.map.depthTexture=new nf(i.x,m)):(f.map=new oi(i.x,i.y),f.map.depthTexture=new tf(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=mp,f.map.depthTexture.magFilter=mp);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),d4.setFromMatrixPosition(u.matrixWorld),e.position.copy(d4),f4.copy(e.position),f4.add(c4[t]),e.up.copy(l4[t]),e.lookAt(f4),e.updateMatrixWorld(),n.makeTranslation(-d4.x,-d4.y,-d4.z),u4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(u4,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new oi(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function m4(e,t){let n=new function(){let t=!1,n=new ii,r=null,i=new ii(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=fn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new uo(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new ii().fromArray(ee),I=new ii().fromArray(te);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new uo(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function h4(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new G,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):sn(`canvas`)}function C(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?nn:dr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function N(e){ee(e.target)}function P(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function te(t){t.removeEventListener(`dispose`,P),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let I=0;function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=se(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=dr.getPrimaries(dr.workingColorSpace),r=i.colorSpace===``?null:dr.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=_e(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(oe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=et(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[ci]:e.REPEAT,[cf]:e.CLAMP_TO_EDGE,[pp]:e.MIRRORED_REPEAT},ie={[mp]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=mp,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:mp),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=se(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=dr.getPrimaries(dr.workingColorSpace),r=i.colorSpace===``?null:dr.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=_e(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);oe(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=ph(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=ph(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=et(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=et(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ue(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):ne(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(l.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=I;return e>=l.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,P),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),oe(l,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}y.clear(),g.clear()}}function g4(e,t){return{convert:function(n,r=``){let i,a=dr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var _4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e3=`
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

}`,t3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mf({vertexShader:_4,fragmentShader:e3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cd(new of(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n3=class extends pn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new t3,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new G,k=null,A=null,j=new lm;j.viewport=new ii;let M=new lm;M.viewport=new ii;let N=[j,M],P=new mm,ee=null,te=null;function F(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ee=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function L(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ao,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ao,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ao,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new oi(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new tf(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new oi(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;L(P,i);for(let e=0;e<a.length;e++)L(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=gn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let re=null,ie=new mh;ie.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new lm,o.layers.enable(n),o.viewport=new ii,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new rf,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},r3=new li,i3=new q;i3.set(-1,0,0,0,1,0,0,0,1);function a3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(r3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(i3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,uf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function o3(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var s3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),c3=null,l3=class{constructor(e={}){let{canvas:t=function(){let e=sn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,ee=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,L=null,re=null,ie=null,ae=null;this._outputColorSpace=tn;let oe=0,se=0,ce=null,le=-1,ue=null,de=new ii,fe=new ii,pe=null,me=new uo(0),he=0,ge=t.width,_e=t.height,et=1,tt=null,nt=null,rt=new ii(0,0,ge,_e),it=new ii(0,0,ge,_e),at=!1,ot=new md,st=new gd,ct=!1,lt=!1,ut=new li,dt=new K,ft=new ii,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function ht(){return ce===null?et:1}let R=n;function gt(e,n){return t.getContext(e,n)}let _t,en,z,nn,B,V,rn,an,cn,un,dn,fn,pn,mn,hn,gn,_n,W,er,tr,nr,rr,ir;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,or,!1),t.addEventListener(`webglcontextrestored`,sr,!1),t.addEventListener(`webglcontextcreationerror`,q,!1),R===null){let t=`webgl2`;if((R=gt(t,e))===null)throw gt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}G()}catch(e){throw t.removeEventListener(`webglcontextlost`,or,!1),t.removeEventListener(`webglcontextrestored`,sr,!1),t.removeEventListener(`webglcontextcreationerror`,q,!1),U(`WebGLRenderer: `+e.message),e}function G(){_t=new l_(R),_t.init(),nr=new g4(R,_t),en=new hg(R,_t,e,nr),z=new m4(R,_t),en.reversedDepthBuffer&&b&&z.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),nn=new f_(R),B=new p2,V=new h4(R,_t,z,B,en,nr,nn),rn=new c_(I),an=new hh(R),rr=new pg(R,an),cn=new u_(R,an,nn,rr),un=new m_(R,cn,an,rr,nn),W=new p_(R,en,V),hn=new gg(B),dn=new f2(I,rn,_t,en,rr,hn),fn=new a3(I,B),pn=new _2,mn=new a4(_t),_n=new fg(I,rn,z,un,S,u),gn=new p4(I,un,en),ir=new o3(R,nn,en,z),er=new mg(R,_t,nn),tr=new d_(R,_t,nn),nn.programs=dn.programs,I.capabilities=en,I.extensions=_t,I.properties=B,I.renderLists=pn,I.shadowMap=gn,I.state=z,I.info=nn}C!==1009&&(F=new g_(C,t.width,t.height,s,r,i));let ar=new n3(I,R);function or(e){e.preventDefault(),ln(`WebGLRenderer: Context Lost.`),ne=!0}function sr(){ln(`WebGLRenderer: Context Restored.`),ne=!1;let e=nn.autoReset,t=gn.enabled,n=gn.autoUpdate,r=gn.needsUpdate,i=gn.type;G(),nn.autoReset=e,gn.enabled=t,gn.autoUpdate=n,gn.needsUpdate=r,gn.type=i}function q(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function cr(e){let t=e.target;t.removeEventListener(`dispose`,cr),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){dn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&dn.releaseShaderCache(e)})(e),B.remove(e)}(t)}function lr(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),ct===!0&&hn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ri(e,t,r),e.side=0,e.needsUpdate=!0,ri(e,t,r),e.side=2):ri(e,t,r)}this.xr=ar,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(e){e!==void 0&&e!==et&&(et=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){ar.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*et),t.height=Math.floor(n*et),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*et,_e*et).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,et=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(rt)},this.setViewport=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),z.viewport(de.copy(rt).multiplyScalar(ht()).round())},this.getScissor=function(e){return e.copy(it)},this.setScissor=function(e,t,n,r){e.isVector4?it.set(e.x,e.y,e.z,e.w):it.set(e,t,n,r),z.scissor(fe.copy(it).multiplyScalar(ht()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(e){z.setScissorTest(at=e)},this.setOpaqueSort=function(e){tt=e},this.setTransparentSort=function(e){nt=e},this.getClearColor=function(e){return e.copy(_n.getClearColor())},this.setClearColor=function(){_n.setClearColor(...arguments)},this.getClearAlpha=function(){return _n.getClearAlpha()},this.setClearAlpha=function(){_n.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=w.has(t)}if(e){let e=ce.texture.type,t=T.has(e),n=_n.getClearColor(),r=_n.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferuiv(R.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferiv(R.COLOR,0,D))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,or,!1),t.removeEventListener(`webglcontextrestored`,sr,!1),t.removeEventListener(`webglcontextcreationerror`,q,!1),F!==null&&F.dispose(),_n.dispose(),pn.dispose(),mn.dispose(),V.dispose(),B.dispose(),rn.dispose(),un.dispose(),cn.dispose(),rr.dispose(),ir.dispose(),dn.dispose(),ar.dispose(),ar.removeEventListener(`sessionstart`,fr),ar.removeEventListener(`sessionend`,pr),mr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=pt),V.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:dr.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=rn.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=B.get(r),x=P.state.lights;if(ct===!0&&(lt===!0||e!==ue)){let t=e===ue&&r.id===le;hn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==hn.numPlanes||b.numIntersection!==hn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===ni(P.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ri(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):ri(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(z.useProgram(w.program)&&(D=E=T=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,dt.setFromMatrixPosition(e.matrixWorld)),en.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,x.state.sunShadowMap,V),x.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,V),x.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,x.state.spotShadowMap,V),x.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,x.state.pointShadowMap,V)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,V),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,V),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&W.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(c3===null&&(c3=new ud(s3,16,16,k,g),c3.name=`DFG_LUT`,c3.minFilter=o,c3.magFilter=o,c3.wrapS=cf,c3.wrapT=cf,c3.generateMipmaps=!1,c3.needsUpdate=!0),c3)),E){if(O.setValue(R,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&fn.refreshFogUniforms(A,a),fn.refreshMaterialUniforms(A,r,et,_e,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=M,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}ay.upload(R,ai(b),A,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ay.upload(R,ai(b),A,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ir.update(n,w),ir.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=cn.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;rr.setup(i,r,c,n,l);let _,v=er;if(l!==null&&(_=an.get(l),(v=tr).setIndex(_)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*ht()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*ht()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(_t.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?an.get(l).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),P=mn.get(n),P.init(t),te.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),L!==null&&L.updateLights(P.state.lightsArray),lt=this.localClippingEnabled,(ct=hn.init(this.clippingPlanes,lt))===!0&&hn.setGlobalState(this.clippingPlanes,t),L!==null&&gn.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lr(o,n,t,e),r.add(o)}else lr(i,n,t,e),r.add(i)}}),P=te.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_t.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ur=null;function fr(){mr.stop()}function pr(){mr.start()}let mr=new mh;function hr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?st:ot;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ft.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ut);let i=un.update(e),a=e.material;a.visible&&N.push(e,i,a,n,ft.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?st:ot;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=un.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ft.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ft.copy(e.boundingSphere.center)),ft.applyMatrix4(e.matrixWorld).applyMatrix4(ut)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,ft.z,s,t)}}else a.visible&&N.push(e,i,a,n,ft.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hr(i[e],t,n,r)}function gr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),ct===!0&&hn.setGlobalState(I.clippingPlanes,n),r&&z.viewport(de.copy(r)),i.length>0&&ei(i,t,n),a.length>0&&ei(a,t,n),o.length>0&&ei(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function _r(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=_t.has(`EXT_color_buffer_half_float`)||_t.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new oi(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,en.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dr.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(me),(he=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),mt&&_n.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),ct===!0&&hn.setGlobalState(I.clippingPlanes,r),ei(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),_t.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ti(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(me,he),p!==void 0&&(r.viewport=p),I.toneMapping=f}function ei(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ti(o,t,n,s,l,c)}}function ti(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function ni(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ri(e,t,n){t.isScene!==!0&&(t=pt);let r=B.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=dn.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=dn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,cr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return si(e,s),d}else s.uniforms=dn.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=dn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=hn.uniform),si(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ni(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ai(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ay.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function si(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ci(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=en.textureFormatReadable(e.format),t.__typeReadable=en.textureTypeReadable(e.type)),t}mr.setAnimationLoop(function(e){ur&&ur(e)}),typeof self<`u`&&mr.setContext(self),this.setAnimationLoop=function(e){ur=e,ar.setAnimationLoop(e),e===null?mr.stop():mr.start()},ar.addEventListener(`sessionstart`,fr),ar.addEventListener(`sessionend`,pr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;L!==null&&L.renderStart(e,t);let n=ar.enabled===!0&&ar.isPresenting===!0,r=F!==null&&(ce===null||n)&&F.begin(I,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ar.enabled===!0&&ar.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ar.cameraAutoUpdate===!0&&ar.updateCamera(t),t=ar.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,ce),P=mn.get(e,te.length),P.init(t),P.state.textureUnits=V.getTextureUnits(),te.push(P),ut.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?st.setFromArrayCamera(t):ot.setFromProjectionMatrix(ut,on,t.reversedDepth),lt=this.localClippingEnabled,ct=hn.init(this.clippingPlanes,lt),N=pn.get(e,ee.length),N.init(),ee.push(N),this.info.render.frame++,ar.enabled===!0&&ar.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&hr(e,t,-1/0,I.sortObjects)}hr(e,t,0,I.sortObjects),N.finish(),L!==null&&L.updateLights(P.state.lightsArray),I.sortObjects===!0&&N.sort(tt,nt),(mt=ar.enabled===!1||ar.isPresenting===!1||ar.hasDepthSensing()===!1)&&_n.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),ct===!0&&hn.beginShadows();let i=P.state.shadowsArray;if(gn.render(i,e,t),ct===!0&&hn.endShadows(),(r&&F.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_r(n,r,e,i[t]);mt&&_n.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gr(N,e,n,n.viewport)}}else r.length>0&&_r(n,r,e,t),mt&&_n.render(e),gr(N,e,t)}ce!==null&&se===0&&(V.updateMultisampleRenderTarget(ce),V.updateRenderTargetMipmap(ce)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),rr.resetDefaultState(),le=-1,ue=null,te.pop(),te.length>0?(P=te[te.length-1],V.setTextureUnits(P.state.textureUnits),ct===!0&&hn.setGlobalState(I.clippingPlanes,P.state.camera)):P=null,ee.pop(),N=ee.length>0?ee[ee.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,z.viewport(de),z.scissor(fe),z.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(rt).multiplyScalar(et).round(),fe.copy(it).multiplyScalar(et).round(),pe=at;if(n!==0&&(r=re),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(de),z.scissor(fe),z.setScissorTest(pe),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=ci(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,nr.convert(c),nr.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=ci(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,nr.convert(u),nr.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nr.convert(t.format),_=nr.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,z.reset(),rr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dr._getDrawingBufferColorSpace(e),t.unpackColorSpace=dr._getUnpackColorSpace()}},u3=`(function(){function e(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}let t=/* @__PURE__ */ new Uint8Array(512);{let n=e(77),r=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let t=Math.floor(n()*(e+1));[r[e],r[t]]=[r[t],r[e]]}for(let e=0;e<512;e++)t[e]=r[e&255]}let n=e=>e*e*e*(e*(e*6-15)+10),r=(e,t,n,r)=>{e&=15;let i=e<8?t:n,a=e<4?n:e===12||e===14?t:r;return(e&1?-i:i)+(e&2?-a:a)};function i(e,i=0,a=0){let o=Math.floor(e),s=Math.floor(i),c=Math.floor(a),l=o&255,u=s&255,d=c&255;e-=o,i-=s,a-=c;let f=n(e),p=n(i),m=n(a),h=t[l]+u,g=t[h]+d,_=t[h+1]+d,v=t[l+1]+u,y=t[v]+d,b=t[v+1]+d,x=(e,t,n)=>t+e*(n-t);return x(m,x(p,x(f,r(t[g],e,i,a),r(t[y],e-1,i,a)),x(f,r(t[_],e,i-1,a),r(t[b],e-1,i-1,a))),x(p,x(f,r(t[g+1],e,i,a-1),r(t[y+1],e-1,i,a-1)),x(f,r(t[_+1],e,i-1,a-1),r(t[b+1],e-1,i-1,a-1))))}let a=(e,n,r)=>t[t[t[e&255]+n&255]+r&255]/127.5-1;function o(e,t,n){let r=(e+t)*.366,i=Math.floor(e+r),o=Math.floor(t+r),s=e+r-i,c=t+r-o,l=a(i,o,n),u=a(i+1,o+1,n);return s>c?l+(a(i+1,o,n)-l)*(s-c)+(u-l)*c:l+(a(i,o+1,n)-l)*(c-s)+(u-l)*s}function s(t=512){let n=new Float32Array(t*t*4),r=e(31),i=Float32Array.from({length:4096},r),a=(e,t,n,r)=>i[Math.imul(e%n+1,374761393)+Math.imul(t%n+1,668265263)+r*97>>>9&4095],o=(e,t,n,r)=>{let i=Math.floor(e),o=Math.floor(t),s=e-i,c=t-o;s=s*s*(3-2*s),c=c*c*(3-2*c);let l=a(i,o,n,r),u=a(i+1,o,n,r),d=a(i,o+1,n,r),f=a(i+1,o+1,n,r);return l+(u-l)*s+(d-l+(l-u-d+f)*s)*c};for(let e=0;e<t;e++)for(let r=0;r<t;r++){let i=r/t,a=e/t,s=(e*t+r)*4;n[s]=.5*o(i*8,a*8,8,1)+.27*o(i*16,a*16,16,2)+.15*o(i*32,a*32,32,3)+.08*o(i*64,a*64,64,4),n[s+1]=o(i*32,a*32,32,5),n[s+3]=1}return n}let{PI:c,sin:l,cos:u,abs:d,min:f,max:p,floor:m,sqrt:h,hypot:g,atan2:_,exp:v,sign:y,pow:b}=Math,x=c*2,S=(e,t=0,n=1)=>f(n,p(t,e)),C=(e,t,n)=>e+(t-e)*n,w=(e,t,n)=>{let r=S((n-e)/(t-e));return r*r*(3-2*r)},T=e=>t=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=[e[n-1],e[n]];return C(r[1],i[1],(t-r[0])/(i[0]-r[0]))}return e[e.length-1][1]},E=e=>t=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=[e[n-1],e[n]];return C(r[1],i[1],w(r[0],i[0],t))}return e[e.length-1][1]},D=[[.15,-.75,.62,1.5],[-1.05,-.95,.44,1.02],[1.25,-1.05,.42,1.18],[-.55,.3,.36,.8],[1.2,.2,.4,.92],[-1.4,.5,.28,.5],[.42,1,.25,.42],[1.5,1.2,.2,.3],[-.95,1.4,.2,.26]],O=T([[0,0],[.12,.2],[.34,.56],[.6,.76],[.84,.8],[.93,.7],[1,.74],[1.7,1.7]]),k=E([[0,1],[.12,.985],[.34,.86],[.6,.5],[.9,.06],[1,0]]),A=e=>t=>{let n=1;for(;n<e.length-1&&t>e[n][0];)n++;let r=e[n-1],i=e[n],a=S((t-r[0])/(i[0]-r[0]));return r.map((e,t)=>C(e,i[t],a))},j=(e,t,n,r)=>f(t<r?n-d(e):n*1.7-g(d(e)+n*.7,t-r),t),M=A([[0,.03,.03,9.5,0,0],[.02,.06,.06,9.1,0,.1],[.05,.6,.45,8.72,.05,.4],[.1,1.42,1.38,8.05,.5,.9],[.112,1.38,1.34,7.9,.46,.97],[.128,.98,.92,7.92,0,1],[.185,.98,.92,7.05,0,2],[.2,1.2,.98,7,0,2.1],[.235,1.9,1.4,6.74,.2,2.8],[.245,1.87,1.37,6.58,.18,2.95],[.26,1.485,.95,6.6,0,3],[.34,1.485,.95,5.2,0,4],[.35,2,1.4,5.15,0,4.1],[.375,2.68,2.1,5.02,0,4.8],[.385,2.66,2.08,4.82,0,4.95],[.395,2.4,1.82,4.82,0,5],[.51,2.4,1.82,3.12,0,6],[.52,2.9,2.1,3.08,0,6.1],[.54,3.42,2.55,2.98,0,6.8],[.55,3.4,2.53,2.74,0,6.95],[.56,3.14,2.27,2.74,0,7],[.7,3.14,2.27,.8,0,8],[.715,3.5,2.65,.8,0,8.3],[.735,3.55,2.7,.25,0,8.9],[.745,3.7,2.85,.2,0,9],[1,7.6,6.7,-.8,0,10]]),N=E([[0,.05],[.05,.2],[.2,.47],[.36,.56],[.55,.42],[.74,.17],[.8,.15],[1,.66]]),P=E([[0,.05],[.05,.17],[.2,.33],[.36,.36],[.55,.25],[.74,.08],[.82,.02],[1,.012]]),F=E([[.24,0],[.32,.44],[.42,.36],[.62,.16],[.7,0]]),I=Array.from({length:7},(e,t)=>({r:2.75-.21*t,h:2.95-.13*t})),L=(()=>{let e=[[0,.02,21.6,0,0],[.012,.17,21.3,0,.1],[.021,.34,20.85,0,.25],[.029,.13,20.5,0,.4],[.036,.24,20.25,0,.55],[.043,.16,20.05,0,.7],[.048,.4,19.75,0,.9]],t=.048,n=1.6+I.reduce((e,t)=>e+t.h,0);for(let r=6;r>=0;r--){let{r:i,h:a}=I[r],o=1+(6-r)*2;e.push([t+.004,r<6?I[r+1].r+.06:.6,n-.02,0,o],[t+.018,i+.58,n-.4,.2,o+.7],[t+.023,i+.56,n-.54,.18,o+.85],[t+.029,i+.22,n-.6,0,o+.95],[t+.032,i,n-.72,0,o+1],[t+.076,i,n-a,0,o+1.96]),n-=a,t+=.0765}return e.push([t+.006,3.35,1.6,0,15.1],[t+.014,3.35,1.05,0,15.4],[t+.02,3.95,1.05,0,15.6],[t+.03,3.95,.4,0,15.95],[t+.034,4.1,.36,0,16],[1,12.6,-1.6,0,17]),A(e)})();function R(e,t){let n=(e/x+1.06)%1/.93,r=8.35+.42*l(e*3+.6)-1.3*w(.7,1,n)-.7*(1-w(0,.1,n)),i=1.75*(n<.13?C(.62,1.22,w(0,.075,n))-.42*w(.085,.13,n):.8*b(S((1-n)/.87),.45));return[n,(t-r)/p(i,.02),i]}let z=[[-1.5,-1.42,.5,1.95],[-.62,-1.62,.42,1.62],[.3,-1.58,.46,1.9],[1.2,-1.6,.42,1.55],[1.68,-.78,.4,1.7],[1.62,.22,.38,1.25],[-1.7,-.45,.4,1.6],[-1.66,.52,.42,1.3],[-1.52,1.5,.36,.72],[1.6,1.42,.4,.8]],B=[1.3,.92,.17,1.72],V=[[-.42,.5,.15],[-.1,.68,.11],[.52,-.42,.13],[-.66,-.36,.11]],H=T([[0,0],[.1,.34],[.22,.68],[.34,.82],[.43,.7],[.49,.18],[.7,.15],[.8,.2],[.88,.42],[1,1],[1.5,1.5]]),U=T([[0,1],[.1,.97],[.22,.84],[.34,.66],[.43,.56],[.49,.57],[.7,.2],[.8,.085],[.88,.03],[1,0]]),W=T([[0,0],[.1,.3],[.22,.42],[.34,.3],[.4,.1],[.8,.1],[.9,.2],[1,1]]),G=T([[0,1],[.1,.99],[.22,.93],[.34,.87],[.4,.86],[.8,.02],[1,0]]),K=e=>{let t=g(...e)||1;return e.map(e=>e/t)},q=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],J=[function(e,t){let n=(e-.5)*4,r=(t-.5)*4,a=p(0,e+(1-t)-1.45),o=p(0,1-e+t-1.55),s=.02+a*a*2.6+o*o*2+.012*i(n*1.2,r*1.2);return[n-a*a*.7+o*o*.5,s,r+a*a*.7-o*o*.5,0]},function(e,t){let n=(e-.5)*4.3,r=(t-.5)*4.3,a=n+.35*i(n*.8,r*.8,3),o=r+.35*i(n*.8,r*.8,9),s=1.55*v(-((a-.55)**2*.55+(o+.85)**2*.7));s+=.95*v(-((a+1.15)**2*1.1+(o+.35)**2*.8)),s+=.3*i(a*1.1+4,o*1.1)+.1*i(a*2.6,o*2.6,5);let c=w(0,.13,f(e,1-e,t,1-t));s=p(0,s*c+.02);let l=s/1.75*11,u=m(l),d=l-u,h=.1*w(.4,.53,d)*(1-w(.53,.66,d));return[n,(u+w(.58,1,d)+h)*1.75/11,r,l]},function(e,t){let n=(e-.5)*4.2,r=(t-.5)*4.2,a=0,o=9;for(let[e,t,s,c]of D){let d=n-e,p=r-t,m=_(p,d),h=1+.2*i(u(m)*1.3+e*7,l(m)*1.3+t*7),v=g(d,p)/(s*h);if(o=f(o,(v-1)*s),v>=1.7)continue;let y=k(v)*c,b=v<1?.13*i(u(m)*5+e,l(m)*5+t,y*2.4)*w(0,.4,v)*(1-w(.9,1,v)):0,x=s*h*(O(v)+b);if(n=e+u(m)*x,r=t+l(m)*x,v<1)return a=y*(1+.22*i(d*4/s*.35,p*4/s*.35,e*5)),[n,a,r,1+y/c]}return[n,a,r,-p(0,o)]},function(e,t){let n=c-t*x,r=l(n),a=u(n),o=p(d(r),d(a)),s=d(a)>=d(r),f=s?r/d(a):a/d(r),[,h,_,v,y,T]=M(e);v+=y*b(d(f),5);let E=f*(s?h:_),D=m(T),O=0;D===7&&(O=j(s?E-S(Math.round(E/2),-1,1)*2:d(E)-1.08,v-.85,.56,1)),D===5&&(O=j(s?E-S(Math.round(E/1.52),-1,1)*1.52:d(E)-.82,v-3.22,.43,.75)),D===3&&s&&a>0&&(O=.36-g(E,v-5.95)),O=.24*w(0,.09,O),s?_-=O:h-=O;let k=h*r/o,A=_*a/o;if(T>9){let e=w(9,9.45,T),t=1+.16*i(r*1.7+4,a*1.7)*e;k=C(k,h*r,e)*t,A=C(A,_*a,e)*t,v+=.22*i(k*.9,A*.9,6)*e*(1-w(9.7,10,T))}return[k*.262,v*.262+.235,A*.262,T]},function(e,t){let n=C(-1.75,1,f(1,e/.8)),r,i,a,o=N(e),s=P(e),m=t<.5?1:-1,h=t<.5?t:1-t;if(h<.09){let t=1-h/.09,s=F(e);r=o+t*s,i=m*.012,n+=t*s*.75,a=1+t}else{let t=(h-.09)/.41000000000000003*c;r=u(t)*o,i=m*(l(t)*s+.012*(1-t/c)),a=t/c;for(let[o,s,l,u]of[[.24,.66,.62,.1],[.5,.8,.36,.07]]){let h=(e-o)/u,g=(t/c-s)/.13,_=p(0,1-d(g))*(h>0&&h<1?f(1,h*1.6)*(1-w(.55,1,h)):0);i+=m*_*l*.72,r-=_*l*.5,n+=_*l*.8,_>.04&&(a=2.2+_*.7)}}if(e>.8){let t=(e-.8)/.2,s=r/p(o,.001);n=1+t*(.42+.62*b(d(s),1.3)),r=s*C(.15,.74,b(t,.8))+.05*t,i+=.05*t*l(s*16),a=3+t}return[n+.15,r,i,a]},function(e,t){let n=c-t*x,r=x/8,a=((n+r/2)%r+r)%r-r/2,o=(Math.round((n-a)/r)%8+8)%8,[,s,f,_,y]=L(e),S=s,T=f+_*b(d(a)/(r/2),5);if(y>1&&y<15&&m(y)%2==0){let e=7-m(y)/2,t=I[e],n=1.6+I.slice(0,e).reduce((e,t)=>e+t.h,0),r=Math.tan(a)*t.r,i=t.r/2.75,s=o%2==0?j(r,T-n-.12,.5*i,t.h*.34):.34*i-g(r,T-n-t.h*.38);S-=.17*w(0,.08,s)}let E=w(15.6,16.12,y);if(S=C(S/u(a),S,E),y>16){let[e,t,r]=R(n,S),a=w(17,16.86,y),o=1+.05*i(l(n)*2.2,u(n)*2.2,4)*w(16.4,17,y),s=.35*i(l(n)*S*.35,u(n)*S*.35,2)*w(16,16.2,y)*a;if(d(t)<1&&e<1){let n=h(1-t*t),i=e*62,a=d(i%1-.5)*2;s+=n*r*.92*w(0,.012,e),e>.13?s+=w(.13,.165,e)*b(p(0,1-d(t)/.2),1.3)*(.35+.75*a)*r*.62:(s+=.75*v(-(((e-.062)/.011)**2))*v(-(((d(t)-.5)/.17)**2))+.4*v(-(((e-.014)/.01)**2))*v(-(((d(t)-.3)/.2)**2))+1.25*v(-(((e-.092)/.014)**2))*v(-(((d(t)-.62)/.12)**2)),s*=1-.35*v(-((t/.16)**2))*w(.06,.03,e))}T+=s*a,S*=o}return[l(n)*S*.142,T*.142-1.42,u(n)*S*.142,y]},function(e,t){let n=c-t*x,r=d(u(n*16/2)),i,a;if(e<.07){let t=e/.07;i=.34,a=1.36-t*.2}else if(e<.85){let t=(e-.07)/.78*c;i=.34+.98*b(l(t),.72),a=1.16*u(t)*(1-.06*l(t)),i*=1-.085*b(1-r,.8)*l(t)}else{let n=(e-.85)/.15,r=d(t*40%1-.5)*2;i=.34+.05*n*(r-.5)*2+.05*n,a=-1.16-n*.5}return[l(n)*i,a,u(n)*i,e<.07?-1:e>.85?2+(e-.85)/.15:(e-.07)/.78]},function(e,t){let n=(e-.5)*4.3,r=(t-.5)*4.3,a=1.02-(p(d(n),d(r))+.045*i(n*2.4,r*2.4,3)),o=.09*w(.02,-.12,a)+.05*i(n*1.4,r*1.4,5)*w(-.05,-.3,a)-.05*w(0,.1,a),s=a>0?-f(1,a):.02+.4*S(-a),c=w(0,.05,f(e,1-e,t,1-t));o=o*c-.05*(1-c);for(let[e,t,a,s]of z){let c=n-e,f=r-t,p=g(c,f)/a;if(p>=1)continue;let m=_(f,c),h=w(.5,.42,p),v=w(.72,.86,p)*(1-w(.94,1,p)),y=1+h*(.2*i(u(m)*2.6+e*5,l(m)*2.6,p*6+t)+.1*i(u(m)*6,l(m)*6+e,p*12)),x=a*H(p)*(p<.45?.9:1)*y,S=U(p)*.12*i(e*3,t*3);return[e+u(m)*x+S,o*p+U(p)*s*(1+.06*h*i(u(m)*3,l(m)*3,e))+v*.09*b(d(l(m*4+e*3)),2),t+l(m)*x,1+(1-p)]}{let[e,t,i,a]=B,s=n-e,c=r-t,d=g(s,c)/i;if(d<1){let n=_(c,s),r=G(d),f=i*W(d),p=.16*r*r;return[e+u(n)*f-p,o*d+r*a,t+l(n)*f,3+(1-d)]}}for(let[e,t,i]of V){let a=n-e,c=r-t,l=g(a,c)/i;if(l<1){let e=_(c,a),t=.6+.4*d(u(e*4));o+=i*1.05*t*w(1,.72,l)*(1-.62*w(.62,.12,l)),s=5+(1-l)}}return[n,o,r,s]}],Y=[];{let t=e(5);for(let e=0;e<80;e++){let n=t()*2-1,r=t()*x,i=h(1-n*n);Y.push([i*u(r),n,i*l(r),C(1.5,.62,f(1,e/45))*(.9+.2*t())])}}function X(e,t){let n=[(e-.5)*4,.12*o(e*9,t*9,1),(t-.5)*4];for(let[e,t,r,i]of Y){let a=n[0]*e+n[1]*t+n[2]*r-i;a>0&&(n[0]-=2*a*e,n[1]-=2*a*t,n[2]-=2*a*r)}return[n[0],n[1],n[2],0]}function Z(e,t){let n=e*7+.6*i(e*4,t*4),r=t*7+.6*i(e*4,t*4,8),a=e=>o(n,r,e)+.45*o(n*2.3+5,r*2.3,e+20);return[a(1),a(2),a(3),i(e*5,t*5,2)*.5+.5]}function Q(e,t){let n=new Float32Array(t*t*4);for(let r=0;r<t;r++)for(let i=0;i<t;i++)n.set(e(r/(t-1),i/(t-1)),(i*t+r)*4);return n}function $(e,t){let n=new Float32Array(t*t*3),r=new Float32Array(t*t),i=(n,r,i)=>e[(r*t+n)*4+i];for(let e=0;e<t-1;e++)for(let r=0;r<t-1;r++){let a=[0,1,2].map(t=>i(r+1,e,t)-i(r,e,t)),o=[0,1,2].map(t=>i(r,e+1,t)-i(r,e,t)),s=K(q(o,a)),c=(e*t+r)*3;n[c]=s[0],n[c+1]=s[1],n[c+2]=s[2]}for(let e=1;e<t-1;e++)for(let i=1;i<t-1;i++){let a=(e*t+i)*3,o=a-3,s=a-t*3,c=n[a]*n[o]+n[a+1]*n[o+1]+n[a+2]*n[o+2],l=n[a]*n[s]+n[a+1]*n[s+1]+n[a+2]*n[s+2];r[e*t+i]=1-f(c,l)}let a=Float32Array.from(r).sort(),o=a[m(t*t*.7)],s=p(o+1e-4,a[m(t*t*.965)]);return r.map(e=>S((e-o)/(s-o)))}self.onmessage=({data:{n:e}})=>{let t=[...J,Z,X],n=new Float32Array(e*e*4*t.length),r=new Uint8Array(e*e*4*3);t.forEach((i,a)=>{let o=Q(i,e);if(n.set(o,e*e*4*a),a>0){let t=$(o,e),n=a>>2,i=a&3;for(let a=0;a<e*e;a++)r[(n*e*e+a)*4+i]=t[a]*255}self.postMessage({done:a+1,of:t.length})});let i=s();self.postMessage({pos:n,crease:r,noise:i},[n.buffer,r.buffer,i.buffer])}})();`,d3=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,u3],{type:`text/javascript;charset=utf-8`});function f3(e){let t;try{if(!(t=d3&&(self.URL||self.webkitURL).createObjectURL(d3)))throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(u3),{name:e?.name})}}var p3='(function(){function e(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}let t=/* @__PURE__ */ new Uint8Array(512);{let n=e(77),r=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let t=Math.floor(n()*(e+1));[r[e],r[t]]=[r[t],r[e]]}for(let e=0;e<512;e++)t[e]=r[e&255]}let n=`#808080`,r=`#fff`,i=Math.PI*2,a=(e,t,n)=>e+(t-e)*n;function o(e,t,n){e.beginPath();let r=t.length;if(n){let n=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2],i=n(t[r-1],t[0]);e.moveTo(...i);for(let i=0;i<r;i++)e.quadraticCurveTo(...t[i],...n(t[i],t[(i+1)%r]));e.closePath()}else{e.moveTo(...t[0]);for(let n=1;n<r-1;n++)e.quadraticCurveTo(...t[n],(t[n][0]+t[n+1][0])/2,(t[n][1]+t[n+1][1])/2);e.lineTo(...t[r-1])}}let s=(e,t)=>{e.beginPath(),t.forEach((t,n)=>n?e.lineTo(...t):e.moveTo(...t)),e.closePath()},c=(e,t=.0024)=>{e.strokeStyle=r,e.lineWidth=t,e.stroke()},l=(e,t=n)=>{e.fillStyle=t,e.fill()},u=(e,t)=>{l(e),c(e,t)},d=(e,t,r,i,a,o=n)=>{e.fillStyle=o,e.fillRect(t,r,i,a)};function f(t){let n=e(t),r=Array.from({length:6},(e,t)=>[(t+1)*(.8+n()*.5),n()*i,1/(1+t*.85)]);return e=>r.reduce((t,[n,r,i])=>t+i*Math.sin(e*n+r),0)/2.6}function p(e,t,{x0:n=-.1,x1:r=t+.1,base:i,amp:s,freq:u,seed:d,lw:p=.0026,steps:m=0,gap:h=.016,env:g=()=>1,floor:_=1.1}){let v=f(d),y=f(d+50),b=e=>a(n,r,e/90),x=e=>i-s*g((e-n)/(r-n))*(.55+.45*v(e*u)),S=Array.from({length:91},(e,t)=>[b(t),x(b(t))]);o(e,S),e.lineTo(r,_),e.lineTo(n,_),e.closePath(),l(e),o(e,S),c(e,p);for(let t=1;t<=m;t++){let n=t/(m+1),r=S.map(([e,r])=>[e,a(r,i+.05,n*n*.35+n*.65)+h*.6*y(e*u*2.4+t*.55)]);e.setLineDash([.05+.09*(t*7%5),.012+t%3*.01,.16,.01]),e.lineDashOffset=t*.13,o(e,r),c(e,p*(t%3?.55:.95)),e.setLineDash([])}}function m(e,t,n,r,i,a,s=.0026){let l=[],d=[],f=(a()-.5)*.25*r;for(let e=0;e<=7;e++){let o=e/7,s=r*.5*(1-.5*o**2.6)*(.92+a()*.16)*(e?1:1.12);l.push([t-s+f*o,n-i*o*.94]),d.unshift([t+s*(.9+a()*.2)+f*o,n-i*o*.94])}let p=[...l,[t+f-r*.16,n-i*1.02],[t+f+r*.1,n-i*1.03],...d];e.beginPath(),e.moveTo(...p[0]);for(let t=1;t<p.length-1;t++)e.quadraticCurveTo(...p[t],(p[t][0]+p[t+1][0])/2,(p[t][1]+p[t+1][1])/2);e.lineTo(...p.at(-1)),e.closePath(),u(e,s);let m=Math.max(2,Math.round(r*55));for(let l=0;l<m;l++){let l=t+f*.5+(a()-.5)*r*.72,u=n-i*(.35+a()*.5),d=i*(.12+a()*.3),p=[[l,u]];for(let e=1;e<5;e++)p.push([l+=(a()-.45)*r*.05,u+d*e/4]);o(e,p),c(e,s*(.4+a()*.6))}}function h(e,t,n,a,o=1,s=.0026){let c=[[-.42,.02,.13],[-.2,-.07,.17],[.06,-.12,.2],[.3,-.03,.15],[.5,.04,.1]];e.save(),e.translate(t,n),e.scale(a*o,a),e.beginPath(),e.moveTo(-1.1,.14),e.quadraticCurveTo(-.7,.05,-.5,.06),e.lineTo(.55,.06),e.quadraticCurveTo(.9,.07,1.25,.15),e.quadraticCurveTo(.2,.2,-1.1,.14),l(e);for(let[t,n,r]of c)e.beginPath(),e.arc(t,n,r,0,i),l(e);e.strokeStyle=r,e.lineWidth=s/a,e.lineCap=`round`;for(let[t,n,r]of c){e.beginPath();for(let i=0;i<=34;i++){let a=i/34,o=Math.PI*(.95+a*2.6),s=r*(1-.82*a);e[i?`lineTo`:`moveTo`](t+Math.cos(o)*s,n+Math.sin(o)*s)}e.stroke()}e.beginPath(),e.moveTo(-1.1,.14),e.quadraticCurveTo(.2,.2,1.25,.15),e.stroke(),e.restore()}function g(e,t,n,r,a,o,s=.002){let u=0;for(let d=n;d<r;d+=a*.52,u++)for(let n=(u&1?a:0)-a;n<t+a;n+=a*2)if(o(n,d)){e.beginPath(),e.arc(n,d+a,a,Math.PI,i),e.closePath(),l(e);for(let t of[1,.68,.36])e.beginPath(),e.arc(n,d+a,a*t*.97,Math.PI,i),c(e,s)}}function _(e,t,n,a){e.beginPath(),e.arc(t,n,a,0,i),e.fillStyle=r,e.fill()}function v(e,t,n,r,i,a){e.lineCap=`round`;for(let o=0;o<i;o++){let i=t+(a()-.5)*r*9,o=n+(a()-.5)*r*3.5,s=r*(.6+a()*.6);e.beginPath(),e.moveTo(i-s,o-s*.25),e.quadraticCurveTo(i-s*.4,o-s*.6,i,o),e.quadraticCurveTo(i+s*.4,o-s*.6,i+s,o-s*.3),c(e,.003)}}function y(e,t,n,r,a,o,s=9,c=.0022){let l=Array.from({length:s},()=>{let e=o()*i,s=Math.sqrt(o());return[t+Math.cos(e)*s*r*.5,n+Math.sin(e)*s*a*.5,(.2+o()*.13)*Math.min(r,a*1.4)]}).sort((e,t)=>e[1]-t[1]);for(let[t,n,r]of l){e.beginPath();for(let a=0;a<9;a++){let o=a/9*i,s=(a+1)/9*i,c=(o+s)/2;a||e.moveTo(t+Math.cos(o)*r,n+Math.sin(o)*r*.74),e.quadraticCurveTo(t+Math.cos(c)*r*1.3,n+Math.sin(c)*r,t+Math.cos(s)*r,n+Math.sin(s)*r*.74)}e.closePath(),u(e,c)}}function b(e,t,n,r,i=.0022){let s=[],u=[];t.forEach(([e,i],o)=>{let c=a(n,r,o/(t.length-1))/2;s.push([e-c,i]),u.unshift([e+c,i])}),o(e,s);for(let t of u)e.lineTo(...t);e.closePath(),l(e),o(e,s),c(e,i),o(e,u),c(e,i)}function x(e,t,n,r,i){b(e,[[t,n],[t+r*.05,n-r*.35],[t-r*.02,n-r*.7],[t+r*.03,n-r*.95]],r*.07,r*.025);for(let[i,a,o]of[[-.2,.52,.42],[.22,.64,.4],[-.12,.8,.36],[.06,.97,.34]]){let s=t+i*r,l=n-a*r,d=o*r;e.beginPath(),e.moveTo(s-d/2,l),e.quadraticCurveTo(s,l-d*.42,s+d/2,l),e.quadraticCurveTo(s,l+d*.08,s-d/2,l),e.closePath(),u(e,.002);for(let t=-3;t<=3;t++)e.beginPath(),e.moveTo(s+t*d*.03,l),e.lineTo(s+t*d*.11,l-d*.2*(1-Math.abs(t)*.2)),c(e,.0012)}}function S(e,t,n,r,i,o=.25,s=.0026,l=0){let d=r/2,f=d*.72;e.beginPath(),e.moveTo(t-d,n-i*o),e.quadraticCurveTo(t-d*.8,n,t-d*.6,n),e.lineTo(t+d*.6,n),e.quadraticCurveTo(t+d*.8,n,t+d,n-i*o),e.quadraticCurveTo(t+f*1.02,n-i*.45,t+f,n-i),e.lineTo(t-f,n-i),e.quadraticCurveTo(t-f*1.02,n-i*.45,t-d,n-i*o),e.closePath(),u(e,s);for(let r=1;r<l;r++){let o=r/l;e.beginPath(),e.moveTo(a(t-f,t+f,o),n-i),e.lineTo(a(t-d*.78,t+d*.78,o),n-i*.04),c(e,s*.45)}}let C=(e,t,n,r,i)=>{e.beginPath(),e.moveTo(t-r/2,n),e.lineTo(t-r/2,n-i+r/2),e.arc(t,n-i+r/2,r/2,Math.PI,0),e.lineTo(t+r/2,n),e.closePath()};function w(e,t,n,r,i){let o=(e,t=0)=>r-i*Math.sin(Math.PI*e)-t,s=e=>a(t,n,e),l=(t,n)=>{e.beginPath();for(let n=0;n<=40;n++)e[n?`lineTo`:`moveTo`](s(n/40),o(n/40,t));for(let t=40;t>=0;t--)e.lineTo(s(t/40),o(t/40,n));e.closePath()};for(let t=0;t<=15;t++){let n=t/15;d(e,s(n)-.0022,o(n,.043),.0044,r+.035-o(n,.043))}l(0,.011),u(e,.002),l(.034,.041),u(e,.0018);for(let t=0;t<30;t++){let n=(t+.5)/30;e.beginPath(),e.moveTo(s(n),o(n,.011)),e.lineTo(s(n),o(n,.034)),c(e,.0014)}}function T(e,t,n,r,i,o,s,l=.0026){e.lineCap=`round`;for(let u=0;u<o;u++){let o=s(),u=a(r,i,o),d=a(.03,.12,o)*(.5+s()),f=a(t,n,s());e.beginPath(),e.moveTo(f-d,u),e.quadraticCurveTo(f,u+.004,f+d,u),c(e,l*(.5+s()*.7))}}function E(e,t,n,r){for(let[a,o]of[[-1,.7],[-.36,1],[.36,1],[1,.7]])d(e,t+a*r-r*.07,n-o*r,r*.14,o*r),e.beginPath(),e.rect(t+a*r-r*.07,n-o*r,r*.14,o*r),c(e,.002),e.beginPath(),e.arc(t+a*r,n-o*r-r*.08,r*.08,0,i),u(e,.002)}function D(e,t,n,i){d(e,t-i*.62,n-i*.07,i*1.24,i*.07);for(let r of[-.46,-.16,.16,.46])d(e,t+r*i-i*.022,n-i*.44,i*.044,i*.38);d(e,t-i*.3,n-i*.4,i*.6,i*.33,r);for(let r of[-.15,0,.15])d(e,t+r*i-i*.012,n-i*.4,i*.024,i*.33);S(e,t,n-i*.4,i*1.3,i*.22,.3,.0026,9),d(e,t-i*.27,n-i*.74,i*.54,i*.13),S(e,t,n-i*.72,i*.84,i*.22,.34,.0026,7)}function O(e,t,i,a,o=1){e.save(),e.translate(t,i),e.scale(a*o,a);let s=.0026/a;e.beginPath(),e.moveTo(-.62,-.12),e.quadraticCurveTo(-.4,.1,-.05,.1),e.lineTo(.42,.08),e.quadraticCurveTo(.62,.02,.7,-.17),e.lineTo(.4,-.05),e.lineTo(-.36,-.04),e.closePath(),u(e,s);for(let[t,i,a]of[[.06,.62,1.05],[-.36,.36,.7],[.46,.32,.62]]){e.beginPath(),e.moveTo(t-i*.36,-.1),e.quadraticCurveTo(t-i*.62,-a*.5,t+i*.1,-a),e.quadraticCurveTo(t+i*.6,-a*.72,t+i*.5,-.12),e.closePath(),l(e,r),e.save(),e.clip(),e.strokeStyle=n,e.lineWidth=s*.9;for(let n=0;n<6;n++)e.beginPath(),e.moveTo(t-i,-.05-a*.14*n),e.lineTo(t+i,-.12-a*.2*n),e.stroke();e.restore()}e.restore()}function k(e,t,n,i){for(let r of[-.4,-.13,.13,.4])d(e,t+r*i-i*.02,n-i*.3,i*.04,i*.3);d(e,t-i*.46,n-i*.58,i*.92,i*.3),e.beginPath(),e.rect(t-i*.46,n-i*.58,i*.92,i*.3),c(e,.002),e.beginPath(),e.rect(t-i*.08,n-i*.52,i*.16,i*.24),l(e,r),s(e,[[t-i*.68,n-i*.52],[t-i*.36,n-i*1.02],[t+i*.36,n-i*1.02],[t+i*.68,n-i*.52]]),u(e,.0024);for(let r=-3;r<=3;r++)e.beginPath(),e.moveTo(t+r*i*.1,n-i),e.lineTo(t+r*i*.18,n-i*.54),c(e,.001)}function A(e,t,i,s){e.lineCap=`round`,o(e,[[t,i],[t+s*.006,i-s*.5],[t+s*.03,i-s*.86],[t+s*.1,i-s]]),e.strokeStyle=n,e.lineWidth=.0075,e.stroke();for(let r=0;r<9;r++){let o=r/8,c=-2.6+o*2.4,l=t+s*a(.034,.1,o),u=i-s*a(.88,1,o),d=s*.075;e.beginPath(),e.moveTo(l,u),e.quadraticCurveTo(l+Math.cos(c)*d*.6,u+Math.sin(c)*d*.7,l+Math.cos(c)*d*1.1,u+Math.sin(c)*d*.3),e.strokeStyle=n,e.lineWidth=.0055,e.stroke()}let c=(n,a,o,c)=>{let u=t+s*.016*n,d=i-s*n;e.beginPath(),e.moveTo(u,d),e.bezierCurveTo(u+c*o*.5,d-o*.05,u+c*o*.55,d+o*.3,u+c*o,d+o*.2),e.lineTo(u+c*o,d+o*.2+a),e.bezierCurveTo(u+c*o*.55,d+o*.3+a,u+c*o*.5,d-o*.05+a,u,d+a),e.closePath(),l(e,r)};c(.84,s*.06,s*.3,-1),c(.7,s*.05,s*.22,1)}function j(e,t,i,a,o,s){let u=o*.44;d(e,t,i-o,a,o),e.beginPath(),e.rect(t,i-o,a,o),c(e,.0016);for(let c=0;c<3;c++){let d=t+a*(.2+.3*c);s()>.2&&(C(e,d,i-o*.06,a*.17,u*.62),l(e,r)),s()>.16&&(e.beginPath(),e.rect(d-a*.085,i-o*.86,a*.17,u*.5),l(e,r),e.strokeStyle=n,e.lineWidth=.0022,e.beginPath(),e.moveTo(d,i-o*.86),e.lineTo(d,i-o*.86+u*.5),e.stroke())}S(e,t+a/2,i-o*.52,a*1.12,o*.1,.1,.0018,14),S(e,t+a/2,i-o*.96,a*1.14,o*.17,.12,.002,16)}function M(e,t,n,i){let a=n-i*.3;e.beginPath(),e.moveTo(t-i,n),e.lineTo(t-i,a+i*.06),e.quadraticCurveTo(t,a-i*.1,t+i,a+i*.06),e.lineTo(t+i,n),e.closePath(),u(e,.0026);for(let r of[-.62,0,.62])C(e,t+r*i,n+.002,i*.4,i*.25),l(e,`#000`),C(e,t+r*i,n+.002,i*.4,i*.25),c(e,.002);d(e,t-i*.86,a-i*.34,i*1.72,i*.36);for(let n=0;n<9;n++)e.beginPath(),e.rect(t-i*.8+n*i*.18,a-i*.28,i*.13,i*.2),l(e,r);S(e,t,a-i*.3,i*2.1,i*.26,.28,.0026,26),d(e,t-i*.26,a-i*.7,i*.52,i*.2),e.beginPath(),e.rect(t-i*.08,a-i*.67,i*.16,i*.12),l(e,r),S(e,t,a-i*.66,i*.78,i*.2,.32,.0026,12)}function N(e,t,o,s,u,f,p,m,h){let g=e=>[a(t,s,e),a(o,u,e)+f*4*e*(1-e)];e.beginPath();for(let t=0;t<=30;t++)e[t?`lineTo`:`moveTo`](...g(t/30));e.strokeStyle=n,e.lineWidth=.0018,e.stroke();for(let t=0;t<p;t++){let[a,o]=g((t+.5)/p),s=m*(.8+h()*.45),u=h()>.55?.62:1;e.beginPath(),e.moveTo(a,o),e.lineTo(a,o+s*.4),e.strokeStyle=n,e.lineWidth=.0018,e.stroke(),e.beginPath(),e.ellipse(a,o+s*1.1,s*.72*u,s*.7,0,0,i),l(e),e.beginPath(),e.ellipse(a,o+s*1.1,s*.36*u,s*.62,0,0,i),l(e,r),d(e,a-s*.2,o+s*.36,s*.4,s*.12),d(e,a-s*.2,o+s*1.74,s*.4,s*.1),e.beginPath(),e.moveTo(a,o+s*1.8),e.lineTo(a,o+s*2.5),c(e,.0024)}}function P(e,t,i,a,o,s=0){let l=a*.085;b(e,[[t,i],[t+s*.3*a,i-a*.34],[t+s*.7*a,i-a*.68],[t+s*a,i-a]],l,l*.45,.0026);for(let s=0;s<9;s++){let c=(s-4)/4,u=a*(.1+.13*Math.abs(c)+o()*.05);e.lineCap=`round`,e.beginPath(),e.moveTo(t+c*l*.42,i-a*.05),e.bezierCurveTo(t+c*l*.8,i-a*.01,t+c*u*.6,i-a*.035+o()*a*.02,t+c*u*1.2,i+a*.045),e.strokeStyle=r,e.lineWidth=.0125,e.stroke(),e.strokeStyle=n,e.lineWidth=.0085,e.stroke()}for(let n=0;n<5;n++){let n=t+l*(o()-.5)*.5;e.beginPath(),e.moveTo(n,i-a*(.1+o()*.2)),e.lineTo(n+s*a*.2,i-a*(.4+o()*.35)),c(e,.0014)}y(e,t+s*a,i-a*1.02,a*.62,a*.3,o,13,.0022)}function F(e,t,n,i){d(e,t-i*.62,n-i*.4,i*1.24,i*.4);for(let a=0;a<5;a++)C(e,t-i*.44+a*i*.22,n,i*.1,i*.27),l(e,r);for(let[r,a,o]of[[1.7,.36,.34],[1.24,.62,.36],[.76,.9,.4]])s(e,[[t-r/2*i,n-a*i-.06*i],[t-r*.42*i,n-a*i],[t+r*.42*i,n-a*i],[t+r/2*i,n-a*i-.06*i],[t+r*.2*i,n-(a+o)*i],[t-r*.2*i,n-(a+o)*i]]),u(e,.0024);e.beginPath(),e.moveTo(t-i*.05,n-i*1.28),e.lineTo(t,n-i*1.9),e.lineTo(t+i*.05,n-i*1.28),e.closePath(),u(e,.0024)}function I(e,t,n,r,i,o,s,l){let d=Array.from({length:9},(e,i)=>[t+n*o*(i/8),r+s*(i/8)**.85+(i?(l()-.5)*.03:0)]),f=e=>{let r=Math.min(7.9999,Math.max(0,(e-t)*n/o*8)),i=Math.floor(r);return a(d[i][1],d[i+1][1],r-i)};e.beginPath(),e.moveTo(t+n*.01,i);for(let o=7;o>=0;o--)e.lineTo(t+n*(o&1?.022:0)+n*-.05*(o/7)**2,a(r,i,o/7));for(let[t,r]of d.entries())e.lineTo(...r),t<8&&e.lineTo(r[0]+n*o/8*.72,r[1]+.012);e.lineTo(t+n*o,i),e.closePath(),u(e,.0032);for(let r=0;r*.034<o;r++){let i=t+n*(.03+r*.034+l()*.012),a=f(i),o=i,s=a+.012;e.beginPath(),e.moveTo(o,s);let u=3+Math.floor(l()*4);for(let t=0;t<u;t++)s+=.04+l()*.07,e.lineTo(o,s),l()>.45&&(o+=n*(l()-.4)*.03,e.lineTo(o,s+.008));c(e,.001+l()*.0018)}return f}let L={giay(t,n,r,i,a){let o=e(5),s=e=>Math.abs(e-.5)*2;p(t,i,{base:.36,amp:.3,freq:3.4,seed:3,steps:9,env:e=>.25+.75*s(e)**.8,floor:.37}),h(n,i*.1,.36,.13),h(n,i*.9,.32,.15,-1),a||(h(n,i*.3,.1,.09,-1),h(n,i*.7,.12,.08)),g(r,i,.6,1.1,a?.035:.05,(e,t)=>t>(a?.56:1.12-.52*Math.max(0,e/i-.42)**.6/.72)),v(n,i*.86,.17,.016,5,o)},"bac-thang"(t,n,r,i,a){e(12),_(t,i*(a?.8:.17),a?.42:.2,.062),p(t,i,{base:.58,amp:.3,freq:2.6,seed:21,steps:12,gap:.02}),p(n,i,{x1:i*.62,base:.7,amp:.36,freq:3.2,seed:8,steps:15,env:e=>1.1-e*2}),p(n,i,{x0:i*.4,base:.72,amp:.4,freq:3,seed:34,steps:16,env:e=>1.9*e-.85});let o=a?.034:.055;k(r,i*.075,.545,o),k(r,i*.15,.575,o*.85),k(r,i*.885,.57,o),A(r,i*(a?.12:.775),a?.66:.63,a?.24:.42),h(r,i*.08,.68,a?.09:.13),h(r,i*.93,.72,a?.09:.14,-1)},vinh(t,n,r,i,a){let o=e(41),s=a?.6:1;_(t,i*(a?.75:.82),a?.42:.3,.085*(a?.7:1));for(let e=0;e<15;e++)m(t,i*((e+.4+o()*.3)/15),.6,(.07+o()*.08)*s,(.09+o()*.2)*s,o,.0018);for(let[e,t,r]of[[.02,.2,.36],[.115,.13,.22],[.2,.1,.13],[.78,.1,.14],[.87,.16,.26],[.985,.2,.4]])m(n,i*e,.635,t*s,r*s,o);T(n,0,i,.65,.8,46,o),O(r,i*(a?.82:.2),.63,a?.075:.125),a||O(r,i*.3,.595,.055,-1),T(r,i*.12,i*.32,.645,.6799999999999999,7,o,.003)},guom(t,a,s,c,u){let f=e(7);for(let e=0;e<24;e++)y(t,e/23*c,.5399999999999999-.03*f(),.16,.09+.08*f(),f,6,.0016);d(t,-.1,.5499999999999999,c+.2,.05);let p=u?.13:.2,m=c*(u?.17:.13);D(a,m,.615,p),T(a,m-p*.7,m+p*.7,.62,.72,16,f,.0034),w(a,c*(u?.66:.76),c*1.03,.575,u?.03:.055),T(a,c*.7,c,.62,.69,14,f);for(let[e,t]of[[0,u?7:11],[1,u?6:9]])for(let a=0;a<t;a++){let t=e?c*(1.01-a*.017):c*(a*.02-.01),d=(.44-a*.03+f()*.08)*(u?.7:1),p=Array.from({length:7},(n,r)=>[t+(e?-1:1)*.02*Math.sin(r*.6+a),-.05+d*r/6]);o(s,p),s.strokeStyle=n,s.lineWidth=.0024,s.stroke();for(let e=1;e<26;e++){let t=e/26,a=p[Math.min(6,Math.floor(t*6))],o=-.05+d*t,c=e&1?1:-1;s.beginPath(),s.ellipse(a[0]+c*.008,o+.008,.0036,.0125,c*-.5,0,i),l(s,e%5?n:r)}}},chep(t,n,r,i,a){let o=e(19),s=i*.5,c=a?.1:.15;p(t,i,{base:.5,amp:.34,freq:2.8,seed:61,steps:7,env:e=>.5+Math.abs(e-.5)}),n.beginPath(),n.moveTo(s-c*.8,.05),n.quadraticCurveTo(s,.02,s+c*.8,.05),n.bezierCurveTo(s+c*.9,.35,s+c*1.25,.6,s+c*1.7,1.1),n.lineTo(s-c*1.7,1.1),n.bezierCurveTo(s-c*1.25,.6,s-c*.9,.35,s-c*.8,.05),n.closePath(),l(n);let u=i*.5-c*.9+.08,d=I(r,s-c*.92,-1,.05,1.1,u,a?.42:.36,o),f=I(r,s+c*.92,1,.05,1.1,u,a?.44:.33,o);for(let[e,t]of a?[[.1,.1],[.24,.08],[.9,.11]]:[[.03,.2],[.115,.15],[.2,.19],[.3,.13],[.705,.13],[.8,.18],[.955,.2]])x(r,i*e,(e<.5?d:f)(i*e)+.016,t,o);h(n,i*.12,a?.36:.2,a?.07:.1),h(n,i*.9,a?.37:.27,a?.06:.09,-1)},mu(t,n,r,i,a){let o=e(23);_(t,i*(a?.78:.7),a?.44:.4,a?.06:.1),p(t,i,{base:.64,amp:.16,freq:2.2,seed:73,steps:5});let s=i*(a?.24:.175),c=a?.66:.68,l=a?.24:.5;p(n,i,{base:c+.06,amp:.075,freq:2,seed:4,env:e=>1-7*e*e}),E(n,s,c+.004,l*(a?.3:.24)),x(n,s-l*.31,c+.02,l*.42,o),a||x(n,s+l*.56,c+.03,l*.34,o),h(r,i*.9,.2,a?.09:.15,-1),h(r,i*.05,.29,a?.08:.12),h(r,i*.82,.68,a?.08:.12),h(r,i*.985,.56,a?.07:.1,-1),T(r,0,i,.77,.9,40,o,.0024)},den(t,n,o,s,c){let u=e(31);for(let e=-.05;e<s+.1;){let n=.09+u()*.07,r=.12+u()*.1;j(t,e,.64,n,r,u),e+=n*.98}let f=c?.55:1,p=-.04;for(let[e,t]of c?[[.19,.4],[.16,.34]]:[[.21,.42],[.19,.36],[.17,.3]])j(n,p,.68,e*f,t*f,u),p+=e*f;M(n,s*(c?.8:.845),.7050000000000001,c?.09:.19),d(n,-.1,.678,s*.4+.1,.012,r),T(n,0,s,.72,.9,60,u,.003);let m=c?.018:.026;N(o,-.05,.02,s*.42,-.03,.09,c?4:7,m,u),N(o,s*.55,-.04,s+.05,.05,.1,c?4:7,m,u),N(o,-.05,c?.4:.2,s*.24,c?.38:.06,.05,4,m*.8,u),N(o,s*.78,c?.4:.1,s+.05,c?.42:.3,.05,4,m*.8,u);for(let e=0;e<(c?5:11);e++){let e=u(),t=s*u(),n=a(.75,.91,e),c=a(.008,.017,e);o.beginPath(),o.arc(t,n,c,0,Math.PI),o.closePath(),l(o),o.beginPath(),o.ellipse(t,n-c*.7,c*.28,c*.75,0,0,i),l(o,r)}},om(t,n,r,i,a){let o=e(37);for(let e=0;e<26;e++)y(t,e/25*i,.59-.03*o(),.15,.1+.09*o(),o,6,.0016);d(t,-.1,.61,i+.2,.04),F(t,i*(a?.76:.735),.645,a?.075:.115);let s=a?.55:1;P(n,i*.05,.73,.62*s,o,.05),P(n,i*(a?.95:.955),.74,.66*s,o,-.04),a||(P(n,i*.165,.685,.42,o,-.06),P(n,i*.86,.6900000000000001,.38,o,.07)),T(r,i*(a?.02:.42),i*.98,.6900000000000001,.94,a?70:46,o,.0024)}};function R(e,t,n,r){let i=r(t,n),a=i.getContext(`2d`),o=t/n,s=o<.85;a.fillStyle=`#000`,a.fillRect(0,0,t,n),a.globalCompositeOperation=`lighter`;let c=[`#f00`,`#0f0`,`#00f`].map(e=>{let i=r(t,n),a=i.getContext(`2d`);return a.fillStyle=`#000`,a.fillRect(0,0,t,n),a.scale(n,n),a.lineJoin=`round`,{c:i,g:a,tint:e}});L[e](...c.map(e=>e.g),o,s);for(let{c:e,g:r,tint:i}of c)r.setTransform(1,0,0,1,0,0),r.globalCompositeOperation=`multiply`,r.fillStyle=i,r.fillRect(0,0,t,n),a.drawImage(e,0,0);return i}Object.keys(L),self.onmessage=({data:{id:e,w:t,h:n,run:r}})=>{let i=R(e,t,n,(e,t)=>new OffscreenCanvas(e,t)).transferToImageBitmap();self.postMessage({id:e,run:r,image:i},[i])}})();',m3=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,p3],{type:`text/javascript;charset=utf-8`});function h3(e){let t;try{if(!(t=m3&&(self.URL||self.webkitURL).createObjectURL(m3)))throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(p3),{name:e?.name})}}var g3=[{id:`giay`,bg:`#c8371b`,sky:`#a92512`,fg:`#fff4e6`,motif:0,mid:.05,land:[[`#b02a13`,`#e8a24a`],[`#dd6a35`,`#ffdca0`],[`#a3230f`,`#e8a24a`]],cam:[0,5.5,3.5],look:[0,0,.12],fov:40,dx:.2,dive:[0,null],ground:0,groundK:1,pose:[-.12,0,1],light:[-.55,.78,-.3]},{id:`bac-thang`,bg:`#f0b01f`,sky:`#fbe3a0`,ink:`#b8391a`,fg:`#2a1405`,motif:1,mid:.5,land:[[`#e08f2a`,`#fbe7ae`],[`#5d8a3c`,`#f6dc74`],[`#7a3a1c`,`#d8371c`]],cam:[-3.3,3.2,5.4],look:[0,.42,0],fov:38,dx:.16,dive:[0,.9],ground:0,groundK:1,pose:[.35,0,1],light:[-.7,.62,.05],at:[104.1,21.85],tag:[12,-15]},{id:`vinh`,bg:`#e9e7df`,sky:`#f6c9a0`,ink:`#1d4169`,fg:`#13253a`,motif:2,mid:.4,land:[[`#c3d2d4`,`#e2593a`],[`#6f9aae`,`#e9f0ec`],[`#23486b`,`#b8402a`]],cam:[2.6,1.9,5.3],look:[0,.4,0],fov:36,dx:.2,dive:[-.4,1.1],ground:-.05,groundK:1,pose:[-.3,0,1],light:[.72,.55,.2],at:[107.05,20.9],tag:[124,52]},{id:`guom`,bg:`#1c4a78`,sky:`#e8a66a`,ink:`#f7f1e2`,fg:`#f7f1e2`,motif:3,mid:1.1,land:[[`#4f7f8e`,`#7fa8a4`],[`#c94a2a`,`#f8dfae`],[`#123556`,`#4f8a78`]],cam:[2.2,1.75,7.5],look:[0,1.2,0],fov:34,dx:.12,dive:[-1.9,.2],ground:.17,groundK:1,water:1,key:1.15,reflect:1,pose:[.18,0,1],light:[-.5,.5,.78],at:[105.853,21.03],tag:[-14,78]},{id:`chep`,bg:`#1d7466`,sky:`#a9d3b0`,ink:`#f3b528`,fg:`#fbf3dc`,motif:4,mid:0,land:[[`#4f9c84`,`#8cc4a2`],[`#d5ecdc`,`#7fbfae`],[`#0f4d45`,`#3f8f78`]],cam:[1.3,.9,5.4],look:[0,.02,0],fov:36,dx:.08,dive:[-.9,1.1],ground:-3,groundK:0,pose:[3.49,0,1.12],light:[.4,.86,.42],at:[105.6,18.15],tag:[-2,116]},{id:`mu`,bg:`#4b2354`,sky:`#e58a5e`,ink:`#f6c04a`,fg:`#ffeecb`,motif:5,mid:0,land:[[`#8a3f66`,`#f7c26a`],[`#2f1540`,`#e9a55e`],[`#6f3468`,`#f0b48a`]],cam:[.6,1.75,8.3],look:[0,-.2,0],fov:36,dx:.14,dive:[-2,.2],ground:-4,groundK:0,pose:[0,0,1],light:[.45,.72,.6],at:[107.545,16.453],tag:[119,130]},{id:`den`,bg:`#1a1218`,sky:`#43202a`,ink:`#a03318`,fg:`#ffdf9e`,motif:6,mid:0,land:[[`#35202a`,`#a85c22`],[`#241318`,`#f0a436`],[`#c23a18`,`#ffcf6a`]],cam:[.4,-.5,6.2],look:[0,-.08,0],fov:36,dx:.06,dive:[-2.1,.1],ground:-4,groundK:0,glow:1,key:.1,pose:[1.72,.05,1],light:[.3,.86,.42],at:[108.33,15.88],tag:[142,166]},{id:`om`,bg:`#0f1d3d`,sky:`#1f3f78`,ink:`#4466a8`,fg:`#f3ead2`,motif:7,mid:.5,land:[[`#1b3160`,`#3d5f9c`],[`#091329`,`#5f86c4`],[`#c9d6e6`,`#ffd37a`]],cam:[.5,3.1,6.3],look:[0,.12,0],fov:36,dx:.15,dive:[-.3,1.1],ground:-.06,groundK:1,moon:1,key:.8,pose:[.42,0,.76],light:[-.72,.42,.56],at:[106.3,9.92],tag:[112,284]}],_3=[`Nước`,`Non`],e6={giay:{vi:{word:null,place:`Non sông trên trang giấy`,story:`Con Rồng cháu Tiên`,hook:`Gấp một trang giấy, đi một vòng đất nước. Mỗi nếp là một nơi, mỗi nơi giữ một chuyện kể.`,tell:[`Thuở ấy chưa ai gọi tên núi, chưa ai gọi tên sông. Lạc Long Quân là người của biển. Âu Cơ là người của non cao.`,`Hai người gặp nhau rồi thương nhau. Âu Cơ sinh một bọc trăm trứng, nở ra trăm người con.`,`Nhưng rồng thì nhớ nước, tiên thì nhớ non. Năm mươi con theo mẹ lên rừng, năm mươi con theo cha xuống biển.`,`Chia tay, họ hẹn nhau một điều: khi nào cần, cất tiếng gọi là về.`,`Trang giấy này cũng thế. Gấp lên là non, trải ra là nước, mà trước sau vẫn liền một dải.`]},en:{word:null,place:`A country on one sheet of paper`,story:`Children of the Dragon and the Fairy`,hook:`Fold one sheet of paper and travel the length of Vietnam. Every fold is a place, and every place keeps a story.`,tell:[`Back then no one had named the mountains or the rivers. Lạc Long Quân came from the sea. Âu Cơ came from the high peaks.`,`They met, and they fell in love. Âu Cơ bore a pouch of a hundred eggs, and a hundred children hatched from it.`,`But a dragon longs for water and a fairy longs for the hills. Fifty children followed their mother to the forests, fifty followed their father to the sea.`,`They parted with one promise: whenever you need us, call, and we will come.`,`This sheet is like that. Fold it up and it is mountains, spread it out and it is water. Water and mountains, nước non: an old way to say our country.`]}},"bac-thang":{vi:{word:`MÙ CANG CHẢI`,place:`Ruộng bậc thang Mù Cang Chải`,story:`Hội Gầu Tào`,hook:`Núi được xẻ thành ruộng, từng bậc, từng bậc. Đầu xuân, người Mông dựng cây nêu trên đồi và mở hội.`,tell:[`Chuyện kể rằng có đôi vợ chồng người Mông lấy nhau đã lâu mà trong nhà vẫn vắng tiếng trẻ.`,`Người chồng leo lên ngọn đồi thiêng, khấn thần núi cho một đứa con. Rồi một ngày, căn nhà có tiếng khóc chào đời.`,`Để tạ ơn, họ chặt một thân cây thật cao, dựng nêu giữa đồi, mời cả bản lên chơi xuân. Ba năm liền, mỗi năm một cây nêu mới.`,`Tiếng khèn gọi nhau từ quả đồi này sang quả đồi kia. Người già cầu sức khoẻ, người trẻ đi tìm bạn.`,`Tan hội, nước lại đổ về ruộng. Từng bậc, từng bậc, bầu trời nằm xuống giữa lưng núi.`]},en:{word:`MÙ CANG CHẢI`,place:`The rice terraces of Mù Cang Chải`,story:`The Gầu Tào festival`,hook:`A mountain cut into fields, step by step. In early spring the Hmong raise a tall pole on the hill and the festival begins.`,tell:[`They tell of a Hmong couple, long married, whose house had never heard a child.`,`The husband climbed the sacred hill and asked the mountain spirit for a baby. One day the house was filled with a first cry.`,`To give thanks they cut a very tall tree, raised it on the hill, and invited the whole village up to play. They did so three years running, with a new pole each year.`,`The khèn pipes call from one hill to the next. The old ask for health, the young go looking for each other.`,`When the festival is over, water returns to the fields. Step by step, the sky lies down along the mountain.`]}},vinh:{vi:{word:`HẠ LONG`,place:`Vịnh Hạ Long`,story:`Rồng mẹ xuống biển`,hook:`Hàng nghìn đảo đá đứng lặng giữa biển. Người xưa bảo đó là ngọc, rồng nhả xuống để chặn thuyền giặc.`,tell:[`Thuở mới dựng nước, thuyền giặc từ ngoài khơi kéo vào, đông như lá tre.`,`Ngọc Hoàng sai Rồng Mẹ dẫn đàn con xuống giúp dân. Rồng phun châu nhả ngọc, ngọc chạm sóng liền hoá đá.`,`Đảo mọc lên trùng trùng như thành luỹ. Thuyền giặc đang lao nhanh, không kịp quay lái, đâm vào đá mà vỡ.`,`Giặc tan, biển xanh trở lại. Đàn rồng nhìn quanh, thấy cõi này đẹp quá, không nỡ về trời.`,`Nơi Rồng Mẹ đáp xuống, người ta gọi là Hạ Long. Nơi đàn con chầu về mẹ, gọi là Bái Tử Long.`]},en:{word:`HẠ LONG`,place:`Hạ Long Bay`,story:`The mother dragon comes down to the sea`,hook:`Thousands of stone islands stand quiet in the sea. Long ago people said they were jewels a dragon dropped to stop an enemy fleet.`,tell:[`When the country was young, enemy ships came in from the open sea, as many as bamboo leaves.`,`The Jade Emperor sent Mother Dragon down with her children. They breathed out pearls and jade, and each jewel turned to stone where it touched the waves.`,`Islands rose in ranks like a fortress. The ships were running too fast to turn, and they broke against the rock.`,`The enemy was gone and the sea turned blue again. The dragons looked around, found it too beautiful, and could not bear to go home.`,`Where Mother Dragon came down is called Hạ Long, the descending dragon. Where her children bow toward her is Bái Tử Long.`]}},guom:{vi:{word:`HỒ GƯƠM`,place:`Hồ Gươm, Hà Nội`,story:`Vua Lê trả gươm`,hook:`Một chiếc thuyền, một thanh gươm, một cụ Rùa. Từ hôm ấy, mặt hồ mang tên khác.`,tell:[`Đất nước có giặc Minh. Ở Thanh Hoá, người đánh cá Lê Thận ba lần thả lưới, cả ba lần đều kéo lên một lưỡi gươm.`,`Lê Lợi đi qua rừng, thấy chuôi gươm nạm ngọc sáng trên ngọn đa. Đem chuôi tra vào lưỡi, vừa như in.`,`Gươm theo nghĩa quân qua bao mùa đánh giặc, cho đến ngày non sông yên trở lại.`,`Một năm sau, vua dạo thuyền trên hồ Tả Vọng. Rùa Vàng nổi lên, xin lại thanh gươm cho Long Quân.`,`Vua nâng gươm bằng hai tay. Rùa ngậm lấy rồi lặn xuống, mặt nước khép lại, còn một vệt sáng dưới đáy. Hồ có tên Hoàn Kiếm từ đấy.`]},en:{word:`HỒ GƯƠM`,place:`Hoàn Kiếm Lake, Hà Nội`,story:`The king returns the sword`,hook:`One boat, one sword, one old turtle. After that day the lake carried another name.`,tell:[`The Ming army held the country. In Thanh Hoá a fisherman, Lê Thận, cast his net three times, and three times he pulled up the same sword blade.`,`Crossing a forest, Lê Lợi saw a jewelled hilt shining at the top of a banyan. He set it to the blade, and it fitted exactly.`,`The sword went with his men through season after season of war, until the land was at peace.`,`A year later the king was out in his boat on Tả Vọng lake. The Golden Turtle rose and asked for the sword back, on behalf of the Dragon Lord.`,`The king held it out in both hands. The turtle took it and dived, the water closed, and a streak of light stayed below. Since then the lake is Hoàn Kiếm, the returned sword.`]}},chep:{vi:{word:`VŨ MÔN`,place:`Thác Vũ Môn, Hà Tĩnh`,story:`Cá chép vượt Vũ Môn`,hook:`Dưới chân thác, cá tụ về từ trăm ngả sông. Con nào qua được đỉnh thác thì hoá rồng.`,tell:[`Năm ấy trời hạn. Rồng làm mưa không xuể, Long Vương bèn mở hội thi: ai vượt được Vũ Môn thì cho hoá rồng.`,`Tháng Tư, cá khắp nơi kéo về. Người chài cất lưới mấy hôm, nhường sông cho cá đi thi.`,`Cá rô qua một đợt sóng thì rơi. Tôm qua được hai đợt thì kiệt sức, lưng còng từ đó.`,`Cá chép lùi lại một quãng, đợi con sóng lớn nhất, rồi quẫy đuôi.`,`Qua khỏi đỉnh thác, vảy hoá vàng, râu dài ra, thân vươn theo mây. Phía dưới, trời bắt đầu mưa.`]},en:{word:`VŨ MÔN`,place:`Vũ Môn falls, Hà Tĩnh`,story:`The carp that leapt the Dragon Gate`,hook:`Fish gather below the falls from a hundred rivers. Any that clears the top becomes a dragon.`,tell:[`It was a year of drought. There were too few dragons to make rain, so the Dragon King held a contest: whoever leaps Vũ Môn shall become one.`,`In the fourth month fish came from everywhere. Fishermen hung up their nets for a few days and left the river to the contestants.`,`The perch cleared one wave and fell. The shrimp cleared two and gave out, and its back has been bent ever since.`,`The carp drew back a little way, waited for the tallest wave, and struck with its tail.`,`Past the lip of the falls its scales turned gold, its whiskers grew long, its body stretched out along the clouds. Far below, it began to rain.`]}},mu:{vi:{word:`THIÊN MỤ`,place:`Chùa Thiên Mụ, Huế`,story:`Bà mụ nhà trời`,hook:`Bên sông Hương có gò đất hình đầu rồng ngoảnh lại. Đêm đêm, một bà cụ áo đỏ hiện ra trên đó.`,tell:[`Năm 1601, chúa Nguyễn Hoàng ngược sông Hương, gặp một gò đất nhô lên giữa đồng bằng, trông như đầu rồng đang ngoảnh nhìn.`,`Người quanh vùng kể: đêm khuya thường có bà cụ áo đỏ quần xanh hiện trên đồi, bảo rằng sẽ có một vị chúa đến đây dựng chùa.`,`Dựng chùa để tụ khí thiêng, để long mạch bền lâu. Nói xong, bà biến mất.`,`Chúa nghe chuyện, bèn cho dựng chùa trên gò, đặt tên Thiên Mụ, nghĩa là bà mụ nhà trời. Tháp Phước Duyên bảy tầng thì mãi đến năm 1844 mới có.`,`Chiều xuống, tiếng chuông trôi dọc sông Hương. Rồng nằm nghe, thôi không trở mình.`]},en:{word:`THIÊN MỤ`,place:`Thiên Mụ Pagoda, Huế`,story:`The lady from heaven`,hook:`By the Perfume River is a mound shaped like a dragon looking back. Night after night an old woman in red appeared on it.`,tell:[`In 1601 Lord Nguyễn Hoàng travelled up the Perfume River and came upon a mound rising from the plain, like the head of a dragon looking back.`,`People nearby told him that late at night an old woman in a red robe and blue trousers would appear there, saying a lord would come and build a pagoda.`,`It would gather the sacred air and keep the dragon’s vein strong. Having said so, she vanished.`,`The lord heard this and had a pagoda built on the mound. He named it Thiên Mụ, the lady from heaven. The seven-storey Phước Duyên tower came much later, in 1844.`,`Toward evening the sound of the bell drifts down the river. The dragon lies listening, and no longer stirs.`]}},den:{vi:{word:`HỘI AN`,place:`Phố cổ Hội An`,story:`Con cù dưới Chùa Cầu`,hook:`Đêm mười bốn âm lịch, phố cổ tắt điện. Chỉ còn đèn lồng, sông Hoài và một chuyện cũ.`,tell:[`Ngày xưa, người đi biển kể về con cù, một con quái dài đến nỗi đầu ở Ấn Độ, đuôi ở Nhật Bản, còn lưng thì vắt ngang Hội An.`,`Mỗi lần nó trở mình là đất rung, nước dâng, nhà cửa nghiêng ngả.`,`Người ta bèn bắc một cây cầu ngay trên lưng nó. Cầu là thanh gươm ghim xuống, giữ con cù nằm yên.`,`Cù ngủ, thuyền buôn lại về. Nhà nào cũng treo trước hiên một ngọn đèn, cho người đi xa biết lối.`,`Đến giờ, cứ đêm mười bốn âm lịch, phố lại tắt điện, thắp đèn lồng, thả hoa đăng xuống sông Hoài. Bước khẽ thôi, nó vẫn đang ngủ.`]},en:{word:`HỘI AN`,place:`Hội An old town`,story:`The monster under the bridge`,hook:`On the fourteenth night of the lunar month the old town turns off its lights. Lanterns remain, and the river, and an old story.`,tell:[`Sailors used to tell of the Cù, a beast so long that its head lay in India, its tail in Japan, and its back across Hội An.`,`Each time it turned over, the ground shook, the water rose and houses leaned.`,`So people built a bridge right on its back. The bridge was a sword driven down to hold the beast still.`,`The Cù slept, and the trading ships came back. Every house hung a lamp at its door, so that travellers could find the way.`,`Even now, on the fourteenth lunar night, the town turns off its power, lights its lanterns and floats candles on the river. Walk softly. It is still asleep.`]}},om:{vi:{word:`AO BÀ OM`,place:`Ao Bà Om, đất Trà Vinh`,story:`Ngọn đèn giả sao Mai`,hook:`Một ngọn đèn treo đầu cây tre đã lừa được cả đám trai làng. Nhờ thế mới có cái ao này.`,tell:[`Ngày xưa ở Trà Vinh, trai gái thách nhau đào ao. Sao Mai mọc thì dừng tay, bên nào thua phải đi cưới bên kia.`,`Bên nữ yếu sức hơn. Bà Om bảo chị em cứ vừa đào vừa múa hát, đám trai nghe vui, bỏ cả cuốc chạy sang xem.`,`Quá nửa đêm, Bà Om chặt một cây tre thật dài, treo đèn lên ngọn, cắm về hướng đông. Đám trai tưởng sao Mai đã mọc, rủ nhau đi nghỉ.`,`Trời sáng, ao bên nữ đã xong. Đám trai biết mình bị lừa thì cũng muộn, đành chịu thua. Ao mang tên Bà Om từ đó.`,`Rằm tháng Mười, người Khmer cúng trăng, mở hội Ok Om Bok. Trăng soi xuống ao, tròn như ngọn đèn năm nào.`]},en:{word:`AO BÀ OM`,place:`Bà Om Pond, Mekong Delta`,story:`The lamp that passed for the morning star`,hook:`One lamp on a bamboo pole fooled every young man in the village. That is how this pond came to be.`,tell:[`Long ago in Trà Vinh the men and the women dared each other to dig a pond. They would stop when the morning star rose, and the losers would have to do the courting.`,`The women had less strength. Bà Om told them to sing and dance as they dug, and the men dropped their hoes and ran over to watch.`,`Past midnight Bà Om cut a very long bamboo, hung a lamp on its tip and planted it to the east. The men took it for the morning star and went off to rest.`,`By dawn the women’s pond was finished. The men saw the trick too late and had to give in. The pond has been called Bà Om ever since.`,`On the full moon of the tenth month the Khmer people honour the moon at the Ok Om Bok festival. It shines on the pond, as round as that lamp.`]}}},t6={vi:`Đi hết một vòng, trang giấy lại phẳng. Chỉ có nếp gấp là còn nhớ đường.`,en:`One full circle, and the sheet lies flat again. Only the creases remember the way.`},n6={vi:{click:`Bấm vào hình giấy để vào chuyện.`,tap:`Chạm vào hình giấy để vào chuyện.`,hint:`Cuộn để đi tiếp, giữ chuột để vò giấy.`,touch:`Vuốt để đi tiếp, giữ tay để vò giấy.`,write:`Viết lên giấy`,done:`Viết xong`,clear:`Xoá nét bút`,iron:`Vuốt cho phẳng`,auto:`Dạo một vòng`,stop:`Dừng chân`,on:`Bật âm thanh`,off:`Tắt âm thanh`,volume:`Âm lượng`,lang:`English`,map:`Bản đồ`,mapTitle:`Một vòng nước non`,close:`Đóng`,nav:`Hành trình`,home:`Về trang giấy phẳng`,more:`Kể tiếp`,back:`Quay lại`,shut:`Khép chuyện`,onward:e=>`Đi tiếp tới ${e}`,page:(e,t)=>`Trang ${e} trên ${t}`,islands:[`Hoàng Sa`,`Trường Sa`]},en:{click:`Click the paper to step into its story.`,tap:`Tap the paper to step into its story.`,hint:`Scroll to travel on, press and hold to crumple.`,touch:`Swipe to travel on, press and hold to crumple.`,write:`Write on it`,done:`Done writing`,clear:`Erase writing`,iron:`Smooth it`,auto:`Take the tour`,stop:`Stop here`,on:`Sound on`,off:`Sound off`,volume:`Volume`,lang:`Tiếng Việt`,map:`Map`,mapTitle:`Where the paper travels`,close:`Close`,nav:`Journey`,home:`Back to the flat sheet`,more:`Go on`,back:`Back`,shut:`Close the story`,onward:e=>`On to ${e}`,page:(e,t)=>`Page ${e} of ${t}`,islands:[`Hoàng Sa (Paracel Is.)`,`Trường Sa (Spratly Is.)`]}},r6={vi:{giay:`Nước Non`,"bac-thang":`Mù Cang Chải`,vinh:`Hạ Long`,guom:`Hồ Gươm`,chep:`Vũ Môn`,mu:`Thiên Mụ`,den:`Hội An`,om:`Ao Bà Om`},en:{giay:`Nước Non`,"bac-thang":`Mù Cang Chải`,vinh:`Hạ Long`,guom:`Hoàn Kiếm`,chep:`Vũ Môn`,mu:`Thiên Mụ`,den:`Hội An`,om:`Bà Om Pond`}},i6=`
precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler2D;
`,a6=i6+`
uniform sampler2DArray uForms;
uniform int uA, uB, uN;
uniform float uT, uTime, uHold, uWrite, uCalm;
uniform vec4 uPose[8];               // yaw, lift, scale, unused
uniform float uBallY;
const int CRUSH = 8, BALL = 9;

float ease(float x){ x = clamp(x, 0., 1.); return x*x*x*(x*(6.*x-15.)+10.); }
vec3 rotY(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(c*p.x+s*p.z, p.y, c*p.z-s*p.x); }
vec3 rotX(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(p.x, c*p.y-s*p.z, s*p.y+c*p.z); }
vec3 rotZ(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(c*p.x-s*p.y, s*p.x+c*p.y, p.z); }

// Which part of the sheet moves first when form k lets go.
float order(int k, vec2 q){
  vec2 c = abs(q - .5) * 2.;
  if (k == 0) return length(c) * .7;
  if (k == 1) return q.x * .7 + q.y * .3;
  if (k == 2) return 1. - max(c.x, c.y);
  if (k == 3) return 1. - q.x;
  if (k == 4) return q.x;
  if (k == 5) return q.x;
  if (k == 6) return c.x;
  return 1. - max(c.x, c.y);
}

// Idle life of each form.
vec3 live(int k, vec3 p, vec2 q, float w){
  float t = uTime, m = uCalm;
  if (k == 0) p.y += (1. - uWrite) * m * .035 * sin(q.x*5. + t*1.3) * q.x * (1. - q.y);
  else if (k == 2) {
    float a = smoothstep(0., .3, -w);
    p.y += m * a * .028 * (sin(p.x*4. + t*1.2) + sin(p.z*5. - t*.9 + p.x*2.));
  }
  else if (k == 4) {
    float a = mix(.03, .34, q.x*q.x);
    p.z += a * sin(q.x*5.2 - t*2.6*m); p.y += .07 * m * sin(t*.9);
  }
  else if (k == 5) { p.y += .05 * m * sin(t*.8); p = rotY(p, m * .16 * sin(t*.21)); }
  else if (k == 6) {
    p.y -= 1.4; p = rotZ(p, m * .06 * sin(t*.9)); p = rotX(p, m * .04 * sin(t*.7 + 2.)); p.y += 1.4;
    p = rotY(p, m * .35 * sin(t*.23));
  }
  else if (k == 7) { float a = smoothstep(0., .1, -w); p.y += m * a * .010 * (sin(p.x*7. + t*1.1) + sin(p.z*9. - t*.8)); if (w > 1. && w < 2.1) p.x += m * .014 * p.y * sin(t*.9 + p.z*2. + p.x); }
  vec4 s = uPose[k];
  p = rotY(p * s.z, s.x); p.y += s.y;
  return p;
}

vec3 fold(ivec2 ij, out float e, out vec2 w){
  ij = clamp(ij, ivec2(0), ivec2(uN - 1));
  vec2 q = vec2(ij) / float(uN - 1);
  vec4 a = texelFetch(uForms, ivec3(ij, uA), 0), b = texelFetch(uForms, ivec3(ij, uB), 0);
  w = vec2(a.w, b.w);
  vec4 cr = texelFetch(uForms, ivec3(ij, CRUSH), 0);
  const float K = .8;
  e = ease(uT * (1. + K) - K * clamp(order(uA, q) + (cr.w - .5) * .16, 0., 1.));
  float m = 4. * e * (1. - e);
  // both ends turn toward each other, so points travel on arcs instead of straight lines
  vec3 pa = rotY(live(uA, a.xyz, q, a.w), e * 1.1), pb = rotY(live(uB, b.xyz, q, b.w), (e - 1.) * 1.1);
  vec3 p = mix(pa, pb, e);
  p += cr.xyz * m * .2; p.y += m * .22;
  float h = ease(uHold * 1.7 - .7 * length(q - .5) * 1.41);
  if (h > 0.) {
    vec3 bp = texelFetch(uForms, ivec3(ij, BALL), 0).xyz * .92;
    p = mix(p, bp + vec3(0., uBallY, 0.), h) + cr.xyz * .35 * h * (1. - h);
  }
  return p;
}

out vec4 o;
void main(){ float e; vec2 w; vec3 p = fold(ivec2(gl_FragCoord.xy), e, w); o = vec4(p, e); }`,o6=i6+`
uniform highp sampler2D uFolded; uniform int uN; uniform mat4 uLightVP;
void main(){ gl_Position = uLightVP * vec4(texelFetch(uFolded, ivec2(gl_VertexID % uN, gl_VertexID / uN), 0).xyz, 1.); }`,s6=i6+`out vec4 c; void main(){ c = vec4(1.); }`,c6=i6+`
uniform sampler2DArray uForms;
uniform highp sampler2D uFolded;
uniform int uA, uB, uN;
uniform mat4 viewMatrix, projectionMatrix;
uniform float uMirror, uGround;
out vec3 vP, vN; out vec2 vQ, vW; out float vE;
vec3 at(ivec2 q){ return texelFetch(uFolded, clamp(q, ivec2(0), ivec2(uN - 1)), 0).xyz; }
void main(){
  ivec2 ij = ivec2(gl_VertexID % uN, gl_VertexID / uN);
  vec4 o = texelFetch(uFolded, ij, 0); vec3 p = o.xyz; float e = o.w;
  vec2 w = vec2(texelFetch(uForms, ivec3(ij, uA), 0).w, texelFetch(uForms, ivec3(ij, uB), 0).w);
  vec3 du = at(ij + ivec2(1,0)) - at(ij - ivec2(1,0)), dv = at(ij + ivec2(0,1)) - at(ij - ivec2(0,1));
  vec3 n = cross(dv, du); float l = length(n);
  n = l > 1e-9 ? n / l : normalize(p + vec3(0., 1e-3, 0.));
  if (uMirror > .5) { p.y = 2. * uGround - p.y; n.y = -n.y; }
  vP = p; vN = n; vQ = vec2(ij) / float(uN - 1); vW = w; vE = e;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,l6=`
uniform sampler2D uShadow, uFibre, uNoise;
uniform mat4 uLightVP;
uniform float uTime;
#define TAU 6.2831853
// Dong Ho print pigments, linear light
const vec3 DIEP = vec3(.905,.888,.835), INK = vec3(.018,.016,.017), SON = vec3(.62,.052,.018),
  HOE = vec3(.83,.40,.016), CHAM = vec3(.012,.066,.19), LA = vec3(.055,.215,.10), DA = vec3(.30,.36,.36);
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// value noise and its four-octave sum, baked once (see bakeNoise)
float vn(vec2 p){ return textureLod(uNoise, p / 32., 0.).g; }
float fbm(vec2 p){ return textureLod(uNoise, p / 8., 0.).r; }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056,.00583715)))); }
// 1 on the line d = 0, antialiased, half-width in units of d
float ln(float d, float w){ float a = fwidth(d) + 1e-5; return 1. - smoothstep(w - a, w + a, abs(d)); }
float st(float d){ float a = fwidth(d) + 1e-5; return smoothstep(-a, a, d); }
// the same two with the pixel's size given: a derivative inside a branch makes the compiler flatten every branch around it
float lw(float d, float w, float a){ return 1. - smoothstep(w - a, w + a, abs(d)); }
float sw(float d, float a){ return smoothstep(-a, a, d); }

#ifndef TAPS
#define TAPS 16
#endif
#define BTAPS (TAPS / 2 + 2)
#define ATAPS (TAPS / 2)
// Percentage-closer soft shadow: sharp where paper touches, soft where it floats.
vec2 shade(vec3 P, float bias, float wide){
  vec4 c = uLightVP * vec4(P, 1.); vec3 s = c.xyz / c.w * .5 + .5;
  if (any(lessThan(s.xy, vec2(.002))) || any(greaterThan(s.xy, vec2(.998)))) return vec2(1.);
  float z = s.z - bias, r0 = ign(gl_FragCoord.xy) * TAU, zb = 0., n = 0.;
  for (int i = 0; i < BTAPS; i++) {
    float f = (float(i) + .5) / float(BTAPS), a = r0 + float(i) * 2.399963;
    float d = textureLod(uShadow, s.xy + vec2(cos(a), sin(a)) * sqrt(f) * .03, 0.).r;
    if (d < z) { zb += d; n++; }
  }
  float key = 1.;
  if (n > 0.) {
    float rad = clamp((z - zb / n) * .42, .0009, .03); key = 0.;
    for (int i = 0; i < TAPS; i++) {
      float f = (float(i) + .5) / float(TAPS), a = r0 + float(i) * 2.399963;
      key += step(z, textureLod(uShadow, s.xy + vec2(cos(a), sin(a)) * sqrt(f) * rad, 0.).r);
    }
    key /= float(TAPS);
  }
  // the same map read very wide stands in for ambient occlusion
  float ao = 0.;
  for (int i = 0; i < ATAPS; i++) {
    float f = (float(i) + .5) / float(ATAPS), a = r0 * 1.7 + float(i) * 2.399963;
    float d = textureLod(uShadow, s.xy + vec2(cos(a), sin(a)) * sqrt(f) * wide, 0.).r;
    ao += 1. - clamp((z - .004 - d) * 14., 0., 1.);
  }
  return vec2(key, ao / float(ATAPS));
}
// four taps, for light that has already passed through a sheet
float peek(vec3 P){
  vec3 s = (uLightVP * vec4(P, 1.)).xyz * .5 + .5; float a = ign(gl_FragCoord.xy) * TAU, k = 0.;
  for (int i = 0; i < 4; i++) { k += step(s.z - .0016, textureLod(uShadow, s.xy + vec2(cos(a), sin(a)) * .006, 0.).r); a += TAU / 4.; }
  return k * .25;
}
vec3 finish(vec3 c, vec2 px){
  c = c / (1. + max(vec3(0.), c - .8) * .55);
  c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1./2.4)) - .055, step(.0031308, c));
  return c + (h21(px + fract(uTime) * 61.) - .5) * .022;
}
`,u6=i6+l6+`
uniform int uA, uB, uPick;
uniform sampler2D uTitle, uPen;
uniform highp sampler2DArray uCreases;
uniform float uMemory[12];
uniform vec3 uL, uKey, uBg, uLamp, cameraPosition;
uniform float uMirror, uGround, uWater, uGlow, uMoon, uHold, uReflect, uT, uWorn;
in vec3 vP, vN; in vec2 vQ, vW; in float vE;
out vec4 frag;

const float PI_ = 3.14159265;
float arch(float x, float y, float hw, float s){ return min(y < s ? hw - abs(x) : hw * 1.7 - length(vec2(abs(x) + hw * .7, y - s)), y); }   // same curve as in forms.js
// Each form's print. rgb is pigment, a is how much of the paper it covers.
vec4 print(int k, vec2 q, float w, vec3 N){
#ifdef MIRROR
  // only Hồ Gươm has a reflection: the tower is printed in full, whatever folds into or out of it in one flat colour
  if (k != 3) return vec4(k == 2 ? CHAM : k == 4 || k == 6 ? SON : k == 0 ? DIEP : LA, .9);
#endif
  float fth = fwidth(q.y) * TAU + 1e-5, fw = fwidth(w) + 1e-5;   // how much one pixel covers, for lw and sw
  if (k == 0) return vec4(INK, texture(uTitle, vec2(q.x, 1. - q.y)).r);
  if (k == 1) {
    float b = floor(w), r = fract(w), odd = mod(b, 3.);
    vec3 c = odd < .5 ? LA * 1.25 : odd < 1.5 ? HOE : mix(DIEP, LA, .22);
    float rows = ln(fract(r * 6.) - .5, .09) * step(r, .56) * step(.32, vn(q * 210.));
    c = mix(c, odd < .5 ? HOE : LA * .7, rows * .75);
    c = mix(c, LA * .42, st(r - .6) * step(.05, b + r));
    c = mix(c, INK, ln(r - .59, .035) * smoothstep(.2, .8, w) * .9);
    return vec4(c, w < .06 ? .0 : .94);
  }
  if (k == 2) {
    float d = -w;
    vec3 sea = mix(CHAM * 1.35, CHAM * .8, smoothstep(0., .8, d));
    float ring = fract(d * 8.5 - uTime * .12 + .5 * vn(q * 9.));
    sea = mix(sea, DIEP * .8, ln(ring - .5, .07) * exp(-d * 2.6) * step(.18, vn(q * 46.)));
    sea = mix(sea, DIEP, smoothstep(.05, .015, d));
    float h = w - 1., s = vn(vec2(q.x * 95. + q.y * 41., q.y * 88. - q.x * 30.));
    vec3 rock = mix(DA * .62, DA * 1.25, s);
    rock = mix(rock, INK, step(.70, vn(vec2(atan(N.x, N.z) * 9., h * 3.6))) * .55 * (1. - smoothstep(.3, .75, N.y)));
    rock = mix(rock, LA * (.7 + .7 * s), smoothstep(.34, .62, N.y + (s - .5) * .5) * smoothstep(.1, .22, h));
    rock = mix(rock, INK, smoothstep(.07, .0, h) * .8);
    return vec4(w > .5 ? rock : sea, .95);
  }
  if (k == 3) {                                         // Tháp Rùa: old plaster, moss, dark arches
    float a = PI_ - q.y * TAU, sn = sin(a), cs = cos(a), z = floor(w), f = fract(w), t = abs(cs) >= abs(sn) ? sn / abs(cs) : cs / abs(sn); bool lng = abs(cs) >= abs(sn); float ft = fth * (1. + t * t);
    float n = vn(q * vec2(90., 150.)), m = fbm(q * vec2(7., 13.));
    vec3 wall = mix(vec3(.72, .55, .30), vec3(.86, .74, .50), m * 1.3); wall = mix(wall, vec3(.20, .24, .13), smoothstep(.52, .80, m + n * .22) * .7);
    if (w > 9.) {
      vec3 g = mix(LA * .85, LA * 1.9 + vec3(.05, .05, 0.), vn(q * vec2(60., 90.))); g = mix(g, INK, lw(fract(w * 34. + 2.2 * vn(q * 60.)) - .5, .06, fw * 34.) * .35 * step(.45, vn(q * vec2(200., 60.))));
      return vec4(mix(mix(g, vec3(.42, .29, .13), smoothstep(9.50, 9.66, w)), DIEP, smoothstep(9.80, 9.83, w) * smoothstep(9.93, 9.86, w)), .95);
    }
    bool body = z == 1. || z == 3. || z == 5. || z == 7.;
    if (!body) {
      vec3 r = z == 8. ? wall * .8 : mix(vec3(.30, .17, .10), vec3(.44, .27, .15), n); float rib = z == 8. ? 0. : lw(fract(t * (z < 1. ? 6. : 9.)) - .5, .09, ft * 9.) * step(f, .84);
      r = mix(r, INK, max(rib * .7, lw(f - .86, .035, fw) * .9)); return vec4(z == 0. && f < .32 ? HOE : r, .95);
    }
    float H = z == 7. ? 1.94 : z == 5. ? 1.70 : z == 3. ? 1.40 : .85, L = z == 7. ? (lng ? 3.14 : 2.27) : z == 5. ? (lng ? 2.4 : 1.82) : z == 3. ? (lng ? 1.485 : .95) : (lng ? .98 : .92), y = (1. - f) * H, x = t * L, d = -1., fy = fw * H, fd = max(fy, ft * L);
    if (z == 7.) d = arch(lng ? x - clamp(floor(x / 2. + .5), -1., 1.) * 2. : abs(x) - 1.08, y - .05, .56, 1.);
    else if (z == 5.) d = arch(lng ? x - clamp(floor(x / 1.52 + .5), -1., 1.) * 1.52 : abs(x) - .82, y - .10, .43, .75);
    else if (z == 3.) d = lng && cs > 0. ? .36 - length(vec2(x, y - .75)) : arch(abs(x) - (lng ? .75 : 0.), y - .15, lng ? .24 : .28, .5);
    else d = arch(x, y - .06, .34, .35);
    vec3 c = wall; c = mix(c, INK, lw(d + .10, .018, fd) * .8); c = mix(c, SON * .7, smoothstep(.0, .02, d + .07) * .55); c = mix(c, vec3(.055, .030, .022), sw(d - .012, fd)); c = mix(c, HOE * 1.25, sw(d - .05, fd) * smoothstep(.55, .0, y / H) * .55); c = mix(c, INK, lw(d, .022, fd));
    c = mix(c, INK, max(lw(abs(t) - .985, .012, ft), max(lw(y - .04, .02, fy), lw(y - H + .05, .02, fy))) * .75);
    return vec4(c, .95);
  }
  if (k == 4) {
    float x = q.x, ph = w;
    if (w > 3.) { float r = ln(fract(q.y * 46.) - .5, .16); return vec4(mix(SON, HOE, smoothstep(.0, .8, w - 3.) * .75) * mix(1., .25, r * smoothstep(3., 3.2, w)), .95); }
    if (w > 2.) return vec4(mix(HOE, SON, step(.5, fract(x * 110.)) * .8), .95);
    if (w > 1.) return vec4(mix(mix(SON, HOE, (w - 1.) * .8), INK, ln(fract(x * 74. - (w - 1.) * 1.2) - .5, .12) * .75), .95);
    vec2 g = vec2(x * 40., ph * 13.); float row = floor(g.x);
    float best = 0., edge = 0., aa = max(fwidth(g.x), fwidth(g.y)) + 1e-5;   // overlapping scales, painted back to front
    for (int i = 1; i >= 0; i--) {
      vec2 c = vec2(row - float(i) + 1.15, 0.); c.y = floor(g.y + .5 * mod(row - float(i), 2.)) + .5 - .5 * mod(row - float(i), 2.);
      float d = length((g - c) * vec2(.82, 1.2)), in_ = 1. - smoothstep(-aa, aa, d - .98);
      edge = mix(edge, 1. - smoothstep(.08 - aa, .08 + aa, abs(d - .9)), in_); best = mix(best, 1. - d, in_);
    }
    float bodyK = smoothstep(.185, .195, x) * (1. - smoothstep(.76, .8, x));
    vec3 c = mix(SON, HOE * 1.05, smoothstep(.45, .8, ph + .12 * sin(x * 9.)));
    c = mix(c, DIEP, smoothstep(.78, .96, ph));
    c = mix(c, c * .55 + SON * .12, (1. - smoothstep(0., .55, best)) * bodyK * .6);
    c = mix(c, INK, edge * bodyK * .88);
    float gill = length((vec2(x, ph) - vec2(.115, .52)) * vec2(1., .19));
    c = mix(c, INK, ln(gill - .079, .0032) * step(.13, x));
    float eye = length((vec2(x, ph) - vec2(.078, .37)) * vec2(1., .15));
    c = mix(c, INK, 1. - st(eye - .0215)); c = mix(c, DIEP, 1. - st(eye - .0175)); c = mix(c, INK, 1. - st(eye - .0095));
    return vec4(c, .96);
  }
  if (k == 5) {                                         // tháp Phước Duyên: rose brick, dark eaves, enamel at the corners
    float th = PI_ - q.y * TAU, Q = TAU / 8., off = mod(th + Q * .5, Q) - Q * .5, face = floor(th / Q + .5), z = floor(w), f = fract(w), n = vn(q * vec2(150., 220.));
    if (w < 1.) return vec4(mix(HOE * 1.1, INK, lw(fract(w * 6.) - .5, .09, fw * 6.) * .8), .96);
    if (w < 15.) {
      float i = 7. - floor((z + 1.) / 2.), r = 2.75 - .21 * i, h = 2.95 - .13 * i, t = off / (Q * .5), ft = fth / (Q * .5);
      if (mod(z, 2.) == 1.) {
        vec3 c = mix(vec3(.33, .085, .045), vec3(.46, .15, .07), n); c = mix(c, INK, lw(fract(t * 5.) - .5, .08, ft * 5.) * step(f, .70) * .7); c = mix(c, HOE * 1.1, smoothstep(.02, .0, abs(f - .77) - .045)); c = mix(c, INK, lw(f - .70, .02, fw));
        return vec4(mix(c, CHAM * 2.2 + vec3(0., .16, .12), smoothstep(.80, .86, abs(t)) * step(.42, f)), .96);
      }
      float H = h - .72, y = (1. - f / .96) * H, x = tan(off) * r, fy = fw / .96 * H, fx = fth * r, fd = max(fx, fy), k2 = r / 2.75, d = mod(face, 2.) == 0. ? arch(x, y - .12, .5 * k2, h * .34) : .34 * k2 - length(vec2(x, y - h * .38));
      vec3 c = mix(vec3(.66, .235, .13), vec3(.80, .37, .22), fbm(q * vec2(16., 24.)) * 1.2); c = mix(c, vec3(.47, .13, .07), max(lw(fract(y * 5.) - .5, .05, fy * 5.), lw(fract(x * 2.6 + .5 * mod(floor(y * 5. + .5), 2.)) - .5, .03, fx * 2.6)) * .55);
      c = mix(c, DIEP * .95, smoothstep(.0, .02, d + .13) * .9); c = mix(c, INK, lw(d + .13, .018, fd)); c = mix(c, mod(face, 2.) == 0. ? vec3(.055, .022, .018) : HOE * 1.05, sw(d, fd)); if (mod(face, 2.) == 0.) c = mix(c, HOE * 1.3, sw(d - .06, fd) * smoothstep(.6, .05, y / H) * .6); else c = mix(c, SON, lw(length(vec2(x, y - h * .38)) - .16 * k2, .035 * k2, fd)); c = mix(c, INK, lw(d, .02, fd));
      c = mix(c, INK, max(lw(abs(t) - .97, .022, ft), lw(y - .03, .03, fy)) * .8); return vec4(c, .96);
    }
    if (w < 16.) return vec4(mix(mix(vec3(.50, .40, .28), vec3(.68, .58, .42), n), INK, max(lw(fract(off / Q * 6. + .5 * z) - .5, .05, fth / Q * 6.), lw(f - .5, .04, fw)) * .6), .95);
    float r = mix(4.1, 12.6, f), g = mod(th / TAU + 1.06, 1.) / .93, rc = 8.35 + .42 * sin(th * 3. + .6) - 1.3 * smoothstep(.7, 1., g) - .7 * (1. - smoothstep(0., .1, g)), hw = 1.75 * (g < .13 ? mix(.62, 1.22, smoothstep(0., .075, g)) - .42 * smoothstep(.085, .13, g) : .8 * pow(clamp((1. - g) / .87, 0., 1.), .45)), d = (r - rc) / max(hw, .02), a = abs(d), fg = fth / (TAU * .93), fd = (8.5 * fw + 1.3 * fth) / max(hw, .02), fe = max(fg * 34., fd);
    vec3 grass = mix(LA * .9, LA * 1.7 + vec3(.06, .05, 0.), vn(q * vec2(70., 120.))); grass = mix(grass, INK, lw(fract(r * 1.5 + 1.4 * vn(q * vec2(26., 40.))) - .5, .045, fw * 13.) * .35); grass = mix(grass, vec3(.45, .30, .13), smoothstep(12.0, 12.4, r)); grass = mix(grass, vec3(.62, .50, .30), (1. - smoothstep(.55, .62, abs(tan(clamp(th, -1.2, 1.2)) * r))) * step(r, 6.6) * step(0., cos(th)));
    if (a > 1. || g > 1.) return vec4(mix(grass, INK, lw(a - 1.03, .03, fd) * step(g, 1.) * .8), .95);
    vec2 cell = vec2(g * 118., d * 4.2); float row = floor(cell.x), o = .5 * mod(row, 2.); vec2 c0 = vec2(row + .1, floor(cell.y + o) + .5 - o); float sd = length((cell - c0) * vec2(.78, 1.15));
    vec3 c = mix(LA * 1.7, vec3(.05, .30, .22), g); c = mix(c, HOE, smoothstep(.55, .12, sd) * .85); c = mix(c, INK, lw(sd - .72, .09, max(fg * 92., fd * 4.8)) * .85); c = mix(c, SON * 1.15, 1. - sw(a - .17, fd)); c = mix(c, INK, lw(a - .17, .02, fd)); c = mix(c, INK, lw(a - .97, .035, fd));
    if (g < .19) {                                        // the head: gold snout, red lips and teeth, and a mane of flames over the neck
      float flame = g - .020 * abs(fract(d * 3.) - .5) * 2.; vec2 e = vec2((g - .052) * 34., a - .52); float eye = length(e);
      vec3 hd = mix(LA * 2.1 + vec3(.03, .06, .0), HOE * 1.1, clamp(smoothstep(.040, .0, g) + exp(-d * d * 16.) * .7, 0., 1.)); hd = mix(hd, INK, lw(fract(g * 95. + .35 * sin(a * 9.)) - .5, .05, fg * 95.) * .30);
      hd = mix(hd, SON * 1.15, smoothstep(.03, .0, abs(eye - .36) - .045)); hd = mix(hd, INK, lw(eye - .43, .02, fe));
      hd = mix(hd, SON * 1.1, smoothstep(.735, .75, a)); hd = mix(hd, DIEP * 1.05, smoothstep(.785, .795, a) * step(a, .90) * step(.28, fract(g * 135.)) * step(g, .088)); hd = mix(hd, INK, lw(a - .742, .014, fd));
      hd = mix(hd, DIEP * 1.05, 1. - sw(eye - .30, fe)); hd = mix(hd, INK, 1. - sw(length(e - vec2(-.04, .02)) - .15, fe)); hd = mix(hd, DIEP, 1. - sw(length(e - vec2(-.09, -.04)) - .045, fe)); hd = mix(hd, INK, lw(eye - .30, .025, fe));
      hd = mix(hd, INK, 1. - sw(length(vec2((g - .013) * 34., a - .3)) - .10, fe));
      vec3 mane = mix(SON * 1.2, HOE * 1.15, smoothstep(.30, .42, abs(fract(d * 3. + g * 9.) - .5))); hd = mix(hd, mane, smoothstep(.094, .097, flame)); hd = mix(hd, INK, lw((flame - .095) * 34., .035, fe));
      c = mix(hd, c, smoothstep(.146, .148, flame)); c = mix(c, INK, lw((flame - .147) * 34., .035, fe));
    }
    return vec4(c, .96);
  }
  if (k == 6) {
    if (w > 1.5) return vec4(mix(HOE, HOE * .5, step(.5, fract(q.y * 80.))), .95);
    if (w < 0.) return vec4(HOE * .9, .95);
    float rib = abs(fract(q.y * 16. + .5) - .5);
    vec3 c = SON * 1.15;
    vec2 g = vec2((fract(q.y * 4.) - .5) * 1.55, (w - .5) * 1.75); float r = length(g), an = atan(g.y, g.x);
    float pet = .30 + .085 * abs(cos(an * 6.)), pet2 = .17 + .05 * abs(sin(an * 6.));
    c = mix(c, HOE, (1. - st(r - pet)) * .95); c = mix(c, SON * .9, ln(r - pet + .035, .008) + (1. - st(r - pet2)));
    c = mix(c, HOE * 1.1, 1. - st(r - .075));
    float band = min(abs(w - .1), abs(w - .9)); c = mix(c, HOE, 1. - st(band - .028)); c = mix(c, INK, ln(band - .042, .005));
    c = mix(c, INK, ln(rib, .03) * .85);
    return vec4(c, .95);
  }
  // Ao Bà Om at night
  if (w > 5.) return vec4(mix(vec3(.80, .22, .17), DIEP, smoothstep(.45, .1, fract(w)) * .6), .96);
  if (w > 3.) return vec4(w > 3.62 ? HOE * 1.6 : mix(LA * 1.2, INK, ln(fract(w * 34.) - .5, .10)), .96);
  if (w > 1.) {
    float d = 2. - w, n = vn(q * 240.); vec3 bark = mix(vec3(.20, .13, .09), vec3(.36, .26, .17), vn(vec2(atan(N.x, N.z) * 7., w * 9.)));
    vec3 leaf = mix(vec3(.035, .15, .10), LA * 1.5 + vec3(.05, .07, .0), smoothstep(-.3, .9, N.y) * .8 + n * .35); leaf = mix(leaf, INK, step(.63, vn(q * 330. + 4.)) * .5);
    return vec4(mix(leaf, bark, smoothstep(.44, .47, d)), .95);
  }
  if (w > 0.) { vec3 g = mix(vec3(.07, .16, .09), LA * 1.15, vn(q * 130.)); g = mix(g, vec3(.42, .30, .17), smoothstep(.16, .05, w) * .8); return vec4(mix(g, INK, step(.66, vn(q * vec2(300., 120.))) * .4), .95); }
  float sh = -w; vec3 wat = mix(vec3(.035, .13, .20), vec3(.010, .045, .12), smoothstep(0., .8, sh)); vec2 p = (q - .5) * 4.3;
  wat = mix(wat, DIEP * .75, ln(fract(sh * 7. - uTime * .09 + .5 * vn(q * 14.)) - .5, .06) * exp(-sh * 3.2) * step(.25, vn(q * 60.)));
  float md = length((p - vec2(.12, .10)) * vec2(1., 1.25)), wob = .016 * sin(p.y * 26. + uTime * 1.4); wat = mix(wat, vec3(1., .86, .55), (1. - st(md + wob - .29)) * .95); wat = mix(wat, vec3(.9, .8, .55), step(.63, vn(vec2(p.x * 9., p.y * 60. - uTime * .6))) * exp(-abs(p.x - .12) * 5.) * smoothstep(.95, .3, abs(p.y)) * .5);
  for (int i = 0; i < 7; i++) { float fi = float(i); vec2 c = vec2(h21(vec2(fi, 3.)), h21(vec2(fi, 8.))) * 1.5 - .75; c = i < 2 ? vec2(-.42, .5) + vec2(float(i) * .30 - .02, float(i) * .2) : c; vec2 e = p - c; float r = length(e), a = atan(e.y, e.x); if (length(c - vec2(.12, .1)) < .36) continue; float pad = r - .125 - .02 * h21(vec2(fi, 1.)); wat = mix(wat, mix(LA * 1.5, INK, ln(fract(a * 1.6 + fi) - .5, .05) * .6), 1. - st(pad)); wat = mix(wat, INK, ln(pad, .008)); }
  return vec4(mix(wat, DIEP, smoothstep(.03, .0, sh) * .7), .95);
}

void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
  bool front = gl_FrontFacing != (uMirror > .5);
  vec3 fib = texture(uFibre, vQ * 2.6).rgb, fib2 = texture(uFibre, vQ.yx * 7.3 + .3).rgb;
  // creases: what every earlier form left behind
  vec4 c0 = texture(uCreases, vec3(vQ, 0.)), c1 = texture(uCreases, vec3(vQ, 1.)), c2 = texture(uCreases, vec3(vQ, 2.));
  float crease = dot(c0, vec4(uMemory[0],uMemory[1],uMemory[2],uMemory[3])) + dot(c1, vec4(uMemory[4],uMemory[5],uMemory[6],uMemory[7])) + dot(c2, vec4(uMemory[8],uMemory[9],uMemory[10],uMemory[11]));
  crease = min(crease * uWorn, 1.);
  float hgt = crease * .010 + fib.g * .0035 + fib2.g * .0012;
  vec3 dx = dFdx(vP), dy = dFdy(vP); vec3 r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
  vec3 bump = sign(det) * (dFdx(hgt) * r1 + dFdy(hgt) * r2);
  vec3 Nb = normalize(abs(det) * N - bump);

  // Ink soaks in along the fibres rather than fading. While the paper folds it is drawn twice: once keeping the grains that
  // still hold the old print (uPick 0), once those that already took the new one (uPick 1). So a pixel works out one print,
  // and the compiler writes the prints out once: calling print() twice here tripled the wait of a first visit (scripts/compile.mjs).
  if (uT > 0. && uT < 1. && uPick >= 0) {
    float soak = smoothstep(-.09, .09, vE * 1.3 - .15 - (fib.r * .55 + fbm(vQ * 7.) * .45));
    if ((soak > h21(floor(vQ * 1100.))) != (uPick == 1)) discard;
  }
  vec4 pr = print(uPick == 1 ? uB : uA, vQ, uPick == 1 ? vW.y : vW.x, N);
  vec3 paper = DIEP * mix(.90, 1.05, fib.r) * mix(1., .97, fib2.r);
  float wear = 1. - crease * .5;
  float cover = min(1., pr.a * mix(.94, 1.07, fib.r)) * wear;
  vec3 pig = pr.rgb;
  float pen = texture(uPen, vec2(vQ.x, 1. - vQ.y)).a;
  pig = mix(pig, INK, pen); cover = mix(cover, .97, pen);
  if (!front) cover *= .3;
  vec3 alb = mix(paper, pig, clamp(cover, 0., 1.));
  alb *= 1. - .10 * crease;

  vec3 F = front ? Nb : -Nb;
  float nl = dot(F, uL);
#ifdef MIRROR
  vec2 sh = vec2(1.);
#else
  vec2 sh = shade(vP + F * .012, .0016, .055);
#endif
  float through = nl < 0. ? peek(vP + uL * .07) : 0.;
  float hemi = F.y * .5 + .5;
  vec3 amb = mix(uBg * .42 + .03, mix(uBg, vec3(1.), .58) * .43, hemi);
  amb = amb * mix(.42, 1., sh.y) * mix(1., .55, uGlow) + uMoon * alb * vec3(.10, .14, .24) * mix(.5, 1., sh.y);
  vec3 col = alb * (uKey * smoothstep(-.06, 1., nl) * sh.x + amb);
  col += alb * alb * uKey * max(-nl, 0.) * .55 * through;         // light bleeding through one layer
  // powdered shell in the paper
  vec3 H = normalize(uL + V); vec2 gq = vQ * 620.; float cell = h21(floor(gq));
  vec3 gn = normalize(F + .5 * (vec3(cell, h21(floor(gq) + 9.), h21(floor(gq) + 27.)) - .5));
  float spk = step(.965, cell) * pow(max(dot(gn, H), 0.), 60.) * (1. - smoothstep(.2, .5, length(fract(gq) - .5)));
  col += (pow(max(dot(F, H), 0.), 18.) * .05 + spk * 1.6 * (1. - cover * .6)) * uKey * sh.x;

  // a flame inside the lantern
  if (uGlow > 0.) {
    float core = exp(-dot(vP * vec3(.8, .62, .8), vP) * .42), fl = .94 + .06 * sin(uTime * 7.) * sin(uTime * 4.3 + 1.);
    vec3 lit = pow(alb, vec3(.8)) * vec3(3.5, 1.62, .55) * core * (front ? 1. : 1.7);
    float gr = pow(max(dot(F, V), 0.), .7);
    col = mix(col, col * .5 + lit * fl * mix(.55, 1.2, gr), uGlow);
  }
  if (uMoon > 0.) {                                                 // the lamp on its pole, the moon in the water, and what the lamp lights
    float w = uB == 7 ? vW.y : vW.x, lamp = smoothstep(3.58, 3.64, w) * step(w, 4.5); vec3 lp = vP - uLamp;
    col += uMoon * (lamp * vec3(1.9, 1.05, .32) + alb * vec3(2.6, 1.35, .42) * exp(-dot(lp, lp) * 1.5) * (1. - lamp)); if (w < 0.) col += uMoon * alb * alb * .9;
  }

  if (uWater > 0. && uMirror < .5) {                                // hull below the waterline
    float dep = uGround - vP.y + .012 * sin(vP.x * 9. + uTime * 2.);
    col = mix(col, uBg * .8, uWater * smoothstep(0., .015, dep) * .82);
    col = mix(col, DIEP, uWater * exp(-pow((dep + .004) / .009, 2.)) * .8);
  }
  float alpha = 1.;
  if (uMirror > .5) {
    float dep = uGround - vP.y; if (dep < 0.) discard;
    float wob = sin(vP.y * 34. + uTime * 2.2 + sin(vP.x * 3.) * 2.);
    alpha = uReflect * exp(-dep * .9) * mix(.62, .26, step(.35, wob)); col = mix(col, uBg, .25);
  }
  frag = vec4(finish(col, gl_FragCoord.xy), alpha);
}`,d6=i6+`
out vec2 vS;
void main(){ vS = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(vS * 2. - 1., .99999, 1.); }`,f6=i6+l6+`
uniform sampler2D uWordA, uWordB;
uniform vec3 uBgA, uBgB, uWordCA, uWordCB, cameraPosition, uHeart;
uniform vec4 uWordK;                 // opacity A, opacity B, slide A, slide B
uniform int uMotifA, uMotifB;
uniform mat4 uInvVP;
uniform float uFlood, uAspect, uGround, uGroundK, uGlow, uMoon, uDive;
uniform sampler2D uLandA, uLandB;    // far, middle and near blocks of the landscape
uniform vec3 uInkA[6], uInkB[6], uSkyA, uSkyB;
uniform vec2 uPan;
in vec2 vS; out vec4 frag;

// movement that belongs to a place: rings, falling water, stars
float motif(int k, vec2 s, vec3 hit, float on){
  if (k == 3) { if (on <= 0.) return 0.;                                                                  // rings on water
    float r = length(hit.xz * vec2(.62, 1.)); float n = .22 * vn(hit.xz * 1.6 + uTime * .15);
    float f = fract((r + n) * 2.1 - uTime * .16);
    return ln(f - .5, .06 + .10 * exp(-r * .5)) * step(.22, vn(hit.xz * vec2(2.2, 7.))) * exp(-r * .16) * on;
  }
  if (k == 4) {                                                                              // the falls run down between their banks
    float x = s.x / (.85 + .55 * (.5 - s.y)), t = uTime * .55;
    return smoothstep(.52, .70, vn(vec2(x * 46., s.y * 5. + t * 5.))) * .8 + smoothstep(.60, .72, vn(vec2(x * 90. + 7., s.y * 9. + t * 8.))) * .5;
  }
  if (k == 6 || k == 7) {                                                                    // pinholes of light
    vec2 g = s * 26.; vec2 c = floor(g); float h = h21(c + 3.); vec2 o = vec2(h21(c + 11.), h21(c + 23.)) * .7 + .15;
    float tw = .6 + .4 * sin(uTime * (1. + h * 2.) + h * 40.);
    float star = step(.80, h) * smoothstep(.09 * h, .0, length(fract(g) - o)) * tw * 5.;
    return star;
  }
  return 0.;
}

vec3 pull(sampler2D t, float slide){                      // each block shifts, and rushes past, by its own depth
  vec2 q = vec2(vS.x - .5, .5 - vS.y) / 1.07, e = vec2(.0, -.04);
  return vec3(texture(t, .5 + e + (q - e) / (1. + uDive * .7) + slide * vec2(.25, 0.) + uPan * .006).r, texture(t, .5 + e + (q - e) / (1. + uDive * 2.2) + slide * vec2(.7, 0.) + uPan * .014).g, texture(t, .5 + e + (q - e) / (1. + uDive * 6.) + slide * vec2(1.3, 0.) + uPan * .026).b);
}
// one block printed over what is there: mid grey is the flat ink, white the line ink
vec3 press(vec3 c, float v, vec3 body, vec3 line, float fade, float grain){
  c = mix(c, body, clamp(v * 2., 0., 1.) * fade * mix(.86, 1., grain));
  return mix(c, line, clamp(v * 2. - 1., 0., 1.) * fade * mix(.7, 1., grain));
}
vec3 view(vec3 bg, vec3 sky, vec3 ink[6], vec3 L, int kind, float mo, float word, vec3 wordInk, float grain, float mist){
  vec3 c = mix(bg, sky, smoothstep(.36, 1.02, vS.y + (grain - .5) * .10));
  float y = vS.y + mist - (uAspect < 1. ? .20 : 0.), low = mix(smoothstep(.16, .37, y), 1., uDive), calm = 1.;   // plain colour below, for the captions
  if (kind >= 6) c += mix(vec3(.05, .05, .055), ink[1], .35) * clamp(mo, 0., 4.) * .5 * (1. - step(.1, L.x)) * (1. - step(.1, L.y));
  c = press(c, L.x, ink[0], ink[1], low * calm, grain);
  word *= mix(.88, 1., grain) * (1. - smoothstep(.15, .7, uDive));
  if (kind != 4) c = mix(c, wordInk, word);
  float fall = kind == 4 ? step(.1, L.y) * mo : 0.;
  c = press(c, L.y, ink[2], ink[3], (kind == 4 ? smoothstep(-.1, .5, y) : low) * calm, grain);
  if (kind == 4) c = mix(c, ink[3], clamp(fall, 0., 1.) * .75 * smoothstep(-.05, .5, y) * calm);
  c = press(c, L.z, ink[4], ink[5], (kind == 4 ? smoothstep(.02, .5, y) : kind == 0 && uAspect >= 1. ? .9 : smoothstep(.10, .34, y)) * calm, grain);
  return kind == 4 ? mix(c, wordInk, word) : c;                  // at the falls the name is cut into the rock
}

void main(){
  vec2 s = (vS - .5) * vec2(uAspect, 1.);
  vec4 f = uInvVP * vec4(vS * 2. - 1., 1., 1.); vec3 rd = normalize(f.xyz / f.w - cameraPosition);
  float th = (uGround - cameraPosition.y) / rd.y; vec3 hit = cameraPosition + rd * th;
  float on = (rd.y < 0. && th > 0.) ? uGroundK * exp(-max(0., length(hit.xz) - 5.) * .22) : 0.;
  if (on <= 0.) hit = vec3(0.);

  // the next pigment floods outward from the paper and dries darker at its rim
  float n = fbm(s * 3.2 + 2.) * .34 + texture(uFibre, s * 1.4).r * .10;
  float d = uFlood * (length(vec2(uAspect, 1.)) * .5 + .62) - length(s - uHeart.xy * vec2(uAspect, 1.)) - n;
  float k = smoothstep(-.012, .012, d), rim = smoothstep(.10, .0, d) * k * step(.001, uFlood) * step(uFlood, .999);
  vec2 vw = .5 + (vS - .5) / (1. + uDive * 1.6);
  float wa = texture(uWordA, vw + vec2(uWordK.z, 0.)).r, wb = texture(uWordB, vw + vec2(uWordK.w, 0.)).r;
  // words soak in from the left and leave the same way
  float ns = texture(uFibre, s * 1.7).r * .6 + fbm(s * 9.) * .4, rag = (smoothstep(.25, .75, ns) - .5) * .34;
  float ka = smoothstep(-.07, .07, vS.x + rag - uWordK.x * 1.5 + .25), kb = smoothstep(-.07, .07, uWordK.y * 1.5 - .25 - vS.x - rag);
  float mist = (fbm(s * vec2(1.6, 5.) + vec2(uTime * .012, 0.)) - .5) * .22, grain = smoothstep(.2, .7, ns);
  vec3 LA = pull(uLandA, uWordK.z), LB = pull(uLandB, uWordK.w), bg = vec3(0.);
  float shore = 1. - smoothstep(.36, .46, vS.y);
  float mA = motif(uMotifA, s, hit, on), mB = uMotifA == uMotifB ? mA : motif(uMotifB, s, hit, on);
  if (k < 1.) {
    bg = view(uBgA, uSkyA, uInkA, LA, uMotifA, mA, wa * ka, uWordCA, grain, mist);
    if (uMotifA == 3) bg = mix(bg, DIEP * .8, clamp(mA, 0., 1.) * .2 * shore);
  }
  if (k > 0.) {
    vec3 nx = view(uBgB, uSkyB, uInkB, LB, uMotifB, mB, wb * kb, uWordCB, grain, mist);
    if (uMotifB == 3) nx = mix(nx, DIEP * .8, clamp(mB, 0., 1.) * .2 * shore);
    bg = mix(bg, nx, k);
  }
  bg *= 1. - .28 * rim;
  bg *= mix(.94, 1.05, texture(uFibre, s * .9 + .2).r) * (1. - .16 * dot(s, s) / (1. + uAspect * uAspect * .2));

  if (on > 0. && dot(hit.xz, hit.xz) < 34.) {
    vec2 sh = shade(hit, .001, .05);
    float dark = (1. - sh.x) * .52 + (1. - sh.y) * .42;
    bg = mix(bg, bg * bg * .55 + bg * .10, clamp(dark, 0., .92) * on);
  }
  vec2 hs = s - uHeart.xy * vec2(uAspect, 1.); float hr = length(hs);
  bg += uGlow * vec3(.62, .17, .03) * (exp(-hr * 3.8) * .9 + exp(-hr * 1.6) * .07);
  bg += uMoon * vec3(.20, .22, .25) * (exp(-max(0., hr - uHeart.z) * 6.) * .5 + exp(-hr * 1.6) * .10);
  frag = vec4(finish(bg, gl_FragCoord.xy), 1.);
}`,p6=`
uniform float uZ, uAspect, uFit, uSlide, uCalm; uniform vec2 uPan;
const vec2 HEART = vec2(0., .06);
`,m6=i6+p6+`
in vec2 aPos, aUv; in vec3 aBend, aMore;
uniform sampler2D uMoves;
out vec2 vS, vUv, vPage, vTilt; flat out mat3 vTurn; flat out vec4 vLook, vKind; out float vDeep;
void main(){
  vDeep = -1.; vUv = aUv; vPage = aPos; vTilt = vec2(0.); vTurn = mat3(1.); vLook = vec4(1., 0., 0., 0.); vKind = vec4(0., 0., -1., aMore.z);
  if (aMore.y < -.5) { vS = aPos * .5 + .5; gl_Position = vec4(aPos, 0., 1.); return; }
  int id = int(aMore.y + .5); vec4 a = texelFetch(uMoves, ivec2(0, id), 0), b = texelFetch(uMoves, ivec2(1, id), 0), c = texelFetch(uMoves, ivec2(2, id), 0), w = texelFetch(uMoves, ivec2(3, id), 0);
  vLook = texelFetch(uMoves, ivec2(4, id), 0); vec4 kd = texelFetch(uMoves, ivec2(5, id), 0); vKind.xyz = kd.xyz;                // look: alpha, relief, gloss, shadow · kind: depth, reach of the wave, block
  float ph = w.z + w.y * aBend.x, env = vKind.y > 0. ? pow(max(aBend.x, 1e-4), vKind.y) : 1.; vec2 n = vec2(cos(aBend.y), sin(aBend.y));
  vec4 p = vec4(aPos + n * w.x * env * sin(ph), aMore.x + w.w * env * cos(ph), 1.); vec3 P = vec3(dot(a, p), dot(b, p), dot(c, p));
  vTilt = vec2(n.y, -n.x) * w.w * env * w.y * sin(ph) * aBend.z; vTurn = transpose(mat3(a.xyz, b.xyz, c.xyz));
  if (kd.w > 0.) vDeep = P.y - kd.w;                                                                                   // how far below the water it still is
  float k = vKind.x + P.z * .1, s = (uZ > 0. ? exp(uZ * k * 1.25) : 1. + uZ * k * .32) * (1. + P.z * .05);
  vec2 q = HEART + (vec2(P.x - 8., 4.5 - P.y) / 9. - uPan * k * .022 - HEART) * s;
  vS = uFit < 1. ? vec2((q.x - uSlide) * uFit / uAspect + .5, q.y * uFit + 1. - uFit * .5) : q / min(1., 1.7778 / uAspect) / vec2(uAspect, 1.) + .5;
  gl_Position = vec4(vS * 2. - 1., 0., 1.);
}`,h6=i6+l6+p6+`
uniform sampler2D uS0, uS1, uS2, uS3, uR0, uR1, uR2, uR3, uGrain;
uniform float uOpen, uWet, uWood; uniform vec3 uPlain, uLight; uniform int uFx;
in vec2 vS, vUv, vPage, vTilt; flat in mat3 vTurn; flat in vec4 vLook, vKind; in float vDeep; out vec4 frag;
`+String.raw`// weather and light that move inside the picture
vec4 weather(vec2 q){
  vec4 c = vec4(0.); float T = uTime * uCalm;
  for (int i = 0; i < 3; i++) {
    float z = 1. + float(i) * .55; vec2 p = q * (uFx == 1 ? 9. : 7.) / z * 1.6; vec2 sp = uFx == 1 ? vec2(-1.4, 13.) : uFx == 2 ? vec2(.25, -.7) : vec2(-.8, .75);
    p += sp * T * (1.2 - float(i) * .2) * (uFx == 1 ? .8 : .6) + float(i) * 7.3; if (uFx == 1) p.y *= .34; if (uFx > 1) p.x += .35 * sin(p.y * .9 + T * .7);
    vec2 g = floor(p), f = fract(p) - .5; float h = h21(g + 3.); if (h < (uFx == 1 ? .45 : .72)) continue; vec2 o = (vec2(h21(g + 11.), h21(g + 23.)) - .5) * .6; f -= o;
    if (uFx == 1) c = mix(c, vec4(.88, .95, .96, 1.), smoothstep(.045, .0, abs(f.x + f.y * .11)) * smoothstep(.5, .1, abs(f.y)) * .5);
    else if (uFx == 2) { float tw = .55 + .45 * sin(T * (1.5 + h * 3.) + h * 40.); c.rgb += vec3(1., .78, .36) * exp(-dot(f, f) * 190.) * tw * .95; }
    else { float a = T * (1. + h) + h * 30.; vec2 r = vec2(cos(a) * f.x + sin(a) * f.y, (cos(a) * f.y - sin(a) * f.x) * 2.2); c = mix(c, uFx == 3 ? vec4(.93, .55, .47, 1.) : vec4(.93, .70, .20, 1.), smoothstep(.10, .075, length(r)) * .9); }
  }
  return c;
}`+`
void main(){
  vec2 s = (vS - .5) * vec2(uAspect, 1.); vec4 c;
  if (vKind.z < 0.) { if (uFx == 0 && uFit >= 1.) discard; c = uFx == 0 ? vec4(0.) : weather(uFit < 1. ? vec2(s.x / uFit + uSlide, (vS.y - 1. + uFit * .5) / uFit) : s * min(1., 1.7778 / uAspect)); }
  else {
    vec2 u = vUv; if (vKind.z == 1.) u.x += sin((vPage.y + .45) * 17.2 + uTime * uCalm * 1.7) * .00095 * step(uWet, vPage.y);
    int at = int(vKind.w + .5); c = at == 0 ? texture(uS0, u) : at == 1 ? texture(uS1, u) : at == 2 ? texture(uS2, u) : texture(uS3, u);
    vec4 r = vLook.y + vLook.w > 0. ? (at == 0 ? texture(uR0, u) : at == 1 ? texture(uR1, u) : at == 2 ? texture(uR2, u) : texture(uR3, u)) : vec4(.5, .5, 0., 0.);
    if (vLook.w > 0.) c = vec4(vec3(.07, .035, .10), 1.) * r.a * vLook.w;
    else {
      vec4 g = texture(uGrain, vPage * uWood + vKind.z * .37); c.rgb = mix(c.rgb, g.rgb * c.a, g.a);
      if (vLook.y > 0.) {
        vec2 e = r.xy * 2. - 1.; vec3 n = normalize(vTurn * normalize(vec3(e + vTilt, sqrt(max(.04, 1. - dot(e, e)))))), h = normalize(uLight + vec3(0., 0., 1.));
        float lit = dot(n, uLight) - uLight.z; c.rgb *= 1. + vLook.y * (lit > 0. ? 1.1 * lit : max(.66 * lit, -.5)); c.rgb += vec3(1., .95, .84) * c.a * vLook.y * vLook.z * max(0., pow(max(dot(n, h), 0.), 40.) - pow(h.z, 40.));
      }
    }
    vec2 b = smoothstep(vec2(0.), vec2(.05), min((vPage + vec2(.8, .45)) / vec2(17.6, 9.9), 1. - (vPage + vec2(.8, .45)) / vec2(17.6, 9.9)));
    c *= 1. - .93 * smoothstep(0., .55, vDeep);
    c *= vLook.x * (vKind.z > 1.5 ? mix(1., b.x * b.y, step(uZ, -.001)) * (vKind.z > 2.5 ? 1. - smoothstep(.08, .55, uZ) : 1. - smoothstep(.4, .95, uZ)) : 1.);
  }
  float fib = texture(uFibre, vec2(s.x, s.y) * .8).r; c.rgb *= mix(.95, 1.045, fib) * (1. - .20 * dot(s, s) / (1. + uAspect * uAspect * .25));
  if (uFit < 1.) c.rgb = mix(uPlain * c.a, c.rgb, smoothstep(1. - uFit, 1. - uFit * .80, vS.y));
  if (vKind.z < 0. && vS.y < 1. - uFit) c = vec4(uPlain, 1.);                                                         // on a phone the picture ends above the words, and below it is the plain colour of the place
  // the page opens like ink spreading from the point we fly toward
  vec2 h = s - HEART * vec2(1., uFit); float d = uOpen * (length(vec2(uAspect, 1.)) * .5 + .62) - length(h) - fbm(s * 3.2 + 2.) * .34 - fib * .10;
  float k = uCalm > .5 ? smoothstep(-.012, .012, d) : uOpen; if (uOpen >= 1.) k = 1.;
  if (uOpen < 1. && uCalm > .5) c.rgb *= 1. - .35 * smoothstep(.12, .0, d);
  frag = vec4(c.rgb + (h21(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .02 * c.a, c.a) * k;
}`,g6=i6+`
uniform sampler2D uFrame; uniform vec2 uPx; uniform float uFxaa; in vec2 vS; out vec4 frag;
float L(vec3 c){ return dot(c, vec3(.299, .587, .114)); }
void main(){
  vec3 m = textureLod(uFrame, vS, 0.).rgb;
  if (uFxaa < .5) { frag = vec4(m, 1.); return; }
  float a = L(textureLod(uFrame, vS + uPx * vec2(-1,-1), 0.).rgb), b = L(textureLod(uFrame, vS + uPx * vec2(1,-1), 0.).rgb),
    c = L(textureLod(uFrame, vS + uPx * vec2(-1,1), 0.).rgb), d = L(textureLod(uFrame, vS + uPx, 0.).rgb), l = L(m);
  float lo = min(l, min(min(a, b), min(c, d))), hi = max(l, max(max(a, b), max(c, d)));
  if (hi - lo < max(.06, hi * .14)) { frag = vec4(m, 1.); return; }
  vec2 dir = vec2(-((a + b) - (c + d)), (a + c) - (b + d));
  dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + max((a + b + c + d) * .03, .0078)), -8., 8.) * uPx;
  vec3 p = .5 * (textureLod(uFrame, vS - dir / 6., 0.).rgb + textureLod(uFrame, vS + dir / 6., 0.).rgb);
  vec3 q = p * .5 + .25 * (textureLod(uFrame, vS - dir * .5, 0.).rgb + textureLod(uFrame, vS + dir * .5, 0.).rgb);
  float lq = L(q); frag = vec4(lq < lo || lq > hi ? p : q, 1.);
}`;function _6(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var eb=new Uint8Array(512);{let e=_6(77),t=Array.from({length:256},(e,t)=>t);for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)eb[e]=t[e&255]}var tb=`"Yeseva One", Georgia, serif`,nb=(e,t=e)=>Object.assign(document.createElement(`canvas`),{width:e,height:t});function rb(e,t){let n=new ef(e);return n.colorSpace=``,n.wrapS=n.wrapT=t?ci:cf,n.anisotropy=4,n.flipY=!0,n}var ib=[0,2,5,7,9],ab=[0,3,5,7,10],ob=[0,2,5,7,10],sb=[0,2,4,7,9],cb={giay:{beat:1,root:0,scale:ib,pages:[{beds:{sea:.24,wind:.14},pad:[[-5,0,2],[-4,0,3]],every:8,lead:[[`bau`,[[0,2],[2,1],[3,3],[null,10]],-.45,1,2],[`flute`,[[null,7],[5,1.5],[4,.5],[3,4],[null,3]],.45,.9,2]]},{beds:{wind:.12,leaves:.14},pad:[[-5,0,2],[-3,1,3],[-4,0,3],[-5,0,2]],every:6,run:[[`stone`,[0,2,5,7,5,3,2,3],.5,.2,.8]],lead:[[`hum`,[[2,2],[3,1],[5,3],[3,2],[2,1],[0,3],[null,6]],-.1,1,6]]},{beds:{sea:.2,leaves:.2,wind:.1},pad:[[-5,0,2],[-5,0,3]],every:8,drum:`x...o...x.o.....`,lead:[[`bau`,[[2,1.5],[1,1.5],[0,2],[-2,3],[null,4]],-.6,1,2],[`flute`,[[2,1.5],[3,1.5],[5,2],[7,3],[null,4]],.6,.85,2]]},{beds:{sea:.32,wind:.12},pad:[[-5,0,3]],every:10,lead:[[`flute`,[[3,.75],[5,4.25],[null,11]],.55,1,1],[`bau`,[[null,7],[0,.75],[3,4.25],[null,4]],-.6,.8,1]]},{beds:{wind:.16,sea:.12},pad:[[-5,0,2],[-4,0,3],[-3,1,3],[-5,0,2]],every:6,gong:24,run:[[`stone`,[0,3,5,3],1,.3,.6]],lead:[[`flute`,[[0,2],[2,1],[3,3],[5,2],[3,1],[2,1],[0,4],[null,4]],.25,.9,3],[`bau`,[[0,2],[2,1],[3,3],[5,2],[3,1],[2,1],[0,4],[null,4]],-.3,.7,3]]}]},"bac-thang":{beat:1,root:5,scale:sb,pages:[{scale:ab,beds:{night:.3,wind:.16},pad:[[-5,0],[-4,0]],every:9,lead:[[`hum`,[[4,2],[3,1],[2,2],[0,4],[null,5],[2,2],[1,1],[0,4],[null,5]],0,.95,2]]},{beds:{wind:.16},birds:9,pad:[[-5,0,3],[-5,1,3]],every:10,gong:20,lead:[[`khen`,[[[-5,0,3],5],[[-4,1,3],5],[null,6]],.2,.8,4]]},{beds:{leaves:.16,wind:.12},beat:.86,drum:`x...x...x...x.o.`,lead:[[`khen`,[[[-5,0],4],[[-5,1],4],[[-5,2],4],[[-5,0,3],6],[null,4]],-.2,1,2],[`flute`,[[null,18],[3,.5],[5,3.5]],.35,.7,2]]},{beds:{leaves:.12},beat:.62,drum:`x..ox.o.x..ox...`,run:[[`wood`,[0,null,2,3,null,2,0,null,1,null,2,4,null,3,2,null],.5,.35,.5]],lead:[[`khen`,[[[-5,0,3],4],[[-5,1,3],4],[[-5,0,2],4],[[-4,1,3],4]],-.3,.95,0],[`flute`,[[null,16],[5,2],[4,1],[3,1],[2,2],[3,6],[null,4]],.3,.75,0]]},{beds:{brook:.5,wind:.1},pad:[[-5,0,2],[-5,1,3]],every:10,lead:[[`flute`,[[3,2.5],[2,1],[1,1],[0,4],[null,8]],.2,.9,3],[`khen`,[[null,9],[[-5,0,3],6],[null,3]],-.4,.6,0]]}]},vinh:{beat:1,root:2,scale:sb,pages:[{scale:ab,beds:{sea:.42,wind:.2},drum:`x...x.......`,gong:24,pad:[[-5,-4],[-5,-3]],every:10,lead:[[`bau`,[[-1,2],[0,3],[null,5],[1,1],[0,1],[-1,4],[null,6]],-.2,.9,5]]},{beds:{sea:.24,wind:.08},pad:[[-5,0,2],[-4,1,3],[-5,0,3]],every:8,run:[[`stone`,[9,7,6,5,4,3,2,0,null,null,null,null,null,null],.4,.35,.75]],lead:[[`flute`,[[2,1.5],[3,.5],[5,5],[null,9]],-.3,.8,6]]},{scale:ab,beat:.8,beds:{sea:.45,wind:.2},drum:`x.x...x.x.x.o...`,gong:16,pad:[[-5,-3,0],[-6,-3,-1]],every:8,lead:[[`khen`,[[[-5,-3,0],6],[null,2],[[-6,-3,-1],6],[null,2]],0,.7,4]]},{beds:{sea:.26},pad:[[-5,0,2],[-5,0,3],[-4,1,3],[-5,0,2]],every:8,lead:[[`hum`,[[3,3],[2,1],[0,4],[null,4],[2,2],[1,2],[0,4],[null,6]],0,.95,4]],run:[[`stone`,[5,null,null,7,null,null,null,null,3,null,null,null,2,null,null,null],1,.4,.6]]},{beds:{sea:.3,wind:.06},pad:[[-5,0,2]],every:12,lead:[[`bau`,[[0,2],[2,2],[3,3.5],[null,4],[4,1.5],[3,1.5],[2,4],[null,6]],-.15,1,3],[`flute`,[[null,12],[5,2],[3,4],[null,7]],.45,.6,3]]}]},guom:{beat:1.05,root:-5,scale:ib,pages:[{beds:{brook:.3,night:.3},pad:[[-5,0]],every:12,lead:[[`bau`,[[0,1],[3,1],[2,4],[null,4],[0,1],[3,1],[2,4],[null,4],[0,1],[3,1],[5,1.5],[4,.5],[3,5],[null,5]],-.1,1,2]]},{beds:{leaves:.34,wind:.1},birds:7,pad:[[-5,0,2],[-4,0,3]],every:8,run:[[`stone`,[5,7,8,10,null,null,null,null,null,null,null,null],.5,.45,.7]],lead:[[`flute`,[[2,1.5],[3,.5],[5,4],[null,3],[3,1],[2,1],[0,4],[null,5]],-.2,.9,4]]},{beat:.82,beds:{wind:.2},drum:`x.o.x...x.o.x.o.`,gong:32,pad:[[-5,-2,0],[-5,-3,0]],every:8,lead:[[`khen`,[[[-5,0],1.5],[[-2,3],1.5],[[-3,2],5],[null,4],[[-5,0],1.5],[[-2,3],1.5],[[0,5],5],[null,4]],0,1,2]]},{beds:{brook:.24,leaves:.24,wind:.08},birds:9,pad:[[-5,0,2],[-5,0,3],[-4,1,3]],every:8,lead:[[`flute`,[[0,1.5],[3,1.5],[2,5],[null,8]],.35,.85,3],[`hum`,[[null,9],[2,1.5],[1,1.5],[0,4],[null,1]],-.35,.8,3]]},{beat:1.2,beds:{brook:.44},pad:[[-5,0],[-6,-1],[-7,-2],[-5,0]],every:8,gong:32,run:[[`stone`,[7,5,3,2,0,-2,null,null,null,null,null,null],.75,.25,.7]],lead:[[`bau`,[[5,1.5],[3,1.5],[2,3],[0,5],[null,6]],-.2,.9,6]]}]},chep:{beat:.95,root:-3,scale:ab,pages:[{beds:{wind:.34},pad:[[-5,-2]],every:12,lead:[[`flute`,[[3,2],[2,1],[1,1],[0,4],[null,9]],0,.8,3]],drum:`x.......................`},{beds:{brook:.5},birds:9,pad:[[-5,0,2],[-5,1,3]],every:8,run:[[`stone`,[0,2,3,5,3,2,1,3],.5,-.3,.7]],lead:[[`bau`,[[2,2],[3,1],[2,1],[0,4],[null,6]],.3,.8,6]]},{beds:{falls:.2,brook:.24},pad:[[-5,0],[-4,1]],every:8,drum:`x.....o.........`,lead:[[`flute`,[[0,1],[1,1],[2,1],[3,2],[1,.5],[0,3],[null,4]],-.25,.85,2],[`bau`,[[null,9],[0,1],[2,1],[1,.5],[-1,3],[null,1]],.35,.7,2]]},{beat:.8,beds:{falls:.24,wind:.12},drum:`x...x...x.x.x.o.`,pad:[[-5,0],[-4,1],[-3,2],[-2,0,3]],every:6,run:[[`stone`,[0,1,2,3,2,3,4,5],.5,.3,.6]],lead:[[`flute`,[[0,1],[2,1],[3,1],[5,5],[null,4]],-.1,.9,6]]},{root:0,scale:ib,beds:{brook:.3},pad:[[-5,0,2],[-4,1,3],[-5,0,3],[-5,0,2]],every:7,gong:28,lead:[[`flute`,[[5,2],[7,1],[5,1],[3,4],[null,3],[2,1],[3,1],[5,5],[null,6]],.15,.9,2],[`hum`,[[null,11],[0,2],[2,2],[3,5],[null,4]],-.3,.7,2]]}]},mu:{beat:1.15,root:-7,scale:ob,pages:[{beds:{brook:.3,wind:.12},birds:11,pad:[[-5,0],[-5,1]],every:10,lead:[[`bau`,[[0,1.5],[1,.5],[2,3],[null,2],[3,1],[2,1],[1,1],[0,4],[null,5]],0,1,2]]},{beds:{night:.45,wind:.1},gong:20,pad:[[-5,-2],[-5,-3]],every:10,lead:[[`hum`,[[4,2],[3,1],[2,1],[1,1],[0,4],[null,7]],.1,1,4]]},{beds:{wind:.22},pad:[[-10,-5,0],[-9,-5,1]],every:9,run:[[`stone`,[0,1,2,3,5,6,7,8,10,null,null,null,null,null,null,null,null,null],.5,.35,.65]],lead:[[`flute`,[[null,5],[7,3],[5,4],[null,6]],-.25,.65,0]]},{beat:.92,beds:{leaves:.2,wind:.08},birds:7,drum:`x...o.o.x...o...`,pad:[[-5,0,3],[-4,1,3]],every:8,lead:[[`flute`,[[0,1],[1,1],[2,2],[3,1],[5,4],[null,3],[4,1],[3,1],[2,4],[null,6]],.2,.9,3]],run:[[`wood`,[0,null,3,null,2,null,3,null],1,-.35,.45]]},{beat:1.25,beds:{brook:.22,night:.28},pad:[[-5,0]],every:14,lead:[[`bau`,[[3,2],[2,1],[1,1],[0,5],[null,9]],.3,.8,5]]}]},den:{beat:1,root:-2,scale:ab,pages:[{beds:{brook:.4,wind:.08},drone:[[-10,5],[-8,4],[-9,6]],run:[[`stone`,[5,null,null,3,null,null,4,null,null,null,2,null,null,null],1,.3,.7]],lead:[[`bau`,[[2,2],[1,1],[0,4],[null,9]],-.3,.75,7]]},{beat:.8,beds:{wind:.34,sea:.2},drone:[[-10,2],[-7,2],[-9,2],[-6,3],[-10,3]],drum:`x.x..x..x.x...o.`,gong:20,lead:[[`khen`,[[[-5,-4],5],[null,3],[[-5,-3],5],[null,3]],.1,.7,2]]},{beds:{brook:.3},pad:[[-5,0,3],[-5,0,2]],every:9,gong:27,run:[[`stone`,[10,8,7,5,3,2,0,-2,null,null,null,null,null,null,null,null],.4,0,.75]],lead:[[`flute`,[[null,5],[0,1],[2,1],[3,5],[null,6]],-.25,.8,0]]},{scale:ib,beat:.72,beds:{sea:.14,brook:.2},drum:`x...o...x..oo...`,run:[[`wood`,[0,2,null,3,2,null,5,null,3,2,null,0,1,null,2,null],.5,.3,.55]],pad:[[-5,0,2],[-4,0,3]],every:8,lead:[[`flute`,[[5,2],[3,1],[2,1],[3,4],[null,4],[2,1.5],[1,.5],[0,4],[null,6]],-.25,.85,4]]},{beat:1.1,beds:{night:.4,brook:.26},drone:[[-10,7],[-9,7]],lead:[[`hum`,[[3,2],[2,1],[3,2],[1,1],[0,3],[null,3],[2,2],[1,1],[0,2],[-1,1],[0,3],[null,3]],0,1.05,2]],run:[[`stone`,[5,null,null,3,null,null],1,.4,.5]]}]},om:{beat:.9,root:3,scale:[0,1.75,3.45,6.9,8.6],pages:[{beat:.76,beds:{leaves:.2,wind:.08},birds:8,drum:`x..ox..ox..ox.o.`,run:[[`wood`,[0,null,0,2,null,3,null,2,0,null,0,3,null,2,null,null],.5,-.3,.7]],lead:[[`flute`,[[3,1],[2,1],[3,1],[5,4],[null,9]],.35,.7,4]]},{beat:.66,beds:{night:.4},frogs:9,drum:`x.oox.o.x.oox...`,run:[[`wood`,[5,3,2,3,5,null,6,5,3,2,0,2,3,null,2,null],.5,.25,.65]],lead:[[`hum`,[[2,2],[3,2],[5,4],[3,1],[2,1],[0,6],[null,8]],-.2,.95,4]]},{beat:1.1,beds:{night:.7,wind:.08},frogs:8,pad:[[-5,0],[-5,1]],every:10,run:[[`stone`,[10,null,null,null,null,null,8,null,null,null,null,null],1,.4,.8]],lead:[[`flute`,[[2,2],[3,1],[5,5],[null,9]],-.2,.75,4]]},{beds:{leaves:.24,brook:.2},birds:5,pad:[[-5,0,3],[-5,1,3]],every:8,drum:`x.......o.......`,run:[[`wood`,[0,2,3,5,null,3,2,null,0,2,3,6,null,5,3,null],.5,.3,.6]],lead:[[`flute`,[[5,2],[6,1],[5,1],[3,4],[null,6]],-.3,.8,5]]},{beat:1.2,beds:{night:.75,brook:.1},frogs:7,gong:22,pad:[[-5,0,3],[-5,0,2],[-4,1,3]],every:9,lead:[[`hum`,[[0,2],[2,2],[3,4],[null,2],[2,1],[1,1],[0,5],[null,6]],0,.95,3]],run:[[`wood`,[5,null,null,null,3,null,null,null,2,null,null,null,3,null,null,null],1,.35,.5]]}]}},lb="(function(){let e=Math.PI*2,t={wind:26,leaves:18,sea:34,brook:16,falls:12,rain:14,night:22,hall:4.4};function n(n,r){let i=Math.round(t[n]*r),a=n===`hall`?0:Math.round(1.5*r),o=i+a,s=Math.random,c=[new Float32Array(o),new Float32Array(o)],l=(t,n,i)=>{let a=c[t],l=0,u=0;for(let t=0;t<o;t++){let o=t/r,c=1-Math.exp(-e*n(o)/r);l+=c*(s()*2-1-l),u+=c*(l-u),a[t]+=u*i(o)}},u=(t,n)=>{let i=c[t],a=Math.exp(-e*n/r),s=0,l=0;for(let e=0;e<o;e++)l=a*(l+i[e]-s),s=i[e],i[e]=l},d=(t,n)=>r=>n.reduce((n,[i,a],o)=>n+a*Math.sin(e*r/i+t*(o+1.7)),0),f=(t,n,i,a,l,u,d=0)=>{let f=Math.round(t*r),p=Math.round(a*r),m=Math.cos(u*Math.PI/2),h=Math.sin(u*Math.PI/2),g=s()*e;for(let t=0;t<p&&f+t<o;t++){let a=t/p,o=d?Math.sin(Math.PI*a)**2:Math.min(1,a*9)*Math.exp(-5*a);g+=e*(n+(i-n)*a)/r;let s=Math.sin(g)*o*l;c[0][f+t]+=s*m,c[1][f+t]+=s*h}};if(n===`hall`)for(let e of[0,1])l(e,e=>5200*Math.exp(-e*1.1)+500,e=>Math.min(1,e/.03)*Math.exp(-e*1.75)*2.2),u(e,140);else if(n===`wind`)for(let e of[0,1]){let t=d(e*.9+1,[[13,.3],[7.3,.16],[4.1,.08]]);l(e,e=>420+260*t(e),e=>1.7*(.55+t(e))),u(e,90)}else if(n===`leaves`)for(let e of[0,1]){let t=d(e*1.1+3,[[9,.32],[5.1,.2],[2.3,.1]]);l(e,()=>2100,e=>.62*Math.max(0,.4+t(e))**1.6),u(e,900)}else if(n===`sea`){let e=[];for(let n=-3;n<t.sea+3;n+=6.5+s()*3.5)e.push([n,.65+s()*.35,s()*.5-.25]);let n=(t,n)=>e.reduce((e,[r,i,a])=>{let o=t-r-(n?a:-a);return e+(o<0?0:i*(o<2.4?(o/2.4)**2:Math.exp(-(o-2.4)/1.9)))},0);for(let e of[0,1])l(e,t=>260+900*n(t,e),t=>.42+1.25*n(t,e)),u(e,60)}else if(n===`brook`){for(let e of[0,1])l(e,()=>620,()=>.28),u(e,180);for(let e=0;e<95*t.brook;e++){let e=380+900*s()**1.7;f(s()*(o/r),e,e*(1.05+s()*.25),.02+s()*.05,.13*s()**2,s())}}else if(n===`falls`)for(let e of[0,1]){let t=d(e+2,[[5.7,.08],[3.1,.05]]);l(e,()=>1150,e=>.8+t(e)),l(e,()=>210,()=>2.2),u(e,55)}else if(n===`rain`){for(let e of[0,1])l(e,()=>1900,()=>.5),u(e,350);for(let e=0;e<60*t.rain;e++){let e=700+1500*s();f(s()*(o/r),e,e*.8,.012+s()*.03,.1*s()**2,s())}}else if(n===`night`){for(let t=0;t<6;t++){let n=2150+s()*900,i=.85+s()*.8,a=s(),c=.03+.075*s()**2,l=2+(s()*3|0);for(let u=s()*i;u<o/r-.2;u+=i*(.95+s()*.1))if(!(Math.sin(e*u/11+t*2)<-.45))for(let e=0;e<l;e++)f(u+e*.036,n,n*.985,.03,c,a,1)}for(let e of[0,1])l(e,()=>240,()=>.16)}return c.map(e=>{for(let t=0;t<a;t++){let n=t/a;e[t]=e[t]*Math.sin(n*Math.PI/2)+e[i+t]*Math.cos(n*Math.PI/2)}return e.slice(0,i)})}self.onmessage=({data:{name:e,rate:t}})=>{let r=n(e,t);self.postMessage({name:e,rate:t,sides:r},r.map(e=>e.buffer))}})();",ub=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,lb],{type:`text/javascript;charset=utf-8`});function db(e){let t;try{if(!(t=ub&&(self.URL||self.webkitURL).createObjectURL(ub)))throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(lb),{name:e?.name})}}var fb=[0,2,5,7,9],pb=[0,3,5,7,10],mb={giay:{beds:{wind:.3,leaves:.2},voice:`flute`,scale:fb,rest:[6,10],birds:11},"bac-thang":{beds:{wind:.18,brook:.55,leaves:.2},voice:`khen`,scale:fb,rest:[4,7],birds:6},vinh:{beds:{sea:.36,wind:.08},voice:`bau`,scale:fb,rest:[5,9]},guom:{beds:{leaves:.42,brook:.24,wind:.12},voice:`flute`,scale:fb,rest:[6,10],birds:8,bell:34},chep:{beds:{falls:.15,brook:.4},voice:`flute`,scale:pb,rest:[6,10]},mu:{beds:{brook:.2,night:.42,wind:.13},voice:`flute`,scale:pb,rest:[9,14],bell:19},den:{beds:{brook:.3,night:.45,wind:.08},voice:`bau`,scale:pb,rest:[5,9]},om:{beds:{night:.95,leaves:.24,wind:.09},voice:`wood`,scale:pb,rest:[6,10],frogs:7}},hb={flute:[[[0,2],[1,1],[2,3.5]],[[2,1.5],[3,.5],[2,1],[0,3.5]],[[-1,1.5],[0,1],[2,1.5],[1,3.5]],[[3,2.5],[2,.6],[1,.6],[0,3.6]],[[-2,2],[0,4]]],bau:[[[0,2],[2,2],[1,3.5]],[[4,1.5],[3,1.5],[2,4]],[[2,1.4],[4,2.6],[3,4]],[[1,2],[0,4]],[[3,1],[2,1],[0,4]]],khen:[[[[-5,0,3],5],[[-5,1,3],5]],[[[-5,0,2],6]],[[[-4,1,3],4.5],[[-5,0,3],6]]],wood:[[[0,.5],[2,.5],[3,.5],[4,2.5]],[[4,.5],[3,.5],[2,1],[0,3]],[[2,.75],[3,.75],[2,.5],[1,.5],[0,3]],[[0,1],[3,1],[2,3]]]},gb=e=>e[Math.random()*e.length|0],_b=(e,t)=>e+Math.random()*(t-e),e8=(e,t,n)=>e+(t-e)*n,t8=`nuoc-non-volume`,n8=()=>{try{let e=parseFloat(localStorage.getItem(t8));return e>=0&&e<=1?e:.5}catch{return .5}},r8=[[193,139],[198,143],[204,141],[207,147],[200,150],[213,145],[194,146]],i8=[[232,246],[246,252],[226,262],[252,266],[240,274],[262,258],[218,280],[234,290],[250,288],[268,280],[226,304],[212,296],[276,296],[244,304]],a8=([e,t])=>[(e-102)*20,(23.6-t)*20.6],o8={giay:`M5.5 4.5h9l4 4v11h-13zM14.5 4.5v4h4`,"bac-thang":`M2.5 19.5h19M4.5 15.5c4-1.6 6 1 9.500-.3 2-.7 3.500-.8 5.500-.2M7 11.700c2.600-1.200 4.600.7 7-.2 1.200-.4 2.200-.5 3.200-.2M9.500 8c1.300-.8 3-.8 4.500 0`,vinh:`M2 18.500c1.500-1 3-1 4.500 0s3 1 4.500 0 3-1 4.500 0 3 1 4.500 0M4.500 15.500c0-4 .6-7 2.300-7s2.400 3 2.500 6.500M10.500 15.500c0-7 1-11.500 3.300-11.500s3.200 5 3.400 11.500`,guom:`M6 19.500v-6.500h12v6.500M8 13v-4.500h8v4.500M10 8.500v-2h4v2M8.500 6.500c2 .4 5 .4 7 0M3 19.500h18M10.500 19.500v-2.500a1.500 1.500 0 0 1 3 0v2.500`,chep:`M3 12.500c3.500-5.500 9.500-6 13.500-.5l4.500-4c-1 3-1 5.500 0 8.500l-4.500-4c-4 5.500-10 5.500-13.500 0zM7 11.500v.1M10.500 9.500c1.200 2 1.200 4 0 6`,mu:`M12 2.500v2M9 7l3-2.500 3 2.500zM8.500 11h7l-1-4h-5zM7.500 15.500h9l-1-4.500h-7zM6.500 20.500h11l-1-5h-9zM4 20.500h16`,den:`M12 2.500v2.500M9.500 5h5M9.500 17h5M9.500 5c-5.500 2.500-5.500 9.500 0 12M14.500 5c5.500 2.500 5.500 9.500 0 12M12 5v12M12 17v4.500`,om:`M8 13.500h12l-3.500 6.500h-13.500zM6 13v-3.500M6 9.500a3 3 0 1 1 .1 0M13 10.500v-3M13 7.500a2.300 2.300 0 1 1 .1 0M19 10.500v-2.500M19 8a2.300 2.300 0 1 1 .1 0`},s8={auto:[`M8 5.500l10 6.500-10 6.500z`,`M8 6v12M16 6v12`],sound:[`M4 9.500v5h3.500l4.500 4v-13l-4.500 4zM16 9.500l5 5M21 9.500l-5 5`,`M4 9.500v5h3.500l4.500 4v-13l-4.500 4zM15.500 9c1.600 1.800 1.600 4.200 0 6M18.500 6.500c3 3.200 3 7.800 0 11`],map:[`M3.500 6.500l5.500-2 6 2 5.500-2v13l-5.500 2-6-2-5.500 2zM9 4.500v13M15 6.500v13`],lang:[`M4 5.500h16v10h-9l-4 4v-4h-3z`]},c8=e=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${e}"/></svg>`,X=e=>document.querySelector(e),l8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),u8={giay:{sky:`#8c1d0d`,coat:18,top:.8,side:1,tale:.53},"bac-thang":{sky:`#efdf98`,coat:10,top:1,side:1,tale:.74},vinh:{sky:`#efcdab`,coat:10,top:1,side:1.05,tale:.74},guom:{sky:`#eab27a`,coat:27,top:1.06,side:.95,tale:.72,words:`#0b2745`},chep:{sky:`#a9d6b1`,coat:30,top:1,side:1,tale:.57,words:`#04261f`},mu:{sky:`#de8a5d`,coat:10,top:1,side:1,tale:.74,words:`#2c0f36`},den:{sky:`#331712`,coat:12,top:.95,side:1,tale:.74},om:{sky:`#24386b`,coat:10,top:1,side:1,tale:.74}},d8='(function(){function s(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}let x=/* @__PURE__ */ new Uint8Array(512);{let e=s(77),t=Array.from({length:256},(e,t)=>t);for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)x[e]=t[e&255]}let ce=e=>e*e*e*(e*(e*6-15)+10),oo=(e,t,n,r)=>{e&=15;let i=e<8?t:n,a=e<4?n:e===12||e===14?t:r;return(e&1?-i:i)+(e&2?-a:a)};function i(e,t=0,n=0){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=r&255,s=i&255,c=a&255;e-=r,t-=i,n-=a;let l=ce(e),u=ce(t),d=ce(n),f=x[o]+s,p=x[f]+c,m=x[f+1]+c,h=x[o+1]+s,g=x[h]+c,_=x[h+1]+c,v=(e,t,n)=>t+e*(n-t);return v(d,v(u,v(l,oo(x[p],e,t,n),oo(x[g],e-1,t,n)),v(l,oo(x[m],e,t-1,n),oo(x[_],e-1,t-1,n))),v(u,v(l,oo(x[p+1],e,t,n-1),oo(x[g+1],e-1,t,n-1)),v(l,oo(x[m+1],e,t-1,n-1),oo(x[_+1],e-1,t-1,n-1))))}let a=2048,o=[17.6,9.9,.8,.45],e=(e,t,n=()=>({}))=>(r,...i)=>r.stage?r.stage.play(r,e,e=>t(e,...i),n(...i)):c(r,e=>t(e,...i)),c=(e,t)=>{let n=e.part;e.part=void 0;let r=t(e);return e.part=n,r},l=(e,t,n,r={})=>e.stage?e.stage.play(e,`set`,n,{...r,move:t}):c(e,n),u=(e,t)=>(e.stage&&(e.stage.next=t),e),d=(e,t,n,r,{parts:i=3,res:a=1}={})=>{for(let o=0;o<i;o++)l(e,{phase:o*2.1,...r,...r.pass&&{pass:{...r.pass,from:(o+.5)/i}}},e=>{for(let r=o;r<t;r+=i)n(e,r)},{kind:`motes`,res:a})},f=e=>typeof e==`string`?{is:e}:e??{};function p(e){let t=[[0,0,e]];return(n,r)=>{let i=null;for(let a=0;a<t.length;a++){let o=t[a][0];if(o+n>e)break;let s=0;for(let e=a;e<t.length&&t[e][0]<o+n;e++)s=Math.max(s,t[e][1]);s+r<=e&&(!i||s<i[1])&&(i=[o,s])}if(!i)return null;let[a,o]=i,s=[];for(let[e,r,i]of t)e+i<=a||e>=a+n?s.push([e,r,i]):(e<a&&s.push([e,r,a-e]),e+i>a+n&&s.push([a+n,r,e+i-a-n]));return s.push([a,o+r,n]),t=s.sort((e,t)=>e[0]-t[0]).reduce((e,t)=>{let n=e.at(-1);return n&&n[1]===t[1]?n[2]+=t[2]:e.push(t),e},[]),i}}function m(e,t,n){let r=e/o[0],i=[],s=[],c=[],l=()=>{let i=n(e,t).getContext(`2d`,{willReadFrequently:!0}),a=Object.getPrototypeOf(i);i.setTransform(r,0,0,r,o[2]*r,o[3]*r),i.k=1,i.lineJoin=`round`,i.m=[1,0,0,1,0,0],i.still=0,i.fresh=()=>{i.box=[1e9,1e9,-1e9,-1e9]},i.fresh();let s=(e,t)=>{let n=i.m,r=i.box,a=n[0]*e+n[2]*t+n[4],o=n[1]*e+n[3]*t+n[5];a<r[0]&&(r[0]=a),o<r[1]&&(r[1]=o),a>r[2]&&(r[2]=a),o>r[3]&&(r[3]=o)};return i.moveTo=(e,t)=>{i.still||s(e,t),a.moveTo.call(i,e,t)},i.lineTo=(e,t)=>{i.still||s(e,t),a.lineTo.call(i,e,t)},i.arc=(e,t,n,...r)=>{i.still||(s(e-n,t-n),s(e+n,t+n),s(e-n,t+n),s(e+n,t-n)),a.arc.call(i,e,t,n,...r)},i.fillRect=(e,t,n,r)=>{i.still||(s(e,t),s(e+n,t+r),s(e+n,t),s(e,t+r)),a.fillRect.call(i,e,t,n,r)},i};function u(s,l,u=1){let d=s.box,f=Math.max(0,Math.floor((d[0]+o[2]-.05)*r)-1),m=Math.max(0,Math.floor((d[1]+o[3]-.05)*r)-1),h=Math.min(e,Math.ceil((d[2]+o[2]+.05)*r)+1),g=Math.min(t,Math.ceil((d[3]+o[3]+.05)*r)+1);if(s.fresh(),h-f<2||g-m<2)return null;let _=Math.ceil((h-f)*u),v=Math.ceil((g-m)*u),y=0,b;for(;c[y]??=Object.assign(n(a,a).getContext(`2d`,{willReadFrequently:!0}),{fit:p(a)}),!(b=c[y].fit(_+6,v+6));y++);c[y].drawImage(s.canvas,f,m,h-f,g-m,b[0]+3,b[1]+3,_,v),s.save(),s.setTransform(1,0,0,1,0,0),s.clearRect(f,m,h-f,g-m),s.restore();let x={a:y,at:[b[0]+3,b[1]+3,_,v],box:[f/r-o[2],m/r-o[3],h/r-o[2],g/r-o[3]],order:i.length,res:u,...l};return i.push(x),x}let d,m={play(e,t,n,r){u(e,{layer:e.layer});let i=d??=l(),a={kind:t,layer:e.layer,...r};m.next&&=(a.move={...f(a.move),...f(m.next)},null);let o=s.push(a)-1,c={part:`all`,pivot:null},p=r.res,h=()=>u(i,{layer:e.layer,actor:o,...c},p);i.globalAlpha=e.globalAlpha,i.part=r.whole?void 0:(e,t,n,a=r.res)=>{h(),p=a;let o=i.m;c={part:e,pivot:t===void 0?null:[o[0]*t+o[2]*n+o[4],o[1]*t+o[3]*n+o[5]]}};let g=n(i);return h(),g}},h=[0,1,2,3].map(e=>Object.assign(l(),{layer:e,stage:m}));return{layers:h,U:r,finish(){return h.forEach(e=>u(e,{layer:e.layer})),{pieces:i,actors:s,sheets:c}}}}let{PI:h,sin:g,cos:_,abs:v,min:y,max:b,sqrt:t,hypot:ee,atan2:te,pow:S,floor:C,round:w}=Math,T=h*2,E=(e,t=0,n=1)=>y(n,b(t,e)),D=(e,t,n)=>e+(t-e)*n,O=(e,t=e=>e)=>Array.from({length:e},(e,n)=>t(n)),k={ink:`#221612`,paper:`#f5e8ca`,cream:`#fbf3dc`,son:`#c43c1f`,sonDark:`#8c2513`,hong:`#e58f74`,hoe:`#e9a823`,hoeLight:`#f7d272`,dat:`#a8652f`,nau:`#6d3f24`,nauDark:`#43261a`,la:`#57833c`,laLight:`#93ae52`,laDark:`#28503a`,ngoc:`#3d8a7c`,ngocLight:`#a6cfb8`,cham:`#1f4068`,chamDark:`#122744`,chamLight:`#5f93ad`,troi:`#bcd9d6`,tim:`#5b2f60`,timDark:`#2e1838`,da:`#f3cda0`,daDark:`#dca874`,da2:`#8b9a94`,da2Dark:`#4f625f`,dem:`#0f1c38`};function A(e,t=!1,n=7){let r=e.length,i=[],a=n=>e[t?(n+r)%r:E(n,0,r-1)];for(let e=0;e<(t?r:r-1);e++){let t=a(e),r=a(e+1),o=t[2]?t:a(e-1),s=r[2]?r:a(e+2);if(t[2]&&r[2])i.push([t[0],t[1]]);else for(let e=0;e<n;e++){let a=e/n,c=a*a,l=c*a,u=e=>.5*(2*t[e]+(r[e]-o[e])*a+(2*o[e]-5*t[e]+4*r[e]-s[e])*c+(3*t[e]-o[e]-3*r[e]+s[e])*l);i.push([u(0),u(1)])}}return t||i.push([e[r-1][0],e[r-1][1]]),i}function ne(e,t){let n=[0];for(let t=1;t<e.length;t++)n.push(n[t-1]+ee(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));let r=n.at(-1),i=[],a=0;for(let o=0;o<=t;o++){let s=r*o/t;for(;a<e.length-2&&n[a+1]<s;)a++;let c=(s-n[a])/(n[a+1]-n[a]||1);i.push([D(e[a][0],e[a+1][0],c),D(e[a][1],e[a+1][1],c)])}return i.length_=r,i}function j(e,t,n=!0){e.beginPath(),t.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),n&&e.closePath()}function M(e,t,n,r,i,a,o){let s=e.k??1,c=e.m,l=a<0?-1:1;if(e.save(),e.translate(t,n),i&&e.rotate(i),e.scale(r*l,r),e.k=s*r,c){let a=_(i)*r,o=g(i)*r;e.m=[(c[0]*a+c[2]*o)*l,(c[1]*a+c[3]*o)*l,c[2]*a-c[0]*o,c[3]*a-c[1]*o,c[0]*t+c[2]*n+c[4],c[1]*t+c[3]*n+c[5]]}o(e),e.k=s,e.m=c,e.restore()}function N(e,t,n,r,i,...a){let o=e.createLinearGradient(t,n,r,i);return a.forEach((e,t)=>Array.isArray(e)?o.addColorStop(...e):o.addColorStop(t/(a.length-1),e)),o}let P=e(`glow`,function(e,t,n,r,i,a=1){let o=e.createRadialGradient(t,n,0,t,n,r),s=e=>i+w(E(e)*255).toString(16).padStart(2,`0`);[[0,a],[.25,a*.62],[.55,a*.22],[1,0]].forEach(([e,t])=>o.addColorStop(e,s(t))),e.fillStyle=o,e.fillRect(t-r,n-r,r*2,r*2)},(e,t,n)=>({x:e,y:t,s:n,res:.12})),re=0;function F(e,t,n=.04,r=k.ink,{close:a=!1,taper:o=!a,raw:s=!1,n:c=7}={}){let l=s?t:A(t,a,c),u=l.length,d=e.k??1;if(u<2)return;re+=3.7;let f=[],p=[];for(let e=0;e<u;e++){let t=l[a?(e+u-1)%u:b(0,e-1)],r=l[a?(e+1)%u:y(u-1,e+1)],s=r[0]-t[0],c=r[1]-t[1],m=ee(s,c)||1,_=e/(u-1),x=n/d*.5*(o?.18+.82*S(g(h*E(_,.02,.98)),.55):1)*(.74+.42*v(g(te(c,s)-.7)))*(.9+.22*i(e*.35,re));f.push([l[e][0]-c/m*x,l[e][1]+s/m*x]),p.push([l[e][0]+c/m*x,l[e][1]-s/m*x])}e.fillStyle=r,e.beginPath(),f.forEach((t,n)=>n?e.lineTo(...t):e.moveTo(...t)),a?(e.closePath(),p.reverse().forEach((t,n)=>n?e.lineTo(...t):e.moveTo(...t))):p.reverse().forEach(t=>e.lineTo(...t)),e.closePath(),e.fill()}function ie(e,t,n,r=!0){j(e,A(t,!0)),e.fillStyle=n,e.fill()}function I(e,t,n,r=.04,i=k.ink){let a=A(t,!0);j(e,a),e.fillStyle=n,e.fill(),r&&F(e,a,r,i,{close:!0,raw:!0})}function L(e,t,n,r=!0){e.save(),j(e,A(t,!0)),e.clip(),e.still++,n(e),e.still--,e.restore()}let R=(e,t,n,r=n,i=0,a=14)=>O(a,o=>{let s=o/a*T,c=_(s)*n,l=g(s)*r;return[e+c*_(i)-l*g(i),t+c*g(i)+l*_(i)]});function z(e,t,n,r,i,a=0,o=k.ink){e.beginPath(),e.arc(t,n,r,0,T),e.fillStyle=i,e.fill(),a&&(e.strokeStyle=o,e.lineWidth=a/(e.k??1),e.stroke())}let B=(e,t,n,r,i,a=.03,o=k.ink)=>F(e,[[t,n],[r,i]],a,o,{n:5}),V=(e,t,n,r,i,a,o=.03,s=k.ink)=>I(e,[[t,n,1],[t+r,n,1],[t+r,n+i,1],[t,n+i,1]],a,o,s);function H(e,t,n=.02,r=k.ink){e.beginPath(),t.forEach((t,n)=>n?e.lineTo(...t):e.moveTo(...t)),e.strokeStyle=r,e.lineWidth=n/(e.k??1),e.lineCap=e.lineJoin=`round`,e.stroke()}function ae(e,t,n,r,i,a,o,s,c=1){H(e,O(26,e=>{let o=e/25,s=i+c*o*a*T,l=r*(1-.86*o);return[t+_(s)*l,n+g(s)*l]}),o,s)}let oe=/* @__PURE__ */ new Set([`sky`,`glow`,`rays`,`rings`,`splash`,`moon`,`sun`,`may`,`motes`,`air`]),se=/* @__PURE__ */ new Set([`sky`,`glow`,`rays`,`rings`,`moon`,`sun`,`pearl`,`splash`,`pad`,`motes`,`air`]),n=[`all`],le={person:[`all`,`body`,`head`,`behind`],dragon:n,carp:n,shrimp:n,cu:n,turtle:[`shell`,`head`],lac:[`wingFar`,`body`,`wing`],buffalo:[`all`,`head`],boat:n,tree:n,lantern:n,sword:n,banner:[`all`,`flag`],drum:n,bell:n,set:n};function ue(e,t,n){let r=1.4142;for(let i=0,a=0;i<n;i++)for(let n=0;n<t;n++,a++){let o=e[a];o&&(n&&(o=Math.min(o,e[a-1]+1)),i&&(o=Math.min(o,e[a-t]+1),n&&(o=Math.min(o,e[a-t-1]+r)),n<t-1&&(o=Math.min(o,e[a-t+1]+r))),e[a]=o)}for(let i=n-1,a=t*n-1;i>=0;i--)for(let o=t-1;o>=0;o--,a--){let s=e[a];s&&(o<t-1&&(s=Math.min(s,e[a+1]+1)),i<n-1&&(s=Math.min(s,e[a+t]+1),o<t-1&&(s=Math.min(s,e[a+t+1]+r)),o&&(s=Math.min(s,e[a+t-1]+r))),e[a]=s)}}function de(e,t,n,r){for(let i=0,a=0;i<n;i++)for(let n=0;n<t;n++,a++)r[a]=(e[n?a-1:a]+2*e[a]+e[n<t-1?a+1:a])/4;for(let i=0,a=0;i<n;i++)for(let o=0;o<t;o++,a++)e[a]=(r[i?a-t:a]+2*r[a]+r[i<n-1?a+t:a])/4}function et({pieces:e,actors:t,sheets:n},r){let i=n.map((t,n)=>Math.min(a,Math.ceil(Math.max(...e.filter(e=>e.a===n).map(e=>e.at[1]+e.at[3]+3))/2)*2)),o=n.map((e,t)=>e.getImageData(0,0,a,i[t]).data),s=n.map((e,t)=>{let n=new Uint8Array(1024*(i[t]/2)*4);for(let e=0;e<n.length;e+=4)n[e]=n[e+1]=128;return n});e.sort((e,t)=>e.layer-t.layer||e.order-t.order);let c=[],l=[],u=r/2;e.forEach((e,n)=>{let r=t[e.actor],l=!r,d=!l&&!oe.has(r.kind)&&e.part!==`behind`&&e.part!==`glow`&&e.part!==`flame`,f=d||l&&e.layer>0,[p,m,h,g]=e.at,_=o[e.a],v=h>>1,y=g>>1,b=new Float32Array(v*y),x=new Uint8Array(v*y);for(let e=0,t=0;e<y;e++)for(let n=0;n<v;n++,t++){let r=((m+e*2)*a+p+n*2)*4,i=_[r+3];x[t]=i<110?0:_[r]*.3+_[r+1]*.59+_[r+2]*.11<40?1:2,i>3&&!x[t]&&(x[t]=3)}if(f){let t=new Float32Array(v*y),n=new Float32Array(v*y),i=e=>e===1||e===2,a=1;for(let e=0,r=0;e<y;e++)for(let a=0;a<v;a++,r++){let o=x[r],s=a<v-1?x[r+1]:o,c=e<y-1?x[r+v]:o;t[r]=i(o)&&(!d||a!==0&&e!==0&&a!==v-1&&e!==y-1)?1e6:0,n[r]=!i(o)||o!==s||o!==c?0:1e6}if(ue(t,v,y),ue(n,v,y),d)for(let e=0;e<t.length;e++)t[e]>a&&t[e]<1e5&&(a=t[e]);let o=r?.kind===`person`?.55:1,c=.095*u*o,l=.13*u;for(let e=0;e<b.length;e++){if(!t[e])continue;let i=Math.min(n[e],c),o=Math.min(t[e],a);b[e]=.5*Math.sqrt(i*(2*c-i))+(d?(r.kind===`person`?.36:.46)*Math.sqrt(o*(2*a-o)):0)}let f=new Float32Array(v*y);de(b,v,y,f),de(b,v,y,f);let h=s[e.a],g=p>>1,_=m>>1;for(let e=0,n=0;e<y;e++)for(let r=0;r<v;r++,n++){let i=(b[r<v-1?n+1:n]-b[r?n-1:n])/2,a=(b[e<y-1?n+v:n]-b[e?n-v:n])/2,o=1/Math.sqrt(i*i+a*a+1),s=((_+e)*1024+g+r)*4;h[s]=127.5-i*o*127,h[s+1]=127.5-a*o*127,h[s+3]=Math.min(255,Math.min(t[n],1e4)/l*255)}}let[ee,te,S,C]=e.box,w=r&&!se.has(r.kind)&&e.part!==`glow`,T=w?Math.min(44,Math.max(2,Math.round((S-ee)/.2))):1,E=w?Math.min(44,Math.max(2,Math.round((C-te)/.2))):1,D=new Int32Array((T+1)*(E+1)).fill(-1),O=r?.spine,k=O?O.length_??O.slice(1).reduce((e,t,n)=>e+Math.hypot(t[0]-O[n][0],t[1]-O[n][1]),0):1,A=r?e.part===`flag`?(r.h??1)*.42:e.part===`behind`?r.s*.7:r.h??1:1,ne=(t,o)=>{let s=o*(T+1)+t;if(D[s]>=0)return D[s];let l=t/T,f=o/E,_=ee+(S-ee)*l,x=te+(C-te)*f,w=0,ne=0,j=1/A;if(O){let e=1e9,t=0;O.forEach((n,r)=>{let i=(n[0]-_)**2+(n[1]-x)**2;i<e&&(e=i,t=r)});let n=O[Math.max(0,t-1)],r=O[Math.min(O.length-1,t+1)];w=t/(O.length-1),ne=Math.atan2(r[0]-n[0],-(r[1]-n[1])),j=1/k}else e.part===`flag`?(w=Math.abs(_-e.pivot[0])/A,ne=Math.PI/2):e.part===`behind`?(w=Math.hypot(_-e.pivot[0],x-e.pivot[1])/A,ne=Math.PI/2):r?.kind===`tree`&&(w=Math.max(0,(r.y-x)/A));let M=Math.min(v-1,Math.round(l*(v-1))),N=Math.min(y-1,Math.round(f*(y-1)));return c.push(_,x,(p+h*l)/a,(m+g*f)/i[e.a],w,ne,j,d?b[N*v+M]/u:0,n,e.a),D[s]=c.length/10-1},j=[];for(let e=0;e<E;e++)for(let t=0;t<T;t++){if(T>1){let n=Math.max(0,Math.floor(t/T*v)-1),r=Math.min(v,Math.ceil((t+1)/T*v)+1),i=Math.max(0,Math.floor(e/E*y)-1),a=Math.min(y,Math.ceil((e+1)/E*y)+1),o=!1;for(let e=i;e<a&&!o;e++)for(let t=n;t<r;t++)if(x[e*v+t]){o=!0;break}if(!o)continue}let n=ne(t,e),r=ne(t+1,e),i=ne(t,e+1),a=ne(t+1,e+1);j.push(n,i,r,r,i,a)}e.own=j,e.lit=f?d?r.kind===`lac`?.6:r.kind===`person`?.85:1:.55:0});let d=e.length,f=/* @__PURE__ */ new Set,p=!1;function m(){let e=c.length/10;for(let[e,t]of[[-1,-1],[3,-1],[-1,3]])c.push(e,t,0,0,0,0,0,0,-1,0);l.push(e,e+1,e+2)}e.forEach((n,r)=>{n.layer===3&&!p&&(p=!0,m());let i=t[n.actor];i&&!f.has(n.actor)&&(f.add(n.actor),le[i.kind]&&i.move?.cast!==!1&&e.forEach((e,t)=>{if(e.actor!==n.actor||!le[i.kind].includes(e.part))return;e.casts=!0;let r=/* @__PURE__ */ new Map;for(let t of e.own){if(!r.has(t)){r.set(t,c.length/10);for(let e=0;e<10;e++)c.push(c[t*10+e]+(e===8?d:0))}l.push(r.get(t))}}));for(let e of n.own)l.push(e)}),p||m(),t.forEach((e,n)=>{if([`person`,`sword`,`lantern`,`buffalo`].includes(e.kind)&&e.on===void 0)for(let r=n-1;r>=0;r--){let n=t[r];if(n.kind===`boat`&&n.layer===e.layer&&Math.abs(e.x-n.x)<n.s*1.12&&e.y<n.y+n.s*.1&&e.y>n.y-n.s*.75){e.on=r;break}}});let h=t.find(e=>e.layer<2&&(e.kind===`sun`||e.kind===`moon`))??t.find(e=>e.kind===`glow`&&e.s>2.5),g=h?[h.x,h.y]:[8,.5];return{pieces:e.map(({layer:e,actor:t,part:n,pivot:r,box:i,lit:a,casts:o})=>({layer:e,actor:t,part:n,pivot:r,box:i,lit:a,casts:o})),actors:t,light:g,used:i,verts:new Float32Array(c),index:new Uint32Array(l),relief:s,sheets:n.map(e=>e.canvas)}}let tt=e=>e*h/180,U=k.ink;function nt(e,t,n){let r=t.skin??k.da,i=t.old?`#e9e2d2`:`#1d1614`,a=[[-.07,-.045],[-.045,-.09],[.01,-.1],[.06,-.082],[.082,-.028],[.076,.03],[.058,.078],[.018,.102],[-.03,.086],[-.062,.04]];if(t.hair===`long`&&I(e,[[-.02,-.1],[-.1,-.05],[-.115,.08],[-.13,.26],[-.075,.33],[-.02,.24],[0,.08]],i,n*.7),(t.hair===`bun`||t.hair===`old`)&&I(e,R(-.03,-.13,.036,.04),i,n*.7),t.hair===`low`&&I(e,R(-.095,.03,.036,.046),i,n*.7),I(e,a,r,n),e.save(),j(e,A(a,!0)),e.clip(),z(e,-.005,.05,.026,`#d9583a55`),z(e,.075,.046,.02,`#d9583a55`),e.restore(),I(e,[[-.05,-.01],[-.072,-.012],[-.07,.026],[-.05,.034]],r,n*.6),H(e,[[.004,-.034],[.02,-.041],[.034,-.034]],n*.75,i===`#1d1614`?U:`#8d8578`),H(e,[[.056,-.035],[.066,-.039],[.075,-.032]],n*.75,i===`#1d1614`?U:`#8d8578`),t.mood===`shut`)H(e,[[.004,-.004],[.02,.005],[.034,-.002]],n*.8),H(e,[[.056,-.002],[.066,.005],[.076,-.003]],n*.8);else for(let[t,r]of[[.004,.034],[.055,.076]])H(e,[[t,-.006],[(t+r)/2,-.016],[r,-.006]],n*.8),z(e,(t+r)/2+.004,-.006,.0075,U);if(H(e,[[.05,.004],[.06,.03],[.046,.034]],n*.55),t.mood===`wide`?I(e,R(.046,.062,.014,.016,0,8),`#7a1f12`,n*.4):H(e,t.mood===`sad`?[[.03,.068],[.046,.06],[.06,.066]]:[[.028,.058],[.046,.068],[.062,.058]],n*.9,`#a32a18`),t.beard&&(I(e,[[0,.075],[.04,.088],[.07,.07],[.066,.12],[.05,.2+(t.beard-1)*.08],[.026,.13]],i,n*.5),H(e,[[.045,.05],[.02,.062],[.006,.084]],n*.9,i),H(e,[[.05,.05],[.074,.06],[.082,.082]],n*.9,i)),t.hair===`kid`)for(let[t,r]of[[-.045,-.085],[.02,-.105],[-.07,-.01]])I(e,R(t,r,.024,.02),i,n*.4);else t.hair!==`bald`&&I(e,[[.07,-.056],[.075,-.09],[.01,-.122],[-.06,-.1],[-.09,-.04],[-.082,.03],[-.062,.02],[-.05,-.03],[-.02,-.062],[.03,-.068]],i,n*.6);let o=t.hat,s=t.hatColor??k.son;if(o===`band`){I(e,[[-.1,-.05],[-.07,-.1],[.01,-.128],[.08,-.094],[.09,-.055],[.04,-.078],[-.03,-.07],[-.08,-.02]],s,n*.8);for(let t of[-.05,0,.045])H(e,[[t-.012,-.116+v(t)*.3],[t+.006,-.07]],n*.4)}if(o===`non`){I(e,[[-.17,-.052,1],[0,-.21,1],[.17,-.052,1],[0,-.022]],k.hoeLight,n);for(let t of[-.11,-.06,0,.06,.11])H(e,[[0,-.205],[t*1.2,-.04]],n*.35,k.dat);H(e,[[-.1,-.115],[0,-.095],[.1,-.115]],n*.35,k.dat),H(e,[[-.045,-.166],[0,-.156],[.045,-.166]],n*.35,k.dat)}if(o===`crown`){I(e,[[-.09,-.06],[-.085,-.12],[-.03,-.17,1],[0,-.15],[.03,-.2,1],[.055,-.15],[.09,-.165,1],[.095,-.065],[0,-.085]],k.hoe,n*.9),z(e,.032,-.115,.016,k.son,n*.5),z(e,-.03,-.112,.01,k.ngoc,n*.4),z(e,.075,-.108,.009,k.ngoc,n*.4);for(let t of[-.085,.09])H(e,[[t,-.07],[t*1.35,.01],[t*1.25,.07]],n*.6,k.hoe),z(e,t*1.25,.08,.012,k.son,n*.4)}if(o===`helmet`&&(I(e,[[-.1,-.02],[-.095,-.09],[-.02,-.15],[.07,-.12],[.095,-.05],[.03,-.066],[-.05,-.05],[-.075,.03]],s,n*.9),I(e,[[-.01,-.14],[.01,-.2],[-.05,-.23],[-.03,-.17]],k.son,n*.6)),o===`cap`&&(I(e,[[-.09,-.04],[-.095,-.12],[-.04,-.17],[.03,-.165],[.085,-.115],[.09,-.056],[0,-.078]],s,n*.9),I(e,R(-.14,-.06,.06,.017,-.2),s,n*.6)),o===`hmong`){I(e,[[-.105,-.03],[-.115,-.11],[-.03,-.165],[.07,-.145],[.1,-.06],[.03,-.078],[-.05,-.066]],`#2a2350`,n*.8),H(e,[[-.108,-.06],[-.03,-.108],[.09,-.092]],n*1.3,k.son),H(e,[[-.104,-.09],[-.03,-.135],[.08,-.12]],n*.9,k.hoe);for(let t of O(6))z(e,-.09+t*.035,-.05-g(t/5*h)*.03,.007,k.cream,n*.3)}}let W=e(`person`,function(e,t,n,r,i={}){let{kind:a=`robe`,a:o=k.son,b:s=k.hoe,c=k.cham,dir:l=1,lean:u=0,pose:d=`stand`,arms:f=[[8,14],[14,22]],step:p=.07}=i,m=d===`stand`?0:.31,y={};M(e,t,n,r,u*l,l,e=>{let t=i.line??E(r*.019,.01,.042),n=-.7+m,l=i.wide??a===`robe`,u=`#00000026`,b=(e,[t,r])=>{let i=[e,n],a=[e+g(tt(t))*.165,n+_(tt(t))*.165];return[i,a,[a[0]+g(tt(r))*.165,a[1]+_(tt(r))*.165]]},x=(n,r,d,f)=>{let[p,m,h]=b(n,r),g=(e,t)=>{let n=[t[0]-e[0],t[1]-e[1]],r=ee(...n)||1;return[-n[1]/r,n[0]/r]},_=g(p,m),v=g(m,h),x=[(_[0]+v[0])/2,(_[1]+v[1])/2],S=l?.052:.032;y[d]=h;let C=[(h[0]-m[0])/.165,(h[1]-m[1])/.165];I(e,R(h[0]+C[0]*.018,h[1]+C[1]*.018,.027,.021,te(C[1],C[0]),9),i.skin??k.da,t*.75);let w=l?.055:0,T=[h[0]-C[0]*.02,h[1]-C[1]*.02],E=[[p[0]+_[0]*.048,p[1]+_[1]*.048],[m[0]+x[0]*.046,m[1]+x[1]*.046],[T[0]+v[0]*S,T[1]+v[1]*S+(v[1]>0?w:0),1],[T[0]-v[0]*S,T[1]-v[1]*S+(v[1]<0?w:0),1],[m[0]-x[0]*.046,m[1]-x[1]*.046],[p[0]-_[0]*.044,p[1]-_[1]*.044]];if(I(e,E,a===`yem`?i.skin??k.da:a===`coat`?s:o,t),f&&(j(e,A(E,!0)),e.fillStyle=u,e.fill()),a===`hmong`)for(let[n,r]of[[.35,k.son],[.55,k.hoe],[.75,k.ngocLight]]){let i=[D(m[0],T[0],n),D(m[1],T[1],n)];H(e,[[i[0]+v[0]*.034,i[1]+v[1]*.034],[i[0]-v[0]*.034,i[1]-v[1]*.034]],t*1.5,r)}else(l||a===`coat`)&&H(e,[E[2],E[3]],t*1.8,a===`coat`?c:s)};y.near=b(-.052,f[0])[2],y.far=b(.066,f[1])[2],i.behind&&(e.part?.(`behind`,0,n),i.behind(e,t)),e.part?.(`far`,.066,n),x(.066,f[1],`far`,!0),e.part?.(`body`,0,0);let S=-.44+m;if(d!==`stand`)I(e,d===`kneel`?[[-.09,S-.02],[-.2,-.07],[-.27,-.004,1],[.17,-.004,1],[.2,-.06],[.09,S-.02]]:[[-.09,S-.02],[-.17,-.05],[-.15,-.004,1],[.27,-.004,1],[.27,-.07],[.09,S-.02]],a===`robe`?o:c,t),F(e,[[-.02,S],[-.06,-.06],[-.16,-.02]],t*.8),F(e,[[.05,S],[.09,-.07],[.12,-.02]],t*.8);else if(a===`work`||a===`hmong`&&i.man){let n=(n,r,o)=>{let s=a===`hmong`?.075:.05,l=[D(n,r,.55)+.015,-.22];a===`work`&&I(e,[[l[0]-.028,-.24],[r-.02,-.03],[r+.022,-.03],[l[0]+.03,-.24]],i.skin??k.da,t*.8),I(e,[[r-.028,-.036],[r+.03,-.036],[r+.075,-.008],[r-.026,-.004]],a===`work`?i.skin??k.da:U,t*.7);let d=a===`work`?[[n-.05,S],[l[0]-.045,-.2,1],[l[0]+.05,-.2,1],[n+.055,S]]:[[n-.05,S],[r-s,-.05,1],[r+s,-.05,1],[n+.055,S]];I(e,d,c,t),o&&(j(e,A(d,!0)),e.fillStyle=u,e.fill())};n(.035,p,!0),n(-.035,-p,!1)}else if(a===`hmong`){for(let n of[-.05,.05])I(e,[[n-.03,-.24],[n-.026,-.02],[n+.03,-.02],[n+.032,-.24]],`#2a2350`,t*.7),I(e,R(n+.02,-.012,.045,.014),U,t*.4);let n=O(13,e=>[-.19+e*.0325,-.17+(e%2?.014:-.006)+v(e-6)*-.003]),r=[[-.085,S],...n.map(e=>[...e,1]),[.09,S]];I(e,r,c,t),L(e,r,e=>{for(let[t,n,r]of[[.93,k.son,.03],[.8,k.hoe,.02],[.68,k.cream,.014],[.52,k.son,.02],[.38,k.ngocLight,.014]])H(e,[[-.25,D(S,-.17,t)],[.25,D(S,-.17,t)]],r*(e.k??1),n);for(let n of O(13))H(e,[[D(-.085,.09,n/12),S],[-.19+n*.0325,-.16]],t*.5)}),F(e,A(r,!0),t,U,{close:!0,raw:!0}),I(e,[[-.035,S],[.05,S],[.06,-.15,1],[-.04,-.15,1]],`#2a2350`,t*.8),H(e,[[-.03,-.2],[.05,-.2]],t*1.4,k.hoe)}else{let n=i.flare??.17,r=[[-.085,S],[-.12,-.24],[-n,-.03,1],[0,-.012],[n,-.03,1],[.125,-.24],[.09,S]];I(e,R(.09,-.012,.05,.018),U,t*.5),I(e,R(-.05,-.01,.05,.018),U,t*.5);let l=a===`robe`?o:c;I(e,r,l,t),L(e,r,e=>{if(i.pattern)for(let t of O(30)){let n=-.17+t%6*.068+C(t/6)%2*.034,r=S+.05+C(t/6)*.08;z(e,n,r,.013,i.pattern,0),z(e,n,r,.005,l)}H(e,[[-n,-.045],[0,-.028],[n,-.045]],t*2.4,s)});for(let[n,r]of[[-.045,-.075],[.012,0],[.055,.095]])F(e,[[n,S+.02],[D(n,r,.5)+.006,-.22],[r,-.05]],t*.7);if(a===`coat`)for(let n of[-1,1])I(e,[[n*.07,S-.02],[n*.14,-.2],[n*.185,-.07,1],[n*.1,-.075,1],[n*.055,-.22],[n*.03,S]],o,t*.9)}let w=[[-.098,n+.01],[-.062,n-.045],[0,n-.056],[.064,n-.044],[.094,n+.012],[.088,S],[0,S+.012],[-.088,S]];if(I(e,[[-.024,n-.12],[.034,n-.12],[.036,n-.03],[-.03,n-.03]],i.skin??k.da,t*.7),I(e,w,a===`coat`?s:a===`yem`?i.skin??k.da:o,t),(a===`yem`||a===`coat`)&&I(e,[[.004,n-.04],[.07,n+.05],[.082,S],[-.06,S],[-.05,n+.06]],a===`yem`?o:s,t*.8),a===`coat`)for(let r of[-1,1])I(e,r<0?[[-.098,n+.01],[-.045,n-.05],[-.015,n+.06],[-.03,S],[-.09,S]]:[[.094,n+.012],[.05,n-.045],[.055,n+.06],[.06,S],[.09,S]],o,t*.9);if((a===`robe`||a===`work`)&&(H(e,[[-.034,n-.05],[.016,n+.06],[.03,S-.02]],t*2.6,s),H(e,[[.04,n-.048],[.016,n+.06]],t*2.6,s),i.pattern))for(let[t,r]of[[-.055,.06],[-.05,.15],[.06,.1],[.062,.19]])z(e,t,n+r,.013,i.pattern,0);if(a===`armor`&&L(e,w,e=>{for(let r of O(6))for(let i of O(8))I(e,R(-.09+i*.027+r%2*.013,n+r*.045,.016,.026,0,7),r%2?k.hoe:s,t*.35)}),a===`hmong`){I(e,[[-.03,n-.05],[.05,n-.045],[.034,n+.12],[.004,n+.12]],k.son,t*.6);for(let r of[.05,.065,.08])H(e,O(12,e=>{let t=e/11*h;return[.008+_(t)*r,n-.045+g(t)*r*1.1]}),t*.7,`#f3efe6`)}if(i.sash!==null&&a!==`yem`){let n=i.sash??s;if(I(e,[[-.092,S-.035],[.092,S-.035],[.094,S+.014],[-.094,S+.014]],n,t*.8),d===`stand`)for(let r of[0,.026])I(e,[[.018+r,S],[.042+r,S],[.05+r*1.6,S+.19-r*2],[.014+r*1.6,S+.2-r*2]],n,t*.6)}i.hold&&(e.part?.(`hold`,0,n),i.hold(e,y,t)),e.part?.(`near`,-.052,n),x(-.052,f[0],`near`,!1),e.part?.(`head`,0,n-.08),M(e,.008,n-.165,i.head??1.08,tt(i.nod??0),1,e=>nt(e,i,t)),i.front&&(e.part?.(`front`,0,n),i.front(e,y,t))});let b=([e,i])=>{let a=_(u),o=g(u);return[t+l*r*(e*a-i*o),n+r*(e*o+i*a)]};return{near:b(y.near),far:b(y.far),top:b([0,-1+m])}},(e,t,n,r={})=>({x:e,y:t,s:n,dir:r.dir??1,move:r.move,whole:n<1.5,busy:!!(r.hold||r.front),pose:r.pose??`stand`,lean:r.lean??0}));function rt(e,t,n,r,i){for(let[a,o,s,c]of O(n,e=>[...r(e,t),e]).sort((e,t)=>e[1]-t[1]))W(e,a,o,s,i(c,t))}function it(e,t,n){let{body:r,belly:i,fin:a,mane:o,horn:s=k.cream}=t,c=(t,r,i,a,o,s)=>{let c=_(i),l=g(i),u=(e,n)=>[t+c*e-l*n,r+l*e+c*n];I(e,[u(0,-o),u(a*.45,-o*1.15),u(a*.8,-o*.1),[...u(a,+-o),1],u(a*.72,o*.75),u(a*.3,o)],s,n*.7)};for(let[e,t,n]of[[2.55,.95,.1],[2.85,1.12,.12],[3.12,1.2,.13],[3.4,1.1,.12],[3.7,.92,.1],[4,.7,.08]])c(-.2,.02,e,t,n,o);for(let[e,t]of[[2.7,.72],[3,.82],[3.28,.8],[3.55,.68]])c(-.16,.02,e,t,.075,a);for(let t of[.12,0]){let r=t?`#cbb98f`:s;I(e,[[-.08+t,-.32],[-.3+t,-.52],[-.62+t,-.66],[-.86+t,-.88,1],[-.7+t,-.6],[-.36+t,-.42],[-.2+t,-.25]],r,n*.8),I(e,[[-.42+t,-.55],[-.46+t,-.75],[-.58+t,-.92,1],[-.56+t,-.72],[-.54+t,-.6]],r,n*.7)}if(t.asleep)I(e,[[-.24,.08],[0,.2],[.3,.22],[.62,.2],[.76,.1],[.5,0],[.1,0]],i,n);else{I(e,[[-.22,.1],[.02,.22],[.2,.4],[.44,.5],[.62,.45],[.66,.33],[.5,.36],[.28,.24],[.1,.08]],i,n);for(let[e,t,n,r]of[[.5,.48,1.7,.3],[.34,.47,1.95,.36],[.16,.38,2.2,.34],[0,.26,2.5,.34]])c(e,t,n,r,.055,o);ie(e,[[-.08,.06],[.2,.06],[.52,.1],[.56,.32],[.4,.34],[.2,.2]],`#6d1408`),I(e,[[.06,.12],[.3,.2],[.52,.16],[.76,.24,1],[.54,.27],[.3,.29]],`#e2543a`,n*.6);for(let t of[.32,.42,.52,.6])I(e,[[t-.035,.36+(t-.4)*.3,1],[t,.24+(t-.4)*.3,1],[t+.035,.37+(t-.4)*.28,1]],k.cream,n*.4)}if(I(e,[[-.42,.1],[-.4,-.16],[-.2,-.32],[.04,-.34],[.2,-.22],[.42,-.18],[.58,-.3],[.76,-.27],[.84,-.12],[.8,.02],[.66,.08],[.46,.04],[.28,.06],[.1,.1],[-.1,.16],[-.26,.2]],r,n),!t.asleep)for(let[t,r]of[[.2,.07],[.32,.06],[.44,.06],[.56,.07],[.68,.13]])I(e,[[t-.032,.05,1],[t+.004,.05+r,1],[t+.034,.05,1]],k.cream,n*.4);F(e,[[-.14,.14],[.06,.09],[.26,.045],[.46,.03],[.66,.075],[.8,.02]],n*1.2),ae(e,.7,-.13,.095,.6,1.3,n*.9,U,-1);for(let t of[.3,.4,.5])F(e,[[t,-.19],[t+.035,-.1],[t+.02,-.02]],n*.6);I(e,[[-.12,-.2],[0,-.36],[.2,-.3],[.3,-.36,1],[.24,-.2],[.1,-.2]],a,n*.8),t.asleep?(I(e,R(.09,-.11,.105,.085),t.scale,n*.8),F(e,[[-.02,-.1],[.09,-.03],[.2,-.1]],n*1.8)):(I(e,R(.09,-.11,.105,.092),k.cream,n),z(e,.12,-.105,.05,k.hoe,n*.4),z(e,.13,-.105,.028,U)),c(-.14,.02,2.9,.34,.07,i),c(-.12,.1,3.3,.3,.06,a),c(-.2,-.16,2.6,.36,.07,a);for(let[t,r]of[[0,1],[.1,.82]])F(e,[[.76,0+t*.3],[1.02,.12+t],[1.12*r,.42+t],[.92*r,.72],[1.1*r,1]],n*1.5,a)}let at=e(`dragon`,function(e,t,n,r={}){let i={body:k.ngoc,belly:k.hoeLight,fin:k.son,mane:k.hoe,scale:`#7fb8a0`,...r},a=ne(A(t,!1,14),170),o=e.k??1,s=r.line??E(n*o*.09,.012,.042),c=r.side??1,l=a.map((e,t)=>{let n=a[b(0,t-1)],r=a[y(170,t+1)],i=[r[0]-n[0],r[1]-n[1]],o=ee(...i)||1;return[i[0]/o,i[1]/o]}),u=e=>{let t=e/170;return n*(.72+.28*y(1,t/.12))*S(1-t,.52)+n*.045},d=(e,t)=>{let n=E(Math.round(e),0,170);return[a[n][0]-l[n][1]*t*u(n)*c,a[n][1]+l[n][0]*t*u(n)*c]},f=(t,a)=>{let o=t*170,u=d(o,.55),f=l[Math.round(o)],p=[-f[1]*c,f[0]*c],m=[-f[0],-f[1]],h=(e,t)=>[u[0]+m[0]*e*n+p[0]*t*n,u[1]+m[1]*e*n+p[1]*t*n],v=a?`#2f6b60`:i.body,y=r.body&&a?r.scale:v;for(let[t,n,r]of[[-.7,.75,0],[-.95,1.1,.3]])I(e,[h(-.1,.5+r),h(t,n),[...h(t-.75,n-.35),1],h(t*.6,n+.4),h(0,1.1+r)],i.mane,s*.7);I(e,[h(-.55,-.1),h(.5,-.1),h(.42,.75),h(.78,1.2),h(.5,1.5),h(-.05,1.1),h(-.5,.6)],y,s);let b=h(.72,1.42);for(let t of[-.75,-.3,.15,.6,1.5]){let r=_(t),i=g(t),a=(e,t)=>{let a=e*r-t*i,o=e*i+t*r;return[b[0]+(m[0]*a+p[0]*o)*n,b[1]+(m[1]*a+p[1]*o)*n]};I(e,[a(-.1,-.13),a(.4,-.12),a(.62,.02),a(.35,.12),a(-.1,.13)],y,s*.7),I(e,[[...a(.5,-.1),1],a(.78,-.02),[...a(.95,.2),1],a(.6,.13)],k.cream,s*.55)}},p=r.legs??[.2,.52];for(let e of p)f(e+.035,!0);let m=a[170],x=l[170];for(let[t,r]of[[-.7,1.5],[-.35,2],[0,2.4],[.35,2],[.7,1.5]]){let a=x[0]*_(t)-x[1]*g(t),o=x[0]*g(t)+x[1]*_(t),c=(e,t)=>[m[0]+(a*e-o*t)*n,m[1]+(o*e+a*t)*n];I(e,[c(-.3,-.12),c(r*.5,-.3),c(r,.05),[...c(r*1.15,-.25),1],c(r*.8,.28),c(r*.3,.25)],v(t)>.5?i.fin:i.mane,s*.7)}for(let t=165;t>=0;t-=5){let r=O(7,e=>y(170,t+e)),a=r.map(e=>d(e,-1)),f=r.map(e=>d(e,1)),p=r.map(e=>d(e,.42));if(t>3){let r=t+2.5,a=.75*y(1,u(t)/n+.35)*n,o=d(r,-.9),f=l[Math.round(r)],p=[f[1]*c,-f[0]*c],m=(e,t)=>[o[0]+f[0]*e*n+p[0]*t*a,o[1]+f[1]*e*n+p[1]*t*a],h=u(t)/n;I(e,[m(-.42*h,-.1),m(-.2*h,.62),[...m(.5*h,1.05),1],m(.2*h,.45),m(.42*h,-.1)],i.fin,s*.7)}j(e,[...a,...f.slice().reverse()]),e.fillStyle=i.body,e.fill(),j(e,[...p,...f.slice().reverse()]),e.fillStyle=i.belly,e.fill();for(let n=0;n<5;n+=1.7)H(e,[d(t+n,.42),d(t+n+.5,.75),d(t+n,1)],s*.5);for(let[r,a]of[[0,0],[1,.5]])for(let c=0;c<3;c++){let l=-.86+(c+a)*.46;if(l>.34)continue;let f=t+1+r*2.5,p=d(f,l-.23),m=d(f+2.6,l),h=d(f,l+.23),g=d(f+1,l);j(e,A([p,d(f+1.9,l-.17),m,d(f+1.9,l+.17),h])),e.fillStyle=i.scale,e.fill(),H(e,A([p,d(f+1.9,l-.17),m,d(f+1.9,l+.17),h]),s*.45),n*o>.24&&z(e,g[0],g[1],u(t)*.05,i.belly)}F(e,a,s,U,{taper:!1,raw:!0}),F(e,f,s,U,{taper:!1,raw:!0}),H(e,p,s*.7)}for(let e of p)f(e,!1);let C=l[0],w=te(-C[1],-C[0])+(r.nod??0),T=_(w)<0?-1:1,D=n*(r.head??2.1);M(e,a[0][0],a[0][1],1,0,1,e=>M(e,0,0,D,T<0?w+h:w,T,e=>M(e,.34,-.02,1,0,1,e=>it(e,i,s))))},(e,t,n={})=>({x:e[0][0],y:e[0][1],s:t,spine:ne(A(e,!1,14),48),move:n.move,r:t})),ot=(e,t,n,r,i,a,o)=>O(13,s=>{let c=D(a,o,s/12)*n*i;return[e+_(r)*c,t+g(r)*c]}),st=e(`carp`,function(e,t,n,r,i=0,a=1,o={}){let{body:s=k.son,belly:c=k.hoeLight,fin:l=k.hoe,bend:u=.1,whisker:d=!0}=o;M(e,t,n,r,i,a,e=>{let t=o.line??E(r*.022,.01,.045),n=e=>-u*4*(e*e)+u*.25,i=e=>.165*S(E(g(h*E((.56-e)/1.02,0,1)**.82)),.75)+.028,a=e=>[e,n(e)-i(e)],f=e=>[e,n(e)+i(e)*.92],p=[-.44,n(-.44)],m=(n,r)=>{I(e,n,l,t),L(e,n,e=>{for(let[n,i]of r)F(e,[n,[(n[0]+i[0])/2,(n[1]+i[1])/2+.01],i],t*.55)})};m([[p[0]+.03,p[1]-.035],[-.6,p[1]-.16],[-.8,p[1]-.27,1],[-.74,p[1]-.1],[-.68,p[1]],[-.76,p[1]+.11],[-.78,p[1]+.25,1],[-.58,p[1]+.14],[p[0]+.03,p[1]+.035]],O(9,e=>[p,[-.8,p[1]-.27+e*.065]])),m([a(.2),[.12,n(.12)-.33],[-.02,n(-.02)-.34,1],[-.16,n(-.16)-.24],[-.3,n(-.3)-.17,1],a(-.28)],O(9,e=>[a(.18-e*.05),[.12-e*.055,n(0)-.4]])),m([f(-.2),[-.3,n(-.25)+.24],[-.38,n(-.3)+.24,1],f(-.33)],O(3,e=>[f(-.22-e*.04),[-.3-e*.04,n(-.3)+.28]]));let v=O(17,e=>D(-.45,.555,e/16)),y=[...v.map(a),...v.slice().reverse().map(f)];if(I(e,y,N(e,0,-.18,0,.17,s,s,[.72,c],c),t),L(e,y,e=>{for(let r=0;r<17;r++)for(let i=0;i<9;i++){let a=.22-r*.042,o=n(a)-.17+(i+r%2*.5)*.04;H(e,O(8,e=>{let t=h*.5+e/7*h;return[a+_(t)*.038,o+g(t)*.022]}),t*.5),i<6&&z(e,a-.012,o,.006,c)}ie(e,[[.3,n(.3)-.2],[.24,n(.25)-.06],[.235,n(.25)+.05],[.3,n(.3)+.2],[.7,n(.4)+.2],[.7,n(.4)-.2]],N(e,0,-.15,0,.14,s,s,c))}),F(e,[[.3,n(.3)-.14],[.235,n(.25)-.03],[.25,n(.25)+.08],[.31,n(.3)+.13]],t*1.1),F(e,[[.335,n(.3)-.1],[.285,n(.28)-.01],[.305,n(.3)+.09]],t*.6),z(e,.425,n(.42)-.035,.036,k.cream,t*.8),z(e,.432,n(.42)-.033,.018,U),F(e,[[.555,n(.55)+.012],[.51,n(.5)+.03],[.485,n(.48)+.052]],t*.9),d)for(let r of[0,.03])F(e,[[.53-r,n(.52)+.04+r*.4],[.58-r,n(.55)+.12],[.5-r,n(.5)+.19]],t*.9,l);m([[.2,n(.2)+.07],[.1,n(.1)+.2],[-.02,n(0)+.28,1],[0,n(0)+.17],[.1,n(.1)+.08]],O(4,e=>[[.18,n(.2)+.07],[.12-e*.05,n(0)+.3]])),F(e,y,t,U,{close:!0,raw:!0})})},(e,t,n,r=0,i=1,a={})=>({x:e,y:t,s:n,turn:r,dir:i,spine:ot(e,t,n,r,i,.55,-.8),move:a.move})),ct=e(`shrimp`,function(e,t,n,r,i=0,a=1,o=k.hong){M(e,t,n,r,i,a,e=>{let t=E(r*.024,.01,.035),n=e=>-.15-e*.44,i=O(7,e=>{let t=n(e);return[_(t)*.3-.05,g(t)*.3+.18,.13-e*.012,t]});for(let n of O(5))F(e,[[.2-n*.07,.02],[.26-n*.09,.16],[.16-n*.09,.27]],t*.7,k.sonDark);for(let n of[-.12,0,.12])I(e,R(i[6][0]-.05+n*.3,i[6][1]+.14,.04,.1,n*4),k.son,t*.7);for(let[n,r,a,s]of i.slice().reverse())I(e,[[n+_(s)*a*.75,r+g(s)*a*.75],[n+_(s+1.2)*a,r+g(s+1.2)*a],[n-_(s)*a*.7,r-g(s)*a*.7],[n+_(s-1.2)*a,r+g(s-1.2)*a]],o,t);I(e,[[.12,-.02],[.3,-.06],[.46,.04],[.62,.02,1],[.46,.14],[.28,.2],[.14,.14]],o,t),z(e,.42,.05,.022,U);for(let n of[0,1,2])F(e,[[.5,.06],[.75,-.15+n*.12],[.95,-.02+n*.2]],t*.6,k.sonDark)})},(e,t,n,r=0,i=1)=>({x:e,y:t,s:n,turn:r,dir:i})),lt=e(`turtle`,function(e,t,n,r,i=1,a={}){let{shell:o=k.hoe,skin:s=k.laLight,rim:c=k.dat,neck:l=.5}=a;M(e,t,n,r,a.turn??0,i,e=>{let t=E(r*.018,.012,.045),n=(n,r,i,a)=>{let o=_(a),c=g(a),l=(e,t)=>[n+o*e-c*t,r+c*e+o*t],u=[l(-.04,-.07),l(i*.5,-.1),l(i,0),l(i*.75,.09),l(0,.09)];I(e,u,s,t),L(e,u,e=>{for(let t of O(4))for(let n of O(3))z(e,...l(.05+t*.09,-.05+n*.05),.016,`#00000022`)});for(let n of[-.03,.02,.06])H(e,[l(i*.93,n),l(i*1.06,n+.01)],t*1.1,k.cream)};e.part?.(`fin`,.24,.1),n(.24,.13,.34,.75),e.part?.(`finBack`,-.38,.1),n(-.38,.12,.3,2.2),e.part?.(`head`,.36,.05),I(e,[[-.5,.08],[-.66,.1],[-.76,.17,1],[-.6,.16],[-.46,.16]],s,t);let i=[.5+l*.24,-.02-l*.5];I(e,[[.32,-.06],[.46,-.1-l*.1],[i[0]-.13,i[1]+.05],[i[0]-.05,i[1]-.1],[i[0]+.1,i[1]-.1],[i[0]+.2,i[1]-.005],[i[0]+.16,i[1]+.06],[i[0]+.03,i[1]+.09],[i[0]-.02,i[1]+.2],[.58,.08],[.4,.16]],s,t);for(let n of O(4))F(e,[[D(.47,i[0]-.1,n/4),D(-.06,i[1]+.12,n/4)],[D(.53,i[0]-.05,n/4),D(-.01,i[1]+.15,n/4)],[D(.6,i[0]-.01,n/4),D(.03,i[1]+.16,n/4)]],t*.55);z(e,i[0]+.07,i[1]-.03,.034,k.cream,t*.8),z(e,i[0]+.078,i[1]-.028,.016,U),F(e,[[i[0]+.19,i[1]+.02],[i[0]+.11,i[1]+.045],[i[0]+.04,i[1]+.03]],t*.9),F(e,[[i[0]+.02,i[1]-.075],[i[0]+.08,i[1]-.095],[i[0]+.12,i[1]-.07]],t*1.2),e.part?.(`shell`,0,.1);let a=[[-.56,.12],[-.5,-.1],[-.3,-.3],[0,-.38],[.28,-.3],[.46,-.1],[.5,.1],[.2,.16],[-.25,.17]];I(e,a,o,t*1.1),L(e,a,e=>{for(let n of O(4))for(let r of O(8)){let i=-.62+r*.185+n%2*.0925,a=-.32+n*.145,s=e=>O(6,t=>{let n=t/6*T+h/6;return[i+_(n)*.107*e,a+g(n)*.1*e,1]});I(e,s(.96),n%2?o:k.hoeLight,t*.7),I(e,s(.58),c,t*.35),I(e,s(.3),o,0)}}),I(e,[[-.6,.1],[-.3,.12],[.1,.12],[.53,.07],[.55,.13],[.1,.2],[-.3,.2],[-.6,.17]],c,t);for(let n of O(9))H(e,[[-.5+n*.12,.11],[-.52+n*.12,.19]],t*.6);F(e,a,t*1.1,U,{close:!0})})},(e,t,n,r=1,i={})=>({x:e,y:t,s:n,dir:r,turn:i.turn??0,move:i.move})),ut=e(`lac`,function(e,t,n,r,i=0,a=1,o=k.cream,s={}){M(e,t,n,r,i,a,e=>{let t=E(r*.022,.008,.035),n=s.ink??U,i=(r,i)=>{I(e,[[.12,-.02],[-.02,-.3*r],[-.24,-.62*r],[-.46,-.78*r,1],[-.42,-.5*r],[-.34,-.2*r],[-.22,.02]],i,t,n);for(let i of O(5))F(e,[[0-i*.045,-.04*r],[-.16-i*.045,-.3*r],[-.42+i*.01,(-.7+i*.1)*r]],t*.55,n)};e.part?.(`wingFar`,-.05,-.02),i(.72,s.far??`#d9c49a`),e.part?.(`body`,0,0);for(let r of[-.07,0,.07])I(e,[[-.28,r*.4],[-.55,r*1.4],[-.82,r*2.2,1],[-.6,r*1.6+.05],[-.3,r*.4+.05]],o,t*.7,n);I(e,[[.3,-.07],[.16,-.09],[-.12,-.08],[-.32,0],[-.12,.09],[.12,.07],[.28,.03]],o,t,n),I(e,[[.24,-.06],[.42,-.12],[.5,-.1],[.94,-.03,1],[.5,-.02],[.4,.02],[.24,.04]],o,t*.9,n),z(e,.44,-.07,.017,n),F(e,[[.44,-.11],[.3,-.24],[.08,-.26],[-.02,-.21]],t*1.3,s.crest??k.son),F(e,[[-.2,.06],[-.45,.13],[-.66,.12]],t*.8,n),e.part?.(`wing`,-.05,-.02),i(1,o)})},(e,t,n,r=0,i=1)=>({x:e,y:t,s:n,turn:r,dir:i})),dt=e(`buffalo`,function(e,t,n,r,i=1,a=`#4a4347`){M(e,t,n,r,0,i,e=>{let t=E(r*.02,.012,.04);for(let[n,r]of[[-.3,1],[.25,1],[-.4,0],[.14,0]])I(e,[[n,-.42],[n+.13,-.42],[n+.1,-.2],[n+.11,-.03],[n+.12,0,1],[n+.01,0,1],[n+.02,-.2]],r?`#322c30`:a,t);I(e,[[-.52,-.5],[-.42,-.72],[-.1,-.76],[.2,-.74],[.4,-.68],[.42,-.46],[.22,-.33],[-.1,-.29],[-.4,-.34]],a,t),F(e,[[-.5,-.58],[-.62,-.4],[-.6,-.18]],t*1.1),I(e,R(-.605,-.15,.025,.05),U,0),e.part?.(`head`,.36,-.6),I(e,[[.34,-.72],[.52,-.8],[.66,-.68],[.8,-.5],[.76,-.4],[.64,-.42],[.5,-.5],[.38,-.5]],a,t);for(let n of[0,.09])I(e,[[.5+n,-.77],[.42+n,-.94],[.2+n,-1],[.06+n,-.92,1],[.24+n,-.92],[.38+n,-.84],[.44+n,-.74]],`#c9bda2`,t*.8);z(e,.6,-.65,.018,k.cream,t*.5),z(e,.77,-.46,.014,U),I(e,[[.44,-.72],[.32,-.68],[.3,-.62],[.42,-.65]],a,t*.7)})},(e,t,n,r=1)=>({x:e,y:t,s:n,dir:r})),en=e(`cu`,function(e,t,n,r={}){let i=ne(A(t,!1,14),220),a=E(n*(e.k??1)*.07,.012,.045),o=r.col??`#6b4a78`,s=r.belly??`#d9a27a`,c=i.map((e,t)=>{let n=i[b(0,t-1)],r=i[y(220,t+1)],a=ee(r[0]-n[0],r[1]-n[1])||1;return[(r[0]-n[0])/a,(r[1]-n[1])/a]}),l=e=>n*(.55+.45*y(1,e/26))*S(1-e/220*.97,.45),u=(e,t)=>{let n=E(Math.round(e),0,220);return[i[n][0]+c[n][1]*t*l(n),i[n][1]-c[n][0]*t*l(n)]};for(let t=214;t>=0;t-=6){let n=O(8,e=>y(220,t+e)),i=n.map(e=>u(e,1)),c=n.map(e=>u(e,-1)),d=n.map(e=>u(e,-.35)),f=u(t+1,.9),p=u(t+3,1.55),m=u(t+6,.9);I(e,[f,[...p,1],m],r.fin??k.son,a*.7),j(e,[...i,...c.slice().reverse()]),e.fillStyle=o,e.fill(),j(e,[...d,...c.slice().reverse()]),e.fillStyle=s,e.fill();for(let n of[0,2,4])H(e,[u(t+n,-.35),u(t+n+.8,-.7),u(t+n,-1)],a*.5);for(let[n,i]of[[1,.62],[4,.62],[2.5,.25],[5.5,.25],[1,-.1],[4,-.1]]){let o=u(t+n,i);z(e,o[0],o[1],l(t)*.13,r.spot??`#8d6a9a`,a*.4)}F(e,i,a,U,{taper:!1,raw:!0}),F(e,c,a,U,{taper:!1,raw:!0})}let d=c[0],f=te(-d[1],-d[0]),p=_(f)<0?-1:1;M(e,i[0][0],i[0][1],n*1.5,p<0?f+h:f,p,e=>{for(let[t,n]of[[2.5,.9],[2.9,1.1],[3.3,1.05],[3.7,.85]]){let i=_(t),o=g(t),s=(e,t)=>[-.05+i*e-o*t,o*e+i*t];I(e,[s(0,-.12),s(n*.6,-.12),[...s(n,.05),1],s(n*.5,.12)],r.fin??k.son,a*.7)}I(e,[[-.3,.3],[.1,.44],[.5,.42],[.72,.26],[.3,.18],[-.2,.08]],s,a),ie(e,[[0,.1],[.72,.1],[.68,.24],[.3,.26]],`#5a1509`);for(let t of O(6))I(e,[[.12+t*.1,.09,1],[.16+t*.1,.2,1],[.2+t*.1,.09,1]],k.cream,a*.4);I(e,[[-.4,.2],[-.42,-.2],[-.15,-.44],[.2,-.42],[.5,-.28],[.8,-.14],[.86,.04],[.7,.12],[.2,.12],[-.1,.22]],o,a),z(e,.66,-.1,.035,U),r.asleep?(F(e,[[.1,-.16],[.22,-.09],[.35,-.14]],a*1.6),F(e,[[.06,-.3],[.2,-.27],[.34,-.29]],a)):(I(e,R(.22,-.18,.12,.12),k.hoeLight,a),z(e,.25,-.17,.05,U),I(e,[[.06,-.3],[.2,-.38],[.42,-.24,1],[.24,-.28]],r.fin??k.son,a*.8))})},(e,t,n={})=>({x:e[0][0],y:e[0][1],s:t,spine:ne(A(e,!1,14),48),r:t,asleep:n.asleep,move:n.move})),tn=k.ink,G=16.9,K=e(`sky`,(e,...t)=>{e.fillStyle=N(e,0,-.6,0,9.6,...t),e.fillRect(-.9,-.6,17.799999999999997,10.2)},()=>({res:.12})),q=e(`sun`,function(e,t,n,r,i=k.son,a=0,o=k.hoeLight){P(e,t,n,r*3.6,o,.75),e.part?.(`rays`,t,n,.5);for(let o of O(a)){let s=o/a*T,c=.055;e.beginPath(),e.moveTo(t+_(s)*r*1.25,n+g(s)*r*1.25),e.lineTo(t+_(s-c)*r*3,n+g(s-c)*r*3),e.lineTo(t+_(s+c)*r*3,n+g(s+c)*r*3),e.fillStyle=i+`30`,e.fill()}e.part?.(`disc`,t,n,1),z(e,t,n,r,i);for(let a of[1.08,1.16])e.beginPath(),e.arc(t,n,r*a,0,T),e.strokeStyle=i,e.lineWidth=.025,e.stroke()},(e,t,n)=>({x:e,y:t,s:n,res:.12})),nn=e(`moon`,function(e,t,n,r,i=`#fdf3cf`){P(e,t,n,r*4,`#cfe0ea`,.6),e.part?.(`disc`,t,n,1),z(e,t,n,r,i);for(let[i,a,o]of[[-.3,-.2,.22],[.25,.1,.3],[-.1,.4,.17],[.35,-.4,.13]])z(e,t+i*r,n+a*r,o*r,`#e8d8a855`)},(e,t,n)=>({x:e,y:t,s:n,res:.12}));function rn(e,t,n,r=5,i=`#fff3cf`){for(let a=0;a<n;a++){let n=D(-.9,G,t()),a=D(-.6,r,S(t(),1.3)),o=.012+t()*.03;z(e,n,a,o,i),t()>.9&&(H(e,[[n-o*5,a],[n+o*5,a]],.01,i),H(e,[[n,a-o*5],[n,a+o*5]],.01,i))}}let J=e(`may`,function(e,t,n,r,i=1,a=[k.cream,`#ecc79a`,k.son]){M(e,t,n,r,0,i,e=>{let t=E(r*.03,.012,.035),n=[[-.95,.06,.2],[-.6,-.1,.3],[-.12,-.24,.38],[.38,-.1,.31],[.8,.03,.22],[1.12,.1,.14]];I(e,[[-2.3,.26,1],[-1.6,.13],[-1.1,.12],[1.2,.12],[1.7,.16],[2.4,.3,1],[1.2,.34],[-.4,.36],[-1.5,.32]],a[0],t);for(let[r,i,o]of n)z(e,r,i,o,a[0],t*1.7);L(e,[[-1.3,-.8,1],[1.4,-.8,1],[1.4,.2,1],[-1.3,.2,1]],e=>{for(let[t,r,i]of n)z(e,t,r,i*.985,a[0]),e.beginPath(),e.arc(t,r,i*.86,0,T),e.strokeStyle=a[1],e.lineWidth=i*.17,e.stroke()});for(let[r,i,o]of n)ae(e,r,i,o*.66,h*.9,1.35,t*1.1,a[2]);F(e,[[-2.1,.255],[-1,.2],[.4,.22],[2.1,.28]],t*.9,a[2])})},(e,t,n,r=1)=>({x:e,y:t,s:n,dir:r}));function an(e,t,n,r,i=`cc`,a=-.9,o=G){let s=e.createLinearGradient(0,t-n,0,t+n);s.addColorStop(0,r+`00`),s.addColorStop(.5,r+i),s.addColorStop(1,r+`00`),e.fillStyle=s,e.fillRect(a,t-n,o-a,n*2)}function Y(e,t,n,r={}){let{x0:a=-.9,x1:o=G,n:s=70,w:c=.035,col:l=tn,rows:u=0,gap:d=.22,tone:f=`#00000026`,bottom:p=9.6,seed:m=1}=r,h=O(s+1,e=>{let n=D(a,o,e/s);return[n,t(n)]});j(e,[...h,[o,p],[a,p]]),e.fillStyle=n,e.fill(),c&&F(e,h,c,l,{taper:!1,raw:!0});for(let t of O(u)){let n=d*(t+1)*(1+t*.13),r=[];for(let a of O(s+1)){let[o,s]=h[a];i(o*.7,t*1.7,m)>-.18&&s+n<p?r.push([o,s+n+i(o*.9,t*.6,m+4)*d*.75]):(r.length>3&&F(e,r,c*.75,f),r=[])}r.length>3&&F(e,r,c*.75,f)}}function X(e,t,n,r,i,a,o=[k.da2,k.da2Dark,k.la],s=.035){let c=(t()-.5)*.3*i,l=[],u=[];for(let e of O(7)){let o=e/6,s=i*.5*(1-.55*S(o,2.2))*(.9+t()*.2);l.push([n-s+c*o,r-a*o*.92]),u.unshift([n+s*(.9+t()*.2)+c*o,r-a*o*.92])}let d=[...l,[n+c-i*.12,r-a],[n+c+i*.13,r-a*.99],...u];I(e,d,N(e,n-i/2,0,n+i/2,0,o[0],o[0],o[1]),s),L(e,d,e=>{for(let l of O(b(5,C(i*7)))){let u=n+c*.5+(t()-.5)*i,d=r-a*(.25+t()*.75),f=a*(.12+t()*.3),p=[[u,d]];for(let e of O(4))p.push([u+=(t()-.45)*i*.07,d+f*(e+1)/4]);F(e,p,s*(.5+t()*.7),l%3?o[1]:tn)}for(let l of O(9))Z(e,n+c+(t()-.5)*i*.8,r-a*(.98-.28*t()*t()),i*(.09+t()*.07),o[2],s*.6)}),F(e,d,s,tn,{close:!0})}function Z(e,t,n,r,i,a=.02,o=tn){let s=[];for(let e of O(8))for(let[i,a]of[[0,.86],[.2,1.05],[.5,1.14],[.8,1.05]]){let o=(e+i)/8*T+t;s.push(i?[t+_(o)*r*a,n+g(o)*r*a*.76]:[t+_(o)*r*a,n+g(o)*r*a*.76,1])}I(e,s,i,a,o)}function on(e,t,n,r,i,a,o=[k.laDark,k.la,k.laLight],s=22,c=.024){O(s,()=>{let e=t()*T,o=S(t(),.5);return[n+_(e)*o*i*.5,r+g(e)*o*a*.5,(.17+t()*.09)*y(i,a*1.5)]}).sort((e,n)=>e[1]-n[1]+(t()-.5)*a*.2).forEach(([n,i,s],l)=>{let u=E((r+a*.5-i)/a+(t()-.5)*.35);if(Z(e,n,i,s,o[u<.34?0:u<.7?1:2],c),l%2)for(let t of O(3))H(e,[[n-s*.4+t*s*.34,i-s*.1],[n-s*.3+t*s*.34,i+s*.18]],c*.5)})}function sn(e,t,n,r,i=k.nau,a=.03){let o=ne(A(t),24),s=[],c=[];o.forEach((e,t)=>{let i=o[b(0,t-1)],a=o[y(24,t+1)],l=ee(a[0]-i[0],a[1]-i[1])||1,u=D(n,r,t/24)*.5*(t<3?1.5-t*.17:1),d=-(a[1]-i[1])/l,f=(a[0]-i[0])/l;s.push([e[0]+d*u,e[1]+f*u]),c.unshift([e[0]-d*u,e[1]-f*u])}),j(e,[...s,...c]),e.fillStyle=i,e.fill(),F(e,s,a,tn,{taper:!1,raw:!0}),F(e,c,a,tn,{taper:!1,raw:!0});for(let t of[.25,.5,.74])F(e,o.filter((e,n)=>n>1&&n<23&&(n+C(t*9))%9>1).map((e,n)=>[D(s[y(24,n)][0],c[24-y(24,n)][0],t),D(s[y(24,n)][1],c[24-y(24,n)][1],t)]),a*.5,`#00000066`)}let cn=e(`tree`,function(e,t,n,r,i,a){for(let[t,a,o,s,c]of[[-.55,0,-.3,.2,.13],[.6,0,.32,.22,.13],[-.25,.03,-.12,.25,.16],[.28,.03,.14,.25,.15]])sn(e,[[n+t*i,r+a*i],[n+o*i,r-s*.4*i],[n+o*.3*i,r-.5*i],[n,r-.8*i]],c*i,.1*i);sn(e,[[n,r],[n+.04*i,r-.4*i],[n-.05*i,r-.8*i],[n+.03*i,r-1.15*i]],.36*i,.2*i);for(let t of[-1,1])sn(e,[[n,r-.72*i],[n+t*.3*i,r-+i],[n+t*.75*i,r-1.18*i]],.18*i,.06*i);on(e,t,n,r-1.35*i,2.3*i,.85*i,a,40);for(let a of O(13)){let o=n+(a/12-.5)*1.8*i;F(e,[[o,r-1.1*i],[o+.03*i,r-.85*i],[o-.02*i,r-(.3+t()*.35)*i]],.022,k.nauDark)}},(e,t,n,r)=>({x:t,y:n,h:r*1.8})),ln=e(`tree`,function(e,t,n,r,i,a=0,o,s=`#6b5a4c`){let c=i*.1;for(let a of O(9)){let o=(a-4)/4,l=i*(.1+.12*v(o)+t()*.05);sn(e,[[n+o*l*1.35,r+i*.04+t()*.05],[n+o*l*.7,r-i*.015],[n+o*c*.4,r-i*.09]],i*.018,i*.03,s,.022)}sn(e,[[n,r],[n+a*.3*i,r-i*.34],[n+a*.7*i,r-i*.7],[n+a*i,r-i]],c,c*.45,s);for(let[t,o]of[[.68,1],[.76,-1],[.86,1]])sn(e,[[n+a*t*i,r-i*t],[n+a*t*i+o*i*.09,r-i*(t+.07)],[n+a*t*i+o*i*.2,r-i*(t+.12)]],c*.35,c*.12,s,.02);on(e,t,n+a*i,r-i*1.02,i*.72,i*.34,o,26)},(e,t,n,r)=>({x:t,y:n,h:r*1.1})),un=e(`tree`,function(e,t,n,r,i,a=[k.laDark,k.la]){sn(e,[[n,r],[n+i*.06,r-i*.3],[n-i*.03,r-i*.65],[n+i*.04,r-i]],i*.075,i*.025,k.nau,.024);for(let[t,o,s]of[[-.2,.5,.46],[.24,.62,.44],[-.14,.78,.4],[.2,.88,.3],[.03,1,.36]]){let c=n+t*i,l=r-o*i,u=s*i,d=[[c-u/2,l,1],[c-u*.3,l-u*.24],[c,l-u*.34],[c+u*.3,l-u*.24],[c+u/2,l,1],[c,l+u*.06]];I(e,d,a[+(o>.7)],.022),L(e,d,e=>{for(let t of O(15))H(e,[[c+(t-7)*u*.035,l+u*.04],[c+(t-7)*u*.066,l-u*.36]],.012,`#0000006a`)})}},(e,t,n,r)=>({x:t,y:n,h:r})),dn=e(`tree`,function(e,t,n,r,i,a=.12,o=k.la,s=k.laLight,c=.085,l=!1){let u=e=>[n+a*i*e*e,r-i*e];for(let t of O(12)){let n=u(t/12),r=u((t+.94)/12),i=c*(1-t/22);I(e,[[n[0]-i/2,n[1],1],[r[0]-i/2,r[1],1],[r[0]+i/2,r[1],1],[n[0]+i/2,n[1],1]],o,.02),H(e,[[n[0]-i*.75,n[1]],[n[0]+i*.75,n[1]]],.03)}if(!l)for(let n of O(26)){let r=.42+n/26*.6,a=u(y(1,r)),o=n%2?1:-1,c=o*(.5+t()*.7),l=i*(.07+t()*.05),d=[a[0]+g(c)*l*.8,a[1]+v(_(c))*l*.35-l*.2];for(let t of[-.45,0,.45])er(e,d[0],d[1],l,h/2-o*.6+t,s);H(e,[a,d],.014)}return u(1)},(e,t,n,r)=>({x:t,y:n,h:r,soft:2}));function er(e,t,n,r,i,a,o=.012,s=.13){let c=_(i),l=g(i),u=(e,r)=>[t+c*e-l*r,n+l*e+c*r];I(e,[[...u(0,0),1],u(r*.4,-r*s),[...u(r,0),1],u(r*.4,r*s)],a,o)}let tr=e(`tree`,function(e,t,n,r,i,a=.05,o=k.la){let s=[n+a*i,r-i];sn(e,[[n,r],[n+a*.3*i,r-i*.5],s],i*.035,i*.024,`#9a8a6a`,.02);for(let t of O(9)){let n=-h*(.02+t/8*.96),r=i*(.26+.05*g(t*2)),a=O(8,e=>{let t=e/7;return[s[0]+_(n)*r*t,s[1]+g(n)*r*t*.7+r*.55*t*t]});for(let t of O(7)){let i=a[t];for(let a of[-.5,.5])er(e,i[0],i[1],r*.3*(1-t*.07),h/2+a-_(n)*.5,o,.008,.08)}F(e,a,.024)}},(e,t,n,r)=>({x:t,y:n,h:r,soft:1.5})),nr=e(`tree`,function(e,t,n,r,i=k.hong,a=1){for(let[o,s]of[[-1.15,.8],[1.15,.8],[-.8,.95],[.8,.95],[-.4,1.05],[.4,1.05],[0,1.1]]){let c=o*a,l=(e,i)=>[t+(g(c)*e+_(c)*i)*r,n-(_(c)*e-g(c)*i)*r];I(e,[l(0,0),l(.45*s,-.2),[...l(s,0),1],l(.45*s,.2)],v(o)>.6?`#f0b09a`:i,.02)}},(e,t,n)=>({x:e,y:t,h:n,soft:.8})),rr=e(`pad`,function(e,t,n,r,i=k.la){I(e,R(t,n,r,r*.32,0,12),i,.024);for(let i of O(9)){let a=i/9*T;H(e,[[t,n],[t+_(a)*r*.9,n+g(a)*r*.28]],.012,`#00000066`)}},(e,t,n)=>({x:e,y:t,s:n})),ir=e(`tree`,function(e,t,n,r,i,a,o=k.laDark,s=30){for(let c of O(s)){let l=D(n,r,(c+t())/s),u=a*(.55+t()*.6),d=(t()-.5)*.8*a;I(e,[[l-.05,i],[l+d*.3,i-u*.6],[l+d,i-u,1],[l+d*.36+.05,i-u*.55],[l+.06,i]],c%3?o:k.la,.018)}},(e,t,n,r,i)=>({x:(t+n)/2,y:r,h:i,soft:1.6}));function ar(e,t,n,r,i=[k.cham,k.chamLight,k.cream],a={}){let o=0,{x0:s=-.9,x1:c=G,keep:l,lw:u=.022,grow:d=0}=a;for(let a=t;a<n+r;a+=r*.5,o++){let n=r*(1+d*(a-t));for(let t=s-n+(o&1?n:0);t<c+n;t+=n*2)if(!l||l(t,a))for(let[r,o]of[[1,0],[.76,1],[.52,0],[.28,2]])e.beginPath(),e.arc(t,a+n,n*r,h,T),e.closePath(),e.fillStyle=i[o],e.fill(),e.strokeStyle=tn,e.lineWidth=u,e.stroke()}}function or(e,t,n,r,i,a={}){let{n:o=60,col:s=`#ffffff70`,dark:c=`#00000030`,w:l=.03,x0:u=-.9,x1:d=G}=a;e.fillStyle=N(e,0,n,0,r,...i),e.fillRect(u,n,d-u,r-n);for(let i of O(o)){let a=S(t(),1.2),o=D(n+.06,r,a),f=D(.25,1.3,a)*(.5+t()),p=D(u,d,t());F(e,[[p-f,o],[p-f*.3,o+.03*(1+a)],[p+f*.4,o-.02],[p+f,o+.015]],l*(.6+a),i%3?s:c)}}let sr=e(`wave`,function(e,t,n,r,i=1,a=[k.cham,k.chamLight,k.ngocLight,k.cream]){M(e,t,n,r,0,i,e=>{let t=E(r*.02,.012,.04),n=[[-1.1,.5,1],[-.85,.2],[-.5,-.12],[-.12,-.42],[.22,-.55],[.5,-.46],[.62,-.24],[.52,-.1],[.44,-.2],[.28,-.24],[.14,-.1],[.16,.12],[.36,.32],[.9,.5,1]];I(e,n,a[0],t),L(e,n,e=>{for(let t of O(7)){let n=t*.085;F(e,[[-1.05+n*1.6,.56],[-.62+n*1.2,.16+n*.2],[-.2+n*.8,-.28+n*.5],[.2+n*.25,-.42+n*.42],[.5-n*.1,-.33+n*.2]],.055*r*(1-t*.08),a[1+t%2],{taper:!1})}}),F(e,n,t,tn,{close:!0});for(let[n,r,i]of[[.62,-.2,.09],[.68,-.33,.1],[.6,-.46,.11],[.45,-.55,.11],[.27,-.61,.1],[.1,-.56,.085],[-.05,-.47,.07],[.53,-.09,.07],[.72,-.12,.05],[.8,-.26,.045],[.74,-.47,.05]])z(e,n,r,i,a[3],t*.9),ae(e,n,r,i*.7,2.4,1,t*.6,a[0]);for(let[n,r,i]of[[.86,-.06,.022],[.93,-.2,.018],[.88,-.4,.024],[.62,-.68,.02],[.4,-.74,.024]])z(e,n,r,i,a[3],t*.6)})},(e,t,n,r=1)=>({x:e,y:t,s:n,dir:r})),Q=e(`swell`,function(e,t,n,r,i,a,o,s={}){for(let c of O(i)){let l=i>1?c/(i-1):0,u=D(n,r,l),d=a*D(.62,1,l)*(s.k??1);e.part?.(`row`,8,u),s.base!==!1&&(e.fillStyle=o[0],e.fillRect(-.9,u+d*.36,(s.x1??16.9)- -.9,9.6));for(let n=-.9-d+c%2*d*.8+t()*.3;n<G+d;n+=d*1.55)(!s.keep||s.keep(n,u))&&sr(e,n,u+(t()-.5)*d*.16,d*(.9+t()*.2),s.dir??1,o)}},(e,t,n,r,i)=>({x:8,y:t,s:i,rows:r}));function cr(e,t,n,r,i,a=k.son,o=.35,s=.03){let c=r/2,l=c*.7,u=[[t-c,n-i*o,1],[t-c*.84,n-i*.04],[t-c*.62,n,1],[t+c*.62,n,1],[t+c*.84,n-i*.04],[t+c,n-i*o,1],[t+l*1.03,n-i*.52],[t+l,n-i,1],[t-l,n-i,1],[t-l*1.03,n-i*.52]];I(e,u,a,s);let d=b(6,C(r/.13));L(e,u,e=>{for(let r of O(d+1)){let a=r/d;H(e,[[D(t-l,t+l,a),n-i],[D(t-c*.86,t+c*.86,a),n]],s*.5,`#00000088`)}for(let r of[.3,.55,.78])H(e,[[t-c,n-i*r*.9],[t+c,n-i*r*.9]],s*.4,`#00000055`)}),F(e,[[t-l-.03,n-i],[t+l+.03,n-i]],s*2.4,tn,{taper:!1}),F(e,[[t-c,n-i*o],[t-c*.84,n-i*.02],[t-c*.6,n+.01],[t+c*.6,n+.01],[t+c*.84,n-i*.02],[t+c,n-i*o]],s*1.6)}function lr(e,t,n,r,i,a,o={}){let{wall:s=k.hoe,wood:c=k.nau,lit:l=!1,tile:u=`#8a4a30`}=o,d=a>i*.85,f=d?a*.46:a,p=l?`#ffe08a`:k.nauDark;V(e,n,r-a,i,a,N(e,0,r-a,0,r,s,s,l?`#c9791c`:`#d08f2c`),.03);let m=b(2,Math.round(i/.5)),h=i/m;for(let t of O(m)){let i=n+(t+.5)*h;V(e,i-h*.34,r-f*.78,h*.68,f*.78,p,.026);for(let t of[-1,1])V(e,i+t*h*.34-(t>0?h*.13:0),r-f*.78,h*.13,f*.78,c,.018);if(l||H(e,[[i,r-f*.78],[i,r]],.014),d){V(e,i-h*.27,r-a*.86,h*.54,f*.52,p,.022);for(let t of[-1,1])V(e,i+t*h*.27-(t<0?h*.16:0),r-a*.86,h*.16,f*.52,c,.014)}}d&&cr(e,n+i/2,r-f*.98,i*1.1,a*.09,u,.1,.024),cr(e,n+i/2,r-a*.96,i*1.16,a*(d?.2:.42),u,.12,.028)}function ur(e,t,n,r,i,a={}){let o=a.stilts?.28:0;for(let t of o?[-.42,-.14,.14,.42]:[])V(e,n+t*i-.025*i,r-o*i,.05*i,o*i,k.nau,.02);V(e,n-.48*i,r-(o+.36)*i,.96*i,.38*i,a.wall??`#b98548`,.03);for(let t of O(12))H(e,[[n+(t/12-.47)*i,r-(o+.35)*i],[n+(t/12-.47)*i,r-o*i]],.013,`#00000077`);V(e,n-.1*i,r-(o+.32)*i,.22*i,.33*i,a.lit?`#ffd873`:k.nauDark,.024),V(e,n+.24*i,r-(o+.28)*i,.14*i,.13*i,a.lit?`#ffd873`:k.nauDark,.02);let s=[[n-.72*i,r-(o+.26)*i,1],[n-.4*i,r-(o+.62)*i],[n-.24*i,r-(o+.8)*i,1],[n+.24*i,r-(o+.8)*i,1],[n+.42*i,r-(o+.62)*i],[n+.72*i,r-(o+.26)*i,1],[n,r-(o+.3)*i]];if(I(e,s,a.roof??k.dat,.034),L(e,s,e=>{for(let t of O(34)){let a=t/33-.5;H(e,[[n+a*.5*i,r-(o+.82)*i],[n+a*1.5*i,r-(o+.24)*i]],.013,t%3?`#00000050`:`#ffe2a055`)}}),o)for(let t of O(5))B(e,n+.1*i,r-o*(t+.5)/5*i,n+.22*i,r-o*(t+.5)/5*i,.02)}let dr=(e,t,n,r,i,a,o=.022)=>I(e,[[t-r/2,n,1],[t-r/2,n-i*.62],[t-r*.3,n-i*.92],[t,n-i],[t+r*.3,n-i*.92],[t+r/2,n-i*.62],[t+r/2,n,1]],a,o);function ei(e,t,n,r,i={}){let{wall:a=`#d98a68`,side:o=`#b9664a`,eave:s=`#7c3a2c`,lit:c=k.nauDark}=i,l=n;for(let[n,i]of[[.42,.026],[.35,.026]])V(e,t-n*r/2,l-i*r,n*r,i*r,`#b59a80`,.026),l-=i*r;for(let n of O(7)){let i=r*D(.235,.12,n/6),u=r*D(.1,.074,n/6);I(e,[[t-i/2,l,1],[t-i*.485,l-u,1],[t+i*.485,l-u,1],[t+i/2,l,1]],N(e,t-i/2,0,t+i/2,0,o,a,a,o),.026);for(let n of[-.24,.24])H(e,[[t+n*i,l],[t+n*i,l-u]],.016,`#00000088`);dr(e,t,l,i*.2,u*.74,c);for(let n of[-.37,.37])z(e,t+n*i,l-u*.5,i*.045,s,.014);l-=u,I(e,[[t-i*.64,l-u*.1,1],[t-i*.5,l+u*.02],[t+i*.5,l+u*.02],[t+i*.64,l-u*.1,1],[t+i*.46,l-u*.24],[t-i*.46,l-u*.24]],s,.026),H(e,[[t-i*.52,l-u*.07],[t+i*.52,l-u*.07]],.02,k.hoeLight),l-=u*.22}I(e,[[t-r*.055,l,1],[t-r*.02,l-r*.035],[t+r*.02,l-r*.035],[t+r*.055,l,1]],s,.026),I(e,R(t,l-r*.052,r*.02,r*.022),k.hoe,.022),I(e,R(t,l-r*.084,r*.012,r*.016),k.hoe,.02),B(e,t,l-r*.095,t,l-r*.13,.03,k.hoe)}function ti(e,t,n,r,i={}){let{stone:a=`#cfa27a`,wall:o=`#c4543a`,wood:s=k.nau,lit:c=`#ffe08a`,tile:l=`#7d4632`}=i,u=n-r*.3,d=[[t-r*1.08,n,1],[t-r*1.06,u+r*.06],[t-r*.5,u-r*.02],[t,u-r*.05],[t+r*.5,u-r*.02],[t+r*1.06,u+r*.06],[t+r*1.08,n,1]];I(e,d,a,.036),L(e,d,e=>{for(let n of O(6))for(let i of O(22))H(e,[[t-r*1.1+i*r*.1+n%2*r*.05,u+n*r*.055],[t-r*1.1+i*r*.1+n%2*r*.05,u+(n+1)*r*.055]],.01,`#00000055`);for(let n of O(6))H(e,[[t-r*1.1,u+n*r*.055],[t+r*1.1,u+n*r*.055]],.01,`#00000055`)});for(let a of[-.68,0,.68])dr(e,t+a*r,n+.01,r*.4,r*.24,i.under??k.chamDark,.03);V(e,t-r*.92,u-r*.38,r*1.84,r*.38,o,.034);for(let n of O(9)){let i=t+(n-4)*r*.2;V(e,i-r*.075,u-r*.33,r*.15,r*.2,c,.022);for(let t of[-.025,.025])H(e,[[i+t*r,u-r*.33],[i+t*r,u-r*.13]],.014);V(e,i+r*.085,u-r*.38,r*.03,r*.38,s,.016)}V(e,t-r*.94,u-r*.13,r*1.88,r*.035,s,.02),cr(e,t,u-r*.35,r*2.25,r*.27,l,.3,.034),V(e,t-r*.27,u-r*.78,r*.54,r*.2,o,.028),V(e,t-r*.1,u-r*.75,r*.2,r*.15,c,.02),cr(e,t,u-r*.75,r*.86,r*.22,l,.36,.03)}function ni(e,t,n,r,i,a={}){let{wall:o=k.son,tile:s=k.hoe,lit:c=k.nauDark,two:l=!0}=a;V(e,t-r*.52,n-i*.08,r*1.04,i*.08,`#c8b08a`,.028),V(e,t-r*.42,n-i*.46,r*.84,i*.38,o,.03);for(let a of O(5)){let o=t+(a-2)*r*.165;V(e,o-r*.055,n-i*.4,r*.11,i*.32,c,.02)}for(let a of O(6))V(e,t+(a-2.5)*r*.165-r*.014,n-i*.46,r*.028,i*.38,k.sonDark,.016);cr(e,t,n-i*.44,r*1.2,i*.22,s,.4,.032),l&&(V(e,t-r*.26,n-i*.76,r*.52,i*.12,o,.024),cr(e,t,n-i*.75,r*.78,i*.22,s,.42,.03))}let $=e(`boat`,function(e,t,n,r,i,a=1,o=`sampan`,s={}){M(e,n,r,i,s.turn??0,a,e=>{let t=E(i*.03,.012,.04),n=(n,r,i)=>{I(e,n,r,t),L(e,n,e=>{for(let n of O(4))F(e,[[-1.3,-.2+n*.09],[0,-.02+n*.09],[1.3,-.24+n*.09]],t*.6,i??`#00000077`,{taper:!1})})},r=(n,r,i,a,o=.1)=>{B(e,n,0,n+.03,-i*1.08,.05);let c=[[n-r*.35,-.16,1],[n-r*.62,-i*.5],[n-r*.1+o,-i,1],[n+r*.55,-i*.78],[n+r*.62,-.2,1]];I(e,c,a,t),L(e,c,e=>{for(let a of O(7))H(e,[[n-r,-.12-i*.12*a],[n+r,-.2-i*.17*a]],t*.8,`#00000088`);s.mark&&z(e,n,-i*.5,i*.13,s.mark,t*.7)})};if(o===`sampan`&&(n([[-1,-.24,1],[-.5,-.05],[.4,-.05],[1,-.26,1],[.7,.05],[.3,.12],[-.3,.12],[-.72,.05]],s.hull??k.nau),s.roof!==!1)){let n=[[-.42,-.06,1],[-.4,-.3],[-.05,-.42],[.28,-.3],[.3,-.06,1]];I(e,n,`#c79a55`,t),L(e,n,e=>{for(let n of O(9))H(e,[[-.45+n*.1,0],[-.4+n*.09,-.45]],t*.5)})}if(o===`war`){let i=s.sails??[k.nauDark,k.sonDark];r(-.45,.5,1.05,i[1]),r(.42,.46,.98,i[1]),r(0,.78,1.5,i[0]);for(let n of[.02,.45,-.44])I(e,[[n,-1.62+v(n)],[n-.26,-1.56+v(n),1],[n,-1.48+v(n)]],k.son,t*.7);n([[-1.05,-.5,1],[-.86,-.2],[-.5,-.12],[.6,-.12],[.9,-.24],[1.2,-.52,1],[.95,.02],[.6,.16],[-.6,.16],[-.92,0]],s.hull??`#4b2b1d`);for(let n of O(8))z(e,-.62+n*.18,-.1,.065,n%2?k.son:k.hoe,t*.8)}if(o===`junk`&&(r(-.42,.52,.95,s.sails?.[1]??k.son),r(.12,.8,1.4,s.sails?.[0]??k.hoe),n([[-1,-.42,1],[-.8,-.12],[.6,-.1],[1.12,-.4,1],[.9,.04],[.5,.15],[-.6,.15],[-.9,.02]],s.hull??k.nau),z(e,.86,-.14,.07,k.cream,t*.8),z(e,.875,-.14,.03,tn)),o===`king`){I(e,[[-1,-.3],[-1.3,-.62],[-1.62,-.7,1],[-1.38,-.42],[-1.55,-.3,1],[-1.2,-.14]],k.son,t),n([[-1.2,-.38],[-.8,-.1],[.6,-.1],[1,-.22],[1.24,-.42],[1.24,-.2],[.95,.06],[.5,.15],[-.6,.15],[-1,.03]],k.son,`#ffd27a88`);for(let n of O(9))I(e,R(-.75+n*.19,0,.07,.05),k.hoe,t*.7);for(let n of[-.55,-.18,.18,.5])V(e,n-.02,-.62,.04,.54,k.hoe,t*.6);s.inside&&s.inside(e),cr(e,-.02,-.6,1.5,.26,k.hoe,.5,.03),cr(e,-.02,-.84,.86,.2,k.hoe,.5,.028);for(let n of[-.62,.58])B(e,n,-.62,n,-.42,.02),I(e,R(n,-.36,.05,.07),k.son,t*.6)}})},(e,t,n,r,i=1,a,o={})=>({x:t,y:n,s:r,dir:i,move:o.move})),ri=e(`lantern`,function(e,t,n,r,i=k.son,a={}){let o=a.slim?.5:.78;a.glow!==0&&(e.part?.(`glow`,t,n,.12),P(e,t,n,r*(a.glow??3),a.light??`#ffb84d`,.7)),e.part?.(`all`,t,n,1),B(e,t,n-r*1.25,t,n-r*.85,.02),I(e,R(t,n,r*o,r*.72,0,16),N(e,t,n-r,t,n+r,i,a.hot??`#ff9a3c`,i),E(r*.09,.012,.035));for(let i of[-.55,0,.55])F(e,[[t+i*r*.3,n-r*.7],[t+i*r*o*1.05,n],[t+i*r*.3,n+r*.7]],E(r*.05,.008,.02),`#5a1a0c99`);for(let i of[-.78,.7])V(e,t-r*.24,n+i*r,r*.48,r*.1,k.hoe,.014);for(let i of[-.1,0,.1])H(e,[[t+i*r,n+r*.8],[t+i*r*1.6,n+r*1.35]],.016,k.hoe)},(e,t,n)=>({x:e,y:t,s:n})),ii=e(`sword`,function(e,t,n,r,i,a=`all`,o=!0){if(o){let a=_(i)*r*.5,o=g(i)*r*.5;e.part?.(`glow`,t+a,n+o,.12),P(e,t+a,n+o,r*.9,`#fff0b0`,.75)}e.part?.(`all`,t,n,1),M(e,t,n,r,i,1,e=>{let t=E(r*.025,.012,.035);if(a!==`hilt`&&(I(e,[[.02,-.04,1],[.84,-.045],[1,-.005,1],[.84,.04],[.02,.04,1]],N(e,0,-.05,0,.05,`#ffffff`,`#cfdde2`,`#9fb6c0`),t),F(e,[[.06,0],[.5,-.004],[.9,-.004]],t*.6,`#6d8791`)),a!==`blade`){I(e,[[.04,-.13],[.07,0],[.04,.13],[-.02,.1],[-.02,-.1]],k.hoe,t),I(e,[[-.02,-.035,1],[-.24,-.04,1],[-.24,.04,1],[-.02,.035,1]],k.ngoc,t);for(let n of O(4))H(e,[[-.06-n*.045,-.035],[-.08-n*.045,.035]],t*.9,k.hoe);z(e,-.27,0,.05,k.son,t),z(e,.02,0,.026,k.son,t*.7)}})},(e,t,n,r)=>({x:e,y:t,s:n,turn:r})),ai=e(`tree`,function(e,t,n,r,i,a={}){let o=e=>[n+(a.lean??.02)*i*e+.05*i*S(b(0,e-.8)*5,2),r-i*e+.02*i*S(b(0,e-.8)*5,2)];F(e,O(20,e=>o(e/19)),a.w??.1,k.nau,{taper:!1,raw:!0});for(let n of O(16)){let r=o(.86+n/16*.14);er(e,r[0],r[1],i*.075,.4+(n%2?0:2.2)+t()*.5,n%3?k.la:k.laLight,.012,.14)}for(let[t,n,r,a]of[[.82,.3,1,k.son],[.72,.24,-1,k.son],[.64,.16,1,k.hoe]]){let s=o(t),c=n*i*r,l=.035*i;I(e,[[s[0],s[1]-l],[s[0]+c*.35,s[1]-l*1.9],[s[0]+c*.7,s[1]-l*.2],[s[0]+c,s[1]-l*1.4,1],[s[0]+c*.96,s[1]+l*.9,1],[s[0]+c*.66,s[1]+l*1.8],[s[0]+c*.32,s[1]+l*.2],[s[0],s[1]+l]],a,.026)}},(e,t,n,r,i={})=>({x:t,y:n,h:r,soft:.7,move:i.move})),oi=e(`drum`,function(e,t,n,r,i=[k.hoe,k.nauDark],a){let[o,s]=i;z(e,t,n,r,o,.03,s);for(let i of[.97,.86,.8,.56,.5,.31,.27])e.beginPath(),e.arc(t,n,r*i,0,T),e.strokeStyle=s,e.lineWidth=.02,e.stroke();j(e,O(28,e=>{let i=e/28*T-h/2,a=e%2?.07:.24;return[t+_(i)*r*a,n+g(i)*r*a,1]})),e.fillStyle=s,e.fill(),z(e,t,n,r*.055,o);for(let i of O(56)){let a=i/56*T;H(e,[[t+_(a)*r*.86,n+g(a)*r*.86],[t+_(a+.056)*r*.97,n+g(a+.056)*r*.97]],.016,s)}for(let i of O(40)){let a=i/40*T;z(e,t+_(a)*r*.53,n+g(a)*r*.53,r*.013,s)}for(let i of O(24)){let a=i/24*T;e.beginPath(),e.arc(t+_(a)*r*.405,n+g(a)*r*.405,r*.04,0,T),e.strokeStyle=s,e.lineWidth=.014,e.stroke(),z(e,t+_(a)*r*.405,n+g(a)*r*.405,r*.014,s)}if(a)for(let i of O(10)){let o=i/10*T;a(e,t+_(o)*r*.68,n+g(o)*r*.68,r*.24,o+h/2)}},(e,t,n)=>({x:e,y:t,s:n})),si=e(`banner`,function(e,t,n,r,i,a=1,o){B(e,t,n,t,n-r,.045,k.nau),e.part?.(`flag`,t,n-r*.78);let s=r*.4,c=n-r*.98,l=(e,n)=>[t+a*s*e,c+s*n+s*.07*g(e*4.2+t)],u=[l(0,0),l(0,1)].map(e=>[...e,1]),d=[];for(let e of O(7))d.push([...l((e+.5)/7,-.1),1],[...l((e+1)/7,0),1]);for(let e of O(7))d.push([...l(1.1,(e+.5)/7),1],[...l(1,(e+1)/7),1]);for(let e of O(7))d.push([...l(1-(e+.5)/7,1.1),1],[...l(1-(e+1)/7,1),1]);I(e,[u[0],...d],i,.022);let f=[k.hoe,k.la,k.cream,k.son,k.cham].filter(e=>e!==i);[.14,.27,.38].forEach((t,n)=>I(e,[[...l(t,t),1],l(.5,t),[...l(1-t,t),1],[...l(1-t,1-t),1],l(.5,1-t),[...l(t,1-t),1]],n===0&&o?o:f[n],.014))},(e,t,n,r,i=1)=>({x:e,y:t,h:n,dir:i})),ci=e(`rays`,(e,t,n,r,i,a,o=.04,s=`#fff6cc`)=>{for(let c of O(a)){let l=c/a*T,u=c%2?i:D(r,i,.6);H(e,[[t+_(l)*r,n+g(l)*r],[t+_(l)*u,n+g(l)*u]],o,s)}},(e,t,n,r)=>({x:e,y:t,s:r,res:.5})),li=e(`rings`,(e,t,n,r,i,a,o=.05,s=.24)=>{for(let c of O(r)){let r=i*(.45+c*.32);for(let[i,l]of[[.15,1.35],[1.75,2.95],[3.3,4.5],[4.9,6.1]])F(e,O(12,e=>{let a=D(i,l,e/11)+c*.35;return[t+_(a)*r,n+g(a)*r*s]}),o,a)}},(e,t,n,r)=>({x:e,y:t,s:r})),ui=e(`splash`,(e,t,n,r,i,a=k.cream,o=16)=>{for(let s of O(o)){let c=-h*(.08+.84*(s/(o-1))),l=i*(.55+t()*.6),u=[n+_(c)*l,r+g(c)*l*1.15];F(e,[[n+_(c)*i*.16,r],[n+_(c)*l*.62,r+g(c)*l*.95],u],.05*i,a),z(e,u[0]+_(c)*.08*i,u[1]+.05*i,(.03+t()*.05)*i,a,.014)}},(e,t,n,r)=>({x:t,y:n,s:r})),di=e(`pearl`,(e,t,n,r,i=`#fdf6e0`,a=`#ffeab0`)=>{e.part?.(`glow`,t,n,.12),P(e,t,n,r*3.4,a,.9),e.part?.(`all`,t,n,1),z(e,t,n,r,N(e,t-r,n-r,t+r,n+r,`#ffffff`,i,`#c9b98f`),.024),z(e,t-r*.35,n-r*.35,r*.24,`#ffffff`)},(e,t,n)=>({x:e,y:t,s:n})),ea=(e,t=1)=>(t,n)=>{for(let[r,i]of[[0,1],[.07,.8]])I(t,[[-.02,-.66],[-.18*i,-.84+r],[-.4*i,-.7+r],[-.52*i,-.86+r],[-.74*i,-.7+r*2,1],[-.52*i,-.79+r],[-.4*i,-.62+r],[-.18*i,-.76+r],[0,-.6]],e,n*.7)},ta=(e=.62)=>(t,n,r)=>{let[i,a]=[n.near,n.far],o=[a[0]-i[0],a[1]-i[1]],s=Math.hypot(...o)||1,c=[o[0]/s,o[1]/s],l=[i[0]-c[0]*.12,i[1]-c[1]*.12],u=[l[0]+c[0]*e,l[1]+c[1]*e];H(t,[l,u],r*2.2,k.nauDark),H(t,[l,u],r*1.2,k.dat),I(t,[[u[0]-.02,u[1]-.02,1],[u[0]+.05,u[1]+0,1],[u[0]+.06,u[1]+.13,1],[u[0]-.05,u[1]+.12,1]],`#7f8b92`,r*.8)},na=(e,t,n)=>{let r=t.far,i=r[0]-.02,a=r[1]-.02;for(let t of O(5))for(let[r,o]of[[2.6,k.ink],[1.5,t%2?k.hoe:k.hoeLight]])F(e,[[i+t*.014,a+.04],[i+.09+t*.03,a-.18-t*.02],[i+.28+t*.03,a-.34-t*.042],[i+.52-t*.03,a-.38-t*.055]],n*(e.k??1)*r*.62,o,{taper:!1});I(e,[[i-.1,a+.02],[i,a-.045],[i+.13,a-.02],[i+.13,a+.06],[i,a+.085]],k.nau,n),H(e,[[i-.09,a+.03],[i-.2,a-.03]],n*2.4,k.nauDark),H(e,[[i+.02,a-.04],[i+.03,a+.08]],n*1.2,k.son)};function ra(e,t,n,r,i=[k.son,k.hoe],a=0){M(e,t,n,r,a,1,e=>{let t=E(r*.024,.01,.032);B(e,0,-.3,0,.62,.05,k.nauDark);let n=e=>-_(e/8*h)*.62;for(let r of O(8))I(e,[[0,-.42,1],[D(0,n(r),.62),-.3+v(n(r))*.1],[n(r),0,1],[(n(r)+n(r+1))/2,-.045],[n(r+1),0,1],[D(0,n(r+1),.62),-.3+v(n(r+1))*.1]],i[r%i.length],t);z(e,0,-.45,.03,k.hoe,t)})}let ia=(e,t,n,r,i=k.hong,a=0)=>{for(let o of O(5)){let s=a+o/5*T;I(e,R(t+_(s)*r*.55,n+g(s)*r*.55,r*.5,r*.36,s,8),i,.014)}z(e,t,n,r*.24,k.hoeLight,.012);for(let i of O(5)){let o=a+(i+.5)/5*T;H(e,[[t,n],[t+_(o)*r*.45,n+g(o)*r*.45]],.01,k.sonDark)}},aa=e(`branch`,function(e,t,n,r,i=k.hong,a=26,o=k.nauDark,s=.2){F(e,n,r,o);for(let c of O(a)){let l=(.12+c/a*.88)*(n.length-1),u=y(n.length-2,Math.floor(l)),d=[D(n[u][0],n[u+1][0],l-u),D(n[u][1],n[u+1][1],l-u)],f=t()*T,p=.2+t()*.55,m=[d[0]+_(f)*p,d[1]+g(f)*p];F(e,[d,[(d[0]+m[0])/2+.05,(d[1]+m[1])/2-.05],m],r*.3,o),c%4==3?z(e,m[0],m[1],s*.4,i,.014):ia(e,m[0],m[1],s*(.75+t()*.45),c%3?i:`#f7cdbb`,f)}},(e,t)=>({x:t[0][0],y:t[0][1],tip:t.at(-1)})),oa=e(`candle`,function(e,t,n,r,i=k.hong){e.part?.(`glow`,t,n,.12),P(e,t,n-r*.4,r*4,`#ffb64a`,.8),e.part?.(`all`,t,n,1),F(e,[[t-r*.8,n+r*.5],[t,n+r*.62],[t+r*.8,n+r*.5]],.03,`#ffd58a99`);for(let[a,o]of[[-1.15,1],[1.15,1],[-.65,1],[.65,1],[0,.9]]){let s=(e,i)=>[t+(g(a)*e+_(a)*i)*r,n+r*.3-(_(a)*e-g(a)*i)*r];I(e,[s(0,0),s(.5*o,-.24),[...s(o,0),1],s(.5*o,.24)],v(a)>1?`#c85a48`:i,.016)}I(e,[[t-r*.1,n-r*.55],[t,n-r*1.05,1],[t+r*.1,n-r*.55],[t,n-r*.42]],`#fff2b8`,0)},(e,t,n)=>({x:e,y:t,s:n}));function sa(e,t,n,r,a,o={}){let{x0:s=-.9,x1:c=G,bank:l=`#5d6b2c`,seed:u=3,lw:d=.026,lit:f=`#fff6d080`,wave:p=.9,rice:m=null}=o;for(let o of O(n)){let n=O(74,e=>{let n=D(s,c,e/73);return[n,t(n)+r*o*(1+o*.075)+i(n*.55,o*.42,u)*r*p]}),h=r*(.24+o*.018),g=n.map(([e,t])=>[e,t+h]);j(e,[...n,[c,9.6],[s,9.6]]),e.fillStyle=l,e.fill(),F(e,n,d,k.ink,{raw:!0,taper:!1});for(let t of O(73))t%2&&H(e,[n[t],[n[t][0]+.02,n[t][1]+h*.8]],d*.5,`#00000055`);if(j(e,[...g,[c,9.6],[s,9.6]]),e.fillStyle=a(o),e.fill(),F(e,g,d*.8,k.ink,{raw:!0,taper:!1}),F(e,g.map(([e,t])=>[e,t+r*.13]).filter((e,t)=>(t+o*5)%17>4),d*1.2,f,{raw:!0}),m)for(let t of O(150)){let n=t/150*73,i=Math.floor(n),a=g[i],o=a[0]+(n-i)*.24,s=a[1]+r*.34;for(let t of[-.05,0,.05])H(e,[[o,s],[o+t,s-r*.3]],d*.7,m)}}}let ca=e(`bell`,function(e,t,n,r){let i=E(r*.02,.014,.045);M(e,t,n,r,0,1,e=>{I(e,[[-.12,-.02],[-.14,-.16],[0,-.22],[.14,-.16],[.12,-.02],[.07,-.05],[0,-.14],[-.07,-.05]],`#6b7d5a`,i);let t=[[-.2,.02],[0,-.05],[.2,.02],[.29,.2],[.32,.6],[.37,.92,1],[0,1],[-.37,.92,1],[-.32,.6],[-.29,.2]];I(e,t,N(e,-.35,0,.35,0,`#4f6248`,`#9aa878`,`#6d7f58`,`#3d4f3a`),i),L(e,t,e=>{for(let t of[.12,.16,.48,.52,.82,.86])F(e,[[-.4,t],[0,t+.07],[.4,t]],i*.7*r,k.ink,{taper:!1});for(let t of[-.2,-.17,.17,.2])H(e,[[t,.1],[t*1.15,.9]],i*.7)}),z(e,0,.7,.06,k.hoe,i);for(let t of O(8))z(e,_(t/8*T)*.09,.7+g(t/8*T)*.085,.012,k.hoe)})},(e,t,n)=>({x:e,y:t,s:n})),la=e(`torch`,(e,t,n,r)=>{B(e,t,n,t,n-r,.07,k.nauDark),e.part?.(`glow`,t,n-r,.12),P(e,t,n-r-.2,1.7,`#ffb347`,.9),e.part?.(`flame`,t,n-r,1),I(e,[[t-.13,n-r],[t-.17,n-r-.25],[t-.02,n-r-.62,1],[t+.04,n-r-.38],[t+.14,n-r-.48,1],[t+.13,n-r]],`#f0912c`,.024),I(e,[[t-.06,n-r],[t-.07,n-r-.16],[t,n-r-.33,1],[t+.06,n-r-.14],[t+.05,n-r]],`#fff0a8`,0)},(e,t,n)=>({x:e,y:t,h:n})),ua=(e,t,n,r,i,a,o,s,c=.028)=>{for(let l=n;l<r;l+=a*.95)s(e,l,i+(t()-.5)*a*.6,a*(.8+t()*.4),o[Math.floor(t()*o.length)],c)},da={kind:`robe`,a:k.cham,b:k.hoe,hat:`crown`,beard:1,pattern:k.chamLight},eo={kind:`robe`,a:`#f0c0a8`,b:k.son,hair:`bun`,pattern:`#fbe6d6`,hat:`band`,hatColor:k.hoe},to=[k.son,k.hoe,k.la,k.cham,k.hong],no=[k.cham,k.chamLight,k.ngocLight,k.cream],ro=[k.cream,`#f0c896`,k.son],io=(e,t,n,r,i,a={})=>W(e,t,n,r,{kind:`yem`,a:to[i%5],c:to[(i+2)%5],hair:`kid`,head:1.55,arms:[[20+i%3*40,40+i%4*35],[60+i%2*70,90+i%3*30]],mood:i%3?void 0:`shut`,...a}),ao=(e,t,n,r=.5)=>({pass:{by:[[-e*r,-t*r+.3],[-e*r*.4,-.2-t*r*.4],[0,0],[e*(1-r)*.5,t*(1-r)*.5+.2],[e*(1-r),t*(1-r)]],from:r,for:n,fade:.08}});var r=[(e,t,n,r,i)=>{K(e,`#e06a3a`,`#f3a95c`,`#f9dc9e`,`#f7ecd0`),q(e,8,3.1,1.25,`#fbe9b0`,26,`#ffe9a8`),J(e,3,1.2,.95,1,ro),J(e,13.6,1,1,-1,ro),J(e,11.2,2.5,.5,1,ro);for(let[t,n,r,i]of[[6.1,1.2,1,-.2],[7.6,.7,.8,-.1],[9.2,1.1,.9,-.25]])ut(u(e,ao(11,-.8,30)),t,n,r,i,1,k.cream);for(let[e,n,r]of[[10.2,1.9,2.6],[12,2.2,4.2],[14,2.4,5],[16.1,2.2,4.4]])X(t,i,e,6.6,n,r,[`#9fb09a`,`#5f7a70`,`#6f9450`]);ar(t,4.9,9.4,.5,[`#3b7592`,`#8fbcc0`,`#f7ecd0`],{x1:9.6,keep:(e,t)=>e<8.6+.5*g(t*3)-(t-5)*.1,lw:.018}),an(t,6,.8,`#fdf0d2`,`aa`,8),J(t,11,5.3,.8,1,ro),J(t,15,4.3,.7,-1,ro),at(n,[[6,3.5],[5,2.75],[3.5,3],[2.6,4.2],[1.9,5.5],[.3,5.7],[-1,4.6]],.42,{side:-1,legs:[.3,.66],body:k.ngoc,move:{in:{x:-2.6,y:2.6,turn:.25,water:6.5,for:4.2,at:.1},wave:1.25}}),Q(n,i,6.1,6.7,2,1.35,no,{keep:e=>e<8.2}),W(n,4.5,6.35,2.75,{...da,arms:[[40,70],[74,98]],behind:ea(k.chamLight),move:{air:!0,in:{x:-2.2,y:2.4,water:6.5,for:4.4,at:.3},hop:[.03,2.6],sway:[.045,3],arms:[.06,.1,3],lift:{near:-.5,far:-.9,at:3,for:1.8}}}),I(n,[[9,9.6,1],[9.2,7.4],[9.9,6.5],[11.2,6.25],[13.2,6.1],[15.2,5.6],[17,5.3,1],[17,9.6,1]],N(n,0,5.4,0,9.4,`#86a052`,`#43663f`),.045);for(let e of O(24))Z(n,9.8+e*.32,7.2-e*.03+i()*.9,.24,e%2?k.la:k.laDark,.02);W(n,11.35,6.4,2.7,{...eo,dir:-1,arms:[[36,62],[70,100]],behind:ea(`#f7d9c8`),move:{in:{x:3,y:-.75,for:4.4,at:.3},sway:[.045,3],arms:[.06,.1,3],lift:{near:-.5,far:-.9,at:3,for:1.8}}}),un(n,i,14.3,5.9,3.4),ut(u(n,{go:{path:[[0,0],[-.7,-.35],[-1.2,.05],[-.5,.3]],for:9},in:{x:4.5,y:-2,for:4}}),13,4.4,1.1,.05,-1,k.cream),Q(r,i,8.7,9.3,2,2.1,no,{keep:e=>e<6.6});for(let e of O(12))Z(r,10.4+e*.6,9+.3*g(e*2),.72,e%2?`#244a34`:`#3a6a3c`,.032);nr(r,9.6,8.6,.5)},(e,t,n,r,i)=>{K(e,`#8a2a1c`,`#c9512c`,`#efa04e`,`#f8d894`),P(e,8,4.2,7.5,`#ffe6a0`,.95),ci(e,8,4.4,3.2,9,44,.05,`#ffe9b055`);for(let[t,n,r,i]of[[2.2,1.2,1.1,1],[13.8,1,1.15,-1],[8,.6,.8,1]])J(e,t,n,r,i,[`#f7cf8e`,`#e0884a`,k.sonDark]);for(let e of[0,1])for(let[n,r,a]of[[.2,2.2,5.6],[2,1.8,4],[3.4,1.4,2.7]])X(t,i,e?16-n:n,7,r,a,[`#c98a5a`,`#8a4a34`,`#8a9a4a`]);Y(t,e=>6.4+.18*g(e*.9),N(t,0,6.2,0,8,`#a5733a`,`#6a4528`),{rows:3,gap:.3}),an(t,6.1,.5,`#ffe2a0`,`99`),P(n,8,5,3.6,`#fff0b8`,.8);for(let[e,t]of[[-1.35,3],[1.35,3],[-1,2.7],[1,2.7],[-.55,2.6],[.55,2.6]]){let r=(t,n)=>[8+g(e)*t+_(e)*n,6.7-(_(e)*t-g(e)*n)*.85];l(n,{in:{turn:-e*.85,at:.2,for:2.6},sway:[.02,3.4]},n=>{I(n,[r(0,-.5),r(t*.6,-.62),[...r(t,.1),1],r(t*.6,.62),r(0,.5)],v(e)>1.2?`#c4412a`:v(e)>.8?`#d95a36`:`#e77a4c`,.04);for(let e of[-.3,0,.3])F(n,[r(t*.15,e),r(t*.6,e*1.1),r(t*.88,e*.3)],.024,`#ffd99a`)},{x:8,y:6.7})}let a=[];for(let e of O(6))for(let t of O(10-e))a.push([8+(t-(9-e)/2)*.43+(i()-.5)*.08,6.45-e*.32+(i()-.5)*.06]);a.forEach(([e,t],r)=>l(n,{sway:[.13,.9+r*7%5*.13],hop:[.035,.9],in:{y:.5,size:.3,at:.6+r%11*.06,for:1.2}},n=>I(n,R(e,t,.2,.26,(e-8)*.14),N(n,e-.2,t-.2,e+.2,t+.25,`#fffdf2`,`#f7e6c2`,`#e2b98a`),.024),{x:e,y:t+.26,s:1}));for(let[e,t,r]of[[0,6.6,5.6],[1,8,4.75],[2,9.4,5.55],[3,7.3,5.05],[4,8.75,5.05]])io(n,t,r+.34,1.15,e,{arms:[[130,160],[130,160]],mood:e%2?`wide`:`shut`,move:{in:{y:.6,size:.25,fade:0,at:1.8+e*.45,for:.9,arc:.3},hop:[.07,.7],sway:[.12,1.4],yaw:[.5,2.8]}}),l(n,{sway:[.1,1.4],in:{y:.5,size:.3,fade:0,at:.8,for:1.2}},e=>I(e,[[t-.27,r-.02,1],[t-.13,r+.1,1],[t-.02,r-.03,1],[t+.11,r+.1,1],[t+.27,r-.02,1],[t+.24,r+.28],[t,r+.42],[t-.24,r+.28]],`#fdf3da`,.026),{x:t,y:r+.42});I(n,[[5.2,6.75],[6.6,6.35],[8,6.55],[9.4,6.35],[10.8,6.75],[9.6,7.35],[8,7.5],[6.4,7.35]],`#d14d2e`,.045);for(let e of O(9))F(n,[[5.8+e*.55,6.62+.1*v(e-4)*.2],[6.3+e*.42,7.3]],.026,`#ffd99a`);W(n,3.55,6.95,3,{...da,arms:[[34,60],[66,92]],nod:12,move:{in:{x:-2,for:3},arms:[.1,.16,2.2],nod:[.1,2.2],sway:[.04,2.2],lift:{near:-.5,far:-.8,at:2.4,for:1.4}}}),W(n,12.4,6.95,2.85,{...eo,dir:-1,arms:[[40,70],[60,96]],nod:14,behind:ea(`#f7d9c8`),move:`rock`});for(let[e,t,r]of[[0,5,7],[3,11.1,7.05],[2,2.1,7.1],[4,13.9,7.1]])io(n,t,r,1.25,e,{dir:t<8?1:-1,move:{in:{x:t<8?2.2:-2.2,size:.4,arc:.8,fade:0,at:2.6+e*.3,for:1.8},hop:[.16,.62],sway:[.09,1.24],yaw:[.8,3]}});J(r,1.4,8.6,1.7,1,ro),J(r,14.8,8.7,1.7,-1,ro);for(let[e,t,n]of[[3.9,9.1,.8],[12.2,9.2,.8]])nr(r,e,t,n)},(e,t,n,r,i)=>{K(e,`#6fb0b4`,`#a9d3c4`,`#eee6bd`,`#f6e7c0`),q(e,8.2,1.9,.75,k.son,0),J(e,3.2,1.3,.9,1),J(e,12.6,.9,.75,-1);for(let[t,n,r]of[[9.8,1.9,.7],[10.8,1.5,.6],[11.6,2,.55]])ut(u(e,ao(9,-1,28,.6)),t,n,r,-.15,1);Y(t,e=>6.6-3.6*Math.max(0,(e-7)/9.5)-.5*v(g(e*.9))*(e>7),N(t,0,2.4,0,7,`#7aa283`,`#4b7a5a`),{rows:7,x0:6.4,tone:`#1f403455`});for(let[e,n,r]of[[12.6,1.9,2.6],[14.6,2.2,3.6],[16.2,2,3]])X(t,i,e,4.4,n,r,[`#a9b8a4`,`#6b857a`,k.la]);or(t,i,4.7,9.6,[`#7fbcbc`,`#3b8296`,`#1f5a80`],{n:70}),Y(t,e=>6.75-2.9*Math.max(0,(e-6.4)/10.2)**.8-.1*g(e*2),N(t,0,3.4,0,7.4,`#86ab86`,`#5f8a5a`),{rows:5,x0:6.4,tone:`#1f403444`});for(let[e,n]of[[1.2,.6],[3.4,.42]])$(t,i,e,5,n,-1,`junk`,{move:{go:{path:[[0,0],[-.8,0]],for:40}}});an(t,4.75,.35,`#fbf3da`,`bb`),I(n,[[7,9.6,1],[7.5,7.4],[8.6,6.5],[10.6,5.9],[13,5],[15,4.2],[17,3.7,1],[17,9.6,1]],N(n,0,4,0,9.6,`#8faa58`,`#4a7040`),.045),I(n,[[7.8,8.4],[9.4,6.75],[11.6,6],[14,5.1],[17,4.15,1],[17,4.75,1],[14.4,5.75],[12,6.7],[10,7.6],[8.8,9.2]],`#e4c78a`,.03),I(n,[[-.9,6.7,1],[2,6.5],[5,6.75],[7.3,7.3],[8.4,9.6,1],[-.9,9.6,1]],N(n,0,6.6,0,9,`#f0dca8`,`#d8b878`),.04);for(let[e,t]of O(9,e=>[e,9.55+e*.66]))io(n,t,7.05-e*.29+e%2*.2,1.28-e*.045,e,{arms:[[30,60],[70,90]],step:.1,move:{pass:{by:[[-e*.66-.4,e*.29+.15],[(8-e)*.66+.4,-(8-e)*.29-.15]],from:(e+.6)/9.2,for:22,fade:.05},hop:[.07,.42],sway:[.07,.84]}});W(n,13.5,5.5,2.5,{...eo,arms:[[-22,-30],[80,104]],behind:ea(`#f7d9c8`),move:{in:{x:-2.6,y:1.05,for:5},sway:[.04,.9],hop:[.012,.45],yaw:[.6,6],arms:[.12,.3,1.1]}});for(let[e,t]of O(9,e=>[e,7.2-e*.66]))io(n,t,7.4-e*.07+e%2*.2,1.28-e*.03,e+2,{dir:-1,arms:[[30,60],[70,90]],move:{pass:{by:[[e*.66+.4,e*.07],[-(8-e)*.66-.4,-(8-e)*.07]],from:(e+.6)/9.2,for:22,fade:.05},hop:[.07,.42],sway:[.07,.84]}});W(n,1.75,6.9,2.75,{...da,dir:-1,arms:[[-22,-30],[80,108]],move:{in:{x:2.8,y:.15,for:5},sway:[.04,.9],hop:[.012,.45],yaw:[.6,6],arms:[.12,.3,1.1]}}),dn(r,i,16,9.8,9.4,.02,k.la,k.laLight,.24),dn(r,i,16.8,9.8,7.6,-.05,k.laDark,k.la,.22),Q(r,i,9.1,9.4,1,2.3,no,{keep:e=>e<6.2,base:!1}),ua(r,i,9.4,17,9.2,.75,[`#28503a`,`#3f7040`],Z)},(e,t,n,r,i)=>{K(e,`#3a2352`,`#a2425a`,`#ee8a56`,`#f9cf86`),rn(e,i,60,2.4),q(e,6.6,4.2,1.3,`#fbe3a0`,0,`#ffcf80`),J(e,2.6,1.7,.95,1,[`#d9826a`,`#b5566a`,`#54264e`]),J(e,12.6,1.5,1,-1,[`#d9826a`,`#b5566a`,`#54264e`]);for(let[t,n,r]of[[8.6,2.2,.8],[9.7,1.7,.7],[10.5,2.4,.65]])ut(u(e,ao(-10,.6,30)),t,n,r,-.1,-1,`#fbe3c0`);or(t,i,5.1,9.6,[`#e08a5e`,`#7a3f68`,`#2a1f4a`],{n:110,col:`#ffd99a88`}),d(t,13,(e,t)=>F(e,[[5.8-i()*.6,5.25+t*.14],[6.6,5.28+t*.14],[6.6+.8+i()*.6,5.25+t*.14]],.05,`#fff0bc`),{push:[.14,3],glim:[.4,2.2]});for(let[e,n,r]of[[.4,1.4,1.9],[1.7,1,1.1],[11.3,1.1,1.3]])X(t,i,e,5.25,n,r,[`#8a4a6a`,`#4a2a54`,`#5a5a5a`]);at(t,[[3.7,4],[4.7,3.5],[5.4,4.2],[5,5.3],[6,5.8],[7.4,5.2],[8.6,5.9]],.3,{side:1,legs:[.4],body:`#2f7f7a`,move:{in:{x:-4.4,y:2.4,for:5,at:1.6,water:6.1},go:{path:[[0,0],[.35,-.22],[.6,.05],[.2,.2]],for:7},wave:.8}}),W(t,5.2,4,1.75,{...da,arms:[[20,30],[135,160]],move:{is:`wave`,ride:`dragon`,air:!0}}),Q(t,i,6.2,6.2,1,.95,[`#5a3464`,`#a85a72`,`#f0a878`,`#fbe3c0`],{keep:e=>e>2&&e<9.4});for(let e of O(4))for(let t of[0])l(n,{pass:{by:[-4.4,-.1],from:(e+.5)/5.5,for:4.6,fade:.25}},t=>F(t,O(10,t=>{let n=D(-.55,.55,t/9)+h;return[10.2+_(n)*(1+e*.55),4.1+g(n)*(1+e*.55)]}),.075,`#fff3cc`),{kind:`air`});I(n,[[9.2,9.6,1],[9.5,7.6],[10,6.8],[11.4,6.45],[13.6,6.3],[15.4,5.7],[17,5.4,1],[17,9.6,1]],N(n,0,5.6,0,9.2,`#5f6a4a`,`#2c3040`),.05);for(let e of O(22))Z(n,9.9+e*.33,7.4-e*.035+i()*.8,.24,e%2?`#4f6a40`:`#2f4a3c`,.02);W(n,11.7,6.7,3.5,{...eo,dir:-1,arms:[[34,118],[146,168]],mood:`sad`,behind:ea(`#f7d9c8`),move:{is:`call`,lift:{near:-1.2,far:-1.9,at:.7,for:1.4},arms:[.07,.2,1.8]}}),io(n,13.3,6.75,1.65,0,{dir:-1,arms:[[20,30],[130,160]],mood:`wide`,move:{is:`cheer`}}),io(n,14.4,6.6,1.5,3,{dir:-1,arms:[[120,150],[130,160]],mood:`wide`,move:`cheer`}),io(n,10.35,7,1.4,2,{dir:-1,arms:[[20,30],[60,90]],move:{hop:[.14,.7],sway:[.08,1.4]}}),un(r,i,16.9,7.4,6.6,[`#1d2c3a`,`#2b4540`]),Q(r,i,9.2,9.2,1,2.2,[`#3a2652`,`#7a3f68`,`#d9826a`,`#fbe3c0`],{keep:e=>e<7,base:!1}),ua(r,i,8.6,15.6,9.3,.7,[`#1f2f34`,`#2f4a3c`],Z)},(e,t,n,r,i)=>{K(e,`#a5230f`,`#d1482a`,`#ef9a4c`,`#f8d48c`),ci(e,8,3.5,3,10,60,.05,`#ffd98a44`),oi(u(e,{spin:.012,still:!0,in:{size:.5,at:.2,for:3}}),8,3.4,2.65,[`#eab54a`,`#6a2414`],(e,t,n,r,i)=>ut(e,t,n,r*1.3,i,1,`#6a2414`,{ink:`#eab54a`,far:`#8a3a1c`,crest:`#6a2414`})),J(e,1.9,1.6,.9,1,ro),J(e,14.4,1.4,.95,-1,ro);let a=(e,t,n,r,i,a,o)=>l(e,{in:{tilt:-1.5,at:.5+t*.37%1*1.6,for:2.2},yaw:[.12,6],stands:!0,phase:t},e=>{let s=[t+a*r,n-i],c=[[t-r,n],[t-r*.42,n+.1],[t+r*.06,n+.02],[t+r*.5,n+.12],[t+r,n]];for(let t of O(4)){I(e,[[...s,1],[...c[t],1],[...c[t+1],1]],o[t],.03);let n=[D(c[t][0],c[t+1][0],.5),D(c[t][1],c[t+1][1],.5)];for(let n of O(5)){let r=.25+n*.16;H(e,[[D(s[0],c[t][0],r),D(s[1],c[t][1],r)],[D(s[0],c[t+1][0],r),D(s[1],c[t+1][1],r)]],.014,`#5f8aa866`)}H(e,[s,n],.012,`#00000022`)}},{x:t,y:n+.05}),o=[`#fbf3dc`,`#d9c8a2`,`#f3e6c4`,`#b9a27c`],s=[`#fffaf0`,`#e4d4b0`,`#fbf3dc`,`#c9b48c`];for(let[e,n,r,i]of[[11.2,1.7,2.6,.1],[15.6,1.9,3.4,-.1],[13.3,1.9,4,.05],[4.2,1.5,1.7,.1]])a(t,e,6.4,n,r,i,o);an(t,6.2,.45,`#fbe6bd`,`cc`);let c=e=>6.55-.32*g(e*.42-.4)-.05*g(e*2.2);a(n,10,6.9,1.7,2.6,.12,s),a(n,14.6,6.7,2.2,3.7,-.06,s),a(n,12.3,7,1.6,2.2,.1,s),a(n,7.7,7,1.1,1.4,0,s),I(n,[[-.9,6.6,1],...O(18,e=>{let t=-.9+e*1.05;return[t,c(t)+.35]}),[17,6.9,1],[17,9.6,1],[-.9,9.6,1]],`#f3e8cb`,.04),ar(n,7,9.6,.5,[`#2d6a8e`,`#7fb4c0`,`#fbf3dc`],{keep:(e,t)=>e<7.6+(t-7)*1.2+.5*g(t*5),lw:.02});for(let e of O(9))H(n,[[8.6+e*.3,7.3+e*.26],[17,7.2+e*.27]],.02,`#5f8aa888`);for(let e of[10.6,12.6,14.6])H(n,[[e,7.1],[e-.6,9.6]],.014,`#5f8aa855`);Q(n,i,6.65,6.65,1,1.15,no,{keep:e=>e<5.8,base:!1}),$(n,i,5.2,6.6,.75,1,`junk`,{move:{in:{x:-5.4,for:9}}});for(let[e,t,r,i]of[[2.3,3.6,1.5,-.25],[4.2,4.5,1.1,-.15],[13.6,1.9,1.2,.1]])ut(u(n,{in:{x:e<8?-5:5,y:1.4,for:4+r,at:.4},go:{path:[[0,0],[e<8?.7:-.7,-.4],[e<8?1.3:-1.3,0],[e<8?.6:-.6,.35]],for:10}}),e,t,r,i,e<8?1:-1,k.cream);I(r,[[17,7.4,1],[15.2,8.5],[12.6,9],[10.6,9.7,1],[17,9.7,1]],`#fffaf0`,.045),I(r,[[17,7.4,1],[15.9,7.35],[14.7,7.75],[15.2,8.5]],`#d2bf96`,.04);for(let e of O(5))H(r,[[16.9,8.1+e*.35],[14.8-e*.5,8.8+e*.2]],.02,`#5f8aa888`);Q(r,i,9.3,9.3,1,2.2,no,{keep:e=>e<5.6,base:!1})}];let so={kind:`hmong`,a:`#2a2350`,b:k.son,c:`#f1e6d2`,hat:`hmong`},co={kind:`hmong`,man:!0,a:`#1f1d33`,b:k.son,c:`#262440`,hat:`cap`,hatColor:`#1f1d33`},lo=[`#f1e6d2`,k.son,`#3a6fa0`,k.hoe,`#7a3f78`],uo=(e,t,n,r,i,a)=>W(e,t,n,r,{kind:`hmong`,man:i%2==0,a:[`#2a2350`,k.son,k.cham][i%3],b:k.hoe,c:i%2?lo[i%5]:`#262440`,hat:`hmong`,head:1.45,...a});var es=[(e,t,n,r,i)=>{K(e,`#2b2a5a`,`#7a4a78`,`#e08a72`,`#f7c98a`),rn(e,i,60,2.4),nn(e,3.4,1.7,.55),J(e,12.6,1.5,.9,-1,[`#c98a8a`,`#9a5f80`,`#3a2a58`]),Y(t,e=>3.8-1.4*v(g(e*.36+.4))-.2*g(e*1.7),N(t,0,2.2,0,5.4,`#6a5a8a`,`#b5808a`),{rows:6,tone:`#2b2a5a44`}),Y(t,e=>4.9-.9*v(g(e*.44+2))-.12*g(e*2.3),N(t,0,3.8,0,6.4,`#4a5a72`,`#7f7a80`),{rows:6,tone:`#1d1d4055`}),an(t,5.1,.6,`#f7d9b0`,`99`),sa(t,e=>5.5+.03*(e-8)**2*.2,6,.32,e=>[`#8a8a52`,`#7a804a`,`#6d7644`][e%3],{bank:`#4a4a34`}),I(n,[[-.9,6.9,1],[3,6.65],[8,6.6],[13,6.75],[17,6.4,1],[17,9.6,1],[-.9,9.6,1]],N(n,0,6.5,0,9.4,`#8a6a42`,`#523a2c`),.045),ur(n,i,9.8,6.85,4.6,{lit:!0,roof:`#8a5a34`,wall:`#a87844`}),P(n,9.9,5.9,1.6,`#ffcf70`,.7),W(n,5,7,2.5,{...so,pose:`sit`,nod:20,mood:`shut`,arms:[[26,78],[40,92]],move:`cry`}),W(n,13,7,2.8,{...co,dir:-1,pose:`sit`,nod:14,mood:`sad`,arms:[[20,74],[36,84]],move:{nod:[.14,5],sway:[.03,5],arms:[.06,.06,5]}}),B(n,6.35,7,6.65,5.5,.07,k.nauDark),B(n,8.35,7,8.05,5.5,.07,k.nauDark),B(n,6.6,5.5,8.1,5.5,.08,k.nauDark),l(n,{sway:[.17,3.1],tip:[.12,3.1]},e=>{for(let t of[6.95,7.75])H(e,[[t,5.5],[t-.12*(t<7.3?1:-1),6.25]],.03);I(e,[[6.7,6.2,1],[8,6.2,1],[7.85,6.62],[7.35,6.75],[6.85,6.62]],`#c79a55`,.035);for(let t of O(8))H(e,[[6.8+t*.16,6.22],[6.9+t*.13,6.68]],.018);H(e,[[6.75,6.4],[7.95,6.4]],.018)},{x:7.35,y:5.5});for(let e of O(5))Z(n,1+e*.5,6.9,.3,e%2?`#4f6a3a`:`#38522f`,.02);aa(r,i,[[17,1],[15,.9],[13.2,1.7],[11.8,1.5]],.24,k.hong,34,`#3a2422`,.26),aa(r,i,[[15.6,1],[14.4,2.4],[13.9,3.6]],.15,k.hong,22,`#3a2422`,.24),aa(r,i,[[-.9,5.4],[.6,4.2],[1.5,3.4],[2.8,3.2]],.2,k.hong,26,`#3a2422`,.25),ua(r,i,-.9,17,9.4,.7,[`#2f3a2c`,`#46583a`],Z)},(e,t,n,r,i)=>{K(e,`#3f7f8f`,`#8fc0b4`,`#f3e2b0`,`#f7c98a`),P(e,10.2,3.2,5.5,`#fff6d0`,.95),ci(e,10.2,3.2,2.6,6.5,40,.045,`#fffbe077`),J(e,2.6,1.3,.8,1,[k.cream,`#cfe0c8`,k.ngoc]),t.globalAlpha=.9,W(t,10.4,6.1,5,{kind:`robe`,a:`#e3efe0`,b:`#8fb8a4`,dir:-1,hair:`old`,old:!0,beard:2.6,pattern:`#bcd6c4`,arms:[[30,62],[54,100]],nod:16,skin:`#f7e3c4`,move:{air:!0,in:{y:3.4,fade:0,size:.8,at:1.2,for:4},sway:[.03,6],arms:[.06,.12,4.4],nod:[.08,4.4]}}),t.globalAlpha=1;for(let[e,n,r,i]of[[8.4,5.6,1.1,1],[12.4,5.5,1.2,-1],[10.2,6.1,1.4,1],[14.6,4.5,.7,-1]])J(t,e,n,r,i,[k.cream,`#cfe0c8`,k.ngoc]);Y(t,e=>6.5-.9*g(e*.33+1.1)**2+.75/(1+Math.exp((8-e)*1.6)),N(t,0,5,0,8,`#6f9f8a`,`#3f6f60`),{rows:6}),I(n,[[-.9,8,1],[1.4,7.1],[3.6,6.65],[6.4,6.6],[8.6,7.2],[11,8.2],[13.4,9.6,1],[-.9,9.6,1]],N(n,0,6.5,0,9.4,`#8aa452`,`#476a3c`),.045);for(let e of O(24))Z(n,.4+e*.42,7.5+.5*g(e*.5)+i()*.5,.22,e%2?k.la:k.laDark,.018);un(n,i,1.7,7.1,5),W(n,4.3,6.85,3.2,{...co,pose:`kneel`,arms:[[62,112],[66,116]],nod:-14,mood:`shut`,move:{sway:[.17,4.6],nod:[.12,4.6],arms:[.12,.12,4.6]}}),V(n,6.5,6.3,1.7,.18,k.nau,.03);for(let e of[6.65,7.95])B(n,e,6.5,e,6.95,.08,k.nauDark);I(n,R(6.95,6.16,.26,.13),k.cream,.024);for(let e of O(5))z(n,6.78+e*.085,6.08,.06,`#fffdf2`,.012);I(n,[[7.45,6.28,1],[7.4,6.05],[7.6,5.95],[7.8,6.05],[7.75,6.28,1]],k.cham,.026);for(let e of O(3)){let t=7.5+e*.1;B(n,t,6,t+(e-1)*.06,5.3,.03,k.son),z(n,t+(e-1)*.06,5.28,.04,`#ffcf60`);for(let r of[0,1])l(n,{pass:{by:[.2,-1.2],for:5,from:r/2+e/6+.05,fade:.4}},e=>F(e,[[t,5.2],[t+.25,4.6],[t-.1,4],[t+.35,3.3],[t+.2,2.6]],.05,`#ffffffaa`),{kind:`tree`,x:t,y:5.2,h:2.6,soft:4})}ua(r,i,-.9,9,9.4,.8,[`#28503a`,`#3f7040`],Z);for(let e of O(9))ia(r,.3+e*.9,9-e%2*.35,.2,e%2?`#f7cdbb`:k.hoe);J(r,14.4,8.7,1.8,-1,[k.cream,`#cfe0c8`,k.ngoc])},(e,t,n,r,i)=>{K(e,`#3f93ad`,`#9fd0c6`,`#f0ebc6`,`#f6e0a8`),q(e,12.8,1.9,.8,k.son,22,`#ffe9a0`),J(e,3.4,1.3,1,1),J(e,14.8,3.2,.6,-1),J(e,9,.7,.6,1),Y(t,e=>4.3-1.2*v(g(e*.4+.9))-.15*g(e*2),N(t,0,3,0,6,`#7fb0a4`,`#a9c48a`),{rows:4,tone:`#1f504033`}),sa(t,e=>5-.7*g(e*.36+.4),9,.27,e=>[`#f2d264`,`#c9c458`,`#93b25a`][e%3],{bank:`#6d6a30`,rice:`#5d7a2a66`}),I(n,[[-.9,7,1],[2.4,6.7],[6,6.45],[10,6.45],[13.6,6.7],[17,7.1,1],[17,9.6,1],[-.9,9.6,1]],N(n,0,6.4,0,9.4,`#93b054`,`#527a40`),.045),I(n,R(8.05,6.75,.85,.2),`#6d4a2c`,.03),ai(n,i,8.05,6.75,6.9,{lean:.13,w:.17,move:{name:`pole`,wave:.4,in:{turn:.95,at:.5,for:5.4},sway:[.018,4.2]}});let a=[8.6,2.7];for(let[e,t]of[[2,5.65],[2.9,5.6],[13.6,5.55]])l(n,{tie:{a:[e,t],b:a,to:`pole`}},n=>H(n,[a,[e,t]],.03,`#7a5a34`),{kind:`air`});for(let[e,t]of[[0,1.5],[1,2.5],[2,3.6]])W(n,t,6.95-e%2*.1,2.35,{...co,hat:e===1?`band`:`cap`,hatColor:e===1?k.son:`#1f1d33`,arms:[[80,100],[100,112]],lean:-.2,step:.13,move:{is:`pull`,phase:0}});W(n,13.6,6.95,2.4,{...co,dir:-1,arms:[[84,104],[100,116]],lean:-.2,step:.13,move:{is:`pull`,phase:.4}}),W(n,6.95,6.85,2.55,{...co,arms:[[70,96],[92,112]],lean:.12,nod:-16,move:{sway:[.07,2.1],arms:[.14,.14,2.1]}}),W(n,9.6,6.85,2.5,{...co,dir:-1,arms:[[70,96],[92,112]],lean:.12,nod:-16,hat:`band`,hatColor:k.son,move:{sway:[.07,2.1],arms:[.14,.14,2.1]}}),W(n,11.2,7,2.45,{...so,dir:-1,c:lo[2],arms:[[30,50],[140,160]],mood:`wide`,nod:-12,move:`cheer`}),W(n,12.3,7.1,2.4,{...so,dir:-1,c:lo[1],arms:[[18,70],[30,96]],move:`talk`}),uo(n,5.4,7.15,1.55,1,{arms:[[130,160],[140,165]],mood:`wide`,move:`cheer`}),uo(n,14.9,7.2,1.5,2,{dir:-1,arms:[[20,40],[140,160]],move:`cheer`}),aa(r,i,[[-.9,1.4],[.8,.8],[2.4,.9],[3.6,.3]],.22,k.hong,30,`#4a2c26`,.26),aa(r,i,[[17,5.2],[16,4],[15.4,2.6]],.18,`#fbf3ea`,24,`#4a2c26`,.24),ua(r,i,-.9,17,9.4,.7,[`#3f7040`,`#28503a`,`#5f8a3c`],Z);for(let e of O(15))ia(r,-.9+.6+e*1.15,8.95+e%3*.16,.19,[k.hoe,k.son,`#fbf3ea`][e%3])},(e,t,n,r,i)=>{K(e,`#e88a4a`,`#f6bd6c`,`#fbe3a4`,`#f5e8b8`),q(e,8,3,1.4,`#fdf0b8`,30,`#ffeeb0`),J(e,2.6,1.5,.95,1),J(e,13.8,1.2,1,-1),Y(t,e=>4.6-1.3*v(g(e*.38+.2))-.15*g(e*1.9),N(t,0,3,0,6.4,`#a9a05a`,`#7a9050`),{rows:7,tone:`#4a3a1a44`}),ai(t,i,8,5.9,4.9,{w:.11,lean:.01}),rt(t,i,30,(e,t)=>[-.5+e*.59,6.25+e%3*.16,1.25],e=>({kind:`hmong`,man:e%2==0,a:`#2a2350`,b:k.son,c:e%2?lo[e%5]:`#262440`,hat:e%2?`hmong`:`cap`,hatColor:`#1f1d33`,dir:e<15?1:-1,arms:[[20,50],[60,110]],move:{hop:[.05,.6],sway:[.07,1.2],phase:e*.5}})),I(n,[[-.9,6.8,1],[4,6.6],[8,6.5],[12,6.6],[17,6.8,1],[17,9.6,1],[-.9,9.6,1]],N(n,0,6.4,0,9.4,`#a5b458`,`#5f7f3e`),.045),W(n,5,7,3.4,{...co,hat:`band`,hatColor:k.son,arms:[[44,96],[62,100]],lean:.1,step:.15,nod:4,front:na,move:{yaw:[.55,4.8],sway:[.13,2.4],hop:[.05,.6],arms:[.05,.05,1.2],go:{path:[[0,0],[.35,.05],[.6,0],[.25,-.05]],for:9.6}}}),W(n,2,7,3,{...co,arms:[[44,96],[62,100]],lean:-.05,step:.12,front:na,move:{yaw:[.55,4.8],sway:[.13,2.4],hop:[.05,.6],arms:[.05,.05,1.2]}}),W(n,9.3,7,3.2,{...so,dir:-1,c:lo[1],lean:-.06,arms:[[60,40],[120,160]],move:{is:`dance`,arms:[.12,.12,2.4]},front:(e,t)=>ra(e,t.far[0]+.02,t.far[1]-.12,.62,[k.son,k.hoe,k.ngoc],.2)}),W(n,11.9,7,3.1,{...so,dir:-1,c:lo[2],lean:.06,arms:[[100,130],[70,120]],move:`dance`}),W(n,14.2,7,3,{...so,dir:-1,c:lo[4],arms:[[30,60],[118,160]],move:{is:`dance`,arms:[.12,.12,2.4]},front:(e,t)=>ra(e,t.far[0]+.02,t.far[1]-.12,.6,[k.cham,k.hong,k.cream],.15)}),uo(n,7.2,7.15,1.7,1,{c:lo[3],arms:[[90,120],[120,150]],mood:`wide`,move:{is:`play`,hop:[.12,.6]}}),[[6.9,3.3],[7.5,2.6],[6.5,2.3],[7,1.9]].forEach(([e,t],r)=>l(n,{pass:{by:[1.6,-2.4],from:.2+r*.2,for:6,fade:.25},sway:[.16,1.7]},n=>F(n,[[e,t],[e+.2,t-.28],[e+.5,t-.1],[e+.74,t-.36]],.06,k.sonDark),{kind:`air`})),aa(r,i,[[17,.6],[15.2,.7],[13.6,.2]],.24,k.hong,26,`#4a2c26`,.28),aa(r,i,[[-.9,.8],[.9,.9],[2.2,.2]],.24,k.hong,22,`#4a2c26`,.28),ua(r,i,-.9,17,9.45,.7,[`#4a6a34`,`#6f8a3c`],Z);for(let e of O(13))ia(r,0+e*1.3,9+e%2*.2,.2,e%2?k.hong:`#fbf3ea`)},(e,t,n,r,i)=>{K(e,`#3a4f8f`,`#a77aa0`,`#f3a878`,`#fbdc9c`),q(e,11.6,2.9,.95,`#fdeeb8`,0,`#ffd890`),J(e,4,1.5,1.05,1,[`#f3c8a8`,`#cf8a94`,`#4a4a80`]),J(e,14.6,1.4,.8,-1,[`#f3c8a8`,`#cf8a94`,`#4a4a80`]),Y(t,e=>3.9-1.3*v(g(e*.34+1.2))-.2*g(e*1.5),N(t,0,2.6,0,5,`#6a5f94`,`#c08a94`),{rows:5,tone:`#2b2a5a33`}),an(t,4.4,.5,`#fbdcb0`,`aa`);let a=[`#f7c08a`,`#f3a878`,`#e59a90`,`#c98aa0`,`#a77aa0`,`#8a78a8`,`#6f74aa`];sa(t,e=>4.5-.6*g(e*.42+2.4),8,.26,e=>a[(e+1)%7],{bank:`#4f5a34`,lit:`#fff3d0cc`}),sa(n,e=>5.35+.75*g(e*.33+.5),9,.36,e=>N(n,0,5.2+e*.4,0,7+e*.5,a[e%7],a[(e+2)%7]),{bank:`#46562c`,seed:9,lw:.034,lit:`#fff6dccc`,wave:1.1}),ur(n,i,13.6,5.35,1.5,{stilts:!0,lit:!0}),un(n,i,15.2,5.3,2),dt(u(n,{name:`team`,pass:{by:[9.5,0],from:.42,for:60,fade:.05},hop:[.008,.7],sway:[.012,1.4]}),7.4,6.55,2.3,1),W(n,5.4,6.55,2.1,{kind:`work`,a:k.nau,b:k.hoeLight,c:`#262440`,hat:`non`,arms:[[50,80],[70,90]],step:.12,move:{pass:{by:[9.5,0],from:.42,for:60,fade:.05},sway:[.05,1.4],hop:[.02,.7],arms:[.05,.05,1.4]},hold:(e,t)=>H(e,[t.far,[t.far[0]+.5,t.far[1]+.06]],.014,k.nauDark)});for(let e of[0,1])l(n,{pass:{by:[9.5,0],from:.42,for:60,fade:.05},puff:[.1,1.4],glim:[.8,1.4],phase:e*h},t=>{F(t,[[6.4,6.62],[7.6,6.7+e*.05],[8.9,6.61]],.05,`#fff6dc`),F(t,[[4.8,6.6],[5.4,6.67+e*.04],[6,6.6]],.05,`#fff6dc`)},{kind:`air`});sa(r,e=>8.4+.5*g(e*.4+3),3,.5,e=>a[(e+3)%7],{bank:`#36442a`,seed:21,lw:.04,lit:`#fff6dcaa`});for(let[e,t]of[[.3,9],[1.2,9.3],[14.8,9.1],[15.9,8.9]])for(let n of O(7))er(r,e+n*.12,t,1.1+i()*.5,-h/2+(n-3)*.17,n%2?`#5f8a3c`:`#87a848`,.022,.05)}];let ts=[k.cham,k.chamLight,k.ngocLight,k.cream],ns=[`#16304a`,`#3f6a80`,`#8fb0ac`,`#e9e2c8`],rs=[k.da2,k.da2Dark,k.la],is=[`#7d8a94`,`#46545f`,`#4f7050`],as={body:`#2f8f80`,scale:`#8fcab0`,belly:k.hoeLight,fin:k.son,mane:k.hoe},os=[{body:k.hoe,scale:`#f7d98a`,belly:k.cream,fin:k.son,mane:`#f0912c`},{body:`#4f8fb0`,scale:`#a9d0dc`,belly:k.cream,fin:k.hoe,mane:k.son},{body:k.son,scale:`#ea8a5f`,belly:k.hoeLight,fin:k.hoe,mane:k.hoeLight},{body:`#7a9a4a`,scale:`#c0d088`,belly:k.cream,fin:k.son,mane:k.hoe}],ss=(e,t,n,r,i,a,o=1,s={})=>at(e,[[0,0],[-.55,-.3*o],[-1.15,.12*o],[-1.7,.62*o],[-2.35,.35*o],[-2.9,-.15*o]].map(([e,a])=>[t+e*r*i,n+a*r]),.2*r,{...os[a%4],side:-i,legs:[.3,.64],head:2.3,move:{go:{path:[[0,0],[.45*i,-.3],[.85*i,0],[.4*i,.3]],for:5+r*2+a*.6},wave:1.3,...s}});var cs=[(e,t,n,r,i)=>{K(e,`#3a3f55`,`#7a5a60`,`#c97a4a`,`#edb468`),q(e,12.4,3.2,.95,`#b5321c`,0,`#f0904a`);for(let[t,n,r,i]of[[2.2,1.2,1.2,1],[6.6,.8,.9,-1],[10.2,1.5,1,1],[14.6,1,1.1,-1],[4.4,2.5,.7,1]])J(e,t,n,r,i,[`#5f5a66`,`#8a6a66`,`#241c2a`]);for(let t of[3.4,8.3])l(e,{blink:[5.4,.09],phase:t*.13},e=>{P(e,t+.2,1.7,2.2,`#fff0c8`,.7),F(e,[[t,1.5],[t+.3,2.1,1],[t+.02,2.2,1],[t+.36,3.1]],.07,`#ffeec0`)},{kind:`air`});or(t,i,4.4,9.6,[`#a8684a`,`#3f5566`,`#16304a`],{n:60,col:`#f0b87a66`});for(let[e,n,r,a]of[[4.55,.36,15,.2],[4.85,.5,11,.7],[5.3,.72,8,.1]])for(let o of O(r))$(t,i,-.5+a+o*17.6/r,e+.06*g(o*2),n,-1,`war`,{sails:[`#3a2a2c`,`#6d2418`],move:{in:{x:1.6+n*2,for:16}}});Q(t,i,5.6,5.6,1,.8,ns),Q(n,i,6.3,6.3,1,1.15,ns);for(let[e,t,r]of[[14,6.1,1.25],[10.4,6,1.05],[7.2,5.95,.9]])$(n,i,e,t,r,-1,`war`,{sails:[`#3a2a2c`,`#7a2418`],turn:.05,move:{in:{x:5.5,for:12},sway:[.09,3.4],hop:[.09,3.4]}});Q(n,i,7,7,1,1.35,ns),I(n,[[-.9,5.7,1],[.8,5.75],[2.6,6.15],[4.3,6.9],[5.2,8],[5.6,9.6,1],[-.9,9.6,1]],N(n,0,5.6,0,9.4,`#8a7a4a`,`#4a4232`),.05),la(n,.5,5.9,2),W(n,1.7,6.2,2.4,{kind:`work`,a:k.nau,b:k.hoeLight,c:k.cham,hat:`non`,arms:[[20,34],[98,104]],mood:`wide`,move:{is:`point`,lift:{far:-1.6,at:1.2,for:.9}}}),W(n,2.95,6.5,2.25,{kind:`coat`,a:k.nau,b:k.cream,c:k.son,hair:`low`,arms:[[40,80],[50,120]],mood:`sad`,move:{is:`shiver`,in:{x:-1.2,for:2}}}),W(n,3.9,6.95,1.45,{kind:`yem`,a:k.son,c:k.la,hair:`kid`,head:1.5,arms:[[-20,-30],[80,100]],mood:`wide`,move:{hop:[.1,.55],sway:[.06,1.1]}}),Q(r,i,9,9.3,1,2.4,ns,{keep:e=>e>5.6,base:!1}),ua(r,i,-.9,5.4,9.3,.7,[`#28402f`,`#3d5a36`],Z),tr(r,i,-.5,9.4,8.6,.03,`#33542f`)},(e,t,n,r,i)=>{K(e,`#c94a2c`,`#ee9450`,`#f9d894`,`#f5e8c4`),P(e,8,1.5,8,`#fff0b8`,.8),ci(e,8,1.6,2,10,50,.05,`#fff2c055`);for(let[t,n,r,i]of[[1.6,.8,1.1,1],[14.8,.9,1.1,-1],[5.4,.5,.8,1],[11,.4,.8,-1]])J(e,t,n,r,i);or(t,i,5.6,9.6,[`#8fc4b4`,`#3f8a94`,`#1f5a78`],{n:60});for(let[e,n,r]of[[2,1,1.3],[5.3,.9,.9],[10.9,1,1.2],[13.9,1.2,1.7]])l(t,{in:{y:r,at:1.6+e*.31%1*2.4,for:1.6,water:5.85}},t=>X(t,i,e,5.85,n,r,rs),{x:e,y:5.85}),ui(t,i,e,5.85,.7);ss(t,4.6,2.9,.95,1,0),ss(t,12.2,2.5,.9,-1,1),ss(t,14.6,4,.8,-1,3,-1),at(n,[[7.4,3.3],[6.3,2.35],[4.9,2.5],[4,3.6],[2.7,4.4],[1.2,3.8],[.3,2.4],[-.6,1]],.62,{...as,side:-1,legs:[.24,.6],nod:.12,move:{in:{x:-4.5,y:-2.6,turn:-.3,for:3.2,at:0},wave:1.25}}),ss(n,11.7,4.3,1.15,-1,2);for(let[e,t,r]of[[9.35,4.2,.2],[9.7,4.85,.23],[9.2,5.4,.18],[10.1,5.6,.24],[9.75,3.8,.14],[8.8,4.8,.13],[10.5,5,.13]])di(u(n,{pass:{by:[[7.8-e,4.05-t],[(7.9-e)*.4,(4.05-t)*.5-.25],[0,0],[(9.7-e)*.5+.2,6.2-t]],from:.66,for:1.7+r*7,fade:.1}}),e,t,r);Q(n,i,6.5,6.5,1,1.15,ts);for(let[e,t,r]of[[9.6,1.5,1.2],[7.4,.8,.6]])l(n,{in:{y:r*1.1,at:3+ +(e<8),for:2,water:6.75}},n=>X(n,i,e,6.75,t,r,rs),{x:e,y:6.75}),ui(n,i,e,6.7,1);for(let[e,t,r]of[[4.8,3.6,.12],[5.2,4.3,.14],[11.4,3.1,.12],[13.8,4.6,.11]])di(u(n,{pass:{by:[[-.35,-.7],[0,0],[.25,1],[.4,5.8-t]],from:.33,for:2.6,fade:.12}}),e,t,r);Q(r,i,8.9,9.3,2,2.2,ts),J(r,.4,.2,1.5,1),J(r,15.8,.3,1.5,-1)},(e,t,n,r,i)=>{K(e,`#2f4a5f`,`#5f8a94`,`#c4c4a0`,`#efd9a0`),P(e,8,2.8,5,`#fff0c0`,.7);for(let[t,n,r,i]of[[3,1,1.1,1],[13,.9,1.15,-1]])J(e,t,n,r,i,[`#a9b4ac`,`#7f949a`,`#1f3040`]);for(let[t,n,r]of[[.4,2,3.6],[2.6,1.6,2.7],[5,1.5,3.3],[7.2,1.3,2.4],[9.2,1.6,3.4],[11.6,1.5,2.7],[13.6,1.8,3.8],[15.8,1.8,3.1]])X(e,i,t,5.6,n,r,[`#9fb0b0`,`#6f8890`,`#8aa27a`]);an(t,5,.7,`#f0e4c0`,`aa`);for(let[e,n,r]of[[1.6,2.1,4.4],[6.2,1.6,3],[10.4,1.9,4.4],[14.6,2.3,4.8]])X(t,i,e,6.5,n,r,is);Q(t,i,6,6,1,1,ns),$(n,i,4.4,5.75,1.75,-1,`war`,{turn:.42,sails:[`#4a2f2c`,`#8c2513`],move:{in:{x:4.6,turn:-.42,at:.1,for:2.2},sway:[.07,2.6]}}),$(n,i,12,5.9,1.7,-1,`war`,{turn:-.5,sails:[`#4a2f2c`,`#8c2513`],move:{in:{x:4.4,turn:.5,at:.5,for:2.4},sway:[.07,3]}}),$(n,i,8.2,6,1.15,-1,`war`,{turn:.16,sails:[`#4a2f2c`,`#8c2513`],move:{in:{x:5.5,turn:-.16,at:.8,for:3},sway:[.1,2.2]}});for(let[e,t,r]of[[2.6,1.7,3.6],[9.9,1.6,3.1],[14.4,1.7,3.3]])l(n,{in:{y:1.6,at:0,for:1.6}},n=>X(n,i,e,7,t,r,rs),{x:e,y:7});for(let[e,t,r]of[[3.4,6.3,1.7],[10.6,6.3,1.6],[13.5,6.5,1.3],[9,6.5,1.1]])ui(n,i,e,t,r,k.cream,20);for(let e of O(22)){let t=1.5+i()*13,r=3.2+i()*2.9,a=[4.4,8.2,12].reduce((e,n)=>v(n-t)<v(e-t)?n:e);l(n,{pass:{by:[[(a-t)*.9,5.6-r],[(a-t)*.4,-1],[0,0],[(t-a)*.5,6.9-r]],from:.1+e*7%11/13,for:3.4+e%5*.4,turn:[-2.5,2.5],fade:.1}},n=>M(n,t,r,.3+i()*.35,i()*3,1,t=>V(t,-.5,-.07,1,.14,e%2?k.nau:k.dat,.018)))}Q(n,i,6.7,6.7,1,1.35,ns),ss(n,7.6,1.9,.85,1,0),ss(t,12.9,1,.7,-1,1),X(r,i,-.3,9.8,2.4,6,[`#5f6d78`,`#2f3c48`,`#3f5f40`],.05),X(r,i,16.3,9.8,2.4,6.6,[`#5f6d78`,`#2f3c48`,`#3f5f40`],.05),Q(r,i,9.1,9.4,2,2.4,ns)},(e,t,n,r,i)=>{K(e,`#58a8b8`,`#a4d8cc`,`#f2efcf`,`#d8ecd4`),q(e,9,2,.75,k.son,0,`#ffe9a0`),J(e,3,1,.95,1),J(e,13.4,1.2,.9,-1),J(e,6.4,1.9,.5,1);for(let[t,n,r]of[[.6,1.5,1.7],[2.6,1.3,2.2],[5.6,1.1,1.4],[10.4,1.2,1.6],[12.6,1.5,2.3],[15.2,1.6,2]])X(e,i,t,4.75,n,r,[`#bcd0c4`,`#8fb0ac`,`#a9c49a`]);or(t,i,4.6,9.6,[`#b8e4d4`,`#4fb0b0`,`#1f7a94`],{n:120,col:`#ffffff99`});for(let[e,n,r]of[[3.9,1.5,2],[14,1.8,2.5],[8.4,.9,.9]])X(t,i,e,5.5,n,r,[`#a9b8a8`,`#6b857a`,k.la]),F(t,[[e-n*.7,5.52],[e,5.6],[e+n*.7,5.52]],.05,`#ffffffcc`);ss(t,6.8,3.2,.75,1,1),ss(t,12.6,3.5,.7,-1,3),X(n,i,11.2,6.3,2.3,3.4,rs),at(n,[[6,4.5],[7.2,3.9],[8.2,4.6],[8.6,5.7],[9.8,6.3],[11.3,5.9],[12.7,5],[13.2,6],[14.6,6.4],[16.6,5.8]],.55,{...as,side:1,legs:[.2,.62],move:{wave:.55,pace:.7,in:{y:1.5,x:1.2,water:6.4,at:.2,for:4}}}),or(n,i,6.2,7.2,[`#4fb0b000`,`#3f9fa8cc`,`#2f8a9c`],{n:16,col:`#ffffffaa`}),n.fillStyle=`#2f8a9c`,n.fillRect(-.9,7.18,17.799999999999997,3);for(let[e,t]of[[8.7,1.6],[13.6,1.5],[15.9,1]])li(n,e,6.4,3,t,`#f4fff4`);ss(n,3.5,5.5,1.1,1,0),ss(n,11,4.2,.8,1,2,-1),li(n,1.9,6.1,3,1.1,`#f4fff4`),d(n,36,e=>{let t=D(-.9,G,i()),n=7.3+i()*2.2;F(e,[[t-.7,n],[t,n+.05],[t+.8,n-.01]],.045,`#d8f4e888`)},{pass:{by:[1.4,0],for:7,fade:.4}}),X(r,i,0,9.9,2.6,4.4,[`#7f948c`,`#46605a`,k.la],.05),X(r,i,16.4,9.9,2.2,3.6,[`#7f948c`,`#46605a`,k.la],.05),aa(r,i,[[-.9,.6],[.8,1],[2.2,.8],[3.2,1.3]],.2,k.hong,22,k.nauDark,.24)},(e,t,n,r,i)=>{K(e,`#e08a5a`,`#f6b878`,`#fbe0a8`,`#f3e6c4`),q(e,5.2,3.1,1.05,k.son,0,`#ffd98a`),e.globalAlpha=.4,at(u(e,{in:{x:1.5,fade:0,at:1,for:7},wave:.5,pace:.4,cast:!1}),[[8,1.6],[9.2,.9],[10.6,1.3],[11.6,2.2],[13,2.1],[14.4,1.2],[16.4,1.5]],.4,{side:1,legs:[.3,.66],body:`#fbe6c4`,scale:`#fff4dc`,belly:`#fff8e8`,fin:`#f3b888`,mane:`#fbd8a0`,horn:`#fff4dc`}),e.globalAlpha=1,J(e,1.6,1.1,.8,1);for(let[t,n,r]of[[3,2,.6],[3.9,1.6,.5],[2.2,1.7,.45]])ut(u(e,{pass:{by:[[-3.4,.5],[0,0],[5,-.6],[12,-.2]],from:.3,for:34,fade:.06}}),t,n,r,-.1,1);for(let[e,n,r]of[[.2,1.4,1.5],[1.9,1.1,1],[7.6,1,1],[9.2,1.2,1.5],[10.9,1.1,1.2],[15.6,1.4,1.7]])X(t,i,e,4.9,n,r,[`#c9b8a0`,`#94908a`,`#a0a878`]);or(t,i,4.8,9.6,[`#f6cf98`,`#7fb0a8`,`#2f6f88`],{n:130,col:`#fff4d899`}),d(t,14,(e,t)=>F(e,[[5.2-.6-i()*.5,4.95+t*.13],[5.2,4.98+t*.13],[5.8+i()*.5,4.94+t*.13]],.05,`#e8674099`),{push:[.14,3],glim:[.4,2.2]});for(let[e,t,r,a]of[[7.9,.9,.8,5.9],[8.8,1.2,1.5,5.95],[9.9,1.5,2.3,6],[11.2,1.7,2.9,6.05],[12.6,1.6,2.4,6.1],[13.8,1.4,1.8,6.15],[15,1.4,2.4,6.2],[16.2,1.5,3.2,6.25]])X(n,i,e,a,t,r,rs);F(n,[[7.2,5.95],[10,6.1],[13,6.22],[17,6.35]],.07,`#fff4d8`);for(let[e,t,r,a]of[[1,6.5,1.1,1],[2.6,6.2,.8,.7]])X(n,i,e,t,r,a,rs),F(n,[[e-r*.7,t+.02],[e,t+.1],[e+r*.7,t+.02]],.05,`#fff4d8`);$(n,i,5.7,6.35,1.7,1,`junk`,{sails:[`#c8542c`,`#e08a3a`],move:{name:`junk`,in:{x:-4.6,for:16}}}),li(u(n,{ride:`junk`}),5.7,6.55,3,1.5,`#fff4d8`),$(n,i,3.6,5.6,.62,1,`junk`,{sails:[`#d9743a`,`#e8a04a`],move:{in:{x:-2.6,for:18}}}),$(n,i,9.4,6.9,.95,-1,`sampan`,{move:{in:{x:5.2,for:15}}}),W(n,9.85,6.85,1.35,{kind:`work`,a:k.la,b:k.cream,c:k.cham,hat:`non`,dir:-1,arms:[[50,80],[60,100]],move:`row`,hold:(e,t)=>H(e,[[t.far[0]-.05,t.far[1]-.18],[t.far[0]+.22,.2]],.022,k.nauDark)}),un(r,i,16.6,9.8,5.6),X(r,i,-.2,9.9,2.2,3.6,[`#6f7f78`,`#3c504c`,k.laDark],.05),ua(r,i,10.8,17,9.5,.75,[`#28503a`,`#3f7040`],Z)}];let ls={kind:`robe`,a:k.hoe,b:k.son,hat:`crown`,beard:1},us=[k.cham,k.nau,k.la,k.sonDark],ds=(e,t,n,r,i,a=14)=>{for(let o of O(a))l(e,{sway:[.035,4.6],phase:o*.45},e=>{let s=D(n,r,o/(a-1)),c=i*(.6+.4*t()),l=O(9,e=>[s+g(e*.5+o)*.1,-.6+c*e/8]);F(e,l,.03,k.laDark);for(let t of O(34)){let n=(t+1)/35;er(e,l[Math.floor(n*8)][0],-.6+c*n,.34,h/2+(t%2?.7:-.7),t%3?k.la:k.laLight,.009,.14)}},{x:D(n,r,o/(a-1)),y:-.6})},ec=(e,t,n,r,i,a,o=.05)=>{for(let s of O(r)){let r=i*(.45+s*.32);for(let[i,c]of[[.15,1.35],[1.75,2.95],[3.3,4.5],[4.9,6.1]])F(e,O(12,e=>{let a=D(i,c,e/11)+s*.35;return[t+_(a)*r,n+g(a)*r*.24]}),o,a)}};var tc=[(e,t,n,r,i)=>{K(e,`#0f2447`,`#2c5478`,`#7ea6a8`,`#d8c79a`),rn(e,i,110,3.6),nn(e,12.6,1.9,.72),J(e,3,1.9,.8,1,[`#5f86a0`,`#88aab4`,`#1f3f62`]),J(e,14.6,3.1,.6,-1,[`#7fa2ae`,`#a8c2c0`,`#1f3f62`]),Y(t,e=>4.1-.9*g(e*.45+.6)-.35*g(e*1.3),N(t,0,2.6,0,5.4,`#3f6f86`,`#8fb3ae`),{rows:5,tone:`#17365a55`}),Y(t,e=>4.75-.5*g(e*.7+3)-.2*g(e*2.1),N(t,0,4,0,5.6,`#2c5a63`,`#5f9088`),{rows:4,tone:`#10293f66`}),an(t,5.25,.45,`#cfe0d4`),or(t,i,5.2,9.6,[`#4f8590`,`#1f4f74`,`#122f55`],{n:90,col:`#cfe6df66`}),d(t,16,(e,t)=>F(e,[[11.7+i()*.6,5.35+t*.16],[12.6,5.38+t*.16],[13+i()*.7,5.34+t*.16]],.055,`#fdf3cf`),{push:[.16,3.1],glim:[.4,2.3]}),$(n,i,6.1,5.95,2.35,1,`sampan`,{roof:!0});let a=W(n,7.45,5.8500000000000005,2.75,{kind:`work`,a:k.nau,b:k.hoeLight,c:k.cham,hat:`non`,beard:1,arms:[[72,108],[98,128]],lean:-.06,move:{name:`fisher`,in:{turn:.22,at:.5,for:3.2},arms:[.03,.03,2.6],lift:{near:-.5,far:-.5,at:.5,for:3.2},sway:[.03,2.6]}});P(u(n,{in:{size:.2,fade:0,at:1.6,for:2.4},glim:[.3,2.4]}),10.2,4.7,3.1,`#ffe9a0`,.85);let o=a.near,s=a.far,c=[11.7,5.9],f=[9,6.25];l(n,{name:`net`,in:{turn:.72,at:.5,for:3.2,water:6.2},sway:[.025,2.6]},e=>{for(let t of O(15)){let n=t/14,r=[D(o[0],s[0],n),D(o[1],s[1],n)],i=[D(f[0],c[0],n),D(f[1],c[1],n)+.25*g(n*h)];F(e,[r,[D(r[0],i[0],.5)+.5,D(r[1],i[1],.5)+.55*g(n*h)*.6],i],.026,`#f3e6c4`,{taper:!1})}for(let t of O(12)){let n=(t+1)/13;F(e,O(15,e=>{let t=e/14,r=[D(o[0],s[0],t),D(o[1],s[1],t)],i=[D(f[0],c[0],t),D(f[1],c[1],t)+.25*g(t*h)],a=[D(r[0],i[0],.5)+.5,D(r[1],i[1],.5)+.33*g(t*h)],l=e=>(1-n)**2*r[e]+2*n*(1-n)*a[e]+n*n*i[e];return[l(0),l(1)]}),.022,`#f3e6c4`,{taper:!1})}},{x:(o[0]+s[0])/2,y:(o[1]+s[1])/2,kind:`air`}),ii(u(n,{ride:`net`,in:{y:1.1,x:-.6,at:1.3,for:2.6},sway:[.05,2.6]}),9.55,5.75,2.5,-.95,`blade`),l(n,{spin:.018,in:{size:.3,fade:0,at:2.4,for:1.6}},e=>{for(let t of O(16)){let n=t/16*T;H(e,[[10.25+_(n)*1.5,4.75+g(n)*1.5],[10.25+_(n)*(1.9+t%2*.45),4.75+g(n)*(1.9+t%2*.45)]],.035,`#fff0b8`)}},{x:10.25,y:4.75,kind:`air`});for(let e of O(3))st(n,11.7+e*.55,5.5-e%2*.4,.75,-.5+e*.35,1,{body:k.chamLight,fin:k.cham,move:{ride:`net`,sway:[.3,.7],hop:[.3,.9],pace:2.2,phase:e*1.3}});n.fillStyle=N(n,0,6.15,0,7.6,`#2a5f7c00`,`#22557abb`,`#17406300`),n.fillRect(-.9,6.15,17.799999999999997,1.45);for(let e of[0,1,2])l(n,{pass:{by:[0,0],for:3.6,from:(e+.5)/3,fade:.4},puff:[.12,3.6]},t=>ec(t,10.4,6.25,4-e,1.5-e*.25,`#e8f3e4aa`),{kind:`air`,x:10.4,y:6.25});ri(n,4.35,5.05,.2,k.son),ir(r,i,-.9,3.2,9.6,3.2,`#12333c`,34),ir(r,i,13.4,G,9.6,3.6,`#12333c`,34);for(let[e,t,n]of[[4.2,8.3,.8],[11.9,8.5,.9],[13.2,7.9,.6]])rr(r,e,t,n,`#2a6156`);nr(r,12.3,8.25,.62),nr(r,4.7,8.05,.5,`#f3cbb6`)},(e,t,n,r,i)=>{K(e,`#123a3a`,`#2c6a55`,`#8fb56c`,`#f0d88a`),P(e,9.6,2.5,6,`#fff0a8`,.75);for(let t of O(18)){let n=t-.6+i()*.5;F(e,[[n,-.6],[n+.1,4],[n-.05,8]],.24+i()*.2,`#1c4f45aa`,{taper:!1})}for(let e of O(13)){let n=e*1.4-.6;F(t,[[n,7.4],[n+.12*g(e),3.5],[n+.2,-.6]],.34+i()*.2,`#1a443f`,{taper:!1})}for(let e of O(12))on(t,i,e*1.5-.4,.2+i()*.6,2.6,1.7,[`#17403a`,`#26604c`,`#3f7d58`],14);Y(t,e=>6.5-.25*g(e*.8),`#2b5f3f`,{rows:4,gap:.3}),an(t,5.9,.9,`#dff0b8`,`88`),cn(n,i,10.2,7.35,4,[`#1f5a3a`,k.la,`#a9c25a`]),P(u(n,{puff:[.12,2.6],in:{size:.1,fade:0,at:.8,for:2.6}}),10,1.85,2.7,`#fff2b0`,1),l(n,{spin:.03,puff:[.08,2.6],in:{size:.1,fade:0,at:1.2,for:2.4}},e=>{for(let t of O(20)){let n=t/20*T;H(e,[[10+_(n)*.95,1.85+g(n)*.95],[10+_(n)*(1.45+t%2*.6),1.85+g(n)*(1.45+t%2*.6)]],.04,`#fff6cc`)}},{x:10,y:1.85,kind:`air`}),ii(u(n,{yaw:[1.1,5.2],sway:[.09,3.1],go:{path:[[0,0],[.07,-.12],[0,-.2],[-.07,-.1]],for:5}}),10.1,2.15,2.1,1.25,`hilt`),W(n,5.55,7.35,2.85,{...ls,kind:`robe`,a:k.cham,b:k.hoe,hat:`band`,hatColor:k.son,hair:`bun`,pattern:`#5f93ad`,arms:[[18,30],[128,150]],nod:-16,mood:`wide`,move:{in:{x:-3.4,for:3.2,at:.1},sway:[.03,2.8],arms:[.05,.1,2.4],nod:[.09,3.4],lift:{far:-1.5,at:2.6,for:1.2}}}),W(n,3.7,7.449999999999999,2.5,{kind:`work`,a:k.nau,b:k.hoeLight,c:k.laDark,hat:`band`,hatColor:k.la,hair:`bun`,arms:[[25,60],[60,110]],nod:-12,move:{is:`talk`,in:{x:-3.6,for:3.8,at:.1}}}),W(n,2.3,7.5,2.45,{kind:`work`,a:k.la,b:k.hoeLight,c:k.nauDark,hat:`non`,arms:[[12,20],[30,120]],nod:-10,move:{is:`call`,in:{x:-3.6,for:4.2,at:.1}},hold:(e,t)=>B(e,t.far[0],0,t.far[0]+.02,-1.25,.05,k.nau)});for(let e of O(26))Z(r,-.9+e*.72,8.6+.5*g(e*1.7),.75,e%3?`#123a30`:`#1d5540`,.03);for(let[e,t]of[[.2,1],[15.9,-1]])for(let n of O(9))l(r,{sway:[.045,3.4],phase:n*.5+e},r=>er(r,e,8.6,3.6-n*.18,-h/2+t*(n*.2-.2),n%2?`#17483a`:`#2a6b4a`,.03,.09),{x:e,y:8.6})},(e,t,n,r,i)=>{K(e,`#a92c17`,`#d9622c`,`#f2b04a`,`#f8dc97`),q(e,8,3.4,1.35,`#fbe7a6`,30,`#ffe9a0`),J(e,2.4,1.5,.95,1,[`#f2c27a`,`#e08a4a`,k.sonDark]),J(e,13.8,1.2,1.05,-1,[`#f2c27a`,`#e08a4a`,k.sonDark]),J(e,12,3.1,.55,1,[`#f6d190`,`#e59a55`,k.sonDark]),Y(t,e=>5-1.1*Math.abs(g(e*.42+.7))-.25*g(e*1.9),N(t,0,3.6,0,6.6,`#a14322`,`#d98a48`),{rows:6,tone:`#5a1d1055`});for(let e of O(17))si(t,.1+e*1,6.6+.2*g(e),1.7+i()*.5,[k.son,k.hoe,k.cham,k.la][e%4],e%2?1:-1);for(let e of O(60))B(t,-.9+e*.3,7,-.9+e*.3+.06,5.35+.25*g(e*1.3),.03,k.nauDark);rt(t,i,34,(e,t)=>[-.9+.3+e*.52,7.2+e%3*.2,1.35],e=>({kind:`work`,a:us[e%4],b:k.hoeLight,c:k.nauDark,hat:e%3?`non`:`helmet`,dir:e<17?1:-1,arms:[[20,40],[70,150]],move:{hop:[.12,.8],sway:[.06,1.6],phase:e*.32}})),I(n,[[3.2,8.6,1],[5.2,7.2],[6.9,6.35],[8.2,6.12],[9.6,6.4],[11.2,7.3],[13,8.6,1]],N(n,0,6,0,8.6,`#7a8a3a`,`#46602f`),.045);for(let e of O(26))Z(n,4+e*.32,7.9-1.5*g(e/25*h)+i()*.4,.2,e%2?k.la:k.laDark,.02);let a=W(n,8.05,6.35,3.5,{...ls,pattern:`#f7d272`,arms:[[30,62],[158,172]],move:{lift:{far:-2.3,at:.8,for:1.7},arms:[.05,.1,1.6],sway:[.03,3.2],yaw:[.3,6]},hold:(e,t)=>ii(e,t.far[0],t.far[1]-.07,.6,-1.45),behind:(e,t)=>I(e,[[-.05,-.7],[-.2,-.5],[-.42,-.3],[-.5,-.05,1],[-.3,-.1],[-.2,-.02,1],[-.06,-.2],[.05,-.6]],k.son,t)});P(u(n,{in:{fade:0,size:.2,at:1.9,for:1.2},glim:[.4,1.6]}),a.far[0]+.1,a.far[1]-1.3,2.2,`#fff0b0`,.8),W(n,5.2,7.3,2.6,{kind:`armor`,a:k.cham,b:k.chamLight,c:k.nauDark,hat:`helmet`,beard:1,arms:[[20,40],[60,100]],move:{arms:[.05,.16,.8],hop:[.05,.8],yaw:[.35,5]},hold:(e,t)=>B(e,t.far[0],0,t.far[0],-1.35,.05,k.nau)}),W(n,11,7.3,2.6,{kind:`armor`,a:k.sonDark,b:k.son,c:k.nauDark,hat:`helmet`,dir:-1,beard:1,arms:[[20,40],[60,100]],move:{arms:[.05,.16,.8],hop:[.05,.8],yaw:[.35,5],phase:1.2},hold:(e,t)=>B(e,t.far[0],0,t.far[0],-1.35,.05,k.nau)}),si(u(n,{sway:[.05,2.7]}),3.7,8.2,5,k.son,-1,k.hoe),si(u(n,{sway:[.05,2.7]}),12.6,8.2,5.2,k.son,1,k.hoe);for(let e of O(30))Z(r,-.9+e*.62,9+.3*g(e*2.1),.7,e%2?`#3a2417`:`#54331c`,.03);for(let[e,t,n]of[[.6,6.6,k.cham],[15.4,6.9,k.la]])si(r,e,9.6,t,n,e<8?1:-1,k.hoeLight)},(e,t,n,r,i)=>{K(e,`#f0b277`,`#f6d3a0`,`#f9ead0`,`#cfe0d2`),q(e,11.8,2.7,.8,k.son),J(e,4.2,1.6,.8,1,[k.cream,`#f0c896`,k.son]),J(e,14.8,1.4,.6,-1,[k.cream,`#f0c896`,k.son]);for(let e of O(22))on(t,i,-.9+e*.85,4.35-.35*i(),1.9,1.2+i()*.7,[`#6f9f8a`,`#8fb898`,`#b5d0a4`],9,.016);Y(t,e=>4.75+.05*g(e*2),`#5f8f7a`,{w:.02}),an(t,4.8,.35,`#fbf0da`),or(t,i,4.9,9.6,[`#a9cfc4`,`#4f94a0`,`#1f5a80`],{n:120,col:`#f6fbeeaa`}),$(n,i,5,6.35,3.1,1,`king`,{inside:e=>{},move:{in:{x:-1.7,for:4.5,at:0}}}),W(n,6.6,6.1,2.35,{...ls,pattern:`#f7d272`,arms:[[62,84],[70,92]],nod:6,move:{is:`bow`,arms:[.04,.04,3.6],lift:{near:-.7,far:-.7,at:3,for:1.6}}}),W(n,3.7,6.12,1.75,{kind:`robe`,a:k.cham,b:k.hoe,hat:`cap`,hatColor:`#2a1d18`,arms:[[40,95],[45,95]]}),W(n,2.45,6.12,1.75,{kind:`robe`,a:k.la,b:k.hoe,hat:`cap`,hatColor:`#2a1d18`,arms:[[40,95],[45,95]]}),ii(u(n,{in:{x:-.35,y:.75,turn:.5,at:3,for:1.6},sway:[.03,3.6]}),7.75,5.02,1.5,.02),P(u(n,{in:{fade:0,at:1,for:3},glim:[.35,3]}),11.3,5.7,3,`#ffe49a`,.7),ec(n,11.2,6.7,5,2.3,`#fdfae6`),lt(n,11.7,6.25,3,-1,{neck:1.15,move:{in:{y:2.7,x:.9,turn:.3,at:.7,for:3.6,water:6.55}}}),I(n,[[9.2,6.65,1],[10.3,6.52],[11.3,6.62],[12.6,6.5],[14.1,6.68,1],[12.4,6.86],[10.2,6.86]],`#4f94a0`,0),F(n,[[8.8,6.64],[10,6.5],[11.3,6.62],[12.6,6.48],[13.8,6.66]],.06,`#fdfae6`),d(n,18,e=>z(e,9+i()*4.6,6.4-i()*.6,.04+i()*.05,`#fdfae6`,.014),{pass:{by:[[0,.3],[0,-.35],[0,-.45],[0,.35]],for:1.9}}),ds(r,i,-.9,2.6,5.2,13),ds(r,i,13.6,G,4.6,12);for(let[e,t,n]of[[1.6,8.5,1],[3.4,8.9,.8],[13,8.7,1],[14.9,8.3,.8]])rr(r,e,t,n,`#3d7a5c`);nr(r,1.9,8.4,.75),nr(r,14.6,8.2,.7),nr(r,13.2,8.6,.5,`#f6d8c6`)},(e,t,n,r,i)=>{K(e,`#f3cf96`,[.13,`#f8e6bd`],[.17,`#8cc4b8`],[.36,`#2f8592`],[.7,`#164a74`],[1,`#0a2344`]);for(let t of O(11))l(e,{sway:[.02,7],glim:[.75,4.6]},e=>{let n=1+t*1.5+i();e.beginPath(),e.moveTo(n,1.1),e.lineTo(n+.5+i()*.5,1.1),e.lineTo(n-1.2+i(),9.6),e.lineTo(n-2.6,9.6),e.closePath(),e.fillStyle=`#fff7c630`,e.fill()},{kind:`air`,x:1.5+t*1.5,y:1,res:.25});F(t,O(60,e=>[-.9+e*.31,1.12+.07*g(e*.9)]),.07,`#fffbe6`,{taper:!1});for(let e of O(5))for(let n of O(9)){let n=-.9+i()*18,r=1.35+e*.22;F(t,[[n,r],[n+.5,r+.05],[n+1.1,r-.02]],.04,`#e9fbe866`)}$(t,i,5.2,1.05,1.5,1,`king`),W(t,5.95,.95,1.05,{...ls,arms:[[60,80],[66,88]],nod:10,move:`bow`}),Y(t,e=>8.1-.5*g(e*.6+1)-.2*g(e*1.7),N(t,0,7.4,0,9.6,`#1b4f63`,`#0b2842`),{rows:3,tone:`#06182e88`});let a=O(30,e=>{let t=e/29;return[D(6.3,9.2,t)+.5*g(t*5),D(1.3,5.4,t)]});l(n,{in:{fade:0,at:.6,for:4.4},glim:[.3,2.8]},e=>{for(let[t,n]of[[1.5,`#fff0a022`],[.9,`#fff0a044`],[.42,`#fff6c888`],[.14,`#fffdf0`]])F(e,a,t,n,{raw:!0})},{kind:`air`}),d(n,60,e=>{let t=a[Math.floor(i()*30)];z(e,t[0]+(i()-.5)*1.5,t[1]+(i()-.5)*.8,.02+i()*.05,`#fff6cc`)},{pass:{by:[.25,-1.5],for:6}},{parts:4}),P(u(n,{ride:`turtle`}),9.6,5.3,3.2,`#ffeaa0`,.7),lt(n,9.3,5.1,3.7,1,{turn:.42,neck:.15,move:{go:{path:[[-3.6,-3.5],[-3.1,-2.3],[-1.7,-1.1],[0,0]],once:!0,at:.3,for:6},in:{turn:.35,size:.45,at:.3,for:4.6}}}),ii(u(n,{ride:`turtle`,still:!0,yaw:[.25,4]}),12.25,5.05,2.5,2.05);for(let[e,t,r,i,a]of[[3.2,3.9,1.3,1,k.son],[2.2,5.2,1,1,k.hoe],[13.8,3.2,1.15,-1,k.son],[14.6,4.6,.9,-1,k.hong]])st(n,e,t,r,.12,i,{body:a,fin:k.hoeLight,move:{go:{path:[[0,0],[.5*i,.25],[.9*i,.1],[.4*i,-.2]],for:9+r*2}}});for(let[e,t,n]of[[.4,9,4.4],[2.2,6,2.6],[13.4,6,2.8],[15.6,9,4.8]])for(let a of O(t)){let o=e+(a-t/2)*.22,s=n*(.6+i()*.5);l(r,{},e=>I(e,[[o-.09,9.6],[o-.2,9.6-s*.4],[o+.12,9.6-s*.72],[o-.05+(i()-.5)*.5,9.6-s,1],[o+.24,9.6-s*.68],[o-.02,9.6-s*.38],[o+.1,9.6]],a%2?`#0e3a40`:`#1b5a50`,.026),{kind:`tree`,x:o,y:9.6,h:s,soft:2.6})}for(let[e,t,n]of[[5.3,9.3,.9],[7,9.5,.6],[10.8,9.4,.8]])I(r,R(e,t,n,n*.6,0,9),`#0c2a3c`,.04);d(r,34,e=>{z(e,1+i()*14,2+i()*6,.03+i()*.09,`#e6fbf022`,.016,`#e6fbf0aa`)},{pass:{by:[.3,-2.4],for:7}},{parts:5})}];let nc=[`#1f5a5f`,`#5fa8a0`,`#b5dccb`,k.cream],rc={kind:`robe`,a:`#1f7a6a`,b:k.hoe,hat:`crown`,beard:1.6,pattern:`#7fc4ac`},ic={body:`#e2a12a`,scale:`#f9dc8a`,belly:k.cream,fin:k.son,mane:`#ef7a2c`},ac=[k.son,k.hoe,`#5f7f9a`,`#6f8a4a`,k.hong,`#8a6a9a`,`#d9742c`],oc=(e,t,n,r,i,a,o=60)=>{let s=O(16,e=>{let t=D(n,r,e/15);return[i(t),t]}),c=O(16,e=>{let t=D(r,n,e/15);return[a(t),t]});j(e,[...s,...c]),e.fillStyle=N(e,0,n,0,r,`#fbfdf4`,`#cfe9df`,`#9fd0c8`),e.fill(),d(e,o,(e,s)=>{let c=(s+t()*.8)/o,l=t()*.4;F(e,O(8,e=>{let o=D(n,r,l+(1-l)*(e/7)*(.6+t()*.02));return[D(i(o),a(o),c)+.03*g(o*3+s),o]}),.03+t()*.05,s%3?`#ffffff`:s%2?`#5fa8a088`:`#2f7f8455`)},{pass:{by:[0,.34*(r-n)],for:.7+.12*(r-n),fade:.42}},{parts:4,res:.6}),F(e,s,.045,k.ink,{raw:!0,taper:!1}),F(e,c,.045,k.ink,{raw:!0,taper:!1})};var sc=[(e,t,n,r,i)=>{K(e,`#d9542a`,`#ef9040`,`#f8c868`,`#f3dc9c`),q(e,3,2.2,1.15,`#fdf0b0`,24,`#ffdf80`),Y(e,e=>5.2-.8*v(g(e*.4+.5)),N(e,0,4,0,6,`#c98a4a`,`#b0703a`),{rows:4,tone:`#6a2a1033`}),t.fillStyle=N(t,0,5.5,0,9.6,`#d9a860`,`#a8703a`),t.fillRect(-.9,5.6,17.799999999999997,5),F(t,[[-.9,5.6],[8,5.55],[G,5.62]],.04);for(let e of O(7))for(let n of O(19-e)){let r=.5+e*.13,a=-.9+n*r*1.9+e%2*r,o=5.75+e*.42+e*e*.03;F(t,[[a,o,1],[a+r*.5,o+.12+i()*.1,1],[a+r*1.1,o-.04,1],[a+r*1.9,o+.05,1]],.04,`#5a2f1a`),F(t,[[a+r*.5,o+.14,1],[a+r*(.4+i()*.3),o+.42+e*.03,1]],.035,`#5a2f1a`)}for(let e of O(34)){let n=-.9+e*.54+i()*.2,r=5.75+e%3*.12;F(t,[[n,r],[n+.03,r-.3],[n+.2,r-.38],[n+.28,r-.2]],.026,`#8a6a2a`)}for(let[e,n]of[[2,1],[3.2,1.05]])W(t,e,6.75,1.9*n,{kind:`work`,a:e<3?k.nau:k.cream,b:k.hoeLight,c:k.nauDark,hat:e<3?`non`:void 0,hair:`low`,arms:[[20,40],[110,150]],nod:-22,mood:`sad`,move:e<3?`call`:`talk`});W(t,4.35,6.85,1.2,{kind:`yem`,a:k.son,c:k.nau,hair:`kid`,head:1.5,arms:[[10,20],[80,130]],nod:-16,mood:`sad`,move:{hop:[.12,.7]}}),at(n,[[13.6,2.7],[14.6,1.9],[15.6,2.8],[14.8,4],[13,4.3],[11.2,3.7],[9.6,2.7],[8.4,3.2],[7.2,4.5]],.38,{side:1,legs:[.3,.62],body:`#4a8a7a`,move:{in:{x:4.5,y:-1.6,for:4},wave:1.3}}),W(n,10.9,5.6,3.7,{...rc,move:{air:!0,in:{y:-2.2,fade:0,at:.5,for:2.6},sway:[.03,4],arms:[.05,.05,2.6],nod:[.1,2.6],lift:{near:-.6,far:-.6,at:2.2,for:1.4}},dir:-1,arms:[[60,84],[84,104]],hold:()=>{},front:(e,t,n)=>{let r=(t.near[0]+t.far[0])/2+.01,i=Math.min(t.near[1],t.far[1])-.02;V(e,r-.05,i-.02,.26,.3,`#fbf0cf`,n);for(let t of O(5))H(e,[[r-.01+t*.045,i+.04],[r-.01+t*.045,i+.23]],n*.9,k.sonDark);for(let t of[-.05,.25])V(e,r-.08,i+t,.32,.04,k.hoe,n*.8)}});for(let[e,t,r,i]of[[9,5.7,1.2,1],[12.8,5.6,1.3,-1],[10.9,6.1,1.6,1],[14.9,5.1,.8,-1]])J(u(n,{in:{x:i*-2.5,fade:0,at:.3,for:2.8}}),e,t,r,i,[k.cream,`#a9d4c4`,`#1f7a6a`]);for(let[e,t]of[[.2,4.6],[16,5.2]]){F(r,[[e,9.6],[e+.15,9.6-t*.5],[e-.1,9.6-t]],.26,`#4a2c1c`);for(let[n,i]of[[.45,1],[.6,-1],[.75,1],[.88,-1]])F(r,[[e+.05,9.6-t*n],[e+i*.6,9.6-t*(n+.12)],[e+i*1.15,9.6-t*(n+.13)],[e+i*1.5,9.6-t*(n+.24)]],.1,`#4a2c1c`)}for(let e of O(14))F(r,[[-.9+e*1.3,9.2,1],[-.9+e*1.3+.6,9,1],[-.9+e*1.3+1.3,9.25,1]],.09,`#4a2412`)},(e,t,n,r,i)=>{K(e,`#6fb8b0`,`#b5dcc4`,`#f3eec8`,`#f0e2ac`),q(e,12.6,1.8,.7,k.son,0,`#ffe9a0`),J(e,4.2,1.2,.9,1),J(e,15,2.6,.6,-1),Y(e,e=>4-1.3*v(g(e*.36+.7)),N(e,0,2.6,0,5,`#8fbca4`,`#b5d0a0`),{rows:6,tone:`#2f604433`}),Y(t,e=>4.55+.1*g(e*1.1),N(t,0,4.5,0,6,`#a5ba5a`,`#6f9448`),{rows:2}),ur(t,i,2.6,4.95,1.9,{stilts:!0}),ur(t,i,14.2,4.95,1.7,{stilts:!0}),on(t,i,.2,3.7,2.2,1.6),on(t,i,16,3.7,2,1.6);for(let[e,n]of[[4.6,7.2],[7.2,9.8],[9.8,12.4]]){for(let r of[e,n])B(t,r,5.1,r,2.9,.08,k.nauDark);l(t,{tip:[.2,3.6],sway:[.012,3.6],phase:e},t=>{let r=e=>3+.35*g(e*h),i=e=>4.5+.25*g(e*h)+.1*g(e*14);F(t,O(9,t=>[D(e,n,t/8),r(t/8)]),.045,k.nauDark,{taper:!1});for(let a of O(19)){let o=a/18;H(t,[[D(e,n,o),r(o)],[D(e,n,Math.min(1,o+.16)),i(Math.min(1,o+.16))]],.014,`#7a5a34`),H(t,[[D(e,n,o),r(o)],[D(e,n,Math.max(0,o-.16)),i(Math.max(0,o-.16))]],.014,`#7a5a34`)}for(let r of O(9))I(t,R(D(e,n,(r+.5)/9),i((r+.5)/9)+.04,.05,.07),k.son,.014)},{x:(e+n)/2,y:3})}W(t,6.2,5.25,1.7,{kind:`work`,a:k.nau,b:k.hoeLight,c:k.cham,hat:`non`,pose:`sit`,beard:1,arms:[[30,80],[40,110]],move:`talk`}),W(t,8.1,5.25,1.7,{kind:`work`,a:k.cham,b:k.hoeLight,c:k.nauDark,hat:`band`,pose:`sit`,dir:-1,arms:[[30,80],[40,110]],move:`talk`}),V(t,6.95,5,.5,.08,k.dat,.02),I(t,R(7.15,4.93,.09,.08),k.cream,.018),n.fillStyle=N(n,0,5.3,0,9.6,`#8fd0c0e8`,`#3f9a98`,`#1f6472`),j(n,[...O(40,e=>[-.9+e*17.8/39,5.35+.07*g(e*.9)]),[G,9.6],[-.9,9.6]]),n.fill(),F(n,O(40,e=>[-.9+e*17.8/39,5.35+.07*g(e*.9)]),.06,`#fdfdf0`,{taper:!1});let a=[];for(let e of O(26))a.push([-.9+.6+e*.66%17,5.85+e*7%5*.27+i()*.1,.62+e*3%4*.12,e]);for(let[e,t,r,i]of a.sort((e,t)=>e[2]-t[2]))st(n,e,t,r,-.08+.12*g(i),1,{body:ac[i%7],fin:ac[(i+1)%7],whisker:i%7<2,bend:.06+.05*g(i*2),move:{pass:{by:[18.6,0],from:(e+1.3)/18.6,for:34-14*r,fade:.05},pace:1.5}});st(n,8.6,6.35,2.5,-.1,1,{move:{go:{path:[[0,0],[.9,-.15],[1.7,.1],[.8,.25]],for:14},in:{x:-7,for:3.6},pace:1.2}}),ct(u(n,{pass:{by:[18.6,0],from:.2,for:30,fade:.05}}),3,7.3,1,0,1),ct(u(n,{pass:{by:[18.6,0],from:.72,for:34,fade:.05}}),12.3,6,.8,0,1),d(n,36,e=>z(e,D(-.9,G,i()),6.2+i()*3,.03+i()*.07,`#ffffff22`,.014,`#f0fff8bb`),{pass:{by:[.4,-1.3],for:4.5}},{parts:4});for(let[e,t,n]of[[2.4,2,1],[13.6,2.2,2]])st(r,e,8.7,t,-.06,1,{body:ac[n],fin:ac[n+1],whisker:!1,move:{pass:{by:[22,0],from:(e+3)/22,for:24,fade:.05}}});ir(r,i,-.9,1.4,9.6,3.4,`#1f5a4a`,18),ir(r,i,14.8,G,9.6,3.6,`#1f5a4a`,18),aa(r,i,[[17,.4],[15.2,.9],[13.4,.5],[12.2,.9]],.22,k.son,22,`#5a4232`,.28)},(e,t,n,r,i)=>{K(e,`#8fc4b4`,`#cfe6cc`,`#f3efcf`,`#cfe4d0`),J(e,2.6,1.1,.9,1),J(e,14,1,.8,-1);for(let[t,n,r]of[[.6,3,6],[3.2,2.2,4.4],[13,2.4,4.8],[15.8,3,6.4]])X(e,i,t,7,n,r,[`#a4b8a8`,`#6f8f84`,`#7fa05a`]);oc(t,i,-.6,2.7,()=>5.6,()=>10.8,60);for(let[e,n,r]of[[3.9,1.9,2.4],[12.4,1.9,2.1],[5.1,1.9,3.9],[11.3,2,4.1]])X(t,i,e,3,n,r,[`#93a89c`,`#647d74`,`#7fa05a`]);I(t,[[4,3.2],[4.8,2.6],[8,2.75],[11.4,2.55],[12.2,3.2],[8,3.4]],`#7f948a`,.045),oc(t,i,2.9,5,e=>4.7-(e-2.9)*.1,e=>11.5+(e-2.9)*.1,80),I(t,[[2.6,5.5],[3.6,4.85],[8,5.05],[12.6,4.8],[13.6,5.5],[8,5.7]],`#71877e`,.045),oc(t,i,5.15,8,e=>3.4-(e-5)*.15,e=>12.8+(e-5)*.15,100);for(let e of[5,6.6,8.2,9.8,11])ui(t,i,e,2.8,.55,`#ffffff`,11),ui(t,i,e+.3,5.05,.75,`#ffffff`,13);st(n,5,4.1,2,2.5,1,{body:`#6f8f4a`,belly:`#e9e0b0`,fin:`#c9702c`,whisker:!1,bend:-.16,move:{pass:{by:[[3.6,3.4],[2.3,.2],[1.1,-1.5],[0,0],[-.8,3.4]],for:3.8,turn:[-3.1,1.5],from:.12},pace:2.4}});for(let[e,t]of[[4.1,2.7],[4.6,2.4],[5.5,2.5]])F(n,[[e,t],[e-.12,t+.4],[e+.02,t+.8]],.05,`#ffffff`);ct(u(n,{pass:{by:[[-1.5,3.2],[-1.6,1.2],[-.8,-1],[0,0],[.25,.25],[.4,.5],[.9,3.4]],for:6.5,turn:[-1.2,.5],from:.08}}),10.6,3.6,2.4,.35,-1,`#e58a68`);for(let[e,t,r]of[[12.2,2.5,.12],[12.55,2.85,.09],[9.4,2.2,.1]])l(n,{pass:{by:[.2,1.1],for:1.6},phase:e},n=>I(n,[[e,t-r*2,1],[e+r,t],[e,t+r],[e-r,t]],`#cfeef0`,.02),{kind:`air`});st(n,7.9,6.2,2.3,-.25,1,{move:{go:{path:[[0,0],[.5,-.5],[.9,-.1],[.3,.25]],for:6},in:{x:-5,y:.6,for:3},pace:1.6}});for(let[e,t,r,i]of[[3.6,6.5,1,2],[12.4,6.4,1.05,3],[11,6.7,.8,5]])st(n,e,t,r,.4*g(i),i%2?1:-1,{body:ac[i],fin:ac[i+1],whisker:!1,move:{hop:[.75,2.2+.3*i],phase:i,pace:2}});Q(n,i,7.1,7.1,1,1.35,nc),Q(r,i,8.9,9.3,2,2.3,nc),un(r,i,-.2,7.4,6.4),un(r,i,16.4,7.8,7)},(e,t,n,r,i)=>{K(e,`#1f6a6a`,`#5faa98`,`#d9e8b8`,`#f8e2a0`),P(e,10.8,2,6,`#fff4c0`,.95),ci(e,10.8,1.9,1.8,7,44,.05,`#fffbe077`),J(e,3,1,1,1,[k.cream,`#b9dcc4`,k.ngoc]),J(e,15.4,1.5,.7,-1,[k.cream,`#b9dcc4`,k.ngoc]),oc(t,i,1.7,8,e=>10.9-(e-1.7)*.08,e=>14+(e-1.7)*.06,80);for(let[e,n,r]of[[10,2,5.6],[15.2,2.6,6.2],[16.6,2.2,5]])X(t,i,e,7.4,n,r,[`#93a89a`,`#55736a`,k.la],.045);for(let e of[10.75,14.15])V(t,e-.24,1.5,.48,1.9,`#d9b98a`,.035),V(t,e-.13,1.7,.26,1.5,k.son,.024),V(t,e-.32,3.3,.64,.18,`#b99864`,.03);V(t,10.4,1.3,4.1,.36,`#d9b98a`,.035);for(let e of O(7))z(t,10.95+e*.5,1.48,.07,k.son,.018);cr(t,12.45,1.32,5.3,.5,k.dat,.6,.034),V(t,11.55,.42,1.8,.42,`#d9b98a`,.03);for(let e of[11.9,12.45,13])dr(t,e,.84,.28,.32,k.sonDark,.018);cr(t,12.45,.44,2.9,.46,k.dat,.65,.032);for(let e of O(5))ui(t,i,11.2+e*.6,7,.8,`#ffffff`,11);sr(u(n,{in:{x:-4.2,y:1.9,size:.62,at:.2,for:3}}),3.6,5.2,5,1,nc),Q(n,i,6.8,6.8,1,1.5,nc,{}),d(n,52,e=>{let t=i(),n=[D(5.2,9,t),D(5,3,t)-.7*g(t*h)];z(e,n[0]+(i()-.5)*1.2,n[1]+.7+i()*1,.03+i()*.08,k.cream,.018)},{pass:{by:[[-.5,.7],[0,-.3],[.3,-.1],[.5,1.2]],for:1.8}},{parts:4}),l(n,{in:{fade:0,at:1.4,for:1.4},glim:[.5,1.4]},e=>{for(let t of[-.3,0,.3])F(e,[[5,5.7+t],[6,4.6+t*.7],[7.1,3.95+t*.5]],.09,`#ffffffcc`)},{kind:`air`}),P(u(n,{ride:`leaper`}),8.8,3.1,2.6,`#fff0b0`,.8),st(n,8.7,3.15,3.7,-.55,1,{bend:.16,move:{name:`leaper`,go:{path:[[-5.6,3.6],[-6.4,3.4],[-4.6,2],[-1.7,-.4],[0,0]],once:!0,at:.3,for:5},in:{turn:.5,at:1.2,for:3},sway:[.05,2.2],hop:[.05,2.2],pace:1.7}}),Q(r,i,9,9.4,2,2.5,nc),d(r,24,e=>z(e,1+i()*14,5+i()*3.2,.06+i()*.1,`#ffffffcc`,.02),{pass:{by:[[-.5,1.6],[.1,-.7],[.5,-.4],[.9,1.9]],for:2.3}},{parts:4})},(e,t,n,r,i)=>{K(e,`#24405a`,`#4f7f8f`,`#a9c4a8`,`#d9d8a0`);for(let[t,n,r,i]of[[2,.6,1.3,1],[5.6,.3,1.1,-1],[9.4,.4,1.2,1],[13.4,.5,1.3,-1],[16,1.2,.9,1]])J(e,t,n,r,i,[`#cfdcd8`,`#8fb0b4`,`#1f3f55`]);P(e,7.4,3.2,5,`#ffe9a0`,.8),Y(t,e=>6-.6*v(g(e*.45)),N(t,0,5.2,0,8,`#6f9f70`,`#3f7050`),{rows:4}),oc(t,i,5,7.6,()=>13,()=>14.4,30);for(let[e,n,r]of[[12.6,1.4,2.4],[15,1.7,3],[16.5,1.5,2.4]])X(t,i,e,7.4,n,r,[`#93a89a`,`#55736a`,k.la]);t.fillStyle=N(t,0,7.2,0,9.6,`#9fd0c8`,`#3f8f94`),t.fillRect(-.9,7.4,17.799999999999997,3),F(t,[[11.6,7.42],[14,7.38],[G,7.44]],.05,`#ffffff`),I(t,[[-.9,6.75,1],[6,6.7],[10.4,6.8],[12,7.4],[12.9,8.6],[13.2,9.7,1],[-.9,9.7,1]],N(t,0,6.6,0,9.6,`#8fae58`,`#4f7a40`),.045);for(let e of O(5))l(t,{push:[.035,1.5],phase:e},e=>{for(let t of O(22)){let t=-.9+i()*11.4,n=7.05+i()*2.4;for(let r of[-.06,0,.06])H(e,[[t,n],[t+r,n-.24]],.02,`#c9dc78`)}},{kind:`air`,s:1,dir:1});at(n,[[10.9,2.6],[9.6,1.7],[8,1.9],[7,3.1],[5.7,4.1],[4,3.7],[3,2.4],[1.7,2],[.7,3.1],[-.2,4.6]],.6,{...ic,side:-1,legs:[.22,.56],nod:.1,move:{wave:1.35,in:{x:5.5,y:4.4,size:.4,turn:-.5,at:.1,for:4.2},go:{path:[[0,0],[.5,-.35],[.9,.05],[.3,.35]],for:9}}});for(let[e,t,r,i]of[[5.2,4.9,.8,1],[9.9,4.2,.75,-1],[2,4.6,.7,1]])J(n,e,t,r,i,[`#eef2e0`,`#a9c8c0`,`#2f6470`]);for(let[e,t]of[[0,3.6],[1,5],[2,6.6],[3,8]])W(n,t,7.1,1.7,{kind:e%2?`coat`:`work`,a:[k.nau,k.la,k.cham,k.son][e],b:k.cream,c:[k.cham,k.son,k.nauDark,k.la][e],hat:e%2?void 0:`non`,hair:`low`,dir:e<2?1:-1,arms:[[130,160],[140,165]],mood:`wide`,nod:-14,move:`cheer`});dt(n,10.3,7.15,1.6,-1),W(n,1.9,7.15,1.2,{kind:`yem`,a:k.son,c:k.hoe,hair:`kid`,head:1.5,arms:[[130,160],[140,165]],mood:`wide`,move:{hop:[.3,.6],sway:[.1,1.2],yaw:[.7,2.4]}}),J(r,.6,0,2,1,[`#8fa8b0`,`#5f8090`,`#14283a`]),J(r,15.6,-.1,2,-1,[`#8fa8b0`,`#5f8090`,`#14283a`]);for(let[e,t,n]of[[1.4,9.2,1.2],[3.6,9.5,.9],[13.4,9.3,1.2],[15.4,9,1]])rr(r,e,t,n,`#2f6a50`);nr(r,1.8,8.9,.7),nr(r,14.6,8.8,.7)}];let cc={kind:`robe`,a:`#8c2f6a`,b:k.hoe,hat:`crown`,beard:1,pattern:`#d98ab0`},lc={kind:`coat`,a:k.son,b:k.son,c:`#2f7f7a`,hair:`old`,old:!0},uc={kind:`robe`,a:k.dat,b:k.hoe,hair:`bald`},dc={body:`#6f8f4a`,scale:`#9ab566`,belly:`#d9b878`,fin:`#4a6f3a`,mane:`#b98a4a`,horn:`#d9c49a`,asleep:!0},el=(e,t,n,r,i,a={})=>{at(e,[[-1.1,-1.05],[-.1,-1.62],[1.5,-1.5],[3,-1],[4.6,-.5],[6.4,-.05]].map(([e,t])=>[n+e*i,r+t*i]),.62*i,{...dc,side:1,legs:[.24],move:{wave:.18,pace:.6,puff:[.018,4.4],still:!0},...a}),I(e,[[n-.9*i,r+.5*i,1],[n-.6*i,r-.4*i],[n+.4*i,r-.95*i],[n+2.2*i,r-.75*i],[n+4.4*i,r-.1*i],[n+7.4*i,r+.3*i,1],[n+7.4*i,r+3*i,1],[n-.9*i,r+3*i,1]],N(e,0,r-i,0,r+2*i,a.g0??`#86a552`,a.g1??`#4a7040`),.045);for(let o of O(26))Z(e,n+o/25*6.6*i,r-(.78-o/25*.85)*i+.1*i*g(o*2)+t()*.3*i,.2*i,o%2?a.t0??k.la:a.t1??k.laDark,.02)};var tl=[(e,t,n,r,i)=>{K(e,`#e8935a`,`#f6c07a`,`#fbe4ac`,`#f0e6c4`),q(e,5.4,2.5,1,k.son,0,`#ffdc90`),J(e,2,1.1,.85,1),J(e,10.4,.8,.9,-1);for(let[t,n,r]of[[7.4,1.6,.6],[8.3,1.2,.55]])ut(u(e,{pass:{by:[[-6,.6],[0,0],[5,-.7],[9,-.3]],from:.36,for:32,fade:.06}}),t,n,r,-.1,1);Y(e,e=>4.4-1.1*v(g(e*.36+.2))-.12*g(e*1.8),N(e,0,3,0,5.4,`#a9b48a`,`#c9c08a`),{rows:6,tone:`#4a5a3033`}),Y(t,e=>5.05+.08*g(e),`#8fa85a`,{rows:1,w:.03});for(let e of O(9))on(t,i,-.5+e*1.1,4.75,1.2,.8,void 0,9,.018);ur(t,i,3.4,5.15,1),ur(t,i,1.4,5.15,.9),or(t,i,5.2,9.6,[`#b9d4b8`,`#5f9f9f`,`#2a6480`],{n:110,col:`#fff8e0aa`}),d(t,11,(e,t)=>F(e,[[4.9-i()*.7,5.35+t*.13],[5.4,5.38+t*.13],[5.9+i()*.7,5.34+t*.13]],.05,`#e8674088`),{push:[.14,3],glim:[.4,2.2]}),el(n,i,11.4,6.2,1.12),un(n,i,14.4,5.7,2.4),un(n,i,15.9,6.1,1.9),$(n,i,4.2,6.45,2.6,1,`king`,{move:{in:{x:-5.6,for:7,at:0},sway:[.03,3.2]}}),W(n,5.1,6.25,2.3,{...cc,arms:[[20,34],[100,106]],mood:`wide`,move:{is:`point`,ride:`boat`,lift:{far:-1.6,at:3.6,for:1.2}}}),W(n,3.3,6.25,1.8,{kind:`armor`,a:k.cham,b:k.chamLight,c:k.nauDark,hat:`helmet`,arms:[[20,40],[60,100]],hold:(e,t)=>B(e,t.far[0],0,t.far[0],-1.35,.05,k.nau)}),W(n,2.35,6.25,1.75,{kind:`robe`,a:k.la,b:k.hoe,hat:`cap`,hatColor:`#2a1d18`,arms:[[20,60],[40,90]],move:`talk`}),si(u(n,{ride:`boat`}),1.35,6.3,3.4,k.son,-1,k.hoe),li(u(n,{ride:`boat`}),4.4,6.75,3,2.3,`#fff8e0`),ir(r,i,-.9,2.8,9.6,2.9,`#2f5a3a`,26),ir(r,i,12.8,G,9.6,2.6,`#2f5a3a`,24);for(let[e,t,n]of[[4.4,9,.9],[11.2,9.2,.9]])rr(r,e,t,n,`#3f7a50`);nr(r,4.6,8.8,.6),nr(r,11,9,.55)},(e,t,n,r,i)=>{K(e,`#10183a`,`#2a3a68`,`#5f6f94`,`#b5a894`),rn(e,i,130,3.8),nn(e,9.4,2.6,1.35),J(e,3,1.6,.9,1,[`#6f80a8`,`#95a4c0`,`#1a2448`]),J(e,14.6,1.4,.8,-1,[`#6f80a8`,`#95a4c0`,`#1a2448`]),Y(e,e=>4.9-.9*v(g(e*.4+1.4)),N(e,0,3.8,0,6,`#3a4a78`,`#5f6f90`),{rows:5,tone:`#0f183a66`}),or(t,i,5.5,9.6,[`#5f7a98`,`#2a4a70`,`#142a4a`],{n:80,col:`#e6e6d066`}),an(t,5.6,.5,`#d0d8dc`,`99`),I(n,[[4.6,9.6,1],[5.4,7.6],[6.8,6.4],[8.4,5.75],[10.2,5.65],[12,6.1],[14,6.6],[17,6.9,1],[17,9.6,1]],N(n,0,5.6,0,9.2,`#55744f`,`#1f3a3c`),.05),I(n,[[-.9,7,1],[2,6.85],[4.4,7.05],[6,7.7],[6.6,9.6,1],[-.9,9.6,1]],N(n,0,6.8,0,9.2,`#47604a`,`#1c3236`),.045);for(let e of O(26))Z(n,5.8+e*.42,7.7-1.5*g(e/25*2.4+.3)+i()*.6,.22,e%2?`#3f6448`:`#2a4a40`,.018);un(n,i,13.4,6.5,4,[`#1c3a38`,`#2f5a48`]),P(u(n,{in:{fade:0,size:.4,at:.5,for:3.4},puff:[.06,4]}),9.4,3.9,3,`#ffd9a0`,.55),W(n,9.4,5.8,3.4,{...lc,move:{in:{y:.5,fade:0,at:.8,for:3.4},sway:[.03,3.6],arms:[.05,.2,2.6],nod:[.1,2.6],lift:{far:-1,at:3,for:1.4}},dir:-1,arms:[[28,50],[92,112]],nod:6,hold:(e,t,n)=>{H(e,[[t.near[0]+.03,t.near[1]-.16],[t.near[0]+.07,0]],n*1.8,k.nauDark)}});for(let[e,t,r]of[[1,2.3,{kind:`work`,a:k.nau,b:k.hoeLight,c:k.cham,hat:`band`,arms:[[60,110],[64,114]]}],[2.7,2.2,{kind:`coat`,a:k.la,b:k.cream,c:k.nauDark,hair:`low`,arms:[[60,110],[64,114]]}],[4.3,2.3,{kind:`work`,a:k.cham,b:k.hoeLight,c:k.nauDark,hair:`bun`,beard:1,arms:[[40,90],[60,100]]}]])W(n,e,7.35,t,{...r,pose:`kneel`,nod:-18,mood:`wide`,move:{sway:[.12,4.2],nod:[.1,4.2],arms:[.1,.1,4.2],phase:e*.3}});ri(n,3.5,6.7,.24,k.hoe),dn(r,i,-.2,9.8,9.6,.06,`#2a4a40`,`#3f6a50`,.26),dn(r,i,16.6,9.8,9,-.05,`#2a4a40`,`#3f6a50`,.26),ua(r,i,-.9,17,9.5,.75,[`#16302e`,`#24463a`],Z);for(let e of O(18)){let t=1.5+i()*13,n=5.2+i()*3.2;l(r,{go:{path:[[0,0],[.5,-.4],[.2,-.8],[-.4,-.3]],for:8+e%5*1.7,shift:e},glim:[.95,2.2+e%4*.5]},e=>{P(e,t,n,.3,`#e6f59a`,.9),z(e,t,n,.035,`#fbffd0`)},{kind:`motes`})}},(e,t,n,r,a)=>{K(e,`#1c1c44`,`#4a3a6a`,`#a4687a`,`#e0a078`),rn(e,a,90,2.6),nn(e,13,1.4,.6),J(e,3.4,1.2,.9,1,[`#8a7098`,`#b590a4`,`#2a2048`]),P(t,8,2.6,3.4,`#ffe6b0`,.9),d(t,84,(e,t)=>{let n=a(),r=n*9+a();z(e,8+g(r)*(.3+n*1.3),4.4-n*4.4,.025+a()*.05,t%3?`#fff0c0`:`#ff9a7a`)},{pass:{by:[[-.25,.9],[.2,.2],[-.15,-.6],[.2,-1.4]],for:4.5,fade:.25}},{parts:5}),t.globalAlpha=.45,W(t,8,4.45,2.7,{...lc,move:{air:!0,cast:!1,pass:{by:[[0,.1],[0,0],[.15,-.7],[-.1,-2.2]],from:.28,for:11,fade:.3},sway:[.05,4],arms:[.1,.16,4]},arms:[[40,70],[60,100]],mood:`shut`}),t.globalAlpha=1;for(let[e,n,r,i]of[[7,4.4,.6,1],[9,4.45,.65,-1]])J(t,e,n,r,i,[`#fbe6d0`,`#e0b0a0`,`#7a3a5a`]);let o=e=>4.75-.55*Math.exp(-(((e-8)/2.6)**2))+.06*g(e*2);j(n,[...O(60,e=>[D(-.9,G,e/59),o(D(-.9,G,e/59))]),[G,9.6],[-.9,9.6]]),n.fillStyle=N(n,0,4.2,0,9.6,`#7a4a30`,`#5a3028`,`#2f1a20`),n.fill();for(let e of O(6))F(n,O(30,t=>{let n=D(-.9,G,t/29);return[n,o(n)+.75+e*.72+i(n*.5,e)*.3]}),.05,e%2?`#a8683c88`:`#2a141088`,{taper:!1});for(let e of O(46)){let t=D(-.9,G,a()),r=5.3+a()*4;I(n,R(t,r,.08+a()*.16,.06+a()*.1,a()*3,7),e%3?`#96603c`:`#c09a6a`,.02)}j(n,[...O(60,e=>[D(-.9,G,e/59),o(D(-.9,G,e/59))]),...O(60,e=>[D(G,-.9,e/59),o(D(G,-.9,e/59))+.32])]),n.fillStyle=`#4f7a44`,n.fill(),F(n,O(60,e=>[D(-.9,G,e/59),o(D(-.9,G,e/59))]),.045);for(let e of O(44))Z(n,-.9+e*.41,o(-.9+e*.41)+.02,.2,e%2?`#5f8a48`:`#38603e`,.018);for(let[e,t]of[[1.4,1.7],[3,1.3],[13.2,1.5],[14.9,1.9]])un(n,a,e,o(e)+.05,t);P(n,5.5,6.2,3.6,`#ffc860`,.6),P(n,10.6,6.4,3.6,`#ffc860`,.6),at(n,[[4.6,5.9],[5.6,5.55],[6.7,6],[7.9,6.55],[9.4,6.2],[10.8,5.75],[12.2,6.2],[13.6,6.7],[15.2,6.2],[17.2,5.9]],.48,{side:1,legs:[.22,.58],body:`#e2a12a`,scale:`#f9dc8a`,belly:`#fbf0cc`,fin:`#ef7a2c`,mane:k.son,move:{wave:1.2,pace:.9,in:{x:5.5,fade:0,at:.4,for:5}}}),d(n,90,e=>{z(e,-.9+a()*17,5.7+a()*1.3,.02+a()*.04,`#ffe9a0`)},{pass:{by:[[1.6,0],[.5,-.12],[-.5,.12],[-1.6,0]],for:6,fade:.25}},{parts:4});for(let[e,t]of[[-.9,1],[G,-1]])for(let n of O(6))F(r,[[e,5.2+n*.8],[e+t*(.8+a()),5.7+n*.75],[e+t*(1.2+a()*1.4),6.6+n*.7]],.12-n*.008,`#2a1612`);for(let e of O(9))I(r,R(-.9+1+e*2,9.5,1.2,.5+.2*a(),0,9),e%2?`#2a1620`:`#3a2024`,.04)},(e,t,n,r,i)=>{K(e,`#5fa8b4`,`#a9d8cc`,`#f3efcc`,`#f6dca4`),q(e,4.2,2.1,.85,k.son,0,`#ffe9a0`),J(e,2,1,.8,1),J(e,12.9,1.1,1,-1),J(e,6.4,2.6,.5,1);for(let[t,n,r]of[[10.6,2.2,.6],[11.5,1.8,.5]])ut(u(e,{pass:{by:[[-7,.8],[0,0],[3,-.6],[6,-.2]],from:.5,for:30,fade:.06}}),t,n,r,-.12,1);Y(e,e=>4.6-v(g(e*.38+.8)),N(e,0,3.4,0,5.6,`#8fbca4`,`#b9cf9c`),{rows:5,tone:`#2f604433`}),Y(t,e=>5.6-.5*Math.exp(-(((e-9)/5)**2)),N(t,0,5,0,8,`#93b45c`,`#5f8a48`),{rows:2}),l(t,{in:{tilt:-1.55,at:.4,for:2},still:!0},e=>ni(e,12.4,5.35,4,2.9),{x:12.4,y:5.35}),l(t,{in:{tilt:-1.55,at:.8,for:2},still:!0},e=>ni(e,4.2,5.45,2.9,2.1),{x:4.2,y:5.45});for(let e of[1.4,2.4,15.2,16.2])on(t,i,e,4.5,1.9,1.5,void 0,18);I(n,[[-.9,6.9,1],[3,6.75],[5.4,6.4],[8,6.15],[10.6,6.4],[13,6.75],[17,6.9,1],[17,9.6,1],[-.9,9.6,1]],N(n,0,6.1,0,9.2,`#8fae58`,`#4a7040`),.045),l(n,{in:{y:5.6,at:1.2,for:4.4,water:6.25},stands:!0},e=>ei(e,8,6.2,5.35),{x:8,y:6.2});for(let e of O(7)){let t=1+e*.16;V(n,8-t,6.2+e*.13,t*2,.13,e%2?`#d9bf98`:`#c8a880`,.022)}un(n,i,5.5,6.55,3.1),un(n,i,10.8,6.55,2.9),W(n,2.9,7.05,2.3,{...cc,arms:[[24,40],[92,104]],move:{is:`point`,in:{x:-2.4,for:3},lift:{far:-1.4,at:1.8,for:1.4}}}),W(n,1.5,7.05,1.95,{kind:`robe`,a:k.cham,b:k.hoe,hat:`cap`,hatColor:`#2a1d18`,arms:[[40,90],[46,92]],move:{is:`bow`,in:{x:-2.4,for:3.4}}}),W(n,12.6,7.05,2.1,{...uc,dir:-1,arms:[[60,112],[64,116]],mood:`shut`,move:`pray`}),W(n,13.8,7.05,2.1,{...uc,a:k.hoe,b:k.dat,dir:-1,arms:[[60,112],[64,116]],move:`pray`}),W(n,15,7.1,1.4,{...uc,dir:-1,head:1.4,arms:[[60,112],[64,116]],move:`pray`}),aa(r,i,[[-.9,1.6],[.6,.9],[1.8,.8],[3,.2]],.24,`#fbf3ea`,26,`#6a5a4c`,.28),aa(r,i,[[17,2],[15.8,1.2],[14.8,.3]],.24,`#fbf3ea`,24,`#6a5a4c`,.28),ua(r,i,-.9,17,9.4,.75,[`#3f7040`,`#28503a`,`#5f8a3c`],Z)},(e,t,n,r,i)=>{K(e,`#3f2a5a`,`#a4506a`,`#ee9a5e`,`#fbd894`),rn(e,i,50,1.8),q(e,10.6,3.5,1.1,`#fbe3a0`,0,`#ffcf80`),J(e,13.8,1.2,.95,-1,[`#d98a78`,`#b5607a`,`#4a2650`]),J(e,7.6,1.6,.6,1,[`#d98a78`,`#b5607a`,`#4a2650`]),Y(e,e=>4.8-.9*v(g(e*.4+.6)),N(e,0,3.8,0,5.6,`#7a4a74`,`#c0707a`),{rows:5,tone:`#2a1a4044`}),or(t,i,5.1,9.6,[`#e8a070`,`#7a4a74`,`#2a2050`],{n:120,col:`#ffe0a888`}),d(t,13,(e,t)=>F(e,[[9.9-i()*.6,5.25+t*.13],[10.6,5.28+t*.13],[10.6+.7+i()*.6,5.24+t*.13]],.055,`#fff0bc`),{push:[.14,3],glim:[.4,2.2]}),$(t,i,8.3,5.75,.75,1,`sampan`,{move:{pass:{by:[8,0],from:.32,for:60,fade:.08}}}),W(t,8.75,5.72,1.1,{kind:`work`,a:k.nauDark,b:k.hoeLight,c:k.cham,hat:`non`,arms:[[50,80],[60,100]],move:{sway:[.12,2.2]}}),n.save(),el(n,i,11.6,6.75,.95,{g0:`#6a7a4a`,g1:`#33463c`,t0:`#5a7a44`,t1:`#38563c`,body:`#5a7048`,scale:`#7f9460`}),n.restore(),ei(n,14.2,6.35,3,{wall:`#c4785e`,side:`#94503f`,lit:`#ffd873`}),V(n,.4,6.4,5.8,.36,`#a88a6a`,.04),V(n,.1,6.74,6.4,.4,`#8a6f58`,.04),I(n,[[-.9,7.1,1],[4,7.05],[7.4,7.3],[9.2,8.2],[10,9.6,1],[-.9,9.6,1]],N(n,0,7,0,9.4,`#5f6f44`,`#2c3a38`),.045);for(let e of[.75,5.55])V(n,e,2,.3,4.42,k.sonDark,.035);V(n,.5,2.1,5.6,.26,k.nau,.035),cr(n,3.3,2.1,7.6,1.1,k.dat,.45,.04),B(n,3,2.3,3,3,.08,k.nauDark),ca(u(n,{strike:[6,.12],still:!0}),3,3.35,2.35),P(u(n,{puff:[.1,6]}),3,4.9,2.4,`#ffd98a`,.4);for(let e of O(4))for(let t of[-1,1])(t>0||e<1)&&l(n,{ripple:[6,2.6,e*.35]},n=>F(n,O(10,n=>{let r=D(-.6,.6,n/9)+(t>0?0:h);return[3+_(r)*(1.35+e*.55),4.9+g(r)*(1.35+e*.55)]}),.06,`#ffe9b0`),{kind:`air`,x:3,y:4.9});W(n,5.3,6.42,2.35,{...uc,dir:-1,arms:[[70,92],[76,98]],mood:`shut`,move:{strike:[6,.62],still:!0,arms:[.02,.02,6],sway:[.015,3]},hold:(e,t,n)=>{H(e,[[t.far[0]-.12,t.far[1]],[t.far[0]+.34,t.far[1]-.02]],n*4.6,k.ink),H(e,[[t.far[0]-.12,t.far[1]],[t.far[0]+.34,t.far[1]-.02]],n*3.2,k.dat)}}),aa(r,i,[[17,.9],[15.6,.7],[14.4,1.2]],.22,`#fbe6d6`,20,`#3a2432`,.26),ir(r,i,12.6,G,9.6,2.4,`#2a3a38`,22),ua(r,i,-.9,9,9.5,.75,[`#22302e`,`#33463a`],Z)}];k.cham,k.chamLight,k.ngocLight,k.cream;let nl=[k.son,k.hoe,`#3d8a7c`,`#d95a8a`,`#5f93ad`],rl=(e,t,n,r,i,a,o,s,c=0)=>{let l=e=>[D(t,r,e),D(n,i,e)+a*4*e*(1-e)];F(e,O(14,e=>l(e/13)),.024,`#3a1a14`,{taper:!1});for(let t of O(o)){let n=l((t+.5)/o);ri(e,n[0],n[1]+s*1.25,s*(.9+.2*g(t*3)),nl[(t+c)%5],{slim:t%3==1,hot:t%5==0?`#ff9a3c`:`#ffd070`})}},il=(e,t,n=[`#c9a27a`,`#8a6448`])=>{V(e,-1.1,t,18.199999999999996,.42,N(e,0,t,0,t+.42,...n),.036);for(let n of O(36))H(e,[[-.9+n*.5,t+.02],[-.9+n*.5+.03,t+.4]],.014,`#00000077`)};var al=[(e,t,n,r,i)=>{K(e,`#24305f`,`#6a5a88`,`#d98a7a`,`#f3c08a`),rn(e,i,80,2.4),nn(e,8,1.5,.75),J(e,4.6,1.3,.75,1,[`#a98aa4`,`#c9a4a8`,`#2f2a58`]),J(e,11.8,1.1,.8,-1,[`#a98aa4`,`#c9a4a8`,`#2f2a58`]),I(t,[[-.9,3.9,1],[1.4,3.85],[2.9,4.05],[3.9,4.6,1],[-.9,4.8,1]],`#a8844a`,.035);for(let[e,n]of[[1.1,1],[2.25,.62]]){V(t,e-.42*n,3.92-.85*n,.84*n,.85*n,`#efd9b4`,.026),dr(t,e,3.92,.34*n,.6*n,`#7a4a34`),I(t,[[e-.4*n,3.92-.85*n,1],[e-.5*n,3.92-1.2*n],[e-.2*n,3.92-1.55*n],[e,3.92-1.9*n,1],[e+.2*n,3.92-1.55*n],[e+.5*n,3.92-1.2*n],[e+.4*n,3.92-.85*n,1]],`#fbf0d9`,.028);for(let r of[-.68,.68])V(t,e+r*n-.07*n,3.92-1.3*n,.14*n,1.3*n,`#e3c79a`,.02),I(t,R(e+r*n,3.92-1.38*n,.11*n,.13*n),`#fbf0d9`,.02)}tr(t,i,.05,4,2.2,-.03),I(t,[[11.6,4.6],[13,3.3],[13.9,2.35],[14.5,2.3],[15.4,3.2],[17,4.4,1],[17,4.8,1],[11.6,4.8,1]],`#6f7fa8`,.036),I(t,[[13.3,2.98],[13.9,2.35],[14.5,2.3],[15.1,2.86],[14.75,3.05,1],[14.45,2.75],[14.2,3.1,1],[13.9,2.8],[13.6,3.15,1]],k.cream,.026);for(let e of O(3))V(t,15.68+e*.05,4.05-e*.5,.64-e*.1,.36,`#efe0c4`,.022),cr(t,16,4.1-e*.5,1.2-e*.2,.2,`#5a4a68`,.4,.022);un(t,i,12.6,4.4,1),I(t,[[6.4,4.7],[7,4.42],[8,4.32],[9.2,4.42],[9.8,4.7]],`#8a9a50`,.03);for(let[e,n]of[[6.95,.6],[7.6,.6],[8.5,.65]])lr(t,i,e,4.5,n,.5,{lit:!0});n.fillStyle=N(n,0,4.4,0,9.6,`#5f93a8dd`,`#2a5a80`,`#122a50`),j(n,[...O(60,e=>[D(-.9,G,e/59),4.62+.05*g(e)]),[G,9.6],[-.9,9.6]]),n.fill(),F(n,O(60,e=>[D(-.9,G,e/59),4.62+.05*g(e)]),.055,`#fbf3dc`,{taper:!1});for(let[e,t,r,a]of[[4.6,.62,1,[k.hoe,k.son]],[5.6,.45,1,[k.cream,k.hoe]],[10.6,.6,-1,[k.son,k.hoe]],[11.5,.42,-1,[k.cream,k.son]]])$(n,i,e,4.68,t,r,`junk`,{sails:a,move:{go:{path:[[0,0],[r*.9,0],[r*1.5,0],[r*.6,0]],for:40},sway:[.08,2.6]}});en(n,[[1.9,6.2],[3.4,5.75],[5.4,6.4],[7.2,6.1],[8.6,5.7],[10.2,6.3],[12,6.6],[13.8,6],[15.4,5.6],[16.6,6.2]],.62,{move:{wave:1.9,pace:.9,in:{x:4,fade:0,for:4.5},go:{path:[[0,0],[-.3,.12],[0,.2],[.3,.06]],for:11}}}),d(n,44,e=>z(e,D(-.9,G,i()),5.6+i()*3.6,.03+i()*.07,`#ffffff1a`,.014,`#e0f4f0aa`),{pass:{by:[.4,-1.3],for:5}},{parts:4});for(let[e,t,r,i]of[[6.6,7.4,.6,1],[11.2,5.5,.5,-1],[14.6,7.3,.7,-1]])st(n,e,t,r,0,i,{body:k.chamLight,fin:k.hoe,whisker:!1,move:{pass:{by:[i*19,.4],from:i>0?e/17:1-e/17,for:38,fade:.05}}});for(let[e,t,n]of[[.2,8,3.2],[2,5,1.8],[14.2,5,2],[16,8,3.4]])for(let a of O(t)){let o=e+(a-t/2)*.24,s=n*(.6+i()*.5);l(r,{},e=>I(e,[[o-.09,9.6],[o-.2,9.6-s*.4],[o+.12,9.6-s*.72],[o-.05,9.6-s,1],[o+.24,9.6-s*.68],[o+.1,9.6]],a%2?`#0e2a48`:`#1d5a60`,.026),{kind:`tree`,x:o,y:9.6,h:s,soft:2.6})}ua(r,i,3,13.4,9.7,.6,[`#14304a`,`#c4583c`,`#e0905a`],Z)},(e,t,n,r,i)=>{K(e,`#3a2440`,`#8a3a44`,`#d9703c`,`#f0b060`);for(let[t,n,r,i]of[[2.4,1,1.2,1],[7.6,.6,1.1,-1],[13.2,1,1.25,1]])J(e,t,n,r,i,[`#7a5060`,`#a86a64`,`#2a1528`]);for(let t of[5.2,10.6])l(e,{blink:[4.2,.1],phase:t*.13},e=>{P(e,t+.2,1.4,2.4,`#fff0c8`,.7),F(e,[[t,1.2],[t+.4,2.1,1],[t+.05,2.2,1],[t+.5,3.4]],.08,`#ffeec0`)},{kind:`air`});for(let[e,n,r,a,o,s]of[[.6,5.7,2.4,2.9,-.2,`#c98a4a`],[5,5.2,2.2,2.6,.17,`#d9a04a`],[9.2,5.1,2.4,2.9,-.15,`#c4783c`],[13.2,5.6,2.6,3,.22,`#d9a04a`]])l(t,{sway:[.05,.62],hop:[.07,.62],in:{turn:-o,at:.5,for:1.4}},t=>M(t,e+r/2,n,1,o,1,e=>lr(e,i,-r/2,0,r,a,{wall:s})),{x:e+r/2,y:n,s:1});for(let[e,n,r]of[[3.9,5.2,.3],[8.4,4.9,-.35],[12.6,5.1,.28]])l(t,{sway:[.12,.8],in:{turn:-r,at:.5,for:1.4}},t=>M(t,e,n,1,r,1,e=>tr(e,i,0,0,2.9,0)),{x:e,y:n});let a=e=>6.2-.95*Math.exp(-(((e-8)/2.9)**2))+.1*g(e*1.4);j(n,[...O(60,e=>[D(-.9,G,e/59),a(D(-.9,G,e/59))]),[G,9.6],[-.9,9.6]]),n.fillStyle=N(n,0,5.2,0,9.6,`#a8744a`,`#5a3428`),n.fill(),F(n,O(60,e=>[D(-.9,G,e/59),a(D(-.9,G,e/59))]),.05);for(let[e,t]of[[2.6,1],[5.2,-1],[6.8,1],[9.4,-1],[11.4,1],[13.8,-1]]){let r=[[e,a(e),1],[e+t*.22,a(e)+.35,1],[e-t*.05,a(e)+.65,1],[e+t*.3,a(e)+1.25,1]];F(n,r,.16,`#2a1210`),F(n,r,.05,`#ff9a4a`)}en(n,[[1.6,7.2],[3.2,6.9],[5.2,7.1],[6.8,6.3],[8.2,5.95],[9.8,6.4],[11.4,7.2],[13.4,7.3],[15.2,6.8],[17.2,7.4]],.68,{fin:`#e2543a`,move:{wave:2.6,pace:2.4,in:{y:1.8,at:.2,for:1.8},push:[.1,1.3]}});for(let[e,t,r]of[[4.4,2.1,{kind:`work`,a:k.cham,b:k.hoeLight,c:k.nauDark,hat:`band`,dir:-1}],[2.9,2,{kind:`coat`,a:k.la,b:k.cream,c:k.son,hair:`low`,dir:-1}],[11.6,2.1,{kind:`work`,a:k.nau,b:k.hoeLight,c:k.cham,hair:`bun`,dir:1}],[13.4,1.4,{kind:`yem`,a:k.son,c:k.la,hair:`kid`,head:1.45,dir:1}]])W(n,e,a(e)+.1,t,{...r,arms:[[130,155],[110,150]],lean:.18,step:.15,mood:`wide`,move:{pass:{by:[(r.dir??1)*4.6,.5],from:.3+e*.37%1*.3,for:5.2,fade:.16},hop:[.09,.36],sway:[.09,.72],arms:[.35,-.35,.72]}});for(let e of O(26))l(n,{pass:{by:[[0,.3],[.1,-.6],[.2+e%3*.1,.4],[.3,3.4]],from:e*5%13/13,for:1.8+e%4*.25,turn:[-2,2],fade:.12}},t=>M(t,1+i()*14,2.6+i()*2.6,.12+i()*.14,i()*3,1,t=>V(t,-.5,-.3,1,.6,e%2?`#8a4a30`:k.dat,.018)));Q(r,i,8.6,9.3,2,2.4,[`#2a3a5a`,`#6a7a94`,`#c0b0a4`,`#f0dcc0`])},(e,t,n,r,i)=>{K(e,`#e8a04a`,`#f6cc7a`,`#fbeab4`,`#e6e6c0`),q(e,8,2.5,1.2,`#fdf3c0`,28,`#ffefb0`),J(e,2.4,1.1,.95,1),J(e,13.8,1,.95,-1);for(let[e,n,r]of[[-.9,2,2.5],[1.2,1.9,2.2],[12.9,2,2.4],[15,2,2.7]])lr(t,i,e,4.85,n,r);for(let e of[3.4,12.5])tr(t,i,e,4.9,2.6,e<8?.05:-.05);I(t,[[-.9,4.8,1],[3.6,4.75],[4.7,4.95],[5.1,5.6,1],[-.9,5.6,1]],`#b08a5a`,.036),I(t,[[17,4.8,1],[12.4,4.75],[11.3,4.95],[10.9,5.6,1],[17,5.6,1]],`#b08a5a`,.036),n.fillStyle=N(n,0,5.1,0,9.6,`#6fb0a8ee`,`#2f6f88`,`#16305a`),n.fillRect(-.9,5.25,17.799999999999997,5),F(n,O(50,e=>[D(-.9,G,e/49),5.25+.04*g(e)]),.055,`#fbf3dc`,{taper:!1}),en(n,[[2.4,7],[3.8,6.5],[5.6,6.7],[7.4,6.55],[9.2,6.6],[11,6.9],[12.8,6.5],[14.6,6.4],[17,7]],.62,{asleep:!0,move:{wave:1.6,in:{y:-.5,at:1.5,for:1.2}}}),l(n,{in:{y:-7.5,at:.4,for:1.5},glim:[.35,2.4]},e=>{e.fillStyle=N(e,0,4.6,0,6.9,`#fff6c0ee`,`#fff0a888`),j(e,[[7.55,4.9],[8.45,4.9],[8.12,6.7],[8,7],[7.88,6.7]]),e.fill(),F(e,[[7.55,4.9],[7.88,6.7],[8,7],[8.12,6.7],[8.45,4.9]],.035,`#a8742a`,{n:2})},{kind:`air`}),ci(u(n,{in:{size:0,fade:0,at:1.5,for:1.2},puff:[.1,2.4]}),8,6.75,.35,1.15,18,.045,`#fff6c0`),l(n,{in:{y:-6.6,at:.4,for:1.7},still:!0},e=>ti(e,8,5.3,3.4));for(let e of[-1,1])l(n,{in:{size:.1,fade:0,at:1.5,for:1},puff:[.05,3]},t=>ui(t,i,8+e*3.75,5.4,.8,`#ffffff`,11),{x:8+e*3.75,y:5.4});for(let[e,t,r,i]of[[4,4.95,1.75,{kind:`work`,a:k.nau,b:k.hoeLight,c:k.cham,hat:`non`,arms:[[80,100],[96,112]]}],[2.6,4.95,1.7,{kind:`work`,a:k.cham,b:k.hoeLight,c:k.nauDark,hat:`band`,arms:[[60,80],[70,90]]}],[12.1,4.95,1.75,{kind:`work`,a:k.la,b:k.hoeLight,c:k.nauDark,hat:`non`,dir:-1,arms:[[80,100],[96,112]]}],[13.6,4.95,1.75,{kind:`robe`,a:k.son,b:k.hoe,hat:`cap`,hatColor:`#2a1d18`,beard:1,dir:-1,arms:[[24,40],[100,110]]}]])W(n,e,t,r,{step:.1,move:{is:`pull`,in:{x:e<8?-1.2:1.2,for:1.8},hop:[.05,1.05]},...i});for(let e of O(4))V(n,.2+e*.12,4.75-e*.12,1.7,.12,e%2?k.dat:k.nau,.022);d(r,32,e=>z(e,1+i()*14,6.4+i()*2.8,.04+i()*.08,`#ffffff1a`,.016,`#e6fbf0aa`),{pass:{by:[.3,-1.2],for:4.6}},{parts:4}),X(r,i,-.2,9.9,2.4,2.6,[`#4a6a78`,`#1f3a50`,`#2f6a60`],.045),X(r,i,16.2,9.9,2.4,2.9,[`#4a6a78`,`#1f3a50`,`#2f6a60`],.045),rl(r,-.9,.1,5.2,-.3,.7,5,.3),rl(r,10.8,-.3,G,.1,.7,5,.3,2)},(e,t,n,r,i)=>{K(e,`#2f2a5a`,`#8a4a70`,`#ee9060`,`#fbd08a`),rn(e,i,60,2),q(e,12.4,3.6,.95,`#fbe3a0`,0,`#ffcf80`),J(e,4.4,1,.8,1,[`#c98088`,`#a45a78`,`#3a2450`]),J(e,10.4,1.5,.6,-1,[`#c98088`,`#a45a78`,`#3a2450`]),or(t,i,4.9,9.6,[`#eea070`,`#6a4a78`,`#1f2a58`],{n:120,col:`#ffe0a888`}),d(t,10,(e,t)=>F(e,[[12.4-.7-i()*.5,5+t*.14],[12.4,5.03+t*.14],[13.1+i()*.5,5+t*.14]],.05,`#fff0bc`),{push:[.14,3],glim:[.4,2.2]});for(let[e,n,r,a]of[[15.6,5.15,.6,[k.hoe,k.son]],[14.2,5.05,.42,[k.cream,k.hong]],[10,5.05,.45,[k.son,k.hoe]]])$(t,i,e,n,r,-1,`junk`,{sails:a,move:{in:{x:2.4,for:18}}});for(let[e,t]of[[0,-.9],[1,1.35],[2,3.75],[3,6.05]]){lr(n,i,t,6.2,2.25-e*.07,3.6-e*.28,{lit:!0,wall:[`#e0a040`,`#d98a3c`,`#e8b050`,`#d9923c`][e]});for(let r of[.55,1.65])ri(n,t+r,4.62+e*.09,.26,nl[(e*2+ +(r>1))%5])}il(n,6.2),n.clearRect(9.4,6,9,.9),$(n,i,12.4,6.45,2.5,-1,`junk`,{sails:[k.hoe,k.son],mark:k.cream,move:{in:{x:6.5,for:7,at:0}}}),I(n,[[8.3,6.22,1],[9.6,6.2],[9.8,6.45],[9.6,6.68,1],[8.3,6.68,1]],`#a07a58`,.036);for(let[e,t,r]of[[8.9,2,{kind:`robe`,a:k.cham,b:k.hoe,hat:`cap`,hatColor:`#2a1d18`,arms:[[24,40],[100,118]],move:{is:`bow`,sway:[.09,3.2]}}],[6.9,1.95,{kind:`coat`,a:k.son,b:k.cream,c:k.nauDark,hair:`low`,arms:[[30,60],[120,150]],mood:`wide`,move:`wave`}],[5.7,1.15,{kind:`yem`,a:k.hoe,c:k.la,hair:`kid`,head:1.45,arms:[[120,150],[130,160]],mood:`wide`,move:{hop:[.2,.6],sway:[.1,1.2]}}],[3,1.95,{kind:`work`,a:k.nau,b:k.hoeLight,c:k.cham,hat:`non`,arms:[[150,170],[30,50]],move:{in:{x:-3.6,for:6},sway:[.05,.9],hop:[.02,.45]},behind:(e,t)=>I(e,[[-.36,-1.02],[-.1,-1.16],[.14,-1.08],[.18,-.94],[-.3,-.9]],`#d9c49a`,t)}],[1,1.95,{kind:`robe`,a:k.la,b:k.hoe,hair:`bun`,beard:1,arms:[[20,60],[40,90]],move:`talk`}]])W(n,e,6.42,t,r);W(n,11.6,6.2,1.7,{kind:`robe`,a:k.tim,b:k.hoe,hat:`cap`,hatColor:k.son,dir:-1,beard:1,arms:[[24,40],[130,158]],mood:`wide`,move:`wave`}),n.fillStyle=N(n,0,6.6,0,9.6,`#4a3a6acc`,`#1f2a58`),n.fillRect(-.9,6.66,17.799999999999997,4),F(n,O(50,e=>[D(-.9,G,e/49),6.68+.03*g(e)]),.045,`#ffe0b0`,{taper:!1}),d(n,34,e=>{let t=D(-.9,9,i()),n=6.9+i()*2.2;F(e,[[t-.35,n],[t,n+.03],[t+.35,n]],.06,`#ffc060`)},{push:[.13,2.6],glim:[.7,1.9]},{parts:4}),rl(r,-.9,-.1,7.4,-.5,1,7,.36),rl(r,9.6,-.5,G,.2,.9,6,.36,3),$(r,i,2.6,9,2.2,1,`sampan`,{hull:`#3a2220`,move:{in:{x:-3,for:14}}})},(e,t,n,r,i)=>{K(e,`#0c1230`,`#2a2450`,`#6a3a5a`,`#b5604a`),rn(e,i,130,3.4),nn(e,8,1.7,1);for(let[e,n,r,a]of[[-.9,1.8,2.6,0],[.95,1.8,2.3,1],[2.8,1.7,2.1,2],[11.7,1.7,2.1,1],[13.45,1.8,2.4,0],[15.3,1.8,2.7,2]])lr(t,i,e,4.95,n,r,{lit:!0,wall:[`#b06a34`,`#a05a30`,`#b87a3c`][a],tile:`#4a2a28`}),ri(t,e+n*.3,3.95,.2,nl[a*2%5]),ri(t,e+n*.7,3.95,.2,nl[(a*2+1)%5]);V(t,-.9,4.92,5.6,.3,`#6a4838`,.03),V(t,11.5,4.92,5.6,.3,`#6a4838`,.03),rt(t,i,14,(e,t)=>[e<7?-.4+e*.7:11.9+(e-7)*.7,5,.95],e=>({kind:e%2?`coat`:`robe`,a:nl[e%5],b:k.cream,c:nl[(e+2)%5],hair:`low`,hat:e%4?void 0:`non`,dir:e%3?1:-1,arms:[[20,40],[30,90]],move:{go:{path:[[0,0],[.5,0],[.8,0],[.3,0]],for:18+e%5*3},hop:[.02,.5],sway:[.04,1]}})),or(n,i,5.1,9.6,[`#8a4a58`,`#2f2a58`,`#0f1638`],{n:90,col:`#ffc88066`}),ti(n,8,5.2,3.1,{stone:`#8a6450`,wall:`#a03c2c`,tile:`#4a2a28`,lit:`#ffd873`,under:`#1a1430`});for(let e of O(9))ri(n,8+(e-4)*.68,3.72,.16,nl[e%5]);d(n,70,(e,t)=>{let n=D(4.4,11.6,i()),r=5.35+i()*1.6;F(e,[[n-.3,r],[n,r+.02],[n+.3,r]],.05,t%2?`#ffd070cc`:`#ff8a50bb`)},{push:[.12,2.8],glim:[.65,2.1]},{parts:4}),n.globalAlpha=.38,en(n,[[3.2,7.6],[4.8,7.1],[6.6,7.35],[8.4,7.05],[10.2,7.4],[12.2,7.1],[14.4,7.5]],.5,{asleep:!0,col:`#4a4a88`,belly:`#8a7aa0`,fin:`#7a5a90`,spot:`#6a6aa4`,move:{wave:1.5,puff:[.012,5],cast:!1}}),n.globalAlpha=1;for(let[e,t,r,i]of[[1.4,5.7,.2,0],[2.7,6.2,.24,1],[4.3,5.9,.2,3],[5.7,6.5,.26,0],[7.4,6.2,.22,1],[9,6.6,.26,3],[12.9,5.8,.2,1],[14.4,6.3,.25,0],[15.8,5.8,.2,3],[.2,6.6,.26,3]])oa(u(n,{pass:{by:[5.5,.25],from:.2+e*.37%1*.6,for:46,fade:.12}}),e,t,r,[k.hong,k.hoeLight,,`#e88aa8`][i]);$(n,i,11.2,6.35,1.35,-1,`sampan`),W(n,10.6,6.3,1.75,{kind:`coat`,a:k.tim,b:k.cream,c:k.son,hair:`low`,dir:-1,pose:`sit`,arms:[[40,70],[60,88]],mood:`shut`,move:{sway:[.06,5],nod:[.1,5],arms:[.1,.1,5]},front:(e,t)=>oa(e,t.far[0]+.06,t.far[1]-.03,.07)}),W(n,12.1,6.25,1.7,{kind:`work`,a:k.nau,b:k.hoeLight,c:k.cham,hat:`non`,dir:-1,arms:[[50,80],[60,100]],move:`row`,hold:(e,t)=>H(e,[[t.far[0]-.03,t.far[1]-.2],[t.far[0]+.12,.24]],.02,k.nauDark)}),rl(r,-.9,-.2,6.4,-.6,1.1,6,.42),rl(r,9.6,-.6,G,-.2,1.1,6,.42,2);for(let[e,t,n,i]of[[1.6,8.9,.5,0],[4,9.3,.4,1],[12.4,9.2,.45,3],[15,8.8,.52,0]])oa(u(r,{go:{path:[[0,0],[.6,-.05],[1,.05],[.4,.08]],for:22}}),e,t,n,[k.hong,k.hoeLight,,`#e88aa8`][i])}];let ol={kind:`coat`,a:`#c43c6a`,b:k.cream,c:`#e2a12a`,hair:`low`,hat:`band`,hatColor:k.hoe},sl=[k.son,`#3d8a7c`,k.hoe,`#7a3f78`,k.cham],cl=[`#13303a`,`#23505a`,`#3f7a6a`],ll=(e,t={})=>({kind:`coat`,a:sl[(e+1)%5],b:k.cream,c:sl[e%5],hair:`low`,...t}),ul=(e,t={})=>({kind:`work`,a:[k.nau,k.cham,k.la,k.sonDark][e%4],b:k.hoeLight,c:[k.nauDark,k.cham][e%2],hat:e%3==0?`band`:void 0,hatColor:`#d9c49a`,hair:`low`,...t}),dl=(e,t,n,r,i,a,o={})=>{I(e,[[t+a,r,1],[n-a,r,1],[n,i,1],[t,i,1]],o.earth??`#5a3a28`,.04);let s=o.d??.22,c=[[t+a+s*.4,r+s,1],[n-a-s*.4,r+s,1],[n-s,i-s*.3,1],[t+s,i-s*.3,1]];I(e,c,o.fill??`#3f281e`,.03),L(e,c,e=>o.inside?.(e))},eu=(e,t,n,r)=>{I(e,[[t-.09*r,n-.95*r,1],[t-.05*r,n-1.12*r],[t-.015*r,n-1.22*r],[t,n-1.5*r,1],[t+.015*r,n-1.22*r],[t+.05*r,n-1.12*r],[t+.09*r,n-.95*r,1]],k.hoe,.026);for(let i of[1.02,1.1,1.18])B(e,t-.05*r,n-i*r,t+.05*r,n-i*r,.02);V(e,t-.56*r,n-.4*r,1.12*r,.4*r,`#e3b860`,.03);for(let i of[-.42,-.21,.21,.42])V(e,t+(i-.07)*r,n-.4*r,.03*r,.4*r,`#f6e2b0`,.016),dr(e,t+i*r+.03*r,n,.1*r,.24*r,`#6a2a1c`,.018);for(let[i,a,o,s]of[[.78,.44,.36,`#c4542c`],[.56,.5,.44,`#e09a3a`],[.36,.5,.54,`#3f8a5a`]]){I(e,[[t-i*r,n-(o-.03)*r,1],[t-i*.52*r,n-(o+a*.34)*r],[t,n-(o+a)*r,1],[t+i*.52*r,n-(o+a*.34)*r],[t+i*r,n-(o-.03)*r,1],[t+i*.76*r,n-o*r,1],[t-i*.76*r,n-o*r,1]],s,.03);for(let s of[-1,1]){F(e,[[t+s*i*.94*r,n-o*r],[t+s*(i+.06)*r,n-(o+.03)*r],[t+s*(i+.05)*r,n-(o+.12)*r],[t+s*(i+0)*r,n-(o+.13)*r]],.06,k.hoe);for(let c of O(5)){let l=.15+c*.16,u=[t+s*i*r*(1-l),n-(o+a*l*l*.9+a*.06*l)*r];B(e,u[0],u[1],u[0]-s*.02*r,u[1]-.05*r,.024,k.hoe)}}B(e,t,n-(o+a)*r,t,n-(o+a+.07)*r,.05,k.hoe)}I(e,[[t-.17*r,n-.56*r,1],[t,n-.84*r,1],[t+.17*r,n-.56*r,1]],k.hoeLight,.024),z(e,t,n-.65*r,.05*r,k.son,.02),dr(e,t,n,.2*r,.34*r,`#6a2a1c`,.026)},tu={giay:r,"bac-thang":es,vinh:cs,guom:tc,chep:sc,mu:tl,den:al,om:[(e,t,n,r,i)=>{K(e,`#e06a44`,`#f3a45c`,`#fbd894`,`#f0dca4`),q(e,8,3.6,1.15,`#fbe9b0`,24,`#ffe0a0`),J(e,2.4,1.2,.95,1),J(e,13.6,1.1,.95,-1);for(let e of O(16))on(t,i,-.9+e*1.2,4.55-.25*i(),1.7,1.1,[`#7a8a4a`,`#9aa454`,`#c0b868`],10,.018);ur(t,i,2,5.2,1.5,{stilts:!0}),ur(t,i,14.2,5.2,1.5,{stilts:!0}),tr(t,i,4,5.2,2.6,.05),tr(t,i,12.2,5.2,2.7,-.05),I(t,[[-.9,5.15,1],[8,5.05],[17,5.15,1],[17,9.6,1],[-.9,9.6,1]],N(t,0,5,0,9,`#b8a458`,`#7a7a3c`),.04),dl(n,.2,7.3,6,8.4,.9),dl(n,8.7,15.8,6,8.4,.9);for(let[e,t]of[[1.2,.8],[6.7,.7],[9.3,.7],[14.9,.8]])I(n,[[e-t,6.15,1],[e-t*.4,6.15-t*.5],[e,6.15-t*.72],[e+t*.45,6.15-t*.45],[e+t,6.15,1]],`#8a5a38`,.036);for(let[e,t]of[[0,2.3],[1,3.9],[2,5.5]])W(n,t,7,2.35,ul(e,{arms:[[60,80],[100,116]],lean:.14,step:.12,move:{is:`hoe`,phase:e*.9},hold:ta(.7)}));for(let[e,t]of[[0,10.4],[2,12.1],[3,13.8]])W(n,t,7,2.25,ll(e,{dir:-1,arms:[[60,80],[96,112]],lean:.12,move:{is:`hoe`,arms:[.5,.5,2.1,-.25,-.25],sway:[.07,2.1],phase:e*.8},hold:ta(.66)}));for(let[e,t]of[[2.9,1.5],[4.5,1.5],[6.1,1.5],[9.7,2.1],[11.4,2.1],[13.1,2.1]])for(let r of[0,1])l(n,{pass:{by:[[0,.2],[.15,-.55],[.4,-.35],[.6,.45]].map(([t,n])=>[e<8?t:-t,n]),from:(r+e*.37%1)/2,for:t}},t=>{for(let n of O(6))z(t,e+i()*.4,6.9+i()*.25,.03+i()*.05,`#6a4028`,.014)},{kind:`motes`});W(n,8.75,6.25,2.2,{...ol,dir:-1,arms:[[30,80],[96,110]],move:`talk`}),W(n,7.35,6.25,2.3,ul(0,{arms:[[30,80],[80,104]],mood:`wide`,move:`talk`})),ln(r,i,0,9.6,9.4,.02,[`#28503a`,`#4a7a40`,`#7a9a4a`]),ln(r,i,16.2,9.6,9.4,-.02,[`#28503a`,`#4a7a40`,`#7a9a4a`])},(e,t,n,r,i)=>{K(e,`#14183f`,`#3a3568`,`#8a5470`,`#d98a5a`),rn(e,i,120,3.4),nn(e,12.8,1.7,.7);for(let e of O(16))on(t,i,-.9+e*1.2,4.7-.3*i(),1.8,1.3,cl,10,.018);I(t,[[-.9,5.4,1],[8,5.3],[17,5.4,1],[17,9.6,1],[-.9,9.6,1]],N(t,0,5.2,0,9,`#6a6a48`,`#33403a`),.04),dl(t,-.9,4.4,5.8,7.2,.7,{earth:`#46302a`,fill:`#2a1c1e`});for(let[e,n]of[[.4,.4],[1.7,-.5],[2.9,.9]])M(t,e,6.7,1,n,1,e=>{B(e,0,0,0,-.9,.06,k.dat),V(e,-.12,-1.02,.34,.14,`#7f8b92`,.024)});for(let e of[5.6,15.4])la(n,e,7,2.7);P(n,10.6,5.6,5,`#ffb860`,.45),dl(n,6.6,15,6.6,8.8,.8,{earth:`#5a3a2c`,fill:`#38241f`});for(let[e,t,r,i]of[[0,8,[[100,150],[100,60]],-.07],[2,11.9,[[60,20],[120,170]],.07],[3,13.6,[[100,150],[90,50]],-.06]])W(n,t,6.95,2.75,ll(e,{dir:e===0?1:-1,arms:r,lean:i,mood:`wide`,nod:6,flare:.21,move:{is:`dance`,phase:e*.4}}));W(n,9.9,6.9,3.2,{...ol,arms:[[110,165],[96,50]],lean:.05,mood:`wide`,flare:.22,move:{is:`dance`,yaw:[.95,3.6],go:{path:[[0,0],[-.25,.04],[-.4,0],[-.2,-.04]],for:7.2}},front:(e,t,n)=>H(e,[t.near,[t.near[0]-.1,t.near[1]+.12],[t.near[0]-.05,t.near[1]+.26]],n*3,k.hoe)});for(let[e,t]of[[0,4.8],[1,3.4],[2,2]])W(n,t,7.1,2.35-e*.06,ul(e,{arms:[[110,140],[96,130]],lean:.16,step:.16,mood:`wide`,move:{is:`cheer`,in:{x:-3.2,at:.3+e*.5,for:3}}}));[[10.9,3.1],[11.5,2.5],[8.9,2.8],[9.3,2.1],[12.6,3.4]].forEach(([e,t],r)=>l(n,{pass:{by:[(r%2?1:-1)*.9,-1.9],from:.15+r*.17,for:5,fade:.25},sway:[.2,1.5]},n=>F(n,[[e-.35,t+.12],[e-.15,t-.12],[e+.08,t+.1],[e+.3,t-.14],[e+.55,t+.02]],.06,e>11?k.hoeLight:`#f3a0a8`),{kind:`air`})),ln(r,i,-.2,9.6,9,.02,cl,`#4a4048`),ln(r,i,16.6,9.6,9.2,-.02,cl,`#4a4048`),ua(r,i,1.4,15,9.7,.6,[`#13303a`,`#23404a`],Z)},(e,t,n,r,i)=>{K(e,`#0a1030`,`#1c2a5a`,`#44507f`,`#8a7a8a`),rn(e,i,170,4.4);for(let[t,n,r,i]of[[3.6,1.6,.8,1],[7.6,.8,.6,-1]])J(e,t,n,r,i,[`#4a5a8a`,`#6a7aa4`,`#141c44`]);for(let e of O(16))on(t,i,-.9+e*1.2,5-.3*i(),1.8,1.3,[`#101f38`,`#1a3048`,`#2a4a58`],10,.018);I(t,[[-.9,5.7,1],[6,5.6],[17,5.5,1],[17,9.6,1],[-.9,9.6,1]],N(t,0,5.4,0,9,`#3f5048`,`#1c2c34`),.04);for(let[e,n]of[[0,1],[1,2.4],[2,3.9]])W(t,n,6.7,1.95,ul(e,{dir:-1,arms:e===1?[[130,165],[20,40]]:[[14,20],[30,60]],lean:.05,step:.12,mood:`shut`,move:{pass:{by:[[2.6,-.1],[0,0],[-2.8,.1]],from:.42,for:16,fade:.12},hop:[.03,.5],sway:[.07,1],arms:[.2,-.2,1]},hold:e===0?(e,t,n)=>H(e,[[.2,-.95],[-.25,-.5]],n*2,k.dat):void 0}));ur(t,i,5.6,6,1.3,{lit:!0,stilts:!0});let a=dn(u(n,{name:`pole`,wave:.35,in:{turn:1.15,at:.5,for:4.6},sway:[.02,4.2]}),i,11.1,6.9,5.9,.07,`#7a9a4a`,`#5f8a4a`,.15,!0);l(n,{ride:`pole`},e=>{for(let t of O(7))er(e,a[0],a[1]+.1+t*.06,.5,h/2+(t-3)*.55,`#5f8a4a`)});let o=[a[0]+.1,a[1]+.35];P(u(n,{ride:`pole`,in:{size:.35,at:2.2,for:3},puff:[.05,2.4]}),o[0],o[1],3.4,`#ffe9a0`,1),ci(u(n,{ride:`pole`,in:{size:.1,fade:0,at:3.6,for:1.8},puff:[.08,2.4]}),o[0],o[1],.42,1.7,16,.045,`#fff6cc`),ri(u(n,{ride:`pole`}),o[0],o[1],.32,k.hoe,{hot:`#fff6c8`,glow:0}),I(n,[[7.4,9.6,1],[8.2,7.5],[9.6,6.85],[11.4,6.65],[13.4,6.8],[15,7.1],[17,7,1],[17,9.6,1]],N(n,0,6.6,0,9.2,`#4a6a50`,`#1f3438`),.045),W(n,10.1,6.95,3,{...ol,arms:[[84,104],[96,118]],nod:-20,mood:`wide`,move:{sway:[.05,4.2],arms:[.05,.05,4.2],lift:{near:.9,far:.9,at:.5,for:4.4}}}),W(n,12.7,7,2.6,ll(0,{dir:-1,arms:[[60,90],[84,110]],nod:-14,mood:`wide`,move:{sway:[.05,4.2],arms:[.05,.05,4.2],lift:{near:.7,far:.7,at:.5,for:4.4}}})),W(n,14.3,7.15,2.5,ll(3,{dir:-1,arms:[[20,30],[70,165]],mood:`shut`,move:{hop:[.03,.4],nod:[.12,.8],sway:[.03,.8]}})),ln(r,i,-.3,9.7,9.6,.01,[`#0c1a30`,`#14283c`,`#20404a`],`#2a2c3c`),ln(r,i,16.9,9.7,8.6,-.02,[`#0c1a30`,`#14283c`,`#20404a`],`#2a2c3c`),ua(r,i,1.2,15.6,9.7,.65,[`#0f2030`,`#1a3440`],Z);for(let e of O(18)){let t=1+i()*14,n=6.2+i()*2.8;l(r,{go:{path:[[0,0],[.5,-.4],[.2,-.8],[-.4,-.3]],for:8+e%5*1.7,shift:e},glim:[.95,2.2+e%4*.5]},e=>{P(e,t,n,.28,`#e6f59a`,.9),z(e,t,n,.03,`#fbffd0`)},{kind:`motes`})}},(e,t,n,r,i)=>{K(e,`#58a4b4`,`#f0c890`,`#fbe0a4`,`#f3ecc4`),q(e,8,3.7,1.3,k.son,30,`#ffe09a`),J(e,2.8,1.2,.95,1),J(e,13.4,1,1,-1);for(let[t,n,r]of[[5.4,2.1,.65],[6.4,1.6,.55],[10.4,1.9,.6]])ut(u(e,{pass:{by:[[-6,.8],[0,0],[5,-.7],[9,-.2]],from:.42,for:30,fade:.06}}),t,n,r,-.12,1);for(let e of O(16))on(t,i,-.9+e*1.2,4.6-.3*i(),1.8,1.2,[`#4f7a4a`,`#7a9a50`,`#b5c068`],11,.018);for(let[e,n,r]of[[1.4,4.2,.02],[4.2,3.6,-.02],[11.9,3.7,.02],[14.8,4.3,-.02]])ln(t,i,e,5.35,n,r);I(t,[[-.9,5.25,1],[8,5.15],[17,5.25,1],[17,9.6,1],[-.9,9.6,1]],N(t,0,5,0,9,`#a5ba5a`,`#5f8a48`),.04),dl(n,3.6,13.6,5.6,8.9,1.2,{earth:`#a8744a`,fill:`#6a4530`}),l(n,{in:{fade:0,y:.35,at:.5,for:3.4}},e=>dl(e,3.6,13.6,5.6,8.9,1.2,{earth:`#a8744a`,fill:N(e,0,5.7,0,9,`#f6cf98`,`#8fc4b8`,`#3f8f9a`),inside:e=>{for(let t of O(12))F(e,[[7.2-i()*.6,5.95+t*.13],[8,5.98+t*.13],[8.8+i()*.6,5.95+t*.13]],.055,`#e8674099`);for(let t of O(40)){let t=3.8+i()*9.6,n=5.9+i()*2.8;F(e,[[t-.4,n],[t,n+.03],[t+.4,n]],.035,`#ffffff99`)}for(let[t,n,r]of[[5.6,6.5,.4],[6.3,6.8,.5],[10.3,6.4,.4],[11.2,6.8,.55]])rr(e,t,n,r,`#4a8a54`);nr(e,6,6.55,.42),nr(e,11,6.5,.46),nr(e,10,6.35,.3,`#fbf3ea`)}}),{kind:`air`}),d(n,18,(e,t)=>F(e,[[7.1-i()*1.6,6+t*.13],[8,6.03+t*.13],[8.9+i()*1.6,6+t*.13]],.05,t%2?`#fff4d8cc`:`#e86740bb`),{push:[.18,2.8],glim:[.7,2.1],in:{fade:0,at:1.5,for:3}}),W(n,13.2,6.3,2.7,{...ol,dir:-1,arms:[[30,50],[140,165]],mood:`wide`,move:{is:`cheer`,lift:{far:-1.8,at:1.6,for:1}}}),W(n,14.6,6.55,2.4,ll(0,{dir:-1,arms:[[130,160],[140,165]],mood:`wide`,move:`cheer`})),W(n,15.8,6.75,2.35,ll(3,{dir:-1,arms:[[120,150],[130,160]],mood:`wide`,move:`cheer`})),W(n,12,5.75,1.9,ll(1,{dir:-1,arms:[[130,160],[140,165]],mood:`wide`,move:`cheer`})),W(n,2.9,6.4,2.45,ul(1,{arms:[[20,30],[70,165]],mood:`sad`,move:{nod:[.16,2.2],arms:[.02,.12,.9],sway:[.02,2.2]}})),W(n,1.4,6.65,2.45,ul(0,{arms:[[14,24],[40,90]],nod:16,mood:`sad`,move:{nod:[.18,1.8],arms:[.04,.12,1.8]}})),W(n,.1,6.95,2.4,ul(2,{pose:`sit`,arms:[[40,130],[60,140]],nod:14,mood:`sad`,move:`cry`})),W(n,4.4,5.75,1.85,ul(3,{arms:[[20,30],[90,104]],mood:`wide`})),ua(r,i,-.9,17,9.5,.75,[`#3f7040`,`#28503a`,`#5f8a3c`],Z);for(let[e,t]of[[-.2,1],[16.2,-1]])for(let n of O(9))er(r,e,9.4,2.6-n*.12,-h/2+t*(n*.17-.2),n%2?k.la:k.laDark,.028,.08)},(e,t,n,r,i)=>{K(e,`#0f1640`,`#2f3370`,`#7a5a88`,`#d99a80`),rn(e,i,130,3.6),nn(e,8,2.35,1.55),ci(e,8,2.35,1.9,3.2,40,.03,`#fdf3cf55`);for(let[t,n,r]of[[3,1.4,.3],[4.6,2.5,.24],[2,2.9,.22],[11.6,1.2,.28],[12.9,2.4,.32],[14.6,1.5,.26],[10.6,2.9,.2],[5.6,.8,.22]])l(e,{pass:{by:[[.1,1.9],[.25,.8],[0,0],[-.25,-1],[.05,-2.2]],from:t*.61%1*.8+.1,for:26+r*20,fade:.2},sway:[.06,4]},e=>{P(e,t,n,r*3.6,`#ffb04a`,.85),I(e,[[t-r*.5,n+r*.8,1],[t-r*.72,n-r*.3],[t-r*.4,n-r*.95],[t+r*.4,n-r*.95],[t+r*.72,n-r*.3],[t+r*.5,n+r*.8,1]],N(e,0,n-r,0,n+r,`#f09a4a`,`#ffe08a`),.024)},{kind:`air`});for(let e of O(16))on(t,i,-.9+e*1.2,4.75-.25*i(),1.8,1.2,cl,10,.018);eu(t,3.2,5.25,3.5),I(t,[[-.9,5.2,1],[17,5.15,1],[17,5.7,1],[-.9,5.7,1]],`#3f5a4a`,.036),or(t,i,5.6,9.6,[`#7a6a94`,`#2f3a78`,`#141c4a`],{n:80,col:`#fdf3cf66`}),z(t,8,6.05,.01,`#fdf3cf`),I(t,R(8,6.05,1.35,.32),`#fdf3cfdd`,0),d(t,9,(e,t)=>F(e,[[6.8+i()*.5,6.35+t*.13],[8,6.38+t*.13],[8.7+i()*.5,6.35+t*.13]],.055,`#fdf3cf`),{push:[.14,3],glim:[.45,2.3]});for(let[e,n]of[[5.4,6],[10.8,5.95],[12.4,6.25],[4.2,6.35]])oa(u(t,{pass:{by:[3.4,.15],from:.2+e*.37%1*.6,for:44,fade:.14}}),e,n,.17);I(n,[[-.9,7,1],[4,6.85],[8,6.95],[12,6.85],[17,7,1],[17,9.6,1],[-.9,9.6,1]],N(n,0,6.8,0,9.2,`#5a7050`,`#24403c`),.045);for(let e of[6.35,9.65]){B(n,e,7,e+(e<8?.1:-.1),3.9,.1,`#8a9a4a`);for(let t of O(6))er(n,e+(e<8?.1:-.1),4.1+t*.05,.9,h/2+(t-2.5)*.7,k.la)}F(n,O(12,e=>{let t=e/11;return[D(6.45,9.55,t),4.15-.5*g(t*h)]}),.09,`#5f8a4a`,{taper:!1});for(let e of O(7))z(n,D(6.6,9.4,e/6),4.05-.45*g(e/6*h)+.12,.09,e%2?k.hoe:k.hong,.018);V(n,6.9,6.3,2.2,.16,k.nau,.03);for(let e of[7.05,8.95])B(n,e,6.45,e,7,.09,k.nauDark);I(n,R(7.35,6.1,.22,.21),`#7a9a4a`,.026),I(n,R(7.75,6.13,.2,.18),`#5f8a4a`,.026);for(let e of O(5))I(n,[[8.05+e*.09,6.28,1],[8+e*.11,6.05],[8.08+e*.12,5.86,1],[8.12+e*.1,6.08]],k.hoe,.02);I(n,[[8.55,6.12,1],[9,6.12,1],[8.92,6.29],[8.63,6.29]],k.cream,.024);for(let e of O(9))z(n,8.6+e%5*.09,6.08-(e>4?.07:0),.045,`#cfd98a`,.01);for(let e of O(2))B(n,7.95+e*.1,6.28,7.95+e*.1,5.75,.026,k.son),z(n,7.95+e*.1,5.74,.035,`#ffcf60`);for(let[e,t,r,i]of[[5.3,1,ll(0),2.6],[3.8,1,ul(1,{kind:`robe`,a:k.cream,b:k.hoe}),2.7],[2.2,1,ll(3),2.55],[10.7,-1,{kind:`robe`,a:k.cream,b:k.dat,hair:`old`,old:!0,beard:1.4},2.7],[12.3,-1,ll(2),2.6],[13.8,-1,ul(0),2.6]])W(n,e,7.1,i,{...r,dir:t,pose:`kneel`,arms:[[64,114],[68,118]],nod:-10,mood:`shut`,move:{is:`pray`,phase:e*.25}});W(n,14.9,7.15,1.75,{kind:`yem`,a:k.son,c:k.hoe,hair:`kid`,head:1.4,dir:-1,pose:`kneel`,arms:[[64,114],[68,118]],nod:-14,move:`pray`}),W(n,1,7.15,1.75,{kind:`yem`,a:k.hoe,c:k.la,hair:`kid`,head:1.4,pose:`kneel`,arms:[[64,114],[68,118]],nod:-14,move:`pray`}),ln(r,i,-.4,9.7,9.4,.01,[`#0f2038`,`#183048`,`#2a4a5a`],`#3a3448`),ln(r,i,16.8,9.7,9.4,-.01,[`#0f2038`,`#183048`,`#2a4a5a`],`#3a3448`);for(let[e,t,n]of[[2.4,9.3,.42],[5,9.5,.36],[11.4,9.5,.38],[13.9,9.3,.42]])oa(u(r,{go:{path:[[0,0],[.6,-.05],[1,.05],[.4,.08]],for:22}}),e,t,n,e<8?k.hong:k.hoeLight)}]};function nu(e,t,n,r,i=(e,t)=>new OffscreenCanvas(e,t)){let a=m(n,r,i);return tu[e][t](...a.layers,s(t*31+e.length*7+e.charCodeAt(0))),et(a.finish(),a.U)}self.postMessage({grain:function(e,t=256,n=new ImageData(t,t)){for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=i(a/t*8,r/t*64,3)*.5+i(a/t*40,r/t*40,9)*.5,s=(r*t+a)*4,c=e(),l=o>0;n.data[s]=l?255:40,n.data[s+1]=l?244:20,n.data[s+2]=l?218:14,n.data[s+3]=255*(v(o)*(l?.17:.15)+(c>.985?.13:0))}return n}(s(7))}),self.onmessage=({data:{id:e,i:t,w:n,h:r,run:i}})=>{let a=nu(e,t,n,r),o=a.sheets.map((e,t)=>{let n=new OffscreenCanvas(e.width,a.used[t]);return n.getContext(`2d`,{willReadFrequently:!0}).drawImage(e,0,0),n.transferToImageBitmap()});self.postMessage({i:t,run:i,w:n,...a,sheets:o},[...o,a.verts.buffer,a.index.buffer,...a.relief.map(e=>e.buffer)])}})();',f8=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,d8],{type:`text/javascript;charset=utf-8`});function p8(e){let t;try{if(!(t=f8&&(self.URL||self.webkitURL).createObjectURL(f8)))throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(d8),{name:e?.name})}}var m8=Math.PI*2,{sin:Z,cos:h8,abs:g8,max:_8,min:ex,PI:tx}=Math,nx=(e,t=0,n=1)=>ex(n,_8(t,e)),rx=(e,t,n)=>e+(t-e)*n,ix=[.1,.36,.85,1.7],ax=[.03,.09,.2,.16],ox={wave:{arms:[.05,.42,.85],sway:[.035,2.6]},cheer:{arms:[.3,.34,.62],hop:[.11,.62],sway:[.03,1.24]},call:{arms:[.04,.16,1.7],tip:[.12,3.4],nod:[.1,3.4]},pull:{sway:[.13,2.1],arms:[.1,.1,2.1]},hoe:{arms:[.62,.62,1.5,-.3,-.3],sway:[.07,1.5]},pound:{arms:[.5,.5,1,-.2,-.2],sway:[.05,1]},row:{arms:[.24,.24,1.9],sway:[.1,1.9]},dance:{yaw:[.75,2.4],sway:[.11,1.2],hop:[.07,.6],arms:[.3,.36,1.2]},play:{sway:[.13,1.6],hop:[.05,.8],yaw:[.3,3.2]},walk:{sway:[.05,.8],hop:[.05,.4],arms:[.2,-.2,.8]},bow:{sway:[.16,3.6],nod:[.12,3.6]},pray:{sway:[.12,4.2],nod:[.1,4.2],arms:[.05,.05,4.2]},rock:{sway:[.06,2.8],arms:[.12,.12,2.8],nod:[.08,2.8]},cry:{nod:[.09,1.3],sway:[.02,1.3],arms:[.05,.05,1.3]},point:{arms:[.03,.12,2.6],yaw:[.25,5.2]},talk:{arms:[.08,.2,1.7],nod:[.08,1.7],yaw:[.3,5.1]},shiver:{sway:[.018,.22],arms:[.04,.04,.22]},fight:{sway:[.16,.95],arms:[.24,.5,.95],push:[.12,.95]},sleep:{puff:[.02,3.6]},fly:{go:{path:[[0,0],[.22,-.2],[0,-.34],[-.22,-.16]],for:6},sway:[.09,5],yaw:[.35,7],arms:[.12,.16,3]}},sx={rx:0,ry:0,rz:0,sx:1,sy:1,dx:0,dy:0,dz:0},cx=(e,t)=>{let n=Array(12);for(let r=0;r<3;r++){let[i,a,o,s]=[e[r*4],e[r*4+1],e[r*4+2],e[r*4+3]];for(let e=0;e<4;e++)n[r*4+e]=i*t[e]+a*t[4+e]+o*t[8+e]+(e===3?s:0)}return n},lx=[1,0,0,0,0,1,0,0,0,0,1,0];function ux(e,t,{rx:n,ry:r,rz:i,sx:a,sy:o,dx:s,dy:c,dz:l}){let[u,d,f,p,m,h]=[h8(i),Z(i),h8(r),Z(r),h8(n),Z(n)],g=[u*f*a,(u*p*h-d*m)*o,u*p*m+d*h,0,d*f*a,(d*p*h+u*m)*o,d*p*m-u*h,0,-p*a,f*h*o,f*m,0];return g[3]=e+s-g[0]*e-g[1]*t,g[7]=t+c-g[4]*e-g[5]*t,g[11]=l-g[8]*e-g[9]*t,g}var dx={dragon:e=>[.16+e.r*.32,9.5,.27,.3+e.r*.5,.55],cu:e=>e.asleep?[.035,7,.12,.12,.3]:[.1+e.r*.12,8,.24,.3,.4],carp:e=>[e.s*.075,4.2,.95,e.s*.2,1.5],tree:e=>[e.h*.016*(e.soft??1),1.3,.19,e.h*.025*(e.soft??1),1.7],flag:e=>[e.h*.03,6,.75,e.h*.075,.8],behind:e=>[e.s*.055,6.5,.6,e.s*.13,.8]},fx={motes:()=>null,air:()=>null,person:(e,t,n)=>({rz:.016*Z(e*1.15+t),ry:.2*Z(e*.55+t*2),dy:-.006*n.s*g8(Z(e*1.15+t))}),dragon:(e,t)=>({dx:.12*Z(e*.6+t),dy:.1*Z(e*.85+t)}),cu:(e,t,n)=>n.asleep?{dy:.03*Z(e*.8)}:{dy:.08*Z(e*.9+t),dx:.05*Z(e*.6)},carp:(e,t,n)=>({dx:.16*n.s**.5*Z(e*.7+t),dy:.07*Z(+e+t*1.7),rz:.05*Z(e*.8+t),ry:.32*Z(e*.7+t+1.4)}),shrimp:(e,t)=>({dx:.12*Z(e*.9+t),dy:.09*Z(e*1.3+t),rz:.12*Z(e*1.3+t),sx:1+.03*Z(e*3+t)}),turtle:(e,t)=>({dy:.08*Z(e*.8+t),rz:.025*Z(e*.65+t),ry:.22*Z(e*.45+t)}),buffalo:(e,t)=>({sy:1+.008*Z(e*1.5+t),ry:.12*Z(e*.4+t)}),lac:(e,t,n)=>({dx:.3*n.s**.5*Z(e*.36+t),dy:.14*Z(e*.72+t)+.05*n.s*Z(e*4.4+t+1.2),rz:.06*Z(e*.72+t)}),sun:(e,t,n)=>({dy:.02*Z(e*.3)}),may:(e,t,n)=>({dx:(.3+.12*n.s)*Z(e*.13+t),dy:.05*Z(e*.21+t)}),glow:(e,t)=>({sx:1+.05*Z(e*1.1+t),sy:1+.05*Z(e*1.1+t)}),boat:(e,t,n)=>({dy:.035*n.s**.5*Z(e*1.15+t),dx:.05*Z(e*.4+t),rz:.028*Z(e*.95+t+.8),ry:.12*Z(e*.5+t)}),lantern:(e,t)=>({rz:.11*Z(e*1.25+t),ry:.5*Z(e*.6+t)}),candle:(e,t)=>({dx:.09*Z(e*.33+t),dy:.025*Z(e*1.3+t),rz:.05*Z(e*1.05+t)}),pad:(e,t)=>({dy:.025*Z(e*1.1+t),dx:.05*Z(e*.4+t),rz:.02*Z(e*.8+t)}),sword:(e,t)=>({rz:.02*Z(e*1.1+t),ry:.35*Z(e*.9+t)}),rays:e=>({rz:e*.035}),rings:(e,t)=>{let n=(e*.22+t)%1;return{sx:.8+n*.4,sy:.8+n*.4}},splash:(e,t)=>{let n=(e*.62+t)%1;return{sx:.7+.4*n,sy:.35+1*Z(tx*ex(1,n*1.15))}},pearl:(e,t)=>({dy:.09*Z(e*1.2+t),dx:.05*Z(e*.7+t)}),branch:(e,t)=>({rz:.018*Z(e*.8+t),ry:.06*Z(e*.6+t)}),bell:(e,t)=>({rz:.035*Z(e*.9+t),ry:.12*Z(e*.7)}),drum:e=>({ry:.16*Z(e*.5),rx:.07*Z(e*.4)}),wave:(e,t)=>({dx:.22*Z(e*.8+t),dy:.09*Z(e*.8+t+1.5),rz:.03*Z(e*.8+t)})},px={person:(e,t,n,r,i)=>{if(e===`head`){let[e,i]=r.play.nod??[.05,4.2];return{rz:(r.dir??1)*e*Z(t*m8/i+n+.6)}}let[a,o,s,c=0,l=0]=r.play.arms??(r.busy?[.05,.05,3.4]:[.07,.09,3.6]);r.play.lift&&(c+=(r.play.lift.near??0)*r.low,l+=(r.play.lift.far??0)*r.low);let u=Z(t*m8/s+n),d=(e===`near`?c+a*u:l+o*(r.busy?u:Z(t*m8/s+n+.9)))*i;return e===`near`||e===`far`||e===`hold`||e===`front`?{rz:-(r.dir??1)*d}:null},turtle:(e,t,n,r)=>e===`fin`?{rz:r.dir*.42*Z(t*1.5+n)}:e===`finBack`?{rz:r.dir*.36*Z(t*1.5+n+2)}:e===`head`?{rz:r.dir*.05*Z(t*.9+n)}:null,buffalo:(e,t,n,r)=>e===`head`?{rz:r.dir*.07*Z(t*.9+n)}:null,sun:(e,t)=>e===`rays`?{rz:t*.03}:null,torch:(e,t,n)=>e===`flame`?{sx:1+.09*Z(t*9+n),sy:1+.13*Z(t*12+n*2),rz:.07*Z(t*5+n)}:e===`glow`?{sx:1+.05*Z(t*9+n),sy:1+.05*Z(t*9+n)}:null,swell:(e,t,n,r,i,a)=>({dx:.34*Z(t*.72+a*tx+n),dy:.08*Z(t*1.05+a*2.1+n)})},mx=new Set([`person`,`tree`,`buffalo`,`banner`]);function hx({pieces:e,actors:t,light:n}){let r=e.length,i=new Float32Array(r*2*6*4),a=[0,0,0,0],o=[0,0,0,0];e.forEach(e=>o[e.layer]++),e.forEach(e=>{e.k=ix[e.layer]+ax[e.layer]*((a[e.layer]+.5)/o[e.layer]-.5)*2,a[e.layer]++});let s=new Map;e.forEach(e=>{e.part===`row`&&(e.n=s.get(e.actor)??0,s.set(e.actor,e.n+1))});let c=(e,t)=>e.kind===t||e.move?.name===t,l=(e,n)=>{for(let r=e-1;r>=0;r--)if(c(t[r],n))return r;for(let r=e+1;r<t.length;r++)if(c(t[r],n))return r};t.forEach((n,r)=>{let i=typeof n.move==`string`?{is:n.move}:n.move??{};n.play={...ox[i.is]??{},...i},n.f=n.play.phase??r*2.399;let a=e.find(e=>e.actor===r);if(n.play.ride&&(n.on=l(r,n.play.ride)),n.x===void 0&&a&&(n.x=(a.box[0]+a.box[2])/2,n.y=n.play.foot?a.box[3]:(a.box[1]+a.box[3])/2),n.foot=_8(...e.filter(e=>e.actor===r).map(e=>e.box[3]),n.y??0),n.kind===`lantern`&&(n.y-=n.s*1.25),n.on!==void 0&&t[n.on].spine){let e=1e9;t[n.on].spine.forEach((t,r,i)=>{let a=Math.hypot(t[0]-n.x,t[1]-n.y);if(a<e){e=a;let t=i[_8(0,r-1)],o=i[ex(i.length-1,r+1)],s=Math.hypot(o[0]-t[0],o[1]-t[1])||1;n.seat=[r/(i.length-1),-(o[1]-t[1])/s,(o[0]-t[0])/s]}})}}),t.forEach((e,t)=>{let n=e.play.tie;n&&(e.ends=[n.from===void 0?void 0:l(t,n.from),l(t,n.to)])});let u=[],d=new Set,f=e=>{e===void 0||d.has(e)||(d.add(e),f(t[e].on),t[e].ends?.forEach(f),u.push(t[e]))};t.forEach((e,t)=>f(t));let p=e=>1-(1-e)**3,m=(e,t,n)=>{let r=e.length,i=t*(n?r:r-1),a=Math.floor(i),o=i-a,s=t=>e[n?(t%r+r)%r:nx(t,0,r-1)],[c,l,u,d]=[s(a-1),s(a),s(a+1),s(a+2)],f=e=>.5*(2*l[e]+(u[e]-c[e])*o+(2*c[e]-5*l[e]+4*u[e]-d[e])*o*o+(3*l[e]-c[e]-3*u[e]+d[e])*o**3);return[f(0),f(1)]},h=(e,t,n,r)=>{let i=dx[t]?.(e);if(!i||!r)return[0,0,0,0,0];let a=e.play.wave??1;return[i[0]*a*r,i[1],-n*m8*i[2]*(e.play.pace??1)+e.f,i[3]*a*r,i[4]]},g=(e,t,n,r,a,o=0)=>{let s=e*6*4;i.set(t,s),i[s+12]=n[0],i[s+13]=n[1],i[s+14]=n[2],i[s+15]=n[3],i.set(r,s+16),i[s+20]=a[0],i[s+21]=n[4],i[s+22]=a[1],i[s+23]=o};return{data:i,rows:r*2,light:n,strike:t.find(e=>e.kind===`bell`&&e.play.strike)?.play.strike[0],write(i,a=99,o=1,s=1){u.forEach(e=>function(e,n,r,i){e.play.lift&&(e.low=1-p(nx((r-(e.play.lift.at??.6))/(e.play.lift.for??1.4))));let a=e.play,o={...sx},s=t=>t[0]*Z(n*m8/t[1]+e.f),c=1;if(e.line=e.up=0,i){a.still||Object.assign(o,fx[e.kind]?.(n,e.f,e));let t=e.dir??1;if(a.sway&&(o.rz=t*s(a.sway)),a.yaw&&(o.ry=s(a.yaw)),a.tip&&(o.rx=s(a.tip)),a.spin&&(o.rz+=n*m8*a.spin),a.hop&&(e.up=a.hop[0]*(e.s??1)*g8(Z(n*tx/a.hop[1]+e.f)),o.dy-=e.up),a.push&&(o.dx+=t*s(a.push)*(e.s??1)),a.puff){let e=1+s(a.puff);o.sx*=e,o.sy*=e}if(a.go){let e=a.go,i=e.at??0,s=e.once?p(nx((r-i)/e.for)):(n+(e.shift??0))/e.for%1,[c,l]=m(e.path,s,!e.once);if(o.dx+=c,o.dy+=l,e.face){let n=.004,[r,i]=m(e.path,e.once?ex(1,s+n):(s+n)%1,!e.once),[a,c]=m(e.path,e.once?_8(0,s-n):(s-n+1)%1,!e.once),l=Math.hypot(r-a,i-c);l>1e-4&&(o.rz+=Math.atan2(i-c,g8(r-a)+.35*l)*t*e.face)}}if(a.pass){let e=a.pass,t=e.from??.5,n=((t+r/e.for)%1+1)%1,i=Array.isArray(e.by[0])?e.by:[[-t*e.by[0],-t*e.by[1]],[(1-t)*e.by[0],(1-t)*e.by[1]]],[s,l]=m(i,n,!1);o.dx+=s,o.dy+=l,e.turn&&(o.rz+=rx(e.turn[0],e.turn[1],n)),c*=nx(ex(n,1-n)/(e.fade??.14))}if(a.strike){let[r,i]=a.strike,s=n%r,c=r-s;e.kind===`person`?o.dx+=t*i*(Math.exp(-((ex(s,c)/.2)**2))-.7*Math.exp(-(((c-.75)/.4)**2))):o.rz+=i*Math.exp(-s*.55)*Z(s*3.1)}if(a.ripple){let[e,t,r]=a.ripple,i=nx(((n-r)%e+e)%e/(e*.6)),s=.75+t*i*.45;o.sx*=s,o.sy*=s,c*=Z(tx*i**.6)}if(a.blink){let t=(n/a.blink[0]+e.f)%1;c*=t<a.blink[1]?.45+.55*g8(Z(t*190)):0}if(a.glim&&(c*=1-a.glim[0]*(.5+.5*Z(n*m8/a.glim[1]+e.f))),a.in){let t=a.in,n=nx((r-(t.at??.2))/(t.for??1.8)),i=1-p(n);if(o.dx+=(t.x??0)*i,o.dy+=(t.y??0)*i-(t.arc??0)*Z(tx*p(n)),o.rz+=(t.turn??0)*i,o.rx+=(t.tilt??0)*i,t.size!==void 0){let e=rx(1,t.size,i);o.sx*=e,o.sy*=e}t.fade!==void 0&&(c*=rx(1,t.fade,nx(i*1.6))),t.water&&i>.004&&(e.line=rx(e.foot+.2,t.water,nx(i*4)))}for(let e of Object.keys(sx))e!==`sx`&&e!==`sy`&&(o[e]*=i)}let l=ux(e.x??8,e.y??5,o);if(e.ends&&i){let{a:n,b:r}=a.tie,i=(e,n)=>{let r=e===void 0?lx:t[e].M;return[r[0]*n[0]+r[1]*n[1]+r[3],r[4]*n[0]+r[5]*n[1]+r[7]]},o=i(e.ends[0],n),s=i(e.ends[1],r),c=[r[0]-n[0],r[1]-n[1]],u=[s[0]-o[0],s[1]-o[1]],d=c[0]**2+c[1]**2,f=(c[0]*u[0]+c[1]*u[1])/d,p=(c[0]*u[1]-c[1]*u[0])/d;l=[f,-p,0,o[0]-f*n[0]+p*n[1],p,f,0,o[1]-p*n[0]-f*n[1],0,0,1,0]}if(e.on!==void 0){let n=t[e.on];if(e.seat&&n.w[0]){let t=e.seat,r=_8(t[0],1e-4)**+n.w[4]*Z(n.w[2]+n.w[1]*t[0])*n.w[0];l=cx([1,0,0,t[1]*r,0,1,0,t[2]*r,0,0,1,0],l)}l=cx(n.M,l),c*=a.alone?1:n.seen,e.line||=n.line}e.M=l,e.seen=c,e.w=h(e,e.kind,n,i)}(e,i,a,o)),e.forEach((e,a)=>{let c=t[e.actor];if(!c)return g(a,lx,[0,0,0,0,0],[1,e.lit*s,.12,0],[e.k,e.layer]);let l=o&&e.pivot?px[c.kind]?.(e.part,i,c.f,c,o,e.n):null,u=e.part===`flag`||e.part===`behind`?h(c,e.part,i,o):c.w,d=c.M;l&&(d=cx(d,ux(e.pivot[0],e.pivot[1],{...sx,...l}))),o&&c.kind===`lac`&&e.part!==`body`&&e.pivot&&(d=cx(d,function(e,t,n,r){let i=h8(r),a=Z(r),o=h8(n),s=Z(n),c=[i+o*o*(1-i),o*s*(1-i),s*a,0,o*s*(1-i),i+s*s*(1-i),-o*a,0,-s*a,o*a,i,0];return c[3]=e-c[0]*e-c[1]*t,c[7]=t-c[4]*e-c[5]*t,c[11]=-c[8]*e-c[9]*t,c}(e.pivot[0],e.pivot[1],c.turn??0,(e.part===`wing`?1:-1)*(c.dir??1)*(.35+.8*Z(i*4.4+c.f))*o)));let f=c.seen*(c.kind===`splash`&&o?Z(tx*((i*.62+c.f)%1)):c.kind===`rings`&&o?.35+.65*Z(tx*((i*.22+c.f)%1)):1);if(g(a,d,u,[f,e.lit*s,c.kind===`sword`?1.2:c.kind===`person`?.12:.26,0],[e.k,e.layer],c.line),e.casts&&s){let t=(mx.has(c.kind)||c.play.stands)&&c.on===void 0&&!c.play.air&&!c.line,i=nx((c.x-n[0])*.11,-.75,.75),o=c.y===void 0?0:c.M[4]*c.x+c.M[5]*c.y+c.M[7]+c.up,l=t?[1,-i,0,o*i,0,-.24,0,o*1.24,0,0,0,0]:[1,0,0,.1+nx((c.x-n[0])*.02,-.12,.12),0,1,0,.17,0,0,1,0];g(a+r,cx(l,d),u,[f,0,0,(t?.42:.3)*c.seen*s],[e.k-.004,e.layer],c.line)}})}}}var gx=e=>Object.assign(new ri(e),{flipY:!1,generateMipmaps:!1,minFilter:o,needsUpdate:!0}),_x=(e,t,n,r,i)=>Object.assign(new ud(e,t,n,w,r),{minFilter:i,magFilter:i,needsUpdate:!0}),e5={giay:[[0,5.2,-.2,3.6,-1],[2,9,0,2.4],[0,5,0,4.2,-1],[0,5.3,.6,3.2,-1],[0,7.2,0,2.6]],"bac-thang":[[3,9,.9,3,-1],[2,9,-.3,2.4,-1],[3,9,0,2.8],[3,9,-.5,3],[0,5.3,-.6,2.4,-.5]],vinh:[[0,5.8,-1.3,3.7,-1],[2,5.8,-.5,3],[0,6.1,0,3.4],[0,4.8,-.5,3,-.2],[0,5,-1,2.6]],guom:[[0,5.3,1.2,1.2],[2,9,0,3],[4,9,0,1.6],[3,5,1.4,2.8,-.3],[2,1,1.5,1]],chep:[[0,9,.4,-3.4,-.5],[0,5.5,.3,2.6],[0,5,-.2,1.6],[0,6.6,1,2.6,.3],[1,7.4,-.7,-3,-.67]],mu:[[0,5.3,-.3,3.2,-.12],[2,9,.2,-3.6],[2,9,-1,2],[3,9,0,4.2],[0,5.2,.1,3.9,-1]],den:[[0,5,0,4.2,-1],[0,9,0,3.2,-.5],[2,5.6,0,2.6],[2,5,1.2,-3.4],[2,9,.6,-3.4,-.2]],om:[[0,9,0,3.6],[2,9,.9,-3.6,-.3],[2,9,.6,-4.4,-.5],[0,9,0,-4,-.9],[2,6,0,3]]},t5=g3.length,n5=(e,t)=>(e%t+t)%t,r5=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),i5=(e,t,n)=>e+(t-e)*n,a5=(e,t,n)=>{let r=r5((n-e)/(t-e));return r*r*(3-2*r)},o5=matchMedia(`(prefers-reduced-motion: reduce)`).matches,s5=matchMedia(`(pointer: coarse)`).matches,c5=s5?224:320,l5=document.querySelector(`canvas`),u5=new l3({canvas:l5,antialias:!1,depth:!1,powerPreference:`high-performance`,alpha:!1});u5.autoClear=!1,u5.debug.checkShaderErrors=!1,u5.outputColorSpace=z;var d5=function(e){let t=e.length,n=X(`nav`),r=X(`#words`),i=X(`#tale`),a=X(`#atlas`),o=matchMedia(`(pointer: coarse)`).matches,s=`vi`,c=``,l={},u=!1,d=``,f=``;r.innerHTML=e.map((e,t)=>`<section id="s-${e.id}">${t?`<h2></h2>`:`<h1></h1>`}<p><b></b> <span></span></p></section>`).join(``),n.innerHTML=e.map(e=>`<button id="n-${e.id}" type="button">${c8(o8[e.id])}<span></span></button>`).join(``),X(`#bar`).innerHTML=Object.entries(s8).map(([e,[t]])=>`<button id="${e}" type="button">${c8(t)}<span></span></button>`).join(``),X(`#sound`).insertAdjacentHTML(`afterend`,`<input class="volume" type="range" min="0" max="100">`);let p=[...document.querySelectorAll(`.volume`)],m=e=>p.forEach(t=>{t.value=e*100,t.style.setProperty(`--v`,e)});p.forEach(e=>{e.addEventListener(`pointerup`,()=>e.blur()),e.addEventListener(`input`,()=>m(l.volume(e.value/100))),e.addEventListener(`wheel`,e=>{e.preventDefault(),e.stopPropagation(),m(l.volume(Math.min(1,Math.max(0,l.volume()-Math.sign(e.deltaY)*.05))))},{passive:!1})});let h=e.slice(1).map(e=>a8(e.at)),g=(e,t)=>`left:${(e/3).toFixed(2)}%;top:${(t/3.4).toFixed(2)}%`;X(`#chart`).innerHTML=`<svg viewBox="0 0 300 340" aria-hidden="true"><path class="land" d="M119 43L116 43L108 48L107 52L103 55L94 54L95 59L91 63L90 68L83 74L80 75L72 95L78 105L90 116L90 121L87 120L117 150L121 150L125 155L132 165L136 169L142 183L146 201L146 203L145 201L145 213L148 219L149 227L147 223L144 226L146 231L144 230L145 240L144 239L143 241L144 245L143 247L141 247L140 253L136 253L125 261L122 262L120 265L105 272L102 270L100 267L99 272L95 269L92 271L95 271L95 274L89 274L96 278L92 283L83 276L90 284L91 288L90 289L88 289L77 280L83 289L83 293L70 299L66 305L62 308L55 309L58 306L56 305L57 288L58 284L62 282L62 280L56 276L53 277L49 272L51 270L57 269L61 266L61 261L66 263L68 261L75 260L77 262L83 264L83 259L77 253L77 246L80 244L88 245L88 240L94 239L104 233L108 234L110 231L111 228L109 218L112 209L107 195L107 190L111 184L110 178L113 172L103 161L108 158L108 156L99 149L97 146L95 147L93 146L91 143L90 137L74 121L69 112L63 108L62 106L63 102L54 99L38 88L41 85L41 81L52 82L59 74L57 70L54 70L52 66L47 65L52 61L42 55L33 60L22 56L17 48L19 40L16 37L15 40L13 40L12 35L3 25L9 17L20 24L27 17L30 21L32 17L39 22L43 16L47 18L54 16L56 14L57 10L65 5L71 11L77 14L83 13L86 15L91 14L96 17L91 23L93 33L99 35L107 41L115 40zM41 272L41 279L39 275L37 273zM101 59L98 57L101 57zM110 55L108 56L110 53z"/>${[...r8,...i8].map(([e,t],n)=>`<circle class="isle" cx="${e}" cy="${t}" r="${1.1+n%3*.4}"/>`).join(``)}
    ${e.slice(1).map((e,t)=>{let[n,r]=h[t],[i,a]=e.tag;return`<path class="lead" d="M${n} ${r}L${i>n?i-1:i+(a<0?34:50)} ${a<0?3:a+6}"/>`}).join(``)}
    ${h.slice(1).map((e,t)=>`<path class="leg" d="M${h[t][0]} ${h[t][1]}L${e[0]} ${e[1]}"/>`).join(``)}${h.map(([e,t])=>`<circle class="stop" cx="${e}" cy="${t}" r="3.200"/>`).join(``)}</svg>
    ${e.slice(1).map(e=>`<button type="button" id="m-${e.id}" style="${g(e.tag[0],e.tag[1])}"></button>`).join(``)}<em style="${g(190,153)}"></em><em style="${g(214,312)}"></em>`;let _=[...r.children],v=[...n.children],y=e.map(e=>l8(e.fg)),b=e.map(e=>l8(e.bg)),x=e.map(e=>u8[e.id]),S=x.map(e=>l8(e.sky)),C=e.map((e,t)=>x[t].words?l8(x[t].words):y[t]),w=e.map((e,t)=>(x[t].words?y:b)[t]),T=[...X(`#chart`).querySelectorAll(`button`)],E=[...X(`#chart`).querySelectorAll(`.leg`)],D=[...X(`#chart`).querySelectorAll(`.stop`)];v.forEach((e,t)=>e.addEventListener(`click`,()=>l.go(t))),T.forEach((e,t)=>e.addEventListener(`click`,()=>{a.close(),l.go(t+1)}));let O=(e,t)=>X(e).addEventListener(`click`,t);O(`#seal`,()=>l.go(0)),O(`#write`,()=>l.write()),O(`#clear`,()=>l.clear()),O(`#iron`,()=>l.iron()),O(`#auto`,()=>l.auto()),O(`#more`,()=>l.page(1)),O(`#back`,()=>l.page(-1)),O(`#shut`,()=>{l.tell(!1),l.focus()}),O(`#sound`,()=>{u=l.sound(),c=``}),O(`#lang`,()=>{s=l.lang(),A(),c=d=``}),O(`#map`,()=>{a.showModal(),(T.find(e=>e.getAttribute(`aria-current`)===`true`)??T[0]).focus()}),O(`#fold`,()=>a.close()),a.addEventListener(`click`,e=>{e.target===a&&a.close()});let k=(e,t)=>{let n=X(e);n.lastElementChild.textContent=t,n.title=t,n.setAttribute(`aria-label`,t)};function A(){let t=n6[s];e.forEach((e,t)=>{let n=e6[e.id][s],r=r6[s][e.id];_[t].firstChild.textContent=t?n.story:n.place;let[i,a]=_[t].lastChild.children;i.textContent=t?n.place:``,a.textContent=n.hook,v[t].setAttribute(`aria-label`,r),v[t].lastChild.textContent=r,t&&(T[t-1].textContent=r)}),X(`#clear`).textContent=t.clear,X(`#iron`).textContent=t.iron,X(`#back`).textContent=t.back,X(`#shut`).textContent=t.shut,X(`#fold`).textContent=t.close,X(`#atlas h2`).textContent=t.mapTitle,k(`#lang`,t.lang),k(`#map`,t.map),n.setAttribute(`aria-label`,t.nav),X(`#seal`).setAttribute(`aria-label`,t.home),X(`#chart`).querySelectorAll(`em`).forEach((e,n)=>{e.textContent=t.islands[n]})}return A(),{on(e){l=e,m(l.volume())},progress(e){X(`#veil i`).style.transform=`scaleX(${e})`},ready(){document.body.classList.add(`ready`),setTimeout(()=>X(`#veil`).remove(),1100)},update(r,a){let{A:l,B:m,f:h}=r,g=Math.min(1,Math.max(0,(h-.46)/.08)),O=e=>((e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n))(e[l],e[m],g),A=e=>O(e).map(Math.round),j=e=>e[0]+e[1]+e[2]>380,M=A(y),N=A(b),P=A(C),ee=j(M),te=`${M}/${N}/${P}`;if(te!==f){f=te;let e=document.documentElement.style;e.setProperty(`--fg`,`rgb(${M})`),e.setProperty(`--on`,`rgb(${N})`),e.setProperty(`--pale`,ee?`rgb(${M})`:`#fff4e6`),e.setProperty(`--deep`,`rgb(${ee?N:M})`),e.setProperty(`--rim`,ee?`#fff3`:`#fff6`);let t=X(`#bar`).style,r=e=>(x[l][e]+(x[m][e]-x[l][e])*g).toFixed(2);t.setProperty(`--fg`,`rgb(${P})`),t.setProperty(`--on`,`rgb(${A(w)})`),t.setProperty(`--rim`,j(P)?`#fff3`:`#fff6`),t.setProperty(`--halo`,`rgb(${A(S)})`),t.setProperty(`--dim`,r(`top`)),t.setProperty(`--coat`,r(`coat`)+`%`),n.style.setProperty(`--dim`,r(`side`)),e.setProperty(`--shade`,r(`tale`))}_.forEach((e,t)=>{let n=t===l?h:t===m?h-1:2,i=Math.max(0,1-Math.max(0,Math.abs(n)-.1)*5)*(1-r.write)*Math.max(0,1-r.tell*4);e.style.opacity=i,e.style.visibility=i<.01?`hidden`:`visible`,e.style.transform=`translate3d(0,${-n*90}px,0)`});let F=h<.5?l:m,I=Math.abs(r.p-Math.round(r.p))<.12,ne=F===0&&I,L=F!==0||!I||r.looped,re=r.seen.size===t;if(r.story){let n=`${F}/${r.page}/${s}`;n!==d&&(d=n,function(n,r){let i=e6[n][s],a=n6[s],o=e[(e.findIndex(e=>e.id===n)+1)%t].id;X(`#tale h2`).textContent=i.story;let c=X(`#tale p`);c.replaceChildren(),i.tell[r].split(` `).forEach((e,t)=>{let n=document.createElement(`span`);n.textContent=e,n.style.animationDelay=`${(r?380:900)+t*34}ms`,c.append(n,` `)}),X(`#leaves`).innerHTML=i.tell.map((e,t)=>`<i${t<=r?` class="read"`:``}></i>`).join(``),X(`#leaves`).setAttribute(`aria-label`,a.page(r+1,i.tell.length)),X(`#more`).textContent=r<i.tell.length-1?a.more:a.onward(r6[s][o]),X(`#more`).classList.toggle(`last`,r===i.tell.length-1),X(`#back`).hidden=r===0}(e[F].id,r.page))}else d=``;let ie=[F,I,r.writing,r.auto,r.looped,re,r.story,a.used,u,s,L].join();if(ie===c)return;c=ie;let ae=n6[s];v.forEach((e,t)=>e.setAttribute(`aria-current`,t===F?`true`:`false`)),T.forEach((e,t)=>e.setAttribute(`aria-current`,t+1===F?`true`:`false`)),D.forEach((e,t)=>e.classList.toggle(`here`,t+1===F)),E.forEach((e,t)=>e.classList.toggle(`gone`,t+2<=F)),_[0].lastChild.lastChild.textContent=re?t6[s]:e6[e[0].id][s].hook,X(`#hint`).hidden=!I||r.writing,X(`#hint`).textContent=`${o?ae.tap:ae.click}${L?``:` `+(o?ae.touch:ae.hint)}`,X(`canvas`).setAttribute(`aria-label`,`${e6[e[F].id][s].story}. ${ae.click}`),X(`#write`).hidden=!ne,X(`#write`).textContent=r.writing?ae.done:ae.write,X(`#write`).setAttribute(`aria-pressed`,r.writing),X(`#clear`).hidden=!(ne&&a.used),X(`#iron`).hidden=!(ne&&r.looped&&!r.writing);let oe=(e,t,n,r)=>{k(e,t?r:n),X(e).setAttribute(`aria-pressed`,t),X(e+` path`).setAttribute(`d`,s8[e.slice(1)][+!!t])};oe(`#auto`,r.auto,ae.auto,ae.stop),oe(`#sound`,u,ae.on,ae.off),p.forEach(e=>e.setAttribute(`aria-label`,ae.volume)),i.inert=!r.story,X(`main`).inert=r.story;for(let[e,t]of Object.entries({writing:r.writing,home:ne,moved:L,telling:r.story,sounding:u}))document.body.classList.toggle(e,t)}}}(g3),f5=function(e){let t,n,r=!1,i,a=0,o=-1,s=n8(),c=()=>.85*s**1.7,l=()=>{let e=r&&!document.hidden;t&&(clearTimeout(i),e&&t.resume(),n.out.gain.setTargetAtTime(e?c():0,t.currentTime,e?.7:.18),e||(i=setTimeout(()=>t.suspend(),1200)))},u=e=>(...t)=>{r&&e(...t)};return{get on(){return r},get playing(){return n?.playing??`nothing`},toggle(){return r=!r,t||function(){t=new AudioContext;let i=new db,s={};i.onmessage=({data:{name:e,sides:t,rate:n}})=>s[e](t,n),n=function(e,t,n){let r={},i=t.map(e=>mb[e]),a=[...new Set(i.flatMap(e=>Object.keys(e.beds))),`rain`],o=(t,n={},r)=>{let i=e[`create`+t]();for(let[e,t]of Object.entries(n))i[e]instanceof AudioParam?i[e].value=t:i[e]=t;return r&&i.connect(r),i},s=o(`Gain`,{gain:1}),c=o(`BiquadFilter`,{type:`highshelf`,frequency:3800,gain:-7},o(`DynamicsCompressor`,{threshold:-22,ratio:3,attack:.03,release:.5},s)),l=o(`Convolver`,{normalize:!0}),u=o(`Gain`,{gain:.95},c),d=o(`Gain`,{gain:1},l),f=o(`Gain`,{gain:.36},c);l.connect(u);let p=(t,n)=>{let r=e.createBuffer(2,t[0].length,n);return t.forEach((e,t)=>r.copyToChannel(e,t)),r},m=(e,t,n=0)=>{let r=o(`BufferSource`,{buffer:e,loop:!0},t);return r.start(n,Math.random()*e.duration),r};n(`hall`,e.sampleRate,(e,t)=>{l.buffer=p(e,t)});for(let e of a)r[e]={gain:o(`Gain`,{gain:0},c),level:0},n(e,24e3,(t,n)=>{m(p(t,n),r[e].gain)});let h=e.createBuffer(1,48e3,24e3);{let e=h.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let g=(e,t,n,r)=>{let i=o(`Gain`,{gain:0},r),a=o(`BiquadFilter`,{type:e,frequency:t,Q:n},i),s=m(h,a);return{gain:i.gain,freq:a.frequency,stop:e=>s.stop(e)}},_=g(`bandpass`,950,.5,c),v=g(`bandpass`,1900,.7,c),y=(...t)=>e.createPeriodicWave(new Float32Array(t.length+1),new Float32Array([0,...t])),b={flute:y(1,.2,.07,.02),bau:y(1,.34,.12,.05,.02),khen:y(1,.5,.36,.22,.14,.08,.05),low:y(1,.12),hum:y(1,.42,.2,.08,.04)},x=(e,t,n=0)=>146.83*2**(n+Math.floor(t/5)+e[(t%5+5)%5]/12),S=(e,t,n,r,i,a)=>{let s=o(`Gain`,{gain:0},r),c=o(`BiquadFilter`,{type:`lowpass`,frequency:n,Q:.3},s),l=o(`Oscillator`,{},c);return l.setPeriodicWave(b[e]),l.frequency.value=t,l.start(i),l.stop(a),{g:s.gain,f:l.frequency,cut:c.frequency,o:l}},C=(e,t,n,r,i)=>{let a=o(`Gain`,{gain:0},e.detune),s=o(`Oscillator`,{frequency:n},a);a.gain.setValueAtTime(0,t),a.gain.setTargetAtTime(r,t+.5,.6),s.start(t),s.stop(i)},w=()=>{let e=o(`Gain`,{gain:1});return e.connect(f),e.connect(d),e},T={flute(e,t,n,r,i){let a=e.reduce((e,t)=>e+t[1],0)*r,o=n+a+1.6,s=S(`flute`,x(t,e[0][0],1)*.985,1900,i,n,o),c=g(`bandpass`,900,.9,i);C(s.o,n,4.4,9,o),c.stop(o);let l=n;for(let[n,i]of e){let e=x(t,n,1),a=i*r;s.f.setTargetAtTime(e,l,.05),s.g.setTargetAtTime(.055,l,.08),s.g.setTargetAtTime(.13,l+.12,.28),s.g.setTargetAtTime(.085,l+a*.6,.6),c.freq.setTargetAtTime(e*2,l,.05),c.gain.setTargetAtTime(.012,l,.05),c.gain.setTargetAtTime(.005,l+.2,.2),l+=a}return s.g.setTargetAtTime(0,l,.32),c.gain.setTargetAtTime(0,l,.2),a},bau(e,t,n,r,i){let a=n,o=null;for(let[n,s]of e){let e=x(t,n,1),c=a+5,l=S(`bau`,o??e*.944,1300,i,a,c);l.f.setTargetAtTime(e,a+.05,.075),C(l.o,a+.3,5,16,c),l.g.setTargetAtTime(.12,a,.014),l.g.setTargetAtTime(0,a+.09,1.05),l.cut.setTargetAtTime(520,a+.1,.9),o=e,a+=s*r}return a-n},khen(e,t,n,r,i){let a=n;for(let[n,o]of e){let e=o*r;for(let r of n)for(let[n,o]of[[0,1],[5,.35]]){let s=S(`khen`,x(t,r,1),620,i,a,a+e+5);s.o.detune.value=n,s.g.setTargetAtTime(.034*o,a,.9),s.cut.setTargetAtTime(880,a+e*.3,1.2),s.cut.setTargetAtTime(500,a+e*.7,1.2),s.g.setTargetAtTime(0,a+e-.6,1)}a+=e}return a-n},hum(e,t,n,r,i){let a=e.reduce((e,t)=>e+t[1],0)*r,o=n+a+2.4;for(let[a,s,c]of[[-4,1,0],[5,.55,.05]]){let l=S(`hum`,x(t,e[0][0],1)*.97,700,i,n,o);l.o.detune.value=a,C(l.o,n,4.7+c,13,o);let u=n+c;for(let[n,i]of e){let e=i*r;l.f.setTargetAtTime(x(t,n,1),u,.09),l.g.setTargetAtTime(.05*s,u,.12),l.g.setTargetAtTime(.115*s,u+.2,.35),l.g.setTargetAtTime(.07*s,u+e*.65,.5),l.cut.setTargetAtTime(900,u+.1,.4),l.cut.setTargetAtTime(560,u+e*.6,.5),u+=e}l.g.setTargetAtTime(0,u,.4)}return a},stone(e,t,n,r,i){let a=n;for(let[n,o]of e){let e=x(t,n,1),s=S(`low`,e,1300,i,a,a+5),c=S(`low`,e*2.76,1900,i,a,a+1.6);s.g.setTargetAtTime(.085,a,.016),s.g.setTargetAtTime(0,a+.07,.95),c.g.setTargetAtTime(.008,a,.014),c.g.setTargetAtTime(0,a+.05,.22),a+=o*r}return a-n},skin(e,t,n){let r=S(`low`,t?104:168,t?240:420,n,e,e+1.8);r.f.setTargetAtTime(t?66:128,e,.05),r.g.setTargetAtTime(t?.27:.085,e,.013),r.g.setTargetAtTime(0,e+.07,t?.26:.13)},pad(e,t,n,r,i){e.forEach((e,a)=>{for(let[o,s]of[[-5,1],[4,.8]]){let c=S(`khen`,x(t,e,1),380,i,n,n+r+7);c.o.detune.value=o,c.g.setTargetAtTime((a?.018:.026)*s,n+a*.25,1.5),c.cut.setTargetAtTime(560,n+r*.3,1.6),c.cut.setTargetAtTime(340,n+r*.7,1.4),c.g.setTargetAtTime(0,n+r-.4,1.5)}})},wood(e,t,n,r,i){let a=n;for(let[n,o]of e)this.bar(x(t,n,1),a,.15,i),a+=o*r;return a-n},bar(e,t,n,r){let i=S(`low`,e,1500,r,t,t+2.6),a=S(`low`,e*3.93,2400,r,t,t+.5);i.g.setTargetAtTime(n,t,.006),i.g.setTargetAtTime(0,t+.03,.42),a.g.setTargetAtTime(n*.09,t,.004),a.g.setTargetAtTime(0,t+.015,.06)},bell(e,t,n,r=110){for(let[i,a,o]of[[.5,.5,4.6],[1,.42,3.6],[1.19,.2,2.8],[1.5,.14,2.2],[2,.16,1.9],[2.66,.05,1.1]])for(let[s,c]of[[0,1],[.45,.22]]){let l=S(`low`,r*i+s,1200,n,e,e+o*4.5);l.g.setTargetAtTime(t*a*c*.7,e,.012),l.g.setTargetAtTime(0,e+.06,o)}},birds(e,t){let n=_b(1500,2100),r=o(`StereoPanner`,{pan:_b(-.8,.8)},d),i=2+(Math.random()*3|0);for(let t=0;t<i;t++){let i=e+t*_b(.2,.27),a=S(`low`,n,2600,r,i,i+.4);a.f.setTargetAtTime(n*_b(1.1,1.24),i,.03),a.f.setTargetAtTime(n*.95,i+.07,.04),a.g.setTargetAtTime(.02,i,.018),a.g.setTargetAtTime(0,i+.07,.03)}},frogs(e,t){let n=_b(150,215),r=o(`StereoPanner`,{pan:_b(-.7,.7)});r.connect(d),r.connect(f);let i=2+(Math.random()*3|0);for(let t=0;t<i;t++){let i=e+t*.34;for(let e=0;e<5;e++){let t=i+e*.03,a=S(`khen`,n*(1+e*.02),560,r,t,t+.12);a.g.setTargetAtTime(.05,t,.004),a.g.setTargetAtTime(0,t+.01,.01)}}}},E=(e,t)=>cb[e].pages[Math.min(t,cb[e].pages.length-1)],D=(e,t)=>{let n=cb[e],r=E(e,t),i=r.root??n.root;return(r.scale??n.scale).map(e=>e+i)},O=(e,t)=>{let n=x(D(e,t),0);for(;n>156;)n/=2;for(;n<78;)n*=2;return n},k=-1,A=null,j=null,M={voice:0,birds:0,bell:0,frogs:0};return{out:s,get playing(){return j?`${j.id}.${j.page}`:k<0?`nothing`:`place ${t[k]}${A?`, somebody plays`:``}`},arrive(n,r=e.currentTime){n!==k&&(k=n,A?.gain.setTargetAtTime(0,r,.7),M={voice:r+2.2,birds:r+_b(2,5),bell:r+(t[n]===`mu`?1.2:9),frogs:r+_b(2,5)})},play(e){if(j)return j.play(e);if(k<0)return;let n=i[k];M.voice<e&&(A=w(),M.voice+=T[n.voice](gb(hb[n.voice]),n.scale,M.voice,n.voice===`wood`?.95:1.12,A)+_b(...n.rest));for(let t of[`birds`,`frogs`])n[t]&&M[t]<e&&(T[t](M[t]),M[t]+=n[t]*_b(.6,1.4));n.bell&&M.bell<e&&(T.bell(M.bell,t[k]===`mu`?.17:.09,w()),M.bell+=n.bell*_b(.9,1.15))},tale(n,r,i=e.currentTime){let a=r<0?null:t[n];if(j?.id===(a??void 0)&&(!j||j.page===r))return;let s=j;j?.end(i,a?.9:1.3),A?.gain.setTargetAtTime(0,i,.8),A=null,j=a&&function(t,n,r){let i=cb[t],a=E(t,n),s=a.beat??i.beat,c=D(t,n),l=o(`Gain`,{gain:.8}),u=[];l.connect(f),l.connect(d);let p=(e,t)=>{let n=o(`Gain`,{gain:t}),r=o(`StereoPanner`,{pan:e},l);return n.connect(r),n},m=(e,t)=>u.push({at:e,go:t});if(a.pad){let e=p(0,1),t=0;m(r,n=>(T.pad(a.pad[t++%a.pad.length],c,n,a.every*s,e),a.every*s))}if(a.drone){let e=p(-.1,1);m(r,t=>{let n=a.drone.reduce((e,t)=>e+t[1],0)*s,r=S(`low`,x(c,a.drone[0][0],1),260,e,t,t+n+5),i=t;r.g.setTargetAtTime(.13,t,1.1);for(let[e,t]of a.drone)r.f.setTargetAtTime(x(c,e,1),i,.5),i+=t*s;return r.g.setTargetAtTime(0,i-.5,1),n})}if(a.drum){let e=p(.05,1);m(r+s,t=>([...a.drum].forEach((n,r)=>{n!==`.`&&T.skin(t+r*s/2+Math.random()*.015,n===`x`,e)}),a.drum.length*s/2))}a.gong&&m(r+.6,e=>(T.bell(e,.1,l,O(t,n)),a.gong*s));for(let[e,t,n,i,o]of a.run??[]){let a=p(i,o);m(r+s*2,r=>(t.forEach((t,i)=>{t!==null&&T[e]([[t,1]],c,r+i*n*s+Math.random()*.02,s,a)}),t.length*n*s))}for(let[e,t,n,i,o=0]of a.lead??[]){let a=p(n,i);m(r+o*s,n=>{let r=n,i=[],o=n;for(let n of[...t,[null,0]])n[0]===null?(i.length&&T[e](i,c,o,s,a),i=[],o=r+=n[1]*s):(i.push(n),r+=n[1]*s);return r-n})}for(let e of[`birds`,`frogs`])a[e]&&m(r+_b(1,4),t=>(T[e](t),a[e]*_b(.6,1.4)));return{id:t,page:n,beds:a.beds,play(e){for(let t of u)for(;t.at<e;)t.at+=t.go(t.at)},end(t,n){l.gain.setTargetAtTime(0,t,n),setTimeout(()=>l.disconnect(),e instanceof OfflineAudioContext?1e9:15e3)}}}(a,r,i+(s?.7:1.9)),!a&&s&&(M={voice:i+3.4,birds:i+_b(3,6),bell:i+12,frogs:i+_b(3,6)})},strike(t=e.currentTime){j&&T.bell(t,.15,w())},follow(t,n,o,s=0){let c=o*o*(3-2*o);for(let o of a){let a=o===`rain`?s*.5:j?j.beds[o]??0:e8(i[t].beds[o]??0,i[n].beds[o]??0,c),l=r[o];(Math.abs(a-l.level)>.004||a===0&&l.level)&&(l.level=a,l.gain.gain.setTargetAtTime(a,e.currentTime,j?.9:.5))}},paper(t,n){_.gain.setTargetAtTime(Math.min(.16,t*.2+n*.14),e.currentTime,.09),v.gain.setTargetAtTime(Math.min(.07,t*.05+n*.09),e.currentTime,.06)},dive(n=e.currentTime){let r=g(`lowpass`,180,.4,c);r.gain.setTargetAtTime(.3,n,.5),r.freq.setTargetAtTime(900,n,.7),r.gain.setTargetAtTime(0,n+1.3,.5),r.freq.setTargetAtTime(200,n+1.3,.6),r.stop(n+5),T.bell(n+.9,.16,w(),O(t[Math.max(0,k)],0))},page(n,r=e.currentTime){let i=g(`bandpass`,700,.6,c);i.gain.setTargetAtTime(.13,r,.05),i.freq.setTargetAtTime(1500,r,.14),i.gain.setTargetAtTime(0,r+.2,.12),i.stop(r+1.2),T.bar(x(D(t[Math.max(0,k)],n),[0,2,3,4,5][n%5],1),r+.12,.08,w())}}}(t,e,(e,t,n)=>{s[e]=n,i.postMessage({name:e,rate:t})}),n.out.gain.value=0,n.out.connect(t.destination),n.arrive(a),n.tale(a,o),setInterval(()=>{r&&!document.hidden&&n.play(t.currentTime+1.5)},400),document.addEventListener(`visibilitychange`,l)}(),l(),r},volume(e=s){if(e!==s){s=e,r&&t&&n.out.gain.setTargetAtTime(c(),t.currentTime,.05);try{localStorage.setItem(t8,e.toFixed(2))}catch{}}return s},arrive(e){a=e,n?.arrive(e)},tale(e){e!==o&&(o=e,n?.tale(a,e))},strike:u(()=>n.strike()),follow:u((...e)=>n.follow(...e)),paper:u((...e)=>n.paper(...e)),dive:u(()=>n.dive()),page:u(e=>n.page(e))}}(g3.map(e=>e.id)),p5=function(){let e=1024,t=nb(e),n=t.getContext(`2d`),r=rb(t);n.lineCap=n.lineJoin=`round`,n.strokeStyle=n.fillStyle=`#000`;let i=null,a=9,o=!1;return{texture:r,get used(){return o},down(t,s){i=[t*e,s*e],a=9,n.beginPath(),n.arc(i[0],i[1],5,0,7),n.fill(),o=!0,r.needsUpdate=!0},move(t,o){if(!i)return;let s=[t*e,o*e],c=Math.hypot(s[0]-i[0],s[1]-i[1]);c<1.5||(a+=(Math.max(4.5,15-c*.35)-a)*.3,n.lineWidth=a,n.beginPath(),n.moveTo(...i),n.lineTo(...s),n.stroke(),i=s,r.needsUpdate=!0)},up(){i=null},clear(){n.clearRect(0,0,e,e),o=!1,r.needsUpdate=!0}}}(),Q={p:0,target:0,v:0,hold:0,holdT:0,auto:!1,writing:!1,write:0,lang:`vi`,lastInput:-1e9,dir:1,fly:null,next:null,memory:new Float32Array(12),looped:!1,t:0,arrived:0,mouse:new G(9,9),splice:null,seen:new Set([0]),story:!1,page:0,tell:0,leaf:0},m5=e=>{let t=new uo(e);return new K(t.r,t.g,t.b)};for(let e of g3)e._bg=m5(e.bg),e._ink=m5(e.ink||`#000`),e._l=new K(...e.light).normalize(),e._sky=m5(e.sky),e._land=e.land.flat().map(m5),e._rgb=[1,3,5].map(t=>parseInt(e.bg.slice(t,t+2),16)/255);var h5=new ud(new Uint8Array([0,0,0,255]),1,1);h5.needsUpdate=!0;var g5=new oi(2048,2048,{depthTexture:new tf(2048,2048,m)}),$=e=>({value:e}),_5={uFolded:$(null),uNoise:$(null),uTime:$(0),uLightVP:$(new li),uShadow:$(g5.depthTexture),uFibre:$(null),uGround:$(0),uGlow:$(0),uMoon:$(0),uA:$(0),uB:$(1),uN:$(c5),uT:$(0),uHold:$(0),uWrite:$(0),uCalm:$(+!o5),uForms:$(null),uBallY:$(.8),uPose:$(g3.map(e=>new ii(...e.pose,0)))},e7={uTitle:$(null),uPen:$(p5.texture),uCreases:$(null),uMemory:$(Q.memory),uL:$(new K(0,1,0)),uKey:$(new K(1,1,1)),uWorn:$(1),uBg:$(new K),uLamp:$(new K),uWater:$(0),uReflect:$(0)},t7={uWordA:$(h5),uWordB:$(h5),uBgA:$(new K),uBgB:$(new K),uWordCA:$(new K),uWordCB:$(new K),uHeart:$(new K),uWordK:$(new ii),uMotifA:$(0),uMotifB:$(0),uInvVP:$(new li),uFlood:$(0),uAspect:$(1),uGroundK:$(1),uLandA:$(h5),uLandB:$(h5),uInkA:$(g3[0]._land),uInkB:$(g3[1]._land),uSkyA:$(g3[0]._sky),uSkyB:$(g3[1]._sky),uPan:$(new G),uDive:$(0)},n7=new oi(c5,c5,{type:h,format:w,minFilter:mp,magFilter:mp,depthBuffer:!1});_5.uFolded.value=n7.texture;var r7=e=>new hf({glslVersion:an,...e});function i7(e){let t=[];for(let n=0;n<c5-1;n+=e)t.push(n);t.push(c5-1);let n=t.length-1,r=new Uint32Array(n*n*6),i=0;for(let e=0;e<n;e++)for(let a=0;a<n;a++){let n=t[e]*c5+t[a],o=t[e]*c5+t[a+1],s=t[e+1]*c5+t[a],c=t[e+1]*c5+t[a+1];a+e&1?r.set([n,s,o,o,s,c],i):r.set([n,s,c,n,c,o],i),i+=6}let a=new ul;return a.setIndex(new dc(r,1)),a.boundingSphere=new el(new K,10),a}var a7=i7(1),o7=i7(2),s7=(e,t)=>{let n=new cd(e,t);return n.frustumCulled=!1,n},c7=(e,t)=>r7({defines:{MIRROR:1},vertexShader:c6,fragmentShader:u6,side:2,uniforms:{..._5,...e7,uMirror:$(1),uPick:$(e)},...t}),l7=new ul;l7.setDrawRange(0,3),l7.boundingSphere=new el;var u7=s7(l7,r7({vertexShader:d6,fragmentShader:f6,depthTest:!1,depthWrite:!1,uniforms:{..._5,...t7}})),d7=s7(l7,r7({vertexShader:d6,fragmentShader:a6,depthTest:!1,depthWrite:!1,uniforms:{..._5,uFolded:$(null)}})),f7=s7(o7,c7(-1,{colorWrite:!1})),[p7,m7]=[0,1].map(e=>s7(o7,c7(e,{transparent:!0,forceSinglePass:!0}))),[h7,g7]=[0,1].map(e=>s7(a7,(e=>r7({vertexShader:c6,fragmentShader:u6,side:2,uniforms:{..._5,...e7,uMirror:$(0),uPick:$(e)}}))(e))),_7=s7(o7,r7({vertexShader:o6,fragmentShader:s6,side:2,uniforms:_5})),[e9,t9,n9,r9]=[new po,new po,new po,new po];e9.add(d7),t9.add(u7),n9.add(f7,p7,m7,h7,g7),r9.add(_7);for(let e of[e9,t9,n9,r9])e.matrixWorldAutoUpdate=!1;var i9=[0,1].map(e=>{let t=s7(new ul,r7({vertexShader:m6,fragmentShader:h6,depthTest:!1,depthWrite:!1,transparent:!0,side:2,forceSinglePass:!0,blending:5,blendSrc:201,blendDst:205,uniforms:{...Object.fromEntries([0,1,2,3].flatMap(e=>[[`uS`+e,$(h5)],[`uR`+e,$(h5)]])),uMoves:$(null),uGrain:$(null),uWood:$(.43),uLight:$(new K(0,-.6,.8)),uZ:$(0),uOpen:$(0),uAspect:t7.uAspect,uFit:$(1),uSlide:$(0),uCalm:_5.uCalm,uPan:$(new G),uPlain:$(new K),uFx:$(0),uWet:$(9),uTime:_5.uTime,uFibre:_5.uFibre,uNoise:_5.uNoise,uShadow:_5.uShadow,uLightVP:_5.uLightVP}}));return t.renderOrder=e,t.visible=!1,t}),a9=new po;a9.add(...i9),a9.matrixWorldAutoUpdate=!1;var o9=function(e){let t,n=null,r=0,i=[],a=0,s=[],c=[],u=null,d=()=>{for(let e of s)e?.geo&&(e.geo.dispose(),e.moves.dispose(),e.relief.forEach(e=>e.dispose()),e.sheets.forEach(e=>{e.image.close(),e.dispose()}));s=[],c=[],a++};return{get id(){return n},get grain(){return u},open(e,f,p,m){(n!==e||i[0]!==p||i[1]!==m)&&(d(),n=e,r=f,i=[p,m],t||(t=new p8,t.onmessage=({data:e})=>{if(e.grain){u=Object.assign(new ri(e.grain),{flipY:!1,wrapS:ci,wrapT:ci,generateMipmaps:!1,minFilter:o,needsUpdate:!0});return}if(e.run!==a)return e.sheets.forEach(e=>e.close());let t=s[e.i],n=new ul,r=new dl(e.verts,10);[[`aPos`,2,0],[`aUv`,2,2],[`aBend`,3,4],[`aMore`,3,7]].forEach(([e,t,i])=>n.setAttribute(e,new ml(r,t,i))),n.setIndex(new dc(e.index,1)),n.boundingSphere=new el;let i=hx(e),d=e.sheets.map(gx),f=e.relief.map((t,n)=>_x(t,1024,e.used[n]/2,l,o)),p=_x(i.data,6,i.rows,h,mp);Object.assign(t,{geo:n,troupe:i,sheets:d,relief:f,moves:p,wood:e.w/17.6/256,need:d.length*2}),c.push(...d.map(e=>[e,t]),...f.map(e=>[e,t]))}),this.want(0),this.want(1))},want(e){n===null||e<0||e>=r||s[e]||(s[e]={up:0,need:99},t.postMessage({id:n,i:e,w:i[0],h:i[1],run:a}))},page:e=>s[e]&&s[e].up>=s[e].need&&u?s[e]:null,tick(){let t=c.shift();t&&(e.initTexture(t[0]),t[1].up++)}}}(u5),s9=new lm(40,1,.1,60),c9=new um(-3.9,3.9,3.9,-3.9,.5,14),l9=[];function u9(){l9.forEach(e=>e!==h5&&e.dispose());let e=Math.min(1,2048/Math.max(innerWidth,innerHeight))*Math.min(1.5,devicePixelRatio),t=Math.min(e,2048/Math.max(innerWidth,innerHeight));(l9=g3.map(e=>{let n=e6[e.id][Q.lang].word;return n?function(e,t,n){let r=nb(t,n),i=r.getContext(`2d`);if(i.fillStyle=`#000`,i.fillRect(0,0,t,n),e){i.fillStyle=`#fff`,i.textAlign=`center`,i.textBaseline=`alphabetic`,i.font=`400 200px ${tb}`;let r=n>t*1.1,a=e.split(` `),o=e=>Math.max(...e.map(e=>i.measureText(e).width)),s=r&&a.length>1?a.slice(1).map((e,t)=>[a.slice(0,t+1).join(` `),a.slice(t+1).join(` `)]).sort((e,t)=>o(e)-o(t))[0]:[e],c=o(s),l=Math.min(200*t*(r?.9:.8)/c,n*(r?.2:.46));i.font=`400 ${l}px ${tb}`;let u=l*1.12,d=r?n*.1+l*.95:n*.1+l*.92;s.forEach((e,n)=>i.fillText(e,t/2,d+n*u))}return rb(r)}(n,Math.round(innerWidth*t),Math.round(innerHeight*t)):h5})).forEach(e=>u5.initTexture(e))}var d9=g3.map(()=>h5),f9=0,p9,m9,h9=new Promise(e=>{m9=e});function g9(){p9||(p9=new h3,p9.onerror=m9,p9.onmessage=({data:e})=>{if(e.run!==f9)return e.image.close();let t=g3.findIndex(t=>t.id===e.id),n=new ri(e.image),r=d9[t];Object.assign(n,{flipY:!1,generateMipmaps:!1,minFilter:o,needsUpdate:!0}),d9[t]=n,u5.initTexture(n),r!==h5&&(r.image.close(),r.dispose()),d9.includes(h5)||m9()}),f9++;let e=Math.min(1,1600/Math.max(innerWidth,innerHeight)),t=Math.round(innerWidth*e),n=Math.round(innerHeight*e);for(let e of g3)p9.postMessage({id:e.id,w:t,h:n,run:f9})}var _9={uFrame:$(null),uPx:$(new G),uFxaa:$(0)},eS=s7(l7,r7({vertexShader:d6,fragmentShader:g6,depthTest:!1,depthWrite:!1,uniforms:_9})),tS=new po;tS.add(eS),tS.matrixWorldAutoUpdate=!1;var nS={full:{taps:16,samples:4},light:{taps:8,samples:0}},rS=`full`,iS=Math.min(devicePixelRatio,1.75),aS=null;function oS(){u5.setPixelRatio(iS),u5.setSize(innerWidth,innerHeight,!1),s9.aspect=innerWidth/innerHeight,t7.uAspect.value=s9.aspect;let e=l5.width,t=l5.height;!aS||aS.samples!==nS[rS].samples?(aS?.dispose(),aS=new oi(e,t,{samples:nS[rS].samples})):aS.setSize(e,t),_9.uFrame.value=aS.texture,_9.uPx.value.set(1/e,1/t),_9.uFxaa.value=+!nS[rS].samples}function sS(e,t){let n=u5.getContext(),r=new Uint8Array(4),i=[];Q.p=Q.target=e,hS(.016);for(let e=0;e<t+2;e++){let t=performance.now();iC(),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,r),e>1&&i.push(performance.now()-t)}return i.sort((e,t)=>e-t)[i.length>>2]}var cS;addEventListener(`resize`,()=>{oS(),clearTimeout(cS),cS=setTimeout(()=>{u9(),g9()},180)});var lS=e=>{let t=Q.splice;return n5(t&&(t.dir>0?e>t.from:e<t.from)?e+t.by:e,t5)},uS=(e,t,n,r)=>((e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i))(...[-1,0,1,2].map(n=>{let i=g3[lS(t+n)][e];return r===void 0?i:i[r]}),n),dS=(e,t,n,r=0)=>i5(g3[lS(t)][e]??r,g3[lS(t+1)][e]??r,n),fS=new K,pS=new K,mS=new ch;function hS(e){let t=Math.floor(Q.p),n=Q.p-t,r=lS(t),i=lS(t+1),a=g3[r],o=g3[i],s=r5((n-.12)/.76),c=a5(.2,.8,s);Q.A=r,Q.B=i,Q.f=n,_5.uA.value=r,_5.uB.value=i,_5.uT.value=s,_5.uTime.value=Q.t;let l=Q.write,u=r5(1.3/s9.aspect,1,2.1),d=o5?0:a5(0,.8,Q.tell),f=s9.aspect<1;if(s9.position.set(uS(`cam`,t,n,0),uS(`cam`,t,n,1),uS(`cam`,t,n,2)),fS.set(uS(`look`,t,n,0),uS(`look`,t,n,1),uS(`look`,t,n,2)),s9.fov=uS(`fov`,t,n),s9.position.lerp(pS.set(0,6.4,.9),l),s9.position.sub(fS).multiplyScalar(u).add(fS),!s5&&!o5&&Math.abs(Q.mouse.x)<1.5&&(gS.x+=(Q.mouse.x-gS.x)*Math.min(1,e*2.5),gS.y+=(Q.mouse.y-gS.y)*Math.min(1,e*2.5)),d>0){let[e,t]=g3[lS(Math.round(Q.p))].dive,n=d**1.5;if(t===null)s9.position.lerp(pS.set(0,.42,.22),n);else{_S.copy(fS).sub(s9.position),_S.y=0;let r=_S.length();_S.normalize(),pS.set(-_S.z,0,_S.x),s9.position.addScaledVector(_S,r*1.35*n).addScaledVector(pS,e*d*(2-d)),s9.position.y+=t*d*(2-d),fS.lerp(pS.copy(s9.position).addScaledVector(_S,6),Math.min(1,d*1.25))}}s9.lookAt(fS),s9.updateProjectionMatrix(),s9.projectionMatrix.elements[9]-=(f?.16:.07)*(1-d),s9.projectionMatrix.elements[8]-=f?0:uS(`dx`,t,n)*(1-d)*(1-l),s9.projectionMatrixInverse.copy(s9.projectionMatrix).invert(),s9.updateMatrixWorld(),t7.uInvVP.value.multiplyMatrices(s9.matrixWorld,s9.projectionMatrixInverse);let p=e7.uL.value.copy(a._l).lerp(o._l,c).normalize();c9.position.copy(p).multiplyScalar(7).add(pS.set(0,.3,0)),c9.lookAt(pS),c9.updateMatrixWorld(),_5.uLightVP.value.multiplyMatrices(c9.projectionMatrix,c9.matrixWorldInverse);let m=dS(`key`,t,c,1)*.82;e7.uKey.value.set(1,.955,.88).multiplyScalar(m);let[h,g]=[a.groundK,o.groundK];_5.uGround.value=h===g?i5(a.ground,o.ground,c):h?a.ground:o.ground,t7.uGroundK.value=h===g?h:h?1-a5(.1,.55,s):a5(.45,.95,s),_5.uGlow.value=dS(`glow`,t,a5(.35,.95,s)),_5.uMoon.value=dS(`moon`,t,a5(.3,.9,s)),e7.uWater.value=dS(`water`,t,c),e7.uReflect.value=o.reflect?a5(.55,1,s):a.reflect?1-a5(0,.4,s):0,e7.uWorn.value=r5((r===0?1-c*.82:i===0?.18+c*.82:.18)+Q.hold*.5);let _=_5.uT.value<1,v=_5.uT.value>0,y=e7.uReflect.value>.004;h7.visible=_,g7.visible=v,p7.visible=y&&_,m7.visible=y&&v,f7.visible=y;{let[e,t,n]=g3[7].pose,r=Math.cos(e),i=Math.sin(e);e7.uLamp.value.set(r*1.14+i*.92,1.58,r*.92-i*1.14).multiplyScalar(n),e7.uLamp.value.y+=t}e7.uBg.value.copy(a._bg).lerp(o._bg,c),_5.uHold.value=Q.hold,_5.uWrite.value=l;let b=dS(`mid`,t,c);_5.uBallY.value=b,t7.uBgA.value.copy(a._bg),t7.uBgB.value.copy(o._bg),t7.uWordCA.value.copy(a._ink),t7.uWordCB.value.copy(o._ink),t7.uMotifA.value=a.motif,t7.uMotifB.value=o.motif,t7.uWordA.value=l9[r]||h5,t7.uWordB.value=l9[i]||h5,t7.uFlood.value=r5((s-.06)/.8),t7.uWordK.value.set(r5((n-.04)/.38),r5((n-.58)/.38),n*.05,(n-1)*.05),pS.set(0,b,0).project(s9),t7.uHeart.value.set(pS.x/2,pS.y/2,1.2/s9.position.length()/(2*Math.tan(s9.fov*Math.PI/360))),t7.uLandA.value=d9[r],t7.uLandB.value=d9[i],t7.uInkA.value=a._land,t7.uInkB.value=o._land,t7.uSkyA.value=a._sky,t7.uSkyB.value=o._sky,t7.uPan.value.set(gS.x,gS.y*.5),t7.uDive.value=d,Q.tell>0?function(e){let t=g3[lS(Math.round(Q.p))],n=Math.floor(Q.leaf),r=Q.leaf-n,i=r*r*(3-2*r),a=a5(.28,.96,Q.tell);for(let e of nC.keys())(e<n||e>n+1)&&nC.delete(e);[[n,a<1?a-1:i,a],[n+1,i-1,i]].forEach(([n,r,i],a)=>{let o=i9[a],s=o.material.uniforms,c=i>0&&o9.page(n);if(o.visible=!!c,!c)return;nC.has(n)||nC.set(n,Q.t);let l=Q.t-nC.get(n),[u,d]=c.troupe.light;c.troupe.write(Q.t,o5?99:l,+!o5),c.moves.needsUpdate=!0,o.geometry=c.geo,s.uMoves.value=c.moves,s.uGrain.value=o9.grain,s.uWood.value=c.wood;for(let e of[0,1,2,3])s[`uS`+e].value=c.sheets[e]??h5,s[`uR`+e].value=c.relief[e]??h5;s.uLight.value.set((u-8)*.06+gS.x*.25,-.62+(d-3)*.03-gS.y*.15,.8).normalize(),o5||s.uPan.value.set(gS.x+.55*Math.sin(Q.t*.31),gS.y*.5+.3*Math.sin(Q.t*.23)),s.uZ.value=o5?0:r+.03*(1-Math.cos(l*.24)),s.uOpen.value=i;let[f=0,p=9,m=0,h=1.4,g=0]=e5[o9.id]?.[n]??[];s.uFx.value=f,s.uWet.value=p,s.uFit.value=e?.7:1,s.uSlide.value=e?(m+h*Math.sin(Math.asin(g)+(o5?0:eC(l))))/9:0,s.uPlain.value.set(...t._rgb)})}(f):nC.clear();let x=1-Math.abs(Q.p-Math.round(Q.p)),S=lS(Math.round(Q.p));S&&x>.8&&(Q.memory[S]=Math.max(Q.memory[S],a5(.8,.98,x)*.62)),Q.memory[9]=Math.max(Q.memory[9],a5(.4,1,Q.hold)*.9)}var gS={x:0,y:0},_S=new K,eC=e=>{let t=Math.max(0,e-3.5);return .28*t*t/(t+2)},tC=0,nC=new Map;function rC(){let e=innerWidth<innerHeight?innerHeight*.7:Math.max(innerHeight,innerWidth*9/16),t=Math.min(devicePixelRatio,1.5)*1.1,n=Math.round(Math.min(e*t,s5?800:1090));return[Math.round(n*16/9),n]}function iC(){Q.tell<1&&(u5.setRenderTarget(n7),u5.render(e9,s9),u5.setRenderTarget(g5),u5.clear(),u5.render(r9,c9)),u5.setRenderTarget(aS),u5.clear(),Q.tell<1&&(u5.render(t9,s9),u5.render(n9,s9)),Q.tell>0&&u5.render(a9,s9),u5.setRenderTarget(null),u5.render(tS,s9)}var aC=0,oC=0,sC=0,cC=0,lC=()=>{Q.fly=Q.next=null,Q.lastInput=performance.now(),Q.auto&&=!1},uC=e=>{Q.writing||Q.story||!e||(lC(),Q.dir=Math.sign(e),Q.target=r5(Q.target+e,Q.p-1.1,Q.p+1.1))},dC=e=>{Q.writing=Q.story=!1,lC();let t=Math.round(Q.target);Q.dir=Math.sign(t-Q.p)||Q.dir,Q.fly=t,Q.next=e},fC=e=>{if(Q.story)return pC(e);Q.writing=!1;let t=Q.fly??Math.round(Q.target);lC(),Q.dir=e,Q.fly=r5(t+e,Math.round(Q.p)-2,Math.round(Q.p)+2)};function pC(e){let t=Q.page+e;Q.lastInput=performance.now(),t<0?Q.story=!1:t>=e6[g3[lS(Math.round(Q.p))].id][Q.lang].tell.length?(Q.story=!1,Q.p=Q.target=Math.round(Q.p)+1,Q.v=0,Q.dir=1):(Q.page=t,o9.want(t),o9.want(t+1),f5.page(t))}var mC=(e=!Q.story)=>{if(e!==Q.story){if(e){if(Q.tell>0||Math.abs(Q.p-Math.round(Q.p))>.03||Q.next!==null)return;let e=g3[lS(Math.round(Q.p))];o9.open(e.id,e6[e.id][Q.lang].tell.length,...rC()),Q.target=Math.round(Q.p),Q.fly=null,Q.auto=Q.writing=!1,Q.page=Q.leaf=0,f5.dive()}Q.story=e,Q.lastInput=performance.now()}},hC=0,gC=0;addEventListener(`wheel`,e=>{if(e.target.closest?.(`dialog`))return;e.preventDefault();let t=e.deltaMode?e.deltaY*32:e.deltaY;if(!Q.story)return uC(t/1050);let n=performance.now();n-gC<700?Math.abs(t)>4&&(gC=Math.max(gC,n-560)):(hC+=t,Math.abs(hC)>60&&(pC(Math.sign(hC)),hC=0,gC=n))},{passive:!1}),addEventListener(`keydown`,e=>{if(!document.querySelector(`dialog[open]`)&&(!e.target.closest?.(`button`)||e.key!==` `&&e.key!==`Enter`)&&!(e.target.matches?.(`.volume`)&&e.key!==`Escape`)){if(e.key===`Enter`&&!Q.story&&!Q.writing)return mC(!0);[`ArrowDown`,`ArrowRight`,`PageDown`,` `].includes(e.key)?(e.preventDefault(),fC(1)):[`ArrowUp`,`ArrowLeft`,`PageUp`].includes(e.key)?(e.preventDefault(),fC(-1)):e.key===`Home`?dC(0):e.key===`Escape`&&(Q.writing=!1,Q.story&&mC(!1))}});var _C=new eu(new K(0,1,0),-.03),ew=new K;function tw(e){let t=new G(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);if(mS.setFromCamera(t,s9),!mS.ray.intersectPlane(_C,ew))return null;let n=-g3[0].pose[0],r=Math.cos(n),i=Math.sin(n),a=r*ew.x+i*ew.z,o=r*ew.z-i*ew.x,s=a/4+.5,c=o/4+.5;return s>0&&s<1&&c>0&&c<1?[s,c]:null}var nw=96,rw=54,iw=new Uint8Array(5184),aw=new Float32Array(c5*c5*4),ow=new li,sw=``,cw=``;function lw(e){sw=e,iw.fill(0),ow.multiplyMatrices(s9.projectionMatrix,s9.matrixWorldInverse);for(let e=0;e<c5;e+=2)for(let t=0;t<c5;t+=2){let n=(e*c5+t)*4;pS.set(aw[n],aw[n+1],aw[n+2]).applyMatrix4(ow);let r=Math.floor((pS.x*.5+.5)*nw),i=Math.floor((.5-pS.y*.5)*rw);for(let e=r-1;e<=r+1;e++)for(let t=i-1;t<=i+1;t++)e>=0&&t>=0&&e<nw&&t<rw&&(iw[t*nw+e]=1)}}function uw(e,t,n=!0){if(Math.abs(Q.p-Math.round(Q.p))>.03||Q.tell>0)return!1;let r=[Math.round(Q.p),innerWidth,innerHeight].join();if(r!==sw){if(n)cw=``,u5.readRenderTargetPixels(n7,0,0,c5,c5,aw),lw(r);else return cw!==r&&(cw=r,u5.readRenderTargetPixelsAsync(n7,0,0,c5,c5,aw).then(()=>{cw===r&&Math.abs(Q.p-Math.round(Q.p))<.03&&!Q.tell&&lw(r),cw=``}).catch(()=>{cw=``})),!1}return iw[Math.floor(t/innerHeight*rw)*nw+Math.floor(e/innerWidth*nw)]===1}var dw=null;l5.addEventListener(`pointerdown`,e=>{l5.setPointerCapture(e.pointerId);let t=lS(Math.round(Q.p))===0&&Math.abs(Q.p-Math.round(Q.p))<.1&&!Q.story&&(Q.writing||e.pointerType===`mouse`)&&!Q.auto?tw(e):null;dw={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,q:t,mode:Q.writing?`write`:null,type:e.pointerType},Q.writing&&t&&p5.down(...t),Q.writing||(dw.timer=setTimeout(()=>{dw&&!dw.mode&&(dw.mode=`hold`,Q.holdT=1)},260))}),addEventListener(`pointermove`,e=>{let t=e.clientX/innerWidth*2-1,n=1-e.clientY/innerHeight*2;if(Q.mouse.set(t,n),e.pointerType===`mouse`&&!dw&&(l5.style.cursor=Q.writing?`crosshair`:Q.story||uw(e.clientX,e.clientY,!1)?`pointer`:``),!dw)return;let r=Math.hypot(e.clientX-dw.sx,e.clientY-dw.sy);if(!dw.mode&&r>7&&(clearTimeout(dw.timer),dw.q?(dw.mode=`write`,p5.down(...dw.q)):dw.mode=`drag`),dw.mode===`write`){let t=tw(e);t?p5.move(...t):p5.up()}dw.mode===`drag`&&uC((dw.y-e.clientY)/(dw.type===`mouse`?700:innerHeight*.62)),dw.x=e.clientX,dw.y=e.clientY});var fw=e=>{if(dw){if(clearTimeout(dw.timer),Q.story&&e?.type===`pointerup`&&dw.mode!==`hold`){let t=dw.sy-e.clientY;Math.abs(t)>44?pC(Math.sign(t)):dw.mode||pC(1)}else e?.type===`pointerup`&&!dw.mode&&!Q.writing&&uw(e.clientX,e.clientY)&&mC(!0);Q.holdT=0,p5.up(),dw=null,Q.lastInput=performance.now()-300}};addEventListener(`pointerup`,fw),addEventListener(`pointercancel`,fw),addEventListener(`blur`,fw),d5.on({go:dC,tell:mC,page:pC,focus:()=>l5.focus({preventScroll:!0}),write:()=>{Q.writing=!Q.writing,Q.auto=!1,Q.fly=null,Q.writing&&(Q.target=Math.round(Q.target))},clear:()=>p5.clear(),iron:()=>{Q.memory.fill(0),Q.looped=!1,Q.seen=new Set([0])},auto:()=>(Q.auto=!Q.auto,Q.writing=Q.story=!1,Q.fly=null,Q.auto),sound:()=>f5.toggle(),volume:e=>f5.volume(e),lang:()=>(Q.lang=Q.lang===`vi`?`en`:`vi`,document.documentElement.lang=Q.lang,u9(),Q.lang)});var pw={start:performance.now()},mw=e=>{pw[e]=Math.round(performance.now())};{let e=`light`;rS=e;for(let t of[h7,g7,u7])t.material.defines={...t.material.defines,TAPS:nS[e].taps},t.material.needsUpdate=!0;oS()}var hw=Promise.all([e9,r9,t9,n9,a9,tS].map(e=>u5.compileAsync(e,s9))).then(()=>mw(`shaders`)),gw=new Promise(e=>{let t=new f3;t.onmessage=({data:n})=>{n.pos?(t.terminate(),e(n)):d5.progress(n.done/n.of)},t.postMessage({n:c5})}),_w=_3.join(` `).toUpperCase(),eT=Promise.all([_w,`ABC`].map(e=>document.fonts.load(`400 100px "Yeseva One"`,e))).catch(()=>{});gw.then(()=>mw(`bake`)),g9(),h9.then(()=>mw(`lands`));var[tT]=await Promise.all([gw,eT,hw,h9]),nT=new si(tT.pos,c5,c5,10);Object.assign(nT,{format:w,type:h,minFilter:mp,magFilter:mp,needsUpdate:!0});var rT=new ud(Uint16Array.from(tT.noise,fh.toHalfFloat),512,512,w,g);Object.assign(rT,{wrapS:ci,wrapT:ci,minFilter:o,magFilter:o,needsUpdate:!0}),_5.uNoise.value=rT;var iT=new si(tT.crease,c5,c5,3);Object.assign(iT,{format:w,minFilter:c,magFilter:o,generateMipmaps:!0,needsUpdate:!0}),_5.uForms.value=nT,e7.uCreases.value=iT,_5.uFibre.value=function(){let e=1024,t=nb(e),n=t.getContext(`2d`),r=_6(9);n.fillStyle=`rgb(128,110,0)`,n.fillRect(0,0,e,e),n.lineCap=`round`;for(let t=0;t<5200;t++){let t=r()*e,i=r()*e,a=r()*6.283,o=14+90*r()*r(),s=(r()-.5)*50,c=r()>.42;n.strokeStyle=`rgba(${(c?175+r()*80:20+r()*70)|0},${(c?235:40)|0},0,${.1+r()*.24})`,n.lineWidth=.6+r()*r()*3.2;let l=Math.cos(a)*o,u=Math.sin(a)*o;for(let r of[-1024,0,e])for(let a of[-1024,0,e]){let e=t+r,c=i+a;e<-150||c<-150||e>1174||c>1174||(n.beginPath(),n.moveTo(e,c),n.quadraticCurveTo(e+l/2-u/o*s,c+u/2+l/o*s,e+l,c+u),n.stroke())}}return rb(t,!0)}(),e7.uTitle.value=function(e){let t=2048,n=nb(t),r=n.getContext(`2d`);return r.fillStyle=`#000`,r.fillRect(0,0,t,t),r.fillStyle=`#fff`,r.textAlign=`center`,r.textBaseline=`alphabetic`,r.font=`400 640px ${tb}`,r.font=`400 ${640*Math.min(1.35,((e,t)=>t/r.measureText(e).width)(e,t*.8))}px ${tb}`,r.fillText(e,t/2,t*.5),r.fillRect(t*.1,t*.585,t*.8,9),rb(n)}(_w),u9(),mw(`textures`);for(let e of[nT,rT,iT,_5.uFibre.value,e7.uTitle.value,p5.texture])u5.initTexture(e);{sS(.5,6);let e=sS(1.5,8),t=Math.min(devicePixelRatio,1.75);pw.probe=+e.toFixed(1),e>12?(iS=r5(t*Math.sqrt(12/e),Math.min(t,.75),t),oS()):e<6.5&&setTimeout(async function(){let e=[h7,g7,u7].map(e=>{let{uniforms:t,vertexShader:n,fragmentShader:r,side:i,depthTest:a,depthWrite:o}=e.material,s=r7({uniforms:t,vertexShader:n,fragmentShader:r,side:i,depthTest:a,depthWrite:o,defines:{TAPS:nS.full.taps}});return[e,s,s7(e.geometry,s)]}),t=new po;t.add(...e.map(e=>e[2])),await u5.compileAsync(t,s9);let n=()=>{if(Math.abs(Q.v)>.02||Q.hold>0)return setTimeout(n,300);e.forEach(([e,t])=>{e.material.dispose(),e.material=t}),rS=`full`,oS()};n()},2500)}var aT=new ul,oT=new dl(new Float32Array(30),10);[[`aPos`,2,0],[`aUv`,2,2],[`aBend`,3,4],[`aMore`,3,7]].forEach(([e,t,n])=>aT.setAttribute(e,new ml(oT,t,n))),aT.setIndex([0,1,2]),aT.boundingSphere=new el;for(let e of[2.8,3,5,0])Q.p=Q.target=e,hS(.016),i9[0].geometry=aT,i9[0].visible=!0,Q.tell=1e-6,iC(),Q.tell=0,i9[0].visible=!1;Q.memory.fill(0),mw(`ready`),d5.ready(),aC=performance.now(),u5.setAnimationLoop(function(e){let t=r5((e-aC)/1e3||.016,0,.1),n=Math.min(.034,t);if(aC=e,Q.t+=n,Q.fly!==null){let t=Q.fly-Q.target,r=Math.min(1.5,.7+.25*Math.abs(Q.fly-Q.p));Q.target+=r5(t,-n*r,n*r),Math.abs(t)<.001&&(Q.target=Q.fly,Q.fly=null,Q.lastInput=e)}else if(Q.auto)Q.target+=n*.16;else if(e-Q.lastInput>520&&!Q.writing&&!Q.story){let e=Math.floor(Q.target),t=Q.target-e,r=Q.dir>0?t>.16?e+1:e:t<.84?e:e+1;Q.target+=(r-Q.target)*(1-Math.exp(-n*2.6))}let r=Q.p-Q.target,i=Math.exp(-4.2*n),a=(Q.v+4.2*r)*n;if(Q.p=Q.target+(r+a)*i,Q.v=(Q.v-4.2*a)*i,Q.next!==null&&Q.fly===null&&Math.abs(Q.p-Q.target)<.02&&function(e){Q.next=null;let t=Math.round(Q.target),n=lS(t),r=n5(e-n+t5/2,t5)-t5/2;if(!r)return;let i=Math.sign(r),a=n-t;Q.p+=a,Q.target=n,Q.arrived+=a,Q.dir=i,Q.splice=Math.abs(r)>1?{from:n,dir:i,by:r-i}:null,Q.fly=n+i}(Q.next),Q.splice&&Math.round(Q.p)!==Q.splice.from&&Math.abs(Q.p-Math.round(Q.p))<.004&&Math.abs(Q.target-Q.p)<.004&&(Q.p+=Q.splice.by,Q.target+=Q.splice.by,Q.arrived+=Q.splice.by,Q.fly!==null&&(Q.fly+=Q.splice.by),Q.splice=null),Q.hold+=(Q.holdT-Q.hold)*(1-Math.exp(-n*(Q.holdT?5:3.2))),Q.hold<.001&&!Q.holdT&&(Q.hold=0),Q.write+=(+!!Q.writing-Q.write)*(1-Math.exp(-n*5)),Q.story?(Q.tell<.28||o9.page(0))&&(Q.tell=Math.min(1,Q.tell+n/1.9)):Q.tell=Math.max(0,Q.tell-n/1.4),Q.story&&Q.tell>.9){let e=Q.page-Q.leaf,t=e>0?Math.floor(Q.leaf)+1:Math.ceil(Q.leaf)-1;Math.abs(e)>1e-4&&o9.page(t)&&(Q.leaf+=r5(e,-n*Math.max(.75,Math.abs(e)),n*Math.max(.75,Math.abs(e)))),Math.abs(Q.page-Q.leaf)<1e-4&&(Q.leaf=Q.page)}if(o9.tick(),(cC=Math.abs(Q.v)<.02&&!Q.story&&Q.tell===0&&Q.fly===null?cC+n:0)>.5){let e=g3[lS(Math.round(Q.p))];o9.open(e.id,e6[e.id][Q.lang].tell.length,...rC())}let o=Math.round(Q.p);if(o!==Q.arrived&&Math.abs(Q.p-o)<.12){Q.arrived=o;let e=lS(o);f5.arrive(e),Q.seen.add(e),e===0&&(Q.looped=!0)}f5.paper(Math.abs(Q.v),Math.abs(Q.holdT-Q.hold)*1.4),f5.tale(Q.story?Q.page:-1);{let e=Q.story&&Q.tell>.9&&!o5&&o9.page(Q.page)?.troupe.strike,t=e?Math.floor(Q.t/e):0;e&&tC&&t!==tC&&f5.strike(),tC=t}hS(n),iC(),d5.update(Q,p5),f5.follow(Q.A,Q.B,Q.f,Q.story&&e5[o9.id]?.[Q.page]?.[0]===1?1:0),sC++,oC+=+(t>.024),sC>=120&&Math.abs(Q.v)<.03&&(oC>sC*.45&&iS>.7&&(iS=Math.max(.7,iS*.85),oS()),sC=oC=0)});