(()=>{var Xt=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(r){throw i=[r],r}},w0=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};function A0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function R0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Vn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function C0(){let e=Vn("canvas");return e.style.display="block",e}function Zh(...e){let t="THREE."+e.shift();Or?Or("log",t,...e):console.log(t,...e)}function $h(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function rt(...e){e=$h(e);let t="THREE."+e.shift();if(Or)Or("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function at(...e){e=$h(e);let t="THREE."+e.shift();if(Or)Or("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Ai(...e){let t=e.join(" ");t in Sl||(Sl[t]=!0,rt(...e))}function P0(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function aa(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Jt[e&255]+Jt[e>>8&255]+Jt[e>>16&255]+Jt[e>>24&255]+"-"+Jt[t&255]+Jt[t>>8&255]+"-"+Jt[t>>16&15|64]+Jt[t>>24&255]+"-"+Jt[i&63|128]+Jt[i>>8&255]+"-"+Jt[i>>16&255]+Jt[i>>24&255]+Jt[r&255]+Jt[r>>8&255]+Jt[r>>16&255]+Jt[r>>24&255]).toLowerCase()}function pt(e,t,i){return Math.max(t,Math.min(i,e))}function L0(e,t){return(e%t+t)%t}function Bo(e,t,i){return(1-i)*e+i*t}function zo(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Vo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function N0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Vo(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function I0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Vo(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}function D0(){let e={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===bt&&(a.r=sr(a.r),a.g=sr(a.g),a.b=sr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===bt&&(a.r=na(a.r),a.g=na(a.g),a.b=na(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ji?$a:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[fa]:{primaries:t,whitePoint:r,transfer:$a,toXYZ:Tl,fromXYZ:El,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:Tl,fromXYZ:El,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),e}function sr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function na(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function ko(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Kc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}function qo(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}function Go(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){br.fromArray(e,n);let o=a.x*Math.abs(br.x)+a.y*Math.abs(br.y)+a.z*Math.abs(br.z),l=t.dot(br),h=i.dot(br),u=r.dot(br);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}function U0(e,t,i,r,a,n,s,o){let l;if(t.side===$t?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===fr,o),l===null)return null;xn.copy(o),xn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(xn);return h<i.near||h>i.far?null:{distance:h,point:xn.clone(),object:e}}function kn(e,t,i,r,a,n,s,o,l,h){e.getVertexAttribute("position",o,dn),e.getVertexAttribute("position",l,pn),e.getVertexAttribute("position",h,fn);let u=U0(e,t,i,r,dn,pn,fn,jl);if(u){let c=new O;Bl.getBarycoord(jl,dn,pn,fn,c),a&&(e.getVertexAttribute("uv",o,mn),e.getVertexAttribute("uv",l,gn),e.getVertexAttribute("uv",h,vn),u.uv=new me().addScaledVector(mn,c.x).addScaledVector(gn,c.y).addScaledVector(vn,c.z)),n&&(e.getVertexAttribute("uv1",o,mn),e.getVertexAttribute("uv1",l,gn),e.getVertexAttribute("uv1",h,vn),u.uv1=new me().addScaledVector(mn,c.x).addScaledVector(gn,c.y).addScaledVector(vn,c.z)),s&&(e.getVertexAttribute("normal",o,Hl),e.getVertexAttribute("normal",l,Wl),e.getVertexAttribute("normal",h,Xl),u.normal=new O().addScaledVector(Hl,c.x).addScaledVector(Wl,c.y).addScaledVector(Xl,c.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new O,materialIndex:0};Bl.getNormal(dn,pn,fn,d.normal),u.face=d,u.barycoord=c}return u}function Qh(e,t,i,r,a,n,s){let o=ho.distanceSqToPoint(e);if(o<i){let l=new O;ho.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}function Ho(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,u,c){let d=(s-n)/h-(o-n)/(h+u)+(o-s)/u,g=(o-s)/u-(l-s)/(u+c)+(l-o)/c;d*=u,g*=u,a(s,o,d,g)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}function ec(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function O0(e,t){let i=1-e;return i*i*t}function F0(e,t){return 2*(1-e)*e*t}function B0(e,t){return e*e*t}function Fa(e,t,i,r){return O0(e,t)+F0(e,i)+B0(e,r)}function z0(e,t){let i=1-e;return i*i*i*t}function V0(e,t){let i=1-e;return 3*i*i*e*t}function k0(e,t){return 3*(1-e)*e*e*t}function q0(e,t){return e*e*e*t}function Ba(e,t,i,r,a){return z0(e,t)+V0(e,i)+k0(e,r)+q0(e,a)}function G0(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=tc(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=Y0(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let u=o,c=l;for(let d=i;d<a;d+=i){let g=e[d],v=e[d+1];g<o&&(o=g),v<l&&(l=v),g>u&&(u=g),v>c&&(c=v)}h=Math.max(u-o,c-l),h=h!==0?32767/h:0}return za(n,s,i,o,l,h,0),s}function tc(e,t,i,r,a){let n;if(a===ng(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=nc(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=nc(s/r|0,e[s],e[s+1],n);return n&&sa(n,n.next)&&(qa(n),n=n.next),n}function Nr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(sa(i,i.next)||Lt(i.prev,i,i.next)===0)){if(qa(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function za(e,t,i,r,a,n,s){if(!e)return;!s&&n&&Q0(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?W0(e,r,a,n):H0(e)){t.push(l.i,e.i,h.i),qa(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=X0(Nr(e),t),za(e,t,i,r,a,n,2)):s===2&&j0(e,t,i,r,a,n):za(Nr(e),t,i,r,a,n,1);break}}}function H0(e){let t=e.prev,i=e,r=e.next;if(Lt(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,u=Math.min(a,n,s),c=Math.min(o,l,h),d=Math.max(a,n,s),g=Math.max(o,l,h),v=r.next;for(;v!==t;){if(v.x>=u&&v.x<=d&&v.y>=c&&v.y<=g&&Va(a,o,n,l,s,h,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function W0(e,t,i,r){let a=e.prev,n=e,s=e.next;if(Lt(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,u=a.y,c=n.y,d=s.y,g=Math.min(o,l,h),v=Math.min(u,c,d),_=Math.max(o,l,h),f=Math.max(u,c,d),m=Wo(g,v,t,i,r),y=Wo(_,f,t,i,r),T=e.prevZ,M=e.nextZ;for(;T&&T.z>=m&&M&&M.z<=y;){if(T.x>=g&&T.x<=_&&T.y>=v&&T.y<=f&&T!==a&&T!==s&&Va(o,u,l,c,h,d,T.x,T.y)&&Lt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=g&&M.x<=_&&M.y>=v&&M.y<=f&&M!==a&&M!==s&&Va(o,u,l,c,h,d,M.x,M.y)&&Lt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=m;){if(T.x>=g&&T.x<=_&&T.y>=v&&T.y<=f&&T!==a&&T!==s&&Va(o,u,l,c,h,d,T.x,T.y)&&Lt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=y;){if(M.x>=g&&M.x<=_&&M.y>=v&&M.y<=f&&M!==a&&M!==s&&Va(o,u,l,c,h,d,M.x,M.y)&&Lt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function X0(e,t){let i=e;do{let r=i.prev,a=i.next.next;!sa(r,a)&&rc(r,i,i.next,a)&&ka(r,a)&&ka(a,r)&&(t.push(r.i,i.i,a.i),qa(i),qa(i.next),i=e=a),i=i.next}while(i!==e);return Nr(i)}function j0(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ig(s,o)){let l=ac(s,o);s=Nr(s,s.next),l=Nr(l,l.next),za(s,t,i,r,a,n,0),za(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Y0(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=tc(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(tg(h))}a.sort(J0);for(let n=0;n<a.length;n++)i=K0(a[n],i);return i}function J0(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function K0(e,t){let i=Z0(e,t);if(!i)return t;let r=ac(i,e);return Nr(r,r.next),Nr(i,i.next)}function Z0(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(sa(e,i))return i;do{if(sa(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let c=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(c<=r&&c>n&&(n=c,s=i.x<i.next.x?i:i.next,c===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,h=s.y,u=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&ic(a<h?r:n,a,l,h,a<h?n:r,a,i.x,i.y)){let c=Math.abs(a-i.y)/(r-i.x);ka(i,e)&&(c<u||c===u&&(i.x>s.x||i.x===s.x&&$0(s,i)))&&(s=i,u=c)}i=i.next}while(i!==o);return s}function $0(e,t){return Lt(e.prev,e,t.prev)<0&&Lt(t.next,e,e.next)<0}function Q0(e,t,i,r){let a=e;do a.z===0&&(a.z=Wo(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,eg(a)}function eg(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function Wo(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function tg(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function ic(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Va(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&ic(e,t,i,r,a,n,s,o)}function ig(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!rg(e,t)&&(ka(e,t)&&ka(t,e)&&ag(e,t)&&(Lt(e.prev,e,t.prev)||Lt(e,t.prev,t))||sa(e,t)&&Lt(e.prev,e,e.next)>0&&Lt(t.prev,t,t.next)>0)}function Lt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function sa(e,t){return e.x===t.x&&e.y===t.y}function rc(e,t,i,r){let a=Gn(Lt(e,t,i)),n=Gn(Lt(e,t,r)),s=Gn(Lt(i,r,e)),o=Gn(Lt(i,r,t));return!!(a!==n&&s!==o||a===0&&qn(e,i,t)||n===0&&qn(e,r,t)||s===0&&qn(i,e,r)||o===0&&qn(i,t,r))}function qn(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Gn(e){return e>0?1:e<0?-1:0}function rg(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&rc(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function ka(e,t){return Lt(e.prev,e,e.next)<0?Lt(e,t,e.next)>=0&&Lt(e,e.prev,t)>=0:Lt(e,t,e.prev)<0||Lt(e,e.next,t)<0}function ag(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function ac(e,t){let i=Xo(e.i,e.x,e.y),r=Xo(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function nc(e,t,i,r){let a=Xo(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function qa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Xo(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ng(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}function sc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function oc(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}function sg(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}function oa(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(lc(a))a.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(lc(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function ni(e){let t={};for(let i=0;i<e.length;i++){let r=oa(e[i]);for(let a in r)t[a]=r[a]}return t}function lc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function og(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function hc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gt.workingColorSpace}function la(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Hn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function cc(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function lg(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function hg(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=cc(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=lg(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}function uc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function dc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}function cg(){this._document.hidden===!1&&this.reset()}function pc(e,t,i,r){let a=ug(r);switch(i){case dl:return e*t;case as:return e*t/a.components*a.byteLength;case ns:return e*t/a.components*a.byteLength;case vr:return e*t*2/a.components*a.byteLength;case ss:return e*t*2/a.components*a.byteLength;case pl:return e*t*3/a.components*a.byteLength;case Pi:return e*t*4/a.components*a.byteLength;case os:return e*t*4/a.components*a.byteLength;case Wa:case Xa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ja:case Ya:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hs:case us:return Math.max(e,16)*Math.max(t,8)/4;case ls:case cs:return Math.max(e,8)*Math.max(t,8)/2;case ds:case ps:case ms:case gs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fs:case Ja:case vs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _s:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xs:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ms:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ys:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ss:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case bs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ts:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Es:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ws:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case As:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Rs:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Cs:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ps:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ls:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ns:case Is:case Ds:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Us:case Os:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ka:case Fs:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ug(e){switch(e){case hi:case ll:return{byteLength:1,components:1};case pa:case hl:case Yt:return{byteLength:2,components:1};case is:case rs:return{byteLength:2,components:4};case Ci:case ts:case mi:return{byteLength:4,components:1};case cl:case ul:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var fc,jo,mc,ha,gc,ca,fr,$t,kt,mr,ua,Gi,Yo,Jo,vc,Ir,_c,xc,Mc,yc,Sc,bc,Tc,Ec,Ko,Zo,wc,Ac,Rc,Cc,Pc,Lc,Nc,Ic,Dc,Wn,Xn,jn,da,Yn,Jn,Kn,Zn,$o,Uc,Oc,Ri,Qo,el,tl,il,rl,al,nl,sl,or,gr,Ga,Ha,$n,Hi,Qn,Nt,es,ol,si,Fc,Dr,hi,ll,hl,pa,ts,Ci,mi,Yt,is,rs,Ur,cl,ul,dl,pl,Pi,Wi,Xi,as,ns,vr,ss,os,Wa,Xa,ja,Ya,ls,hs,cs,us,ds,ps,fs,ms,gs,Ja,vs,_s,xs,Ms,ys,Ss,bs,Ts,Es,ws,As,Rs,Cs,Ps,Ls,Ns,Is,Ds,Us,Os,Ka,Fs,Za,Bs,zs,fl,ml,gl,vl,Bc,Vs,zc,ji,qt,fa,$a,bt,ks,Vc,kc,qc,Gc,_l,Hc,Wc,xl,Ml,Xc,jc,yl,Mi,ma,Yc,Sl,Or,Jc,_r,Jt,qs,Qa,me,xr,O,Gs,bl,ot,Hs,Tl,El,gt,ga,Kc,Zc,Ws,$c,Xs,gi,At,Qc,Kt,wl,eu,Tt,Fr,yi,tu,iu,lr,en,ci,Al,Rl,Br,Cl,ru,Pl,zr,Yi,tn,va,au,nu,Ll,Nl,Il,Dl,su,Vr,js,Ys,Js,Vt,Ot,ou,Ks,Ul,Si,Mr,je,Zt,lu,Ol,bi,Ji,Zs,Ki,kr,qr,Fl,$s,Qs,eo,to,io,ro,Bl,yr,Zi,Ti,rn,Gr,Hr,Wr,hr,cr,Sr,_a,an,nn,br,hu,zt,sn,cu,ui,zl,Vl,lt,uu,xa,ao,Xr,du,vi,no,jr,di,Ma,Li,on,ln,It,so,pu,fu,$i,mu,Yr,Qi,oo,hn,cn,kl,Ni,ql,Tr,un,Gl,dn,pn,fn,Hl,Wl,Xl,mn,gn,vn,lo,_n,jl,xn,Dt,Yl,Er,Jr,Jl,Mn,Kl,gu,ya,Sa,Kr,wr,vu,yn,ba,Zl,_u,xu,$l,ho,Sn,bn,co,Ql,Ar,Zr,eh,th,_i,Mu,ih,Qt,yu,Ii,uo,Su,rh,ah,po,fo,mo,Tn,nh,bu,sh,Tu,oh,lh,hh,En,Eu,wn,ch,wu,Ta,Au,Ru,An,uh,ei,ti,Rn,go,Ea,Cu,Pu,Ct,Lu,Nu,er,Iu,Du,wa,Uu,Ou,Fu,Bu,Di,Aa,zu,Vu,ku,dh,Ra,qu,Gu,Hu,Wu,vo,_o,ph,fh,xo,Cn,Pn,Ui,mh,ur,gh,vh,pi,Xu,ju,Yu,Rr,Mo,Ju,_h,yo,$r,Qr,So,Ku,Zu,bo,$u,To,Qu,ed,td,id,rd,ad,nd,Ln,sd,Ut,dg,pg,xh,od,ld,hd=Xt(()=>{fc=0,jo=1,mc=2,ha=1,gc=2,ca=3,fr=0,$t=1,kt=2,mr=0,ua=1,Gi=2,Yo=3,Jo=4,vc=5,Ir=100,_c=101,xc=102,Mc=103,yc=104,Sc=200,bc=201,Tc=202,Ec=203,Ko=204,Zo=205,wc=206,Ac=207,Rc=208,Cc=209,Pc=210,Lc=211,Nc=212,Ic=213,Dc=214,Wn=0,Xn=1,jn=2,da=3,Yn=4,Jn=5,Kn=6,Zn=7,$o=0,Uc=1,Oc=2,Ri=0,Qo=1,el=2,tl=3,il=4,rl=5,al=6,nl=7,sl=300,or=301,gr=302,Ga=303,Ha=304,$n=1e3,Hi=1001,Qn=1002,Nt=1003,es=1004,ol=1005,si=1006,Fc=1007,Dr=1008,hi=1009,ll=1010,hl=1011,pa=1012,ts=1013,Ci=1014,mi=1015,Yt=1016,is=1017,rs=1018,Ur=1020,cl=35902,ul=35899,dl=1021,pl=1022,Pi=1023,Wi=1026,Xi=1027,as=1028,ns=1029,vr=1030,ss=1031,os=1033,Wa=33776,Xa=33777,ja=33778,Ya=33779,ls=35840,hs=35841,cs=35842,us=35843,ds=36196,ps=37492,fs=37496,ms=37488,gs=37489,Ja=37490,vs=37491,_s=37808,xs=37809,Ms=37810,ys=37811,Ss=37812,bs=37813,Ts=37814,Es=37815,ws=37816,As=37817,Rs=37818,Cs=37819,Ps=37820,Ls=37821,Ns=36492,Is=36494,Ds=36495,Us=36283,Os=36284,Ka=36285,Fs=36286,Za=2300,Bs=2301,zs=2302,fl=2303,ml=2400,gl=2401,vl=2402,Bc=3200,Vs=0,zc=1,ji="",qt="srgb",fa="srgb-linear",$a="linear",bt="srgb",ks=7680,Vc=519,kc=512,qc=513,Gc=514,_l=515,Hc=516,Wc=517,xl=518,Ml=519,Xc=35044,jc=35048,yl="300 es",Mi=2e3,ma=2001,Yc={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array},typeof Float16Array<"u"&&(Yc.Float16Array=Float16Array),Sl={},Or=null,Jc={[Wn]:Wn,[jn]:Kn,[Yn]:Yn,[da]:Jn,[Xn]:Xn,[Kn]:jn,[Zn]:Zn,[Jn]:da},_r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qs=Math.PI/180,Qa=180/Math.PI,me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],c=a[n+0],d=a[n+1],g=a[n+2],v=a[n+3];if(u!==v||o!==c||l!==d||h!==g){let _=o*c+l*d+h*g+u*v;_<0&&(c=-c,d=-d,g=-g,v=-v,_=-_);let f=1-s;if(_<.9995){let m=Math.acos(_),y=Math.sin(m);f=Math.sin(f*m)/y,s=Math.sin(s*m)/y,o=o*f+c*s,l=l*f+d*s,h=h*f+g*s,u=u*f+v*s}else{o=o*f+c*s,l=l*f+d*s,h=h*f+g*s,u=u*f+v*s;let m=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=m,l*=m,h*=m,u*=m}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],u=a[n],c=a[n+1],d=a[n+2],g=a[n+3];return e[t]=s*g+h*u+o*d-l*c,e[t+1]=o*g+h*c+l*u-s*d,e[t+2]=l*g+h*d+s*c-o*u,e[t+3]=h*g-s*u-o*c-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),u=s(a/2),c=o(i/2),d=o(r/2),g=o(a/2);switch(n){case"XYZ":this._x=c*h*u+l*d*g,this._y=l*d*u-c*h*g,this._z=l*h*g+c*d*u,this._w=l*h*u-c*d*g;break;case"YXZ":this._x=c*h*u+l*d*g,this._y=l*d*u-c*h*g,this._z=l*h*g-c*d*u,this._w=l*h*u+c*d*g;break;case"ZXY":this._x=c*h*u-l*d*g,this._y=l*d*u+c*h*g,this._z=l*h*g+c*d*u,this._w=l*h*u-c*d*g;break;case"ZYX":this._x=c*h*u-l*d*g,this._y=l*d*u+c*h*g,this._z=l*h*g-c*d*u,this._w=l*h*u+c*d*g;break;case"YZX":this._x=c*h*u+l*d*g,this._y=l*d*u+c*h*g,this._z=l*h*g-c*d*u,this._w=l*h*u-c*d*g;break;case"XZY":this._x=c*h*u-l*d*g,this._y=l*d*u-c*h*g,this._z=l*h*g+c*d*u,this._w=l*h*u+c*d*g;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],u=t[10],c=i+s+u;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>u){let d=2*Math.sqrt(1+i-s-u);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>u){let d=2*Math.sqrt(1+s-i-u);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*r-s*i),h=2*(s*t-a*r),u=2*(a*i-n*t);return this.x=t+o*l+n*u-s*h,this.y=i+o*h+s*l-a*u,this.z=r+o*u+a*h-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=r*o-a*s,this.y=a*n-i*o,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gs.copy(this).projectOnVector(e),this.sub(Gs)}reflect(e){return this.sub(Gs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gs=new O,bl=new xr,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,o,l)}set(e,t,i,r,a,n,s,o,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=s,h[3]=t,h[4]=a,h[5]=o,h[6]=i,h[7]=n,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],o=i[6],l=i[1],h=i[4],u=i[7],c=i[2],d=i[5],g=i[8],v=r[0],_=r[3],f=r[6],m=r[1],y=r[4],T=r[7],M=r[2],b=r[5],E=r[8];return a[0]=n*v+s*m+o*M,a[3]=n*_+s*y+o*b,a[6]=n*f+s*T+o*E,a[1]=l*v+h*m+u*M,a[4]=l*_+h*y+u*b,a[7]=l*f+h*T+u*E,a[2]=c*v+d*m+g*M,a[5]=c*_+d*y+g*b,a[8]=c*f+d*T+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8];return t*n*h-t*s*l-i*a*h+i*s*o+r*a*l-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8],u=h*n-s*l,c=s*o-h*a,d=l*a-n*o,g=t*u+i*c+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(s*i-r*n)*v,e[3]=c*v,e[4]=(h*t-r*o)*v,e[5]=(r*a-s*t)*v,e[6]=d*v,e[7]=(i*o-l*t)*v,e[8]=(n*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*n+l*s)+n+e,-r*l,r*o,-r*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hs.makeScale(e,t)),this}rotate(e){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hs.makeRotation(-e)),this}translate(e,t){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hs=new ot,Tl=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gt=D0(),Kc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ga===void 0&&(ga=Vn("canvas")),ga.width=e.width,ga.height=e.height;let r=ga.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ga}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=sr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(sr(t[i]/255)*255):t[i]=sr(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zc=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zc++}),this.uuid=aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(ko(r[n].image)):a.push(ko(r[n]))}else a=ko(r);i.url=a}return t||(e.images[this.uuid]=i),i}},$c=0,Xs=new O,gi=class Fo extends _r{constructor(t=Fo.DEFAULT_IMAGE,i=Fo.DEFAULT_MAPPING,r=Hi,a=Hi,n=si,s=Dr,o=Pi,l=hi,h=Fo.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=aa(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xs).x}get height(){return this.source.getSize(Xs).y}get depth(){return this.source.getSize(Xs).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){rt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){rt(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Qn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Qn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}},gi.DEFAULT_IMAGE=null,gi.DEFAULT_MAPPING=sl,gi.DEFAULT_ANISOTROPY=1,At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=e.elements,s=n[0],o=n[4],l=n[8],h=n[1],u=n[5],c=n[9],d=n[2],g=n[6],v=n[10];if(Math.abs(o-h)<.01&&Math.abs(l-d)<.01&&Math.abs(c-g)<.01){if(Math.abs(o+h)<.1&&Math.abs(l+d)<.1&&Math.abs(c+g)<.1&&Math.abs(s+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let f=(s+1)/2,m=(u+1)/2,y=(v+1)/2,T=(o+h)/4,M=(l+d)/4,b=(c+g)/4;return f>m&&f>y?f<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(f),r=T/i,a=M/i):m>y?m<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(m),i=T/r,a=b/r):y<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(y),i=M/a,r=b/a),this.set(i,r,a,t),this}let _=Math.sqrt((g-c)*(g-c)+(l-d)*(l-d)+(h-o)*(h-o));return Math.abs(_)<.001&&(_=1),this.x=(g-c)/_,this.y=(l-d)/_,this.z=(h-o)/_,this.w=Math.acos((s+u+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qc=class extends _r{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new gi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends Qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wl=class extends gi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},eu=class extends gi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Tt=class a0{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,o,l,h,u,c,d,g,v,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,u,c,d,g,v,_,f)}set(t,i,r,a,n,s,o,l,h,u,c,d,g,v,_,f){let m=this.elements;return m[0]=t,m[4]=i,m[8]=r,m[12]=a,m[1]=n,m[5]=s,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=c,m[14]=d,m[3]=g,m[7]=v,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a0().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Fr.setFromMatrixColumn(t,0).length(),n=1/Fr.setFromMatrixColumn(t,1).length(),s=1/Fr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),u=Math.cos(n),c=Math.sin(n);if(t.order==="XYZ"){let d=s*u,g=s*c,v=o*u,_=o*c;i[0]=l*u,i[4]=-l*c,i[8]=h,i[1]=g+v*h,i[5]=d-_*h,i[9]=-o*l,i[2]=_-d*h,i[6]=v+g*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*u,g=l*c,v=h*u,_=h*c;i[0]=d+_*o,i[4]=v*o-g,i[8]=s*h,i[1]=s*c,i[5]=s*u,i[9]=-o,i[2]=g*o-v,i[6]=_+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*u,g=l*c,v=h*u,_=h*c;i[0]=d-_*o,i[4]=-s*c,i[8]=v+g*o,i[1]=g+v*o,i[5]=s*u,i[9]=_-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*u,g=s*c,v=o*u,_=o*c;i[0]=l*u,i[4]=v*h-g,i[8]=d*h+_,i[1]=l*c,i[5]=_*h+d,i[9]=g*h-v,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,g=s*h,v=o*l,_=o*h;i[0]=l*u,i[4]=_-d*c,i[8]=v*c+g,i[1]=c,i[5]=s*u,i[9]=-o*u,i[2]=-h*u,i[6]=g*c+v,i[10]=d-_*c}else if(t.order==="XZY"){let d=s*l,g=s*h,v=o*l,_=o*h;i[0]=l*u,i[4]=-c,i[8]=h*u,i[1]=d*c+_,i[5]=s*u,i[9]=g*c-v,i[2]=v*c-g,i[6]=o*u,i[10]=_*c+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tu,t,iu)}lookAt(t,i,r){let a=this.elements;return ci.subVectors(t,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),lr.crossVectors(r,ci),lr.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),lr.crossVectors(r,ci)),lr.normalize(),en.crossVectors(ci,lr),a[0]=lr.x,a[4]=en.x,a[8]=ci.x,a[1]=lr.y,a[5]=en.y,a[9]=ci.y,a[2]=lr.z,a[6]=en.z,a[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],u=r[1],c=r[5],d=r[9],g=r[13],v=r[2],_=r[6],f=r[10],m=r[14],y=r[3],T=r[7],M=r[11],b=r[15],E=a[0],p=a[4],x=a[8],R=a[12],A=a[1],C=a[5],I=a[9],D=a[13],U=a[2],F=a[6],G=a[10],z=a[14],ee=a[3],X=a[7],j=a[11],ce=a[15];return n[0]=s*E+o*A+l*U+h*ee,n[4]=s*p+o*C+l*F+h*X,n[8]=s*x+o*I+l*G+h*j,n[12]=s*R+o*D+l*z+h*ce,n[1]=u*E+c*A+d*U+g*ee,n[5]=u*p+c*C+d*F+g*X,n[9]=u*x+c*I+d*G+g*j,n[13]=u*R+c*D+d*z+g*ce,n[2]=v*E+_*A+f*U+m*ee,n[6]=v*p+_*C+f*F+m*X,n[10]=v*x+_*I+f*G+m*j,n[14]=v*R+_*D+f*z+m*ce,n[3]=y*E+T*A+M*U+b*ee,n[7]=y*p+T*C+M*F+b*X,n[11]=y*x+T*I+M*G+b*j,n[15]=y*R+T*D+M*z+b*ce,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],u=t[2],c=t[6],d=t[10],g=t[14],v=t[3],_=t[7],f=t[11],m=t[15],y=l*g-h*d,T=o*g-h*c,M=o*d-l*c,b=s*g-h*u,E=s*d-l*u,p=s*c-o*u;return i*(_*y-f*T+m*M)-r*(v*y-f*b+m*E)+a*(v*T-_*b+m*p)-n*(v*M-_*E+f*p)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return i*(s*u-o*h)-r*(n*u-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=t[9],d=t[10],g=t[11],v=t[12],_=t[13],f=t[14],m=t[15],y=i*o-r*s,T=i*l-a*s,M=i*h-n*s,b=r*l-a*o,E=r*h-n*o,p=a*h-n*l,x=u*_-c*v,R=u*f-d*v,A=u*m-g*v,C=c*f-d*_,I=c*m-g*_,D=d*m-g*f,U=y*D-T*I+M*C+b*A-E*R+p*x;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return t[0]=(o*D-l*I+h*C)*F,t[1]=(a*I-r*D-n*C)*F,t[2]=(_*p-f*E+m*b)*F,t[3]=(d*E-c*p-g*b)*F,t[4]=(l*A-s*D-h*R)*F,t[5]=(i*D-a*A+n*R)*F,t[6]=(f*M-v*p-m*T)*F,t[7]=(u*p-d*M+g*T)*F,t[8]=(s*I-o*A+h*x)*F,t[9]=(r*A-i*I-n*x)*F,t[10]=(v*E-_*M+m*y)*F,t[11]=(c*M-u*E-g*y)*F,t[12]=(o*R-s*C-l*x)*F,t[13]=(i*C-r*R+a*x)*F,t[14]=(_*T-v*b-f*y)*F,t[15]=(u*b-c*T+d*y)*F,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,u=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,u*o+r,u*l-a*s,0,h*l-a*o,u*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,u=s+s,c=o+o,d=n*h,g=n*u,v=n*c,_=s*u,f=s*c,m=o*c,y=l*h,T=l*u,M=l*c,b=r.x,E=r.y,p=r.z;return a[0]=(1-(_+m))*b,a[1]=(g+M)*b,a[2]=(v-T)*b,a[3]=0,a[4]=(g-M)*E,a[5]=(1-(d+m))*E,a[6]=(f+y)*E,a[7]=0,a[8]=(v+T)*p,a[9]=(f-y)*p,a[10]=(1-(d+_))*p,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Fr.set(a[0],a[1],a[2]).length(),o=Fr.set(a[4],a[5],a[6]).length(),l=Fr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),yi.copy(this);let h=1/s,u=1/o,c=1/l;return yi.elements[0]*=h,yi.elements[1]*=h,yi.elements[2]*=h,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=c,yi.elements[9]*=c,yi.elements[10]*=c,i.setFromRotationMatrix(yi),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=Mi,l=!1){let h=this.elements,u=2*n/(i-t),c=2*n/(r-a),d=(i+t)/(i-t),g=(r+a)/(r-a),v,_;if(l)v=n/(s-n),_=s*n/(s-n);else if(o===Mi)v=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===ma)v=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Mi,l=!1){let h=this.elements,u=2/(i-t),c=2/(r-a),d=-(i+t)/(i-t),g=-(r+a)/(r-a),v,_;if(l)v=1/(s-n),_=s/(s-n);else if(o===Mi)v=-2/(s-n),_=-(s+n)/(s-n);else if(o===ma)v=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=c,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Fr=new O,yi=new Tt,tu=new O(0,0,0),iu=new O(1,1,1),lr=new O,en=new O,ci=new O,Al=new Tt,Rl=new xr,Br=class n0{constructor(t=0,i=0,r=0,a=n0.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],u=a[9],c=a[2],d=a[6],g=a[10];switch(i){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,n),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,g),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,n)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-pt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-u,g),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Al,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}},Br.DEFAULT_ORDER="XYZ",Cl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ru=0,Pl=new O,zr=new xr,Yi=new Tt,tn=new O,va=new O,au=new O,nu=new xr,Ll=new O(1,0,0),Nl=new O(0,1,0),Il=new O(0,0,1),Dl={type:"added"},su={type:"removed"},Vr={type:"childadded",child:null},js={type:"childremoved",child:null},Ys=!0,Js=!0,Vt=class s0 extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s0.DEFAULT_UP.clone();let t=new O,i=new Br,r=new xr,a=new O(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ot}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Ys,this.matrixWorldAutoUpdate=Js,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return zr.setFromAxisAngle(t,i),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,i){return zr.setFromAxisAngle(t,i),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(Ll,t)}rotateY(t){return this.rotateOnAxis(Nl,t)}rotateZ(t){return this.rotateOnAxis(Il,t)}translateOnAxis(t,i){return Pl.copy(t).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ll,t)}translateY(t){return this.translateOnAxis(Nl,t)}translateZ(t){return this.translateOnAxis(Il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?tn.copy(t):tn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(va,tn,this.up):Yi.lookAt(tn,va,this.up),this.quaternion.setFromRotationMatrix(Yi),a&&(Yi.extractRotation(a.matrixWorld),zr.setFromRotationMatrix(Yi),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(at("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dl),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(su),js.child=t,this.dispatchEvent(js),js.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dl),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,t,au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,nu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];n(t.shapes,c)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),u=s(t.images),c=s(t.shapes),d=s(t.skeletons),g=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),u.length>0&&(r.images=u),c.length>0&&(r.shapes=c),d.length>0&&(r.skeletons=d),g.length>0&&(r.animations=g),v.length>0&&(r.nodes=v)}return r.object=a,r;function s(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ys}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ys=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Js}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Js=t}},Vt.DEFAULT_UP=new O(0,1,0),Ot=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ou={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let v of e.hand.values()){let _=t.getJointPose(v,i),f=this._getHandJoint(l,v);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],c=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&c>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&c<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(ou)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ul={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Mr={h:0,s:0,l:0},je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=L0(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=qo(n,a,e+1/3),this.g=qo(n,a,e),this.b=qo(n,a,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=qt){function i(a){a!==void 0&&parseFloat(a)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=Ul[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return gt.workingToColorSpace(Zt.copy(this),e),Math.round(pt(Zt.r*255,0,255))*65536+Math.round(pt(Zt.g*255,0,255))*256+Math.round(pt(Zt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Zt.copy(this),t);let i=Zt.r,r=Zt.g,a=Zt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let u=n-s;switch(l=h<=.5?u/(n+s):u/(2-n-s),n){case i:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-i)/u+2;break;case a:o=(i-r)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=qt){gt.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,r=Zt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Mr),Si.s===0&&(Si.h=Mr.h),Mr.s===0&&(Mr.h=Si.h);let i=Bo(Si.h,Mr.h,t),r=Bo(Si.s,Mr.s,t),a=Bo(Si.l,Mr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new je,je.NAMES=Ul,lu=class o0{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(t),this.density=i}clone(){return new o0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ol=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Br,this.environmentIntensity=1,this.environmentRotation=new Br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new O,Ji=new O,Zs=new O,Ki=new O,kr=new O,qr=new O,Fl=new O,$s=new O,Qs=new O,eo=new O,to=new At,io=new At,ro=new At,Bl=class Ua{constructor(t=new O,i=new O,r=new O){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),bi.subVectors(t,i),a.cross(bi);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){bi.subVectors(a,i),Ji.subVectors(r,i),Zs.subVectors(t,i);let s=bi.dot(bi),o=bi.dot(Ji),l=bi.dot(Zs),h=Ji.dot(Ji),u=Ji.dot(Zs),c=s*h-o*o;if(c===0)return n.set(0,0,0),null;let d=1/c,g=(h*l-o*u)*d,v=(s*u-o*l)*d;return n.set(1-g-v,v,g)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ki.x),l.addScaledVector(s,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return to.setScalar(0),io.setScalar(0),ro.setScalar(0),to.fromBufferAttribute(t,i),io.fromBufferAttribute(t,r),ro.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(to,n.x),s.addScaledVector(io,n.y),s.addScaledVector(ro,n.z),s}static isFrontFacing(t,i,r,a){return bi.subVectors(r,i),Ji.subVectors(t,i),bi.cross(Ji).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),bi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ua.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ua.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Ua.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Ua.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ua.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;kr.subVectors(a,r),qr.subVectors(n,r),$s.subVectors(t,r);let l=kr.dot($s),h=qr.dot($s);if(l<=0&&h<=0)return i.copy(r);Qs.subVectors(t,a);let u=kr.dot(Qs),c=qr.dot(Qs);if(u>=0&&c<=u)return i.copy(a);let d=l*c-u*h;if(d<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),i.copy(r).addScaledVector(kr,s);eo.subVectors(t,n);let g=kr.dot(eo),v=qr.dot(eo);if(v>=0&&g<=v)return i.copy(n);let _=g*h-l*v;if(_<=0&&h>=0&&v<=0)return o=h/(h-v),i.copy(r).addScaledVector(qr,o);let f=u*v-g*c;if(f<=0&&c-u>=0&&g-v>=0)return Fl.subVectors(n,a),o=(c-u)/(c-u+(g-v)),i.copy(a).addScaledVector(Fl,o);let m=1/(f+_+d);return s=_*m,o=d*m,i.copy(r).addScaledVector(kr,s).addScaledVector(qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yr=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ti):Ti.fromBufferAttribute(a,n),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rn.copy(i.boundingBox)),rn.applyMatrix4(e.matrixWorld),this.union(rn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),an.subVectors(this.max,_a),Gr.subVectors(e.a,_a),Hr.subVectors(e.b,_a),Wr.subVectors(e.c,_a),!Go(hu,Gr,Hr,Wr,an)))return!1;hr.subVectors(Hr,Gr),cr.subVectors(Wr,Hr),Sr.subVectors(Gr,Wr);let t=[0,-hr.z,hr.y,0,-cr.z,cr.y,0,-Sr.z,Sr.y,hr.z,0,-hr.x,cr.z,0,-cr.x,Sr.z,0,-Sr.x,-hr.y,hr.x,0,-cr.y,cr.x,0,-Sr.y,Sr.x,0];return Go(t,Gr,Hr,Wr,an)?(nn.crossVectors(hr,cr),t=[nn.x,nn.y,nn.z],Go(t,Gr,Hr,Wr,an)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new O,new O,new O,new O,new O,new O,new O,new O],Ti=new O,rn=new yr,Gr=new O,Hr=new O,Wr=new O,hr=new O,cr=new O,Sr=new O,_a=new O,an=new O,nn=new O,br=new O,hu=[1,0,0,0,1,0,0,0,1],zt=new O,sn=new me,cu=0,ui=class extends _r{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xc,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?Vo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXY(t,sn.x,sn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):N0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):I0(e,this.array)}},zl=class extends ui{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Vl=class extends ui{constructor(e,t,i){super(new Uint32Array(e),t,i)}},lt=class extends ui{constructor(e,t,i){super(new Float32Array(e),t,i)}},uu=new yr,xa=new O,ao=new O,Xr=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):uu.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(xa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(ao)),this.expandByPoint(xa.copy(e.center).sub(ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},du=0,vi=new Tt,no=new Vt,jr=new O,di=new yr,Ma=new yr,Li=new O,on=new O,ln=new O,It=class l0 extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(A0(t)?Vl:zl)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new ot().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,i,r){return vi.makeTranslation(t,i,r),this.applyMatrix4(vi),this}scale(t,i,r){return vi.makeScale(t,i,r),this.applyMatrix4(vi),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new lt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];di.setFromBufferAttribute(n),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,di.min),ln.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(on),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let r=this.boundingSphere.center;if(di.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(di.min,Ma.min),ln.addVectors(di.max,Ma.max),di.expandByPoint(on),di.expandByPoint(ln)):(di.expandByPoint(Ma.min),di.expandByPoint(Ma.max))}di.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Li.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Li));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Li.fromBufferAttribute(o,h),l&&(jr.fromBufferAttribute(t,h),Li.add(jr)),a=Math.max(a,r.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new ui(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(r.count);for(let R=0;R<r.count;R++)o[R]=new O,l[R]=new O;let u=new O,c=new O,d=new O,g=new me,v=new me,_=new me,f=new O,m=new O;function y(R,A,C){h[R]=h[A]=h[C]=1,u.fromBufferAttribute(r,R),c.fromBufferAttribute(r,A),d.fromBufferAttribute(r,C),g.fromBufferAttribute(n,R),v.fromBufferAttribute(n,A),_.fromBufferAttribute(n,C),c.sub(u),d.sub(u),v.sub(g),_.sub(g);let I=1/(v.x*_.y-_.x*v.y);isFinite(I)&&(f.copy(c).multiplyScalar(_.y).addScaledVector(d,-v.y).multiplyScalar(I),m.copy(d).multiplyScalar(v.x).addScaledVector(c,-_.x).multiplyScalar(I),o[R].add(f),o[A].add(f),o[C].add(f),l[R].add(m),l[A].add(m),l[C].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,A=T.length;R<A;++R){let C=T[R],I=C.start,D=C.count;for(let U=I,F=Math.min(t.count,I+D);U<F;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new O,b=new O,E=new O,p=new O;function x(R){E.fromBufferAttribute(a,R),p.copy(E);let A=o[R];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),b.crossVectors(p,A);let C=b.dot(l[R])<0?-1:1;s.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,A=r.count;R<A;++R)h[R]&&x(R);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new ui(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,g=r.count;d<g;d++)r.setXYZ(d,0,0,0);let a=new O,n=new O,s=new O,o=new O,l=new O,h=new O,u=new O,c=new O;if(t)for(let d=0,g=t.count;d<g;d+=3){let v=t.getX(d+0),_=t.getX(d+1),f=t.getX(d+2);a.fromBufferAttribute(i,v),n.fromBufferAttribute(i,_),s.fromBufferAttribute(i,f),u.subVectors(s,n),c.subVectors(a,n),u.cross(c),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,_),h.fromBufferAttribute(r,f),o.add(u),l.add(u),h.add(u),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,g=i.count;d<g;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),u.subVectors(s,n),c.subVectors(a,n),u.cross(c),r.setXYZ(d+0,u.x,u.y,u.z),r.setXYZ(d+1,u.x,u.y,u.z),r.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Li.fromBufferAttribute(t,i),Li.normalize(),t.setXYZ(i,Li.x,Li.y,Li.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,c=o.normalized,d=new h.constructor(l.length*u),g=0,v=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*u;for(let m=0;m<u;m++)d[v++]=h[g++]}return new ui(d,u,c)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new l0,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let u=0,c=h.length;u<c;u++){let d=h[u],g=t(d,r);l.push(g)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){let g=h[c];u.push(g.toJSON(t.data))}u.length>0&&(a[l]=u,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let u=a[h];this.setAttribute(h,u.clone(i))}let n=t.morphAttributes;for(let h in n){let u=[],c=n[h];for(let d=0,g=c.length;d<g;d++)u.push(c[d].clone(i));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,u=s.length;h<u;h++){let c=s[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},so=new O,pu=new O,fu=new ot,$i=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=so.subVectors(i,t).cross(pu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(so),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fu.getNormalMatrix(e),r=this.coplanarPoint(so).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mu=0,Yr=class extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=aa(),this.name="",this.type="Material",this.blending=ua,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=Zo,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qi=new O,oo=new O,hn=new O,cn=new O,kl=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){oo.copy(e).add(t).multiplyScalar(.5),hn.copy(t).sub(e).normalize(),cn.copy(this.origin).sub(oo);let a=e.distanceTo(t)*.5,n=-this.direction.dot(hn),s=cn.dot(this.direction),o=-cn.dot(hn),l=cn.lengthSq(),h=Math.abs(1-n*n),u,c,d,g;if(h>0)if(u=n*o-s,c=n*s-o,g=a*h,u>=0)if(c>=-g)if(c<=g){let v=1/h;u*=v,c*=v,d=u*(u+n*c+2*s)+c*(n*u+c+2*o)+l}else c=a,u=Math.max(0,-(n*c+s)),d=-u*u+c*(c+2*o)+l;else c=-a,u=Math.max(0,-(n*c+s)),d=-u*u+c*(c+2*o)+l;else c<=-g?(u=Math.max(0,-(-n*a+s)),c=u>0?-a:Math.min(Math.max(-a,-o),a),d=-u*u+c*(c+2*o)+l):c<=g?(u=0,c=Math.min(Math.max(-a,-o),a),d=c*(c+2*o)+l):(u=Math.max(0,-(n*a+s)),c=u>0?a:Math.min(Math.max(-a,-o),a),d=-u*u+c*(c+2*o)+l);else c=n>0?-a:a,u=Math.max(0,-(n*c+s)),d=-u*u+c*(c+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oo).addScaledVector(hn,c),d}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),r=Qi.dot(Qi)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,c=this.origin;return l>=0?(i=(e.min.x-c.x)*l,r=(e.max.x-c.x)*l):(i=(e.max.x-c.x)*l,r=(e.min.x-c.x)*l),h>=0?(a=(e.min.y-c.y)*h,n=(e.max.y-c.y)*h):(a=(e.max.y-c.y)*h,n=(e.min.y-c.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),u>=0?(s=(e.min.z-c.z)*u,o=(e.max.z-c.z)*u):(s=(e.max.z-c.z)*u,o=(e.min.z-c.z)*u),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,u=e.x-n.x,c=e.y-n.y,d=e.z-n.z,g=t.x-n.x,v=t.y-n.y,_=t.z-n.z,f=i.x-n.x,m=i.y-n.y,y=i.z-n.z,T=Math.abs(o),M=Math.abs(l),b=Math.abs(h),E,p,x,R,A,C,I,D,U,F,G,z;if(T>=M&&T>=b?(x=o,C=u,U=g,z=f,o>=0?(E=l,p=h,R=c,A=d,I=v,D=_,F=m,G=y):(E=h,p=l,R=d,A=c,I=_,D=v,F=y,G=m)):M>=b?(x=l,C=c,U=v,z=m,l>=0?(E=h,p=o,R=d,A=u,I=_,D=g,F=y,G=f):(E=o,p=h,R=u,A=d,I=g,D=_,F=f,G=y)):(x=h,C=d,U=_,z=y,h>=0?(E=o,p=l,R=u,A=c,I=g,D=v,F=f,G=m):(E=l,p=o,R=c,A=u,I=v,D=g,F=m,G=f)),x===0)return null;let ee=E/x,X=p/x,j=1/x,ce=R-ee*C,Re=A-X*C,ie=I-ee*U,de=D-X*U,Ie=F-ee*z,Je=G-X*z,We=Ie*de-Je*ie,fe=ce*Je-Re*Ie,ke=ie*Re-de*ce;if(r){if(We<0||fe<0||ke<0)return null}else if((We<0||fe<0||ke<0)&&(We>0||fe>0||ke>0))return null;let Xe=We+fe+ke;if(Xe===0)return null;let Me=j*(We*C+fe*U+ke*z);return(Xe>0?Me<0:Me>0)?null:this.at(Me/Xe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ni=class extends Yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ql=new Tt,Tr=new kl,un=new Xr,Gl=new O,dn=new O,pn=new O,fn=new O,Hl=new O,Wl=new O,Xl=new O,mn=new me,gn=new me,vn=new me,lo=new At,_n=new At,jl=new O,xn=new O,Dt=class extends Vt{constructor(e=new It,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){_n.setScalar(0);for(let l=0,h=n.length;l<h;l++){let u=o[l];u!==0&&(lo.fromBufferAttribute(n[l],t),s?_n.addScaledVector(lo,u):_n.addScaledVector(lo.sub(i),u))}i.add(_n)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),un.copy(i.boundingSphere),un.applyMatrix4(a),Tr.copy(e.ray).recast(e.near),!(un.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(un,Gl)===null||Tr.origin.distanceToSquared(Gl)>(e.far-e.near)**2))&&(ql.copy(a).invert(),Tr.copy(e.ray).applyMatrix4(ql),!(i.boundingBox!==null&&Tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Tr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,c=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let g=0,v=c.length;g<v;g++){let _=c[g],f=n[_.materialIndex],m=Math.max(_.start,d.start),y=Math.min(s.count,Math.min(_.start+_.count,d.start+d.count));for(let T=m,M=y;T<M;T+=3){let b=s.getX(T),E=s.getX(T+1),p=s.getX(T+2);r=kn(this,f,e,i,l,h,u,b,E,p),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(s.count,d.start+d.count);for(let _=g,f=v;_<f;_+=3){let m=s.getX(_),y=s.getX(_+1),T=s.getX(_+2);r=kn(this,n,e,i,l,h,u,m,y,T),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let g=0,v=c.length;g<v;g++){let _=c[g],f=n[_.materialIndex],m=Math.max(_.start,d.start),y=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let T=m,M=y;T<M;T+=3){let b=T,E=T+1,p=T+2;r=kn(this,f,e,i,l,h,u,b,E,p),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let _=g,f=v;_<f;_+=3){let m=_,y=_+1,T=_+2;r=kn(this,n,e,i,l,h,u,m,y,T),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}},Yl=class extends gi{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Nt,h=Nt,u,c){super(null,n,s,o,l,h,r,a,u,c),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Er=class extends ui{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new Tt,Jl=new Tt,Mn=[],Kl=new yr,gu=new Tt,ya=new Dt,Sa=new Xr,Kr=class extends Dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),Kl.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Kl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),Sa.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(i),e.ray.intersectsSphere(Sa)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Jr),Jl.multiplyMatrices(i,Jr),ya.matrixWorld=Jl,ya.raycast(e,Mn);for(let n=0,s=Mn.length;n<s;n++){let o=Mn[n];o.instanceId=a,o.object=this,t.push(o)}Mn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yl(new Float32Array(r*this.count),r,this.count,as,mi));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wr=new Xr,vu=new me(.5,.5),yn=new O,ba=class{constructor(e=new $i,t=new $i,i=new $i,r=new $i,a=new $i,n=new $i){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],u=a[5],c=a[6],d=a[7],g=a[8],v=a[9],_=a[10],f=a[11],m=a[12],y=a[13],T=a[14],M=a[15];if(r[0].setComponents(l-n,d-h,f-g,M-m).normalize(),r[1].setComponents(l+n,d+h,f+g,M+m).normalize(),r[2].setComponents(l+s,d+u,f+v,M+y).normalize(),r[3].setComponents(l-s,d-u,f-v,M-y).normalize(),i)r[4].setComponents(o,c,_,T).normalize(),r[5].setComponents(l-o,d-c,f-_,M-T).normalize();else if(r[4].setComponents(l-o,d-c,f-_,M-T).normalize(),t===Mi)r[5].setComponents(l+o,d+c,f+_,M+T).normalize();else if(t===ma)r[5].setComponents(o,c,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){wr.center.set(0,0,0);let t=vu.distanceTo(e.center);return wr.radius=.7071067811865476+t,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(yn.x=r.normal.x>0?e.max.x:e.min.x,yn.y=r.normal.y>0?e.max.y:e.min.y,yn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zl=new Tt,_u=class h0{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];Zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new ba),r[a].setFromProjectionMatrix(Zl,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new ba),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new h0().copy(this)}},xu=class extends Yr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$l=new Tt,ho=new kl,Sn=new Xr,bn=new O,co=class extends Vt{constructor(e=new It,t=new xu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sn.copy(i.boundingSphere),Sn.applyMatrix4(r),Sn.radius+=a,e.ray.intersectsSphere(Sn)===!1)return;$l.copy(r).invert(),ho.copy(e.ray).applyMatrix4($l);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,n.start),c=Math.min(l.count,n.start+n.count);for(let d=u,g=c;d<g;d++){let v=l.getX(d);bn.fromBufferAttribute(h,v),Qh(bn,v,o,r,e,t,this)}}else{let u=Math.max(0,n.start),c=Math.min(h.count,n.start+n.count);for(let d=u,g=c;d<g;d++)bn.fromBufferAttribute(h,d),Qh(bn,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}},Ql=class extends gi{constructor(e=[],t=or,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ar=class extends gi{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zr=class extends gi{constructor(e,t,i=Ci,r,a,n,s=Nt,o=Nt,l,h=Wi,u=1){if(h!==Wi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:u};super(c,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eh=class extends Zr{constructor(e,t=Ci,i=or,r,a,n=Nt,s=Nt,o,l=Wi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},th=class extends gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_i=class c0 extends It{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],u=[],c=[],d=0,g=0;v("z","y","x",-1,-1,r,i,t,s,n,0),v("z","y","x",1,-1,r,i,-t,s,n,1),v("x","z","y",1,1,t,r,i,a,s,2),v("x","z","y",1,-1,t,r,-i,a,s,3),v("x","y","z",1,-1,t,i,r,a,n,4),v("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(c,2));function v(_,f,m,y,T,M,b,E,p,x,R){let A=M/p,C=b/x,I=M/2,D=b/2,U=E/2,F=p+1,G=x+1,z=0,ee=0,X=new O;for(let j=0;j<G;j++){let ce=j*C-D;for(let Re=0;Re<F;Re++){let ie=Re*A-I;X[_]=ie*y,X[f]=ce*T,X[m]=U,h.push(X.x,X.y,X.z),X[_]=0,X[f]=0,X[m]=E>0?1:-1,u.push(X.x,X.y,X.z),c.push(Re/p),c.push(1-j/x),z+=1}}for(let j=0;j<x;j++)for(let ce=0;ce<p;ce++){let Re=d+ce+F*j,ie=d+ce+F*(j+1),de=d+(ce+1)+F*(j+1),Ie=d+(ce+1)+F*j;l.push(Re,ie,Ie),l.push(ie,de,Ie),ee+=6}o.addGroup(g,ee,R),g+=ee,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c0(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Mu=class u0 extends It{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],u=i/2,c=Math.PI/2*t,d=i,g=2*c+d,v=r*2+n,_=a+1,f=new O,m=new O;for(let y=0;y<=v;y++){let T=0,M=0,b=0,E=0;if(y<=r){let R=y/r,A=R*Math.PI/2;M=-u-t*Math.cos(A),b=t*Math.sin(A),E=-t*Math.cos(A),T=R*c}else if(y<=r+n){let R=(y-r)/n;M=-u+R*i,b=t,E=0,T=c+R*d}else{let R=(y-r-n)/r,A=R*Math.PI/2;M=u+t*Math.sin(A),b=t*Math.cos(A),E=t*Math.sin(A),T=c+d+R*c}let p=Math.max(0,Math.min(1,T/g)),x=0;y===0?x=-.5/a:y===v&&(x=.5/a);for(let R=0;R<=a;R++){let A=R/a,C=A*Math.PI*2,I=Math.sin(C),D=Math.cos(C);m.x=-b*D,m.y=M,m.z=b*I,o.push(m.x,m.y,m.z),f.set(-b*D,E,b*I),f.normalize(),l.push(f.x,f.y,f.z),h.push(A+x,p)}if(y>0){let R=(y-1)*_;for(let A=0;A<a;A++){let C=R+A,I=R+A+1,D=y*_+A,U=y*_+A+1;s.push(C,I,D),s.push(I,U,D)}}}this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new u0(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ih=class d0 extends It{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new O,u=new me;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,d=3;c<=i;c++,d+=3){let g=r+c/i*a;h.x=t*Math.cos(g),h.y=t*Math.sin(g),s.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(s[d]/t+1)/2,u.y=(s[d+1]/t+1)/2,l.push(u.x,u.y)}for(let c=1;c<=i;c++)n.push(c,c+1,0);this.setIndex(n),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new d0(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qt=class p0 extends It{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let u=[],c=[],d=[],g=[],v=0,_=[],f=r/2,m=0;y(),s===!1&&(t>0&&T(!0),i>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(g,2));function y(){let M=new O,b=new O,E=0,p=(i-t)/r;for(let x=0;x<=n;x++){let R=[],A=x/n,C=A*(i-t)+t;for(let I=0;I<=a;I++){let D=I/a,U=D*l+o,F=Math.sin(U),G=Math.cos(U);b.x=C*F,b.y=-A*r+f,b.z=C*G,c.push(b.x,b.y,b.z),M.set(F,p,G).normalize(),d.push(M.x,M.y,M.z),g.push(D,1-A),R.push(v++)}_.push(R)}for(let x=0;x<a;x++)for(let R=0;R<n;R++){let A=_[R][x],C=_[R+1][x],I=_[R+1][x+1],D=_[R][x+1];(t>0||R!==0)&&(u.push(A,C,D),E+=3),(i>0||R!==n-1)&&(u.push(C,I,D),E+=3)}h.addGroup(m,E,0),m+=E}function T(M){let b=v,E=new me,p=new O,x=0,R=M===!0?t:i,A=M===!0?1:-1;for(let I=1;I<=a;I++)c.push(0,f*A,0),d.push(0,A,0),g.push(.5,.5),v++;let C=v;for(let I=0;I<=a;I++){let D=I/a*l+o,U=Math.cos(D),F=Math.sin(D);p.x=R*F,p.y=f*A,p.z=R*U,c.push(p.x,p.y,p.z),d.push(0,A,0),E.x=U*.5+.5,E.y=F*.5*A+.5,g.push(E.x,E.y),v++}for(let I=0;I<a;I++){let D=b+I,U=C+I;M===!0?u.push(U,U+1,D):u.push(U+1,U,D),x+=3}h.addGroup(m,x,M===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new p0(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yu=class f0 extends It{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),u(),this.setAttribute("position",new lt(n,3)),this.setAttribute("normal",new lt(n.slice(),3)),this.setAttribute("uv",new lt(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new O,M=new O,b=new O;for(let E=0;E<i.length;E+=3)g(i[E+0],T),g(i[E+1],M),g(i[E+2],b),l(T,M,b,y)}function l(y,T,M,b){let E=b+1,p=[];for(let x=0;x<=E;x++){p[x]=[];let R=y.clone().lerp(M,x/E),A=T.clone().lerp(M,x/E),C=E-x;for(let I=0;I<=C;I++)I===0&&x===E?p[x][I]=R:p[x][I]=R.clone().lerp(A,I/C)}for(let x=0;x<E;x++)for(let R=0;R<2*(E-x)-1;R++){let A=Math.floor(R/2);R%2===0?(d(p[x][A+1]),d(p[x+1][A]),d(p[x][A])):(d(p[x][A+1]),d(p[x+1][A+1]),d(p[x+1][A]))}}function h(y){let T=new O;for(let M=0;M<n.length;M+=3)T.x=n[M+0],T.y=n[M+1],T.z=n[M+2],T.normalize().multiplyScalar(y),n[M+0]=T.x,n[M+1]=T.y,n[M+2]=T.z}function u(){let y=new O;for(let T=0;T<n.length;T+=3){y.x=n[T+0],y.y=n[T+1],y.z=n[T+2];let M=f(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;s.push(M,1-b)}v(),c()}function c(){for(let y=0;y<s.length;y+=6){let T=s[y+0],M=s[y+2],b=s[y+4],E=Math.max(T,M,b),p=Math.min(T,M,b);E>.9&&p<.1&&(T<.2&&(s[y+0]+=1),M<.2&&(s[y+2]+=1),b<.2&&(s[y+4]+=1))}}function d(y){n.push(y.x,y.y,y.z)}function g(y,T){let M=y*3;T.x=t[M+0],T.y=t[M+1],T.z=t[M+2]}function v(){let y=new O,T=new O,M=new O,b=new O,E=new me,p=new me,x=new me;for(let R=0,A=0;R<n.length;R+=9,A+=6){y.set(n[R+0],n[R+1],n[R+2]),T.set(n[R+3],n[R+4],n[R+5]),M.set(n[R+6],n[R+7],n[R+8]),E.set(s[A+0],s[A+1]),p.set(s[A+2],s[A+3]),x.set(s[A+4],s[A+5]),b.copy(y).add(T).add(M).divideScalar(3);let C=f(b);_(E,A+0,y,C),_(p,A+2,T,C),_(x,A+4,M,C)}}function _(y,T,M,b){b<0&&y.x===1&&(s[T]=y.x-1),M.x===0&&M.z===0&&(s[T]=b/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new f0(t.vertices,t.indices,t.radius,t.detail)}},Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],u=i[r+1]-h,c=(n-h)/u;return(r+c)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new me:new O);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],a=[],n=[],s=new O,o=new Tt;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new O)}a[0]=new O,n[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),c=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),c<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let g=Math.acos(pt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,g))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(pt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let g=1;g<=e;g++)a[g].applyMatrix4(o.makeRotationAxis(r[g],d*g)),n[g].crossVectors(r[g],a[g])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},uo=class extends Ii{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new me){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),c=o-this.aX,d=l-this.aY;o=c*h-d*u+this.aX,l=c*u+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Su=class extends uo{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}},rh=new O,ah=new O,po=new Ho,fo=new Ho,mo=new Ho,Tn=class extends Ii{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(ah.subVectors(r[0],r[1]).add(r[0]),l=ah);let u=r[s%a],c=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(rh.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=rh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(c),d),_=Math.pow(c.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),_<1e-4&&(_=v),po.initNonuniformCatmullRom(l.x,u.x,c.x,h.x,g,v,_),fo.initNonuniformCatmullRom(l.y,u.y,c.y,h.y,g,v,_),mo.initNonuniformCatmullRom(l.z,u.z,c.z,h.z,g,v,_)}else this.curveType==="catmullrom"&&(po.initCatmullRom(l.x,u.x,c.x,h.x,this.tension),fo.initCatmullRom(l.y,u.y,c.y,h.y,this.tension),mo.initCatmullRom(l.z,u.z,c.z,h.z,this.tension));return i.set(po.calc(o),fo.calc(o),mo.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},nh=class extends Ii{constructor(e=new me,t=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new me){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ba(e,r.x,a.x,n.x,s.x),Ba(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bu=class extends Ii{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ba(e,r.x,a.x,n.x,s.x),Ba(e,r.y,a.y,n.y,s.y),Ba(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sh=class extends Ii{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends Ii{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oh=class extends Ii{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Fa(e,r.x,a.x,n.x),Fa(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lh=class extends Ii{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Fa(e,r.x,a.x,n.x),Fa(e,r.y,a.y,n.y),Fa(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hh=class extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],u=r[n>r.length-3?r.length-1:n+2];return i.set(ec(s,o.x,l.x,h.x,u.x),ec(s,o.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new me().fromArray(r))}return this}},En=Object.freeze({__proto__:null,ArcCurve:Su,CatmullRomCurve3:Tn,CubicBezierCurve:nh,CubicBezierCurve3:bu,EllipseCurve:uo,LineCurve:sh,LineCurve3:Tu,QuadraticBezierCurve:oh,QuadraticBezierCurve3:lh,SplineCurve:hh}),Eu=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new En[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new En[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},wn=class extends Eu{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new sh(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new oh(this.currentPoint.clone(),new me(e,t),new me(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new nh(this.currentPoint.clone(),new me(e,t),new me(i,r),new me(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new hh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new uo(e,t,i,r,a,n,s,o);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ch=class extends wn{constructor(e){super(e),this.uuid=aa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new wn().fromJSON(r))}return this}},wu=class{static triangulate(e,t,i=2){return G0(e,t,i)}},Ta=class m0{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return m0.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];sc(t),oc(r,t);let s=t.length;i.forEach(sc);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,oc(r,i[l]);let o=wu.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}},Au=class g0 extends It{constructor(t=new ch([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,u=i.steps!==void 0?i.steps:1,c=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,g=i.bevelThickness!==void 0?i.bevelThickness:.2,v=i.bevelSize!==void 0?i.bevelSize:g-.1,_=i.bevelOffset!==void 0?i.bevelOffset:0,f=i.bevelSegments!==void 0?i.bevelSegments:3,m=i.extrudePath,y=i.UVGenerator!==void 0?i.UVGenerator:Ru,T,M=!1,b,E,p,x;if(m){T=m.getSpacedPoints(u),M=!0,d=!1;let le=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,le),E=new O,p=new O,x=new O}d||(f=0,g=0,v=0,_=0);let R=o.extractPoints(h),A=R.shape,C=R.holes;!Ta.isClockWise(A)&&(A=A.reverse());for(let le=0,Te=C.length;le<Te;le++){let ge=C[le];Ta.isClockWise(ge)&&(C[le]=ge.reverse())}function I(le){let Te=10000000000000001e-36,ge=le[0];for(let De=1;De<=le.length;De++){let Ee=De%le.length,Ze=le[Ee],Ke=Ze.x-ge.x,Le=Ze.y-ge.y,st=Ke*Ke+Le*Le,ut=Math.max(Math.abs(Ze.x),Math.abs(Ze.y),Math.abs(ge.x),Math.abs(ge.y)),V=Te*ut*ut;if(st<=V){le.splice(Ee,1),De--;continue}ge=Ze}}I(A),C.forEach(I);let D=C.length,U=A;for(let le=0;le<D;le++){let Te=C[le];A=A.concat(Te)}function F(le,Te,ge){return Te||at("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(Te,ge)}let G=A.length;function z(le,Te,ge){let De,Ee,Ze,Ke=le.x-Te.x,Le=le.y-Te.y,st=ge.x-le.x,ut=ge.y-le.y,V=Ke*Ke+Le*Le,W=Ke*ut-Le*st;if(Math.abs(W)>Number.EPSILON){let Q=Math.sqrt(V),ve=Math.sqrt(st*st+ut*ut),Y=Te.x-Le/Q,_e=Te.y+Ke/Q,se=ge.x-ut/ve,Se=ge.y+st/ve,xe=((se-Y)*ut-(Se-_e)*st)/(Ke*ut-Le*st);De=Y+Ke*xe-le.x,Ee=_e+Le*xe-le.y;let P=De*De+Ee*Ee;if(P<=2)return new me(De,Ee);Ze=Math.sqrt(P/2)}else{let Q=!1;Ke>Number.EPSILON?st>Number.EPSILON&&(Q=!0):Ke<-Number.EPSILON?st<-Number.EPSILON&&(Q=!0):Math.sign(Le)===Math.sign(ut)&&(Q=!0),Q?(De=-Le,Ee=Ke,Ze=Math.sqrt(V)):(De=Ke,Ee=Le,Ze=Math.sqrt(V/2))}return new me(De/Ze,Ee/Ze)}let ee=[];for(let le=0,Te=U.length,ge=Te-1,De=le+1;le<Te;le++,ge++,De++)ge===Te&&(ge=0),De===Te&&(De=0),ee[le]=z(U[le],U[ge],U[De]);let X=[],j,ce=ee.concat();for(let le=0,Te=D;le<Te;le++){let ge=C[le];j=[];for(let De=0,Ee=ge.length,Ze=Ee-1,Ke=De+1;De<Ee;De++,Ze++,Ke++)Ze===Ee&&(Ze=0),Ke===Ee&&(Ke=0),j[De]=z(ge[De],ge[Ze],ge[Ke]);X.push(j),ce=ce.concat(j)}let Re;if(f===0)Re=Ta.triangulateShape(U,C);else{let le=[],Te=[];for(let ge=0;ge<f;ge++){let De=ge/f,Ee=g*Math.cos(De*Math.PI/2),Ze=v*Math.sin(De*Math.PI/2)+_;for(let Ke=0,Le=U.length;Ke<Le;Ke++){let st=F(U[Ke],ee[Ke],Ze);fe(st.x,st.y,-Ee),De===0&&le.push(st)}for(let Ke=0,Le=D;Ke<Le;Ke++){let st=C[Ke];j=X[Ke];let ut=[];for(let V=0,W=st.length;V<W;V++){let Q=F(st[V],j[V],Ze);fe(Q.x,Q.y,-Ee),De===0&&ut.push(Q)}De===0&&Te.push(ut)}}Re=Ta.triangulateShape(le,Te)}let ie=Re.length,de=v+_;for(let le=0;le<G;le++){let Te=d?F(A[le],ce[le],de):A[le];M?(p.copy(b.normals[0]).multiplyScalar(Te.x),E.copy(b.binormals[0]).multiplyScalar(Te.y),x.copy(T[0]).add(p).add(E),fe(x.x,x.y,x.z)):fe(Te.x,Te.y,0)}for(let le=1;le<=u;le++)for(let Te=0;Te<G;Te++){let ge=d?F(A[Te],ce[Te],de):A[Te];M?(p.copy(b.normals[le]).multiplyScalar(ge.x),E.copy(b.binormals[le]).multiplyScalar(ge.y),x.copy(T[le]).add(p).add(E),fe(x.x,x.y,x.z)):fe(ge.x,ge.y,c/u*le)}for(let le=f-1;le>=0;le--){let Te=le/f,ge=g*Math.cos(Te*Math.PI/2),De=v*Math.sin(Te*Math.PI/2)+_;for(let Ee=0,Ze=U.length;Ee<Ze;Ee++){let Ke=F(U[Ee],ee[Ee],De);fe(Ke.x,Ke.y,c+ge)}for(let Ee=0,Ze=C.length;Ee<Ze;Ee++){let Ke=C[Ee];j=X[Ee];for(let Le=0,st=Ke.length;Le<st;Le++){let ut=F(Ke[Le],j[Le],De);M?fe(ut.x,ut.y+T[u-1].y,T[u-1].x+ge):fe(ut.x,ut.y,c+ge)}}}Ie(),Je();function Ie(){let le=a.length/3;if(d){let Te=0,ge=G*Te;for(let De=0;De<ie;De++){let Ee=Re[De];ke(Ee[2]+ge,Ee[1]+ge,Ee[0]+ge)}Te=u+f*2,ge=G*Te;for(let De=0;De<ie;De++){let Ee=Re[De];ke(Ee[0]+ge,Ee[1]+ge,Ee[2]+ge)}}else{for(let Te=0;Te<ie;Te++){let ge=Re[Te];ke(ge[2],ge[1],ge[0])}for(let Te=0;Te<ie;Te++){let ge=Re[Te];ke(ge[0]+G*u,ge[1]+G*u,ge[2]+G*u)}}r.addGroup(le,a.length/3-le,0)}function Je(){let le=a.length/3,Te=0;We(U,Te),Te+=U.length;for(let ge=0,De=C.length;ge<De;ge++){let Ee=C[ge];We(Ee,Te),Te+=Ee.length}r.addGroup(le,a.length/3-le,1)}function We(le,Te){let ge=le.length;for(;--ge>=0;){let De=ge,Ee=ge-1;Ee<0&&(Ee=le.length-1);for(let Ze=0,Ke=u+f*2;Ze<Ke;Ze++){let Le=G*Ze,st=G*(Ze+1),ut=Te+De+Le,V=Te+Ee+Le,W=Te+Ee+st,Q=Te+De+st;Xe(ut,V,W,Q)}}}function fe(le,Te,ge){l.push(le),l.push(Te),l.push(ge)}function ke(le,Te,ge){Me(le),Me(Te),Me(ge);let De=a.length/3,Ee=y.generateTopUV(r,a,De-3,De-2,De-1);tt(Ee[0]),tt(Ee[1]),tt(Ee[2])}function Xe(le,Te,ge,De){Me(le),Me(Te),Me(De),Me(Te),Me(ge),Me(De);let Ee=a.length/3,Ze=y.generateSideWallUV(r,a,Ee-6,Ee-3,Ee-2,Ee-1);tt(Ze[0]),tt(Ze[1]),tt(Ze[3]),tt(Ze[1]),tt(Ze[2]),tt(Ze[3])}function Me(le){a.push(l[le*3+0]),a.push(l[le*3+1]),a.push(l[le*3+2])}function tt(le){n.push(le.x),n.push(le.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return sg(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new En[a.type]().fromJSON(a)),new g0(r,t.options)}},Ru={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],u=t[a*3+1];return[new me(n,s),new me(o,l),new me(h,u)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],u=t[r*3+1],c=t[r*3+2],d=t[a*3],g=t[a*3+1],v=t[a*3+2],_=t[n*3],f=t[n*3+1],m=t[n*3+2];return Math.abs(o-u)<Math.abs(s-h)?[new me(s,1-l),new me(h,1-c),new me(d,1-v),new me(_,1-m)]:[new me(o,1-l),new me(u,1-c),new me(g,1-v),new me(f,1-m)]}},An=class v0 extends yu{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new v0(t.radius,t.detail)}},uh=class _0 extends It{constructor(t=[new me(0,-.5),new me(.5,0),new me(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=pt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],u=1/i,c=new O,d=new me,g=new O,v=new O,_=new O,f=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:f=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,g.x=m*1,g.y=-f,g.z=m*0,_.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:f=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,g.x=m*1,g.y=-f,g.z=m*0,v.copy(g),g.x+=_.x,g.y+=_.y,g.z+=_.z,g.normalize(),l.push(g.x,g.y,g.z),_.copy(v)}for(let y=0;y<=i;y++){let T=r+y*u*a,M=Math.sin(T),b=Math.cos(T);for(let E=0;E<=t.length-1;E++){c.x=t[E].x*M,c.y=t[E].y,c.z=t[E].x*b,s.push(c.x,c.y,c.z),d.x=y/i,d.y=E/(t.length-1),o.push(d.x,d.y);let p=l[3*E+0]*M,x=l[3*E+1],R=l[3*E+0]*b;h.push(p,x,R)}}for(let y=0;y<i;y++)for(let T=0;T<t.length-1;T++){let M=T+y*t.length,b=M,E=M+t.length,p=M+t.length+1,x=M+1;n.push(b,E,x),n.push(p,x,E)}this.setIndex(n),this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _0(t.points,t.segments,t.phiStart,t.phiLength)}},ei=class x0 extends It{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,u=l+1,c=t/o,d=i/l,g=[],v=[],_=[],f=[];for(let m=0;m<u;m++){let y=m*d-s;for(let T=0;T<h;T++){let M=T*c-n;v.push(M,-y,0),_.push(0,0,1),f.push(T/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let T=y+h*m,M=y+h*(m+1),b=y+1+h*(m+1),E=y+1+h*m;g.push(T,M,E),g.push(M,b,E)}this.setIndex(g),this.setAttribute("position",new lt(v,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new x0(t.width,t.height,t.widthSegments,t.heightSegments)}},ti=class M0 extends It{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,u=[],c=new O,d=new O,g=[],v=[],_=[],f=[];for(let m=0;m<=r;m++){let y=[],T=m/r,M=s+T*o,b=t*Math.cos(M),E=Math.sqrt(t*t-b*b),p=0;m===0&&s===0?p=.5/i:m===r&&l===Math.PI&&(p=-.5/i);for(let x=0;x<=i;x++){let R=x/i,A=a+R*n;c.x=-E*Math.cos(A),c.y=b,c.z=E*Math.sin(A),v.push(c.x,c.y,c.z),d.copy(c).normalize(),_.push(d.x,d.y,d.z),f.push(R+p,1-T),y.push(h++)}u.push(y)}for(let m=0;m<r;m++)for(let y=0;y<i;y++){let T=u[m][y+1],M=u[m][y],b=u[m+1][y],E=u[m+1][y+1];(m!==0||s>0)&&g.push(T,M,E),(m!==r-1||l<Math.PI)&&g.push(M,b,E)}this.setIndex(g),this.setAttribute("position",new lt(v,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new M0(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Rn=class y0 extends It{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],c=[],d=new O,g=new O,v=new O;for(let _=0;_<=r;_++){let f=s+_/r*o;for(let m=0;m<=a;m++){let y=m/a*n;g.x=(t+i*Math.cos(f))*Math.cos(y),g.y=(t+i*Math.cos(f))*Math.sin(y),g.z=i*Math.sin(f),h.push(g.x,g.y,g.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),v.subVectors(g,d).normalize(),u.push(v.x,v.y,v.z),c.push(m/a),c.push(_/r)}}for(let _=1;_<=r;_++)for(let f=1;f<=a;f++){let m=(a+1)*_+f-1,y=(a+1)*(_-1)+f-1,T=(a+1)*(_-1)+f,M=(a+1)*_+f;l.push(m,y,M),l.push(y,T,M)}this.setIndex(l),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new y0(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},go=class S0 extends It{constructor(t=new lh(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new O,l=new O,h=new me,u=new O,c=[],d=[],g=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(g,2));function _(){for(let T=0;T<i;T++)f(T);f(n===!1?i:0),y(),m()}function f(T){u=t.getPointAt(T/i,u);let M=s.normals[T],b=s.binormals[T];for(let E=0;E<=a;E++){let p=E/a*Math.PI*2,x=Math.sin(p),R=-Math.cos(p);l.x=R*M.x+x*b.x,l.y=R*M.y+x*b.y,l.z=R*M.z+x*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+r*l.x,o.y=u.y+r*l.y,o.z=u.z+r*l.z,c.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=i;T++)for(let M=1;M<=a;M++){let b=(a+1)*(T-1)+(M-1),E=(a+1)*T+(M-1),p=(a+1)*T+M,x=(a+1)*(T-1)+M;v.push(b,E,x),v.push(E,p,x)}}function y(){for(let T=0;T<=i;T++)for(let M=0;M<=a;M++)h.x=T/i,h.y=M/a,g.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new S0(new En[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ea={clone:oa,merge:ni},Cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Yr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cu,this.fragmentShader=Pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oa(e.uniforms),this.uniformsGroups=og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new je().setHex(r.value);break;case"v2":this.uniforms[i].value=new me().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new At().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Tt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lu=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nu=class extends Yr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},er=class extends Nu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Iu=class extends Yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Du=class extends Yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},wa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uu=class extends wa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case gl:a=e,s=2*t-i;break;case vl:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case gl:n=e,o=2*i-t;break;case vl:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,u=this._offsetNext,c=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),v=g*g,_=v*g,f=-c*_+2*c*v-c*g,m=(1+c)*_+(-1.5-2*c)*v+(-.5+c)*g+1,y=(-1-d)*_+(1.5+d)*v+.5*g,T=d*_-d*v;for(let M=0;M!==s;++M)a[M]=f*n[h+M]+m*n[l+M]+y*n[o+M]+T*n[u+M];return a}},Ou=class extends wa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),u=1-h;for(let c=0;c!==s;++c)a[c]=n[l+c]*u+n[o+c]*h;return a}},Fu=class extends wa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bu=class extends wa{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-t)/(r-t),v=1-g;for(let _=0;_!==s;++_)a[_]=n[l+_]*v+n[o+_]*g;return a}let c=s*2,d=e-1;for(let g=0;g!==s;++g){let v=n[l+g],_=n[o+g],f=d*c+g*2,m=u[f],y=u[f+1],T=e*c+g*2,M=h[T],b=h[T+1],E=hg(i,t,m,M,r);a[g]=cc(E,v,y,b,_)}return a}},Di=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Hn(e.settings)&&(i.settings={inTangents:la(e.settings.inTangents,Array),outTangents:la(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Za:t=this.InterpolantFactoryMethodDiscrete;break;case Bs:t=this.InterpolantFactoryMethodLinear;break;case zs:t=this.InterpolantFactoryMethodSmooth;break;case fl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return rt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return Bs;case this.InterpolantFactoryMethodSmooth:return zs;case this.InterpolantFactoryMethodBezier:return fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Hn(this.settings)&&(uc(this.settings.inTangents,e),uc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Hn(this.settings)&&(dc(this.settings.inTangents,e),dc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){at("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){at("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&R0(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===zs,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let u=s*i,c=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[c+g]||v!==t[d+g]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let u=s*i,c=n*i;for(let d=0;d!==i;++d)t[c+d]=t[u+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Hn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}},Di.prototype.ValueTypeName="",Di.prototype.TimeBufferType=Float32Array,Di.prototype.ValueBufferType=Float32Array,Di.prototype.DefaultInterpolation=Bs,Aa=class extends Di{constructor(e,t,i){super(e,t,i)}},Aa.prototype.ValueTypeName="bool",Aa.prototype.ValueBufferType=Array,Aa.prototype.DefaultInterpolation=Za,Aa.prototype.InterpolantFactoryMethodLinear=void 0,Aa.prototype.InterpolantFactoryMethodSmooth=void 0,zu=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}},zu.prototype.ValueTypeName="color",Vu=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}},Vu.prototype.ValueTypeName="number",ku=class extends wa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)xr.slerpFlat(a,0,n,l-s,n,l,o);return a}},dh=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ku(this.times,this.values,this.getValueSize(),e)}},dh.prototype.ValueTypeName="quaternion",dh.prototype.InterpolantFactoryMethodSmooth=void 0,Ra=class extends Di{constructor(e,t,i){super(e,t,i)}},Ra.prototype.ValueTypeName="string",Ra.prototype.ValueBufferType=Array,Ra.prototype.DefaultInterpolation=Za,Ra.prototype.InterpolantFactoryMethodLinear=void 0,Ra.prototype.InterpolantFactoryMethodSmooth=void 0,qu=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}},qu.prototype.ValueTypeName="vector",Gu=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,c=l.length;u<c;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hu=new Gu,Wu=class{constructor(e){this.manager=e!==void 0?e:Hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}},Wu.DEFAULT_MATERIAL_NAME="__DEFAULT",vo=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_o=new Tt,ph=new O,fh=new O,xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(ph),fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(_o,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===ma||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(_o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cn=new O,Pn=new xr,Ui=new O,mh=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cn,Pn,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cn,Pn,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Cn,Pn,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cn,Pn,Ui.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ur=new O,gh=new me,vh=new me,pi=class extends mh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,gh,vh),t.subVectors(vh,gh)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xu=class extends xo{constructor(){super(new pi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Qa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ju=class extends vo{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new Xu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Yu=class extends xo{constructor(){super(new pi(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends vo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mo=class extends mh{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ju=class extends xo{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_h=class extends vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Ju}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yo=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},$r=-90,Qr=1,So=class extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pi($r,Qr,e,t);r.layers=this.layers,this.add(r);let a=new pi($r,Qr,e,t);a.layers=this.layers,this.add(a);let n=new pi($r,Qr,e,t);n.layers=this.layers,this.add(n);let s=new pi($r,Qr,e,t);s.layers=this.layers,this.add(s);let o=new pi($r,Qr,e,t);o.layers=this.layers,this.add(o);let l=new pi($r,Qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,u=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,c,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ku=class extends pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Zu=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=cg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}},bo="\\[\\]\\.:\\/",$u=new RegExp("["+bo+"]","g"),To="[^"+bo+"]",Qu="[^"+bo.replace("\\.","")+"]",ed=/((?:WC+[\/:])*)/.source.replace("WC",To),td=/(WCOD+)?/.source.replace("WCOD",Qu),id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",To),rd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",To),ad=new RegExp("^"+ed+td+id+rd+"$"),nd=["material","materials","bones","map"],Ln=["__proto__","constructor","prototype"],sd=class{constructor(e,t,i){let r=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class Oa{constructor(t,i,r){this.path=i,this.parsedPath=r||Oa.parseTrackName(i),this.node=Oa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Oa.Composite(t,i,r):new Oa(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($u,"")}static parseTrackName(t){let i=ad.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);nd.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Oa.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ln.includes(r)||Ln.includes(i.objectIndex)||Ln.includes(a)||Ln.includes(n)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;at("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}},Ut.Composite=sd,Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray],Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],dg=new Float32Array(1),pg=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},xh=new me,od=class{constructor(e=new me(1/0,1/0),t=new me(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ld=class{constructor(){this.type="ShapePath",this.color=new je,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new wn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(o,l){let h=!1,u=l.length;for(let c=0,d=u-1;c<u;d=c++){let g=l[c],v=l[d];g.y>o.y!=v.y>o.y&&o.x<(v.x-g.x)*(o.y-g.y)/(v.y-g.y)+g.x&&(h=!h)}return h}function t(o,l){let h=l.getCenter(new me);if(e(h,o))return h;let u=h.y,c=[],d=o.length;for(let g=0;g<d;g++){let v=o[g],_=o[(g+1)%d];if(v.y>u!=_.y>u){let f=v.x+(u-v.y)*(_.x-v.x)/(_.y-v.y);c.push(f)}}return c.length>1&&(c.sort((g,v)=>g-v),h.x=(c[0]+c[1])/2),h}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(rt('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let r=i==="nonzero"?o=>o!==0:o=>(o&1)!==0,a=[];for(let o of this.subPaths){let l=o.getPoints();if(l.length<3)continue;let h=Ta.area(l);if(h===0)continue;let u=new od;for(let c=0;c<l.length;c++)u.expandByPoint(l[c]);a.push({subPath:o,points:l,boundingBox:u,interiorPoint:t(l,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}a.sort((o,l)=>l.absArea-o.absArea);for(let o=0;o<a.length;o++){let l=a[o],h=0;for(let u=o-1;u>=0;u--){let c=a[u];if(c.boundingBox.containsBox(l.boundingBox)&&e(l.interiorPoint,c.points)){l.container=c.exclude?c.container:c,h=c.winding,l.winding+=h;break}}r(l.winding)===r(h)&&(l.exclude=!0)}for(let o of a)o.exclude||(o.role=o.container===null||o.container.role==="hole"?"outer":"hole");let n=[],s=new Map;for(let o of a){if(o.exclude||o.role!=="outer")continue;let l=new ch;l.curves=o.subPath.curves,n.push(l),s.set(o,l)}for(let o of a){if(o.exclude||o.role!=="hole")continue;let l=s.get(o.container);if(!l)continue;let h=new wn;h.curves=o.subPath.curves,l.holes.push(h)}return n}},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function cd(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function fg(e){let t=new WeakMap;function i(l,h){let u=l.array,c=l.usage,d=u.byteLength,g=e.createBuffer();e.bindBuffer(h,g),e.bufferData(h,u,c),l.onUploadCallback();let v;if(u instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=e.HALF_FLOAT;else if(u instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=e.SHORT;else if(u instanceof Uint32Array)v=e.UNSIGNED_INT;else if(u instanceof Int32Array)v=e.INT;else if(u instanceof Int8Array)v=e.BYTE;else if(u instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){let c=h.array,d=h.updateRanges;if(e.bindBuffer(u,l),d.length===0)e.bufferSubData(u,0,c);else{d.sort(a);let g=0;for(let v=1;v<d.length;v++){let _=d[g],f=d[v];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++g,d[g]=f)}d.length=g+1;for(let v=0,_=d.length;v<_;v++){let f=d[v];e.bufferSubData(u,f.start*c.BYTES_PER_ELEMENT,c,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=t.get(l);(!c||c.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:n,remove:s,update:o}}function Eo(e,t,i){return new Ro(e,{minFilter:Dr,generateMipmaps:t,type:Yt,colorSpace:fa,depthBuffer:i})}function Ca(e,t,i){return new Ct({name:e,uniforms:t,vertexShader:ct.cube_vert,fragmentShader:i,side:$t,blending:mr,depthTest:!1,depthWrite:!1})}function ud(e){return Ca(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dd(e){return Ca(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function mg(){return Ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function gg(e,t,i,r,a,n){let s=new je(0),o=a===!0?0:1,l,h,u=null,c=0,d=null,g=new WeakMap,v=null;function _(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let p=E.mapping;(p===or||p===gr||p===Ga||p===Ha)&&b.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=f(b):E=t.get(E)}return E}function f(b){let E=b.background,p=g.get(b);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(b,p));let x=b.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==x){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new nm(e)),p.renderTarget=v.fromTexture(E,x,p.renderTarget),p.texture!==E&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),E.addEventListener("dispose",p.onTextureDispose),p.texture=E),p.version=E.pmremVersion,p.blurriness=x}return p.renderTarget.texture}function m(b){let E=!1,p=_(b);p===null?T(s,o):p&&p.isColor&&(T(p,1),E=!0);let x=e.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,n):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(b,E){let p=_(E);p&&p.isCubeTexture?(h===void 0&&(h=new Dt(new _i(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:oa(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(bh),h.material.toneMapped=gt.getTransfer(p.colorSpace)!==bt,(u!==p||c!==p.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,u=p,c=p.version,d=e.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Dt(new ei(2,2),new Ct({name:"BackgroundMaterial",uniforms:oa(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=gt.getTransfer(p.colorSpace)!==bt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||c!==p.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,u=p,c=p.version,d=e.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function T(b,E){b.getRGB(In,hc(e)),i.buffers.color.setClear(In.r,In.g,In.b,E,n)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return s},setClearColor:function(b,E=1){s.set(b),o=E,T(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,T(s,o)},render:m,addToRenderList:y,dispose:M}}function vg(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(C,I,D,U,F){let G=!1,z=c(C,U,D,I);n!==z&&(n=z,h(n.object)),G=g(C,U,D,F),G&&v(C,U,D,F),F!==null&&t.update(F,e.ELEMENT_ARRAY_BUFFER),(G||s)&&(s=!1,M(C,I,D,U),F!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return e.createVertexArray()}function h(C){return e.bindVertexArray(C)}function u(C){return e.deleteVertexArray(C)}function c(C,I,D,U){let F=U.wireframe===!0,G=r[I.id];G===void 0&&(G={},r[I.id]=G);let z=C.isInstancedMesh===!0?C.id:0,ee=G[z];ee===void 0&&(ee={},G[z]=ee);let X=ee[D.id];X===void 0&&(X={},ee[D.id]=X);let j=X[F];return j===void 0&&(j=d(l()),X[F]=j),j}function d(C){let I=[],D=[],U=[];for(let F=0;F<i;F++)I[F]=0,D[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:U,object:C,attributes:{},index:null}}function g(C,I,D,U){let F=n.attributes,G=I.attributes,z=0,ee=D.getAttributes();for(let X in ee)if(ee[X].location>=0){let j=F[X],ce=G[X];if(ce===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor)),j===void 0||j.attribute!==ce||ce&&j.data!==ce.data)return!0;z++}return n.attributesNum!==z||n.index!==U}function v(C,I,D,U){let F={},G=I.attributes,z=0,ee=D.getAttributes();for(let X in ee)if(ee[X].location>=0){let j=G[X];j===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));let ce={};ce.attribute=j,j&&j.data&&(ce.data=j.data),F[X]=ce,z++}n.attributes=F,n.attributesNum=z,n.index=U}function _(){let C=n.newAttributes;for(let I=0,D=C.length;I<D;I++)C[I]=0}function f(C){m(C,0)}function m(C,I){let D=n.newAttributes,U=n.enabledAttributes,F=n.attributeDivisors;D[C]=1,U[C]===0&&(e.enableVertexAttribArray(C),U[C]=1),F[C]!==I&&(e.vertexAttribDivisor(C,I),F[C]=I)}function y(){let C=n.newAttributes,I=n.enabledAttributes;for(let D=0,U=I.length;D<U;D++)I[D]!==C[D]&&(e.disableVertexAttribArray(D),I[D]=0)}function T(C,I,D,U,F,G,z){z===!0?e.vertexAttribIPointer(C,I,D,F,G):e.vertexAttribPointer(C,I,D,U,F,G)}function M(C,I,D,U){_();let F=U.attributes,G=D.getAttributes(),z=I.defaultAttributeValues;for(let ee in G){let X=G[ee];if(X.location>=0){let j=F[ee];if(j===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let ce=j.normalized,Re=j.itemSize,ie=t.get(j);if(ie===void 0)continue;let de=ie.buffer,Ie=ie.type,Je=ie.bytesPerElement,We=Ie===e.INT||Ie===e.UNSIGNED_INT||j.gpuType===ts;if(j.isInterleavedBufferAttribute){let fe=j.data,ke=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Xe=j.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Me=0;Me<X.locationSize;Me++)m(X.location+Me,fe.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Me=0;Me<X.locationSize;Me++)f(X.location+Me);e.bindBuffer(e.ARRAY_BUFFER,de);for(let Me=0;Me<X.locationSize;Me++)T(X.location+Me,Re/X.locationSize,Ie,ce,ke*Je,(Xe+Re/X.locationSize*Me)*Je,We)}else{if(j.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)m(X.location+fe,j.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let fe=0;fe<X.locationSize;fe++)f(X.location+fe);e.bindBuffer(e.ARRAY_BUFFER,de);for(let fe=0;fe<X.locationSize;fe++)T(X.location+fe,Re/X.locationSize,Ie,ce,Re*Je,Re/X.locationSize*fe*Je,We)}}else if(z!==void 0){let ce=z[ee];if(ce!==void 0)switch(ce.length){case 2:e.vertexAttrib2fv(X.location,ce);break;case 3:e.vertexAttrib3fv(X.location,ce);break;case 4:e.vertexAttrib4fv(X.location,ce);break;default:e.vertexAttrib1fv(X.location,ce)}}}}y()}function b(){R();for(let C in r){let I=r[C];for(let D in I){let U=I[D];for(let F in U){let G=U[F];for(let z in G)u(G[z].object),delete G[z];delete U[F]}}delete r[C]}}function E(C){if(r[C.id]===void 0)return;let I=r[C.id];for(let D in I){let U=I[D];for(let F in U){let G=U[F];for(let z in G)u(G[z].object),delete G[z];delete U[F]}}delete r[C.id]}function p(C){for(let I in r){let D=r[I];for(let U in D){let F=D[U];if(F[C.id]===void 0)continue;let G=F[C.id];for(let z in G)u(G[z].object),delete G[z];delete F[C.id]}}}function x(C){for(let I in r){let D=r[I],U=C.isInstancedMesh===!0?C.id:0,F=D[U];if(F!==void 0){for(let G in F){let z=F[G];for(let ee in z)u(z[ee].object),delete z[ee];delete F[G]}delete D[U],Object.keys(D).length===0&&delete r[I]}}}function R(){A(),s=!0,n!==a&&(n=a,h(n.object))}function A(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:f,disableUnusedAttributes:y}}function _g(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function s(l,h,u){u!==0&&(e.drawArraysInstanced(r,l,h,u),i.update(h,r,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,u);let c=0;for(let d=0;d<u;d++)c+=h[d];i.update(c,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function xg(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(p){return!(p!==Pi&&r.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let x=p===Yt&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==hi&&p!==mi&&!x&&r.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",u=l(h);u!==h&&(rt("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let c=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&c===!1;i.reversedDepthBuffer===!0&&c===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&c===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:g,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:b,samples:E}}function Mg(e){let t=this,i=null,r=0,a=!1,n=!1,s=new $i,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let g=c.length!==0||d||r!==0||a;return a=d,r=c.length,g},this.beginShadows=function(){n=!0,u(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(c,d){i=u(c,d,0)},this.setState=function(c,d,g){let v=c.clippingPlanes,_=c.clipIntersection,f=c.clipShadows,m=e.get(c);if(!a||v===null||v.length===0||n&&!f)n?u(null):h();else{let y=n?0:r,T=y*4,M=m.clippingState||null;l.value=M,M=u(v,d,T,g);for(let b=0;b!==T;++b)M[b]=i[b];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(c,d,g,v){let _=c!==null?c.length:0,f=null;if(_!==0){if(f=l.value,v!==!0||f===null){let m=g+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let T=0,M=g;T!==_;++T,M+=4)s.copy(c[T]).applyMatrix4(y,o),s.normal.toArray(f,M),f[M+3]=s.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function yg(){return Ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eh}u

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
	`)}function Sg(){return Ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wh}},`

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
	`)}function bg(){return Ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lm}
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
	`)}function Tg(e){let t=new WeakMap,i=new WeakMap,r=null;function a(d,g=!1){return d==null?null:g?s(d):n(d)}function n(d){if(d&&d.isTexture){let g=d.mapping;if(g===Ga||g===Ha)if(t.has(d)){let v=t.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let _=new Ro(v.height);return _.fromEquirectangularTexture(e,d),t.set(d,_),d.addEventListener("dispose",h),o(_.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,v=g===Ga||g===Ha,_=g===or||g===gr;if(v||_){let f=i.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return r===null&&(r=new Co(e)),f=v?r.fromEquirectangular(d,f):r.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,i.set(d,f),f.texture;if(f!==void 0)return f.texture;{let y=d.image;return v&&y&&y.height>0||_&&y&&l(y)?(r===null&&(r=new Co(e)),f=v?r.fromEquirectangular(d):r.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,i.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,g){return g===Ga?d.mapping=or:g===Ha&&(d.mapping=gr),d}function l(d){let g=0,v=6;for(let _=0;_<v;_++)d[_]!==void 0&&g++;return g===v}function h(d){let g=d.target;g.removeEventListener("dispose",h);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function u(d){let g=d.target;g.removeEventListener("dispose",u);let v=i.get(g);v!==void 0&&(i.delete(g),v.dispose())}function c(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:c}}function Eg(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Ai("WebGLRenderer: "+r+" extension not supported."),a}}}function wg(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(v=>delete a[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let f in v.attributes)t.remove(v.attributes[f]);v.removeEventListener("dispose",o),delete a[v.id],s.unregister(v);let _=n.get(v);_&&(t.remove(_),n.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(v,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),s.register(_,_.id,_),i.memory.geometries++),_}function u(v){let _=v.attributes;for(let f in _)t.update(_[f],e.ARRAY_BUFFER)}function c(v){let _=v.index,f=v.attributes.position,m=0;if(f===void 0)return;let y=_!==null?_.count:f.count-1,T=f.count>=65535?Vl:zl,M=new T(Math.ceil(y/3)*6,1),b=M.array;if(_!==null){let p=_.array;m=_.version;for(let x=0,R=0;x<y;x+=3){let A=p[x+0],C=p[x+1],I=p[x+2];b[R++]=A,b[R++]=C,b[R++]=C,b[R++]=I,b[R++]=I,b[R++]=A}}else{m=f.version;for(let p=0,x=0;p<y;p+=3){let R=p+0,A=p+1,C=p+2;b[x++]=R,b[x++]=A,b[x++]=A,b[x++]=C,b[x++]=C,b[x++]=R}}M.version=m;let E=n.get(v);E&&t.remove(E),n.set(v,M)}function d(v){let _=n.get(v);if(_){let f=v.index;f!==null&&_.version<f.version&&c(v)}else c(v);return n.get(v)}function g(){for(let v in a){let _=a[v].deref();_!==void 0&&l(_)}}return{get:h,update:u,getWireframeAttribute:d,dispose:g}}function Ag(e,t,i){let r;function a(c){r=c}let n,s;function o(c){n=c.type,s=c.bytesPerElement}function l(c,d){e.drawElements(r,d,n,c*s),i.update(d,r,1)}function h(c,d,g){g!==0&&(e.drawElementsInstanced(r,d,n,c*s,g),i.update(d,r,g))}function u(c,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,n,c,0,g);let v=0;for(let _=0;_<g;_++)v+=d[_];i.update(v,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function Rg(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:at("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Cg(e,t,i){let r=new WeakMap,a=new At;function n(s,o,l){let h=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0,d=r.get(o);if(d===void 0||d.count!==c){let g=function(){x.dispose(),r.delete(o),o.removeEventListener("dispose",g)};d!==void 0&&d.texture.dispose();let v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],M=0;v===!0&&(M=1),_===!0&&(M=2),f===!0&&(M=3);let b=o.attributes.position.count*M,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let p=new Float32Array(b*E*4*c),x=new wl(p,b,E,c);x.type=mi,x.needsUpdate=!0;let R=M*4;for(let A=0;A<c;A++){let C=m[A],I=y[A],D=T[A],U=b*E*4*A;for(let F=0;F<C.count;F++){let G=F*R;v===!0&&(a.fromBufferAttribute(C,F),p[U+G+0]=a.x,p[U+G+1]=a.y,p[U+G+2]=a.z,p[U+G+3]=0),_===!0&&(a.fromBufferAttribute(I,F),p[U+G+4]=a.x,p[U+G+5]=a.y,p[U+G+6]=a.z,p[U+G+7]=0),f===!0&&(a.fromBufferAttribute(D,F),p[U+G+8]=a.x,p[U+G+9]=a.y,p[U+G+10]=a.z,p[U+G+11]=D.itemSize===4?a.w:1)}}d={count:c,texture:x,size:new me(b,E)},r.set(o,d),o.addEventListener("dispose",g)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let g=0;for(let _=0;_<h.length;_++)g+=h[_];let v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function Pg(e,t,i,r,a){let n=new WeakMap;function s(h){let u=a.render.frame,c=h.geometry,d=t.get(h,c);if(n.get(d)!==u&&(t.update(d),n.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==u&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,u))),h.isSkinnedMesh){let g=h.skeleton;n.get(g)!==u&&(g.update(),n.set(g,u))}return d}function o(){n=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),r.releaseStatesOfObject(u),i.remove(u.instanceMatrix),u.instanceColor!==null&&i.remove(u.instanceColor)}return{update:s,dispose:o}}function Lg(e,t,i,r,a,n){let s=new Kt(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new It;u.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new lt([0,2,0,0,2,0],2));let c=new Lu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Dt(u,c),g=new Mo(-1,1,1,-1,0,1),v=null,_=null,f=!1,m,y=null,T=[],M=!1,b=performance.now();this.setSize=function(E,p){s.setSize(E,p),o!==null&&o.setSize(E,p),l!==null&&l.setSize(E,p);for(let x=0;x<T.length;x++){let R=T[x];R.setSize&&R.setSize(E,p)}},this.setEffects=function(E){T=E,M=T.length>0&&T[0].isRenderPass===!0;let p=s.width,x=s.height;T.length>0&&o===null&&(o=new Kt(p,x,{type:Yt,depthBuffer:!1,stencilBuffer:!1}),l=new Kt(p,x,{type:Yt,depthBuffer:!1,stencilBuffer:!1}));let R=a===!0&&T.some(A=>A.needsDepthTexture===!0);R!==(s.depthTexture!==null)&&(R===!0&&h===null&&(h=new Zr(p,x),n===!0&&(h.format=Xi,h.type=Ur)),s.dispose(),s.depthTexture=R?h:null,s.resolveDepthBuffer=R,s.storeMultisampledDepthBuffer=R);for(let A=0;A<T.length;A++){let C=T[A];C.setSize&&C.setSize(p,x),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(E,p){if(f||E.toneMapping===Ri&&T.length===0)return!1;if(y=p,p!==null){let x=p.width,R=p.height;(s.width!==x||s.height!==R)&&this.setSize(x,R)}return M===!1&&E.setRenderTarget(s),m=E.toneMapping,E.toneMapping=Ri,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=m,f=!0;let p=performance.now(),x=(p-b)/1e3;b=p;let R=s,A=o;for(let C=0;C<T.length;C++){let I=T[C];I.enabled!==!1&&(I.render(E,A,R,x),I.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(v!==E.outputColorSpace||_!==E.toneMapping){v=E.outputColorSpace,_=E.toneMapping,c.defines={},gt.getTransfer(v)===bt&&(c.defines.SRGB_TRANSFER="");let C=dm[_];C&&(c.defines[C]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(y),E.render(d,g),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),c.dispose()}}function Pa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Ih[a];if(n===void 0&&(n=new Float32Array(a),Ih[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Gt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ht(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function wo(e,t){let i=Dh[t];i===void 0&&(i=new Int32Array(t),Dh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Ng(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Ig(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Gt(i,t))return;e.uniform2fv(this.addr,t),Ht(i,t)}}function Dg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Gt(i,t))return;e.uniform3fv(this.addr,t),Ht(i,t)}}function Ug(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Gt(i,t))return;e.uniform4fv(this.addr,t),Ht(i,t)}}function Og(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Gt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ht(i,t)}else{if(Gt(i,r))return;Fh.set(r),e.uniformMatrix2fv(this.addr,!1,Fh),Ht(i,r)}}function Fg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Gt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ht(i,t)}else{if(Gt(i,r))return;Oh.set(r),e.uniformMatrix3fv(this.addr,!1,Oh),Ht(i,r)}}function Bg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Gt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ht(i,t)}else{if(Gt(i,r))return;Uh.set(r),e.uniformMatrix4fv(this.addr,!1,Uh),Ht(i,r)}}function zg(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Vg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Gt(i,t))return;e.uniform2iv(this.addr,t),Ht(i,t)}}function kg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Gt(i,t))return;e.uniform3iv(this.addr,t),Ht(i,t)}}function qg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Gt(i,t))return;e.uniform4iv(this.addr,t),Ht(i,t)}}function Gg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Hg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Gt(i,t))return;e.uniform2uiv(this.addr,t),Ht(i,t)}}function Wg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Gt(i,t))return;e.uniform3uiv(this.addr,t),Ht(i,t)}}function Xg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Gt(i,t))return;e.uniform4uiv(this.addr,t),Ht(i,t)}}function Ao(e){return e.version===0&&(e.compareFunction=Ml,e.needsUpdate=!0),e}function jg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=Ao(Rh):n=Ah,i.setTexture2D(t||n,a)}function Yg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Lh,a)}function Jg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Ao(Ch):n=Nh,i.setTextureCube(t||n,a)}function Kg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Ph,a)}function Zg(e){switch(e){case 5126:return Ng;case 35664:return Ig;case 35665:return Dg;case 35666:return Ug;case 35674:return Og;case 35675:return Fg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Vg;case 35668:case 35672:return kg;case 35669:case 35673:return qg;case 5125:return Gg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}function $g(e,t){e.uniform1fv(this.addr,t)}function Qg(e,t){let i=Pa(t,this.size,2);e.uniform2fv(this.addr,i)}function e1(e,t){let i=Pa(t,this.size,3);e.uniform3fv(this.addr,i)}function t1(e,t){let i=Pa(t,this.size,4);e.uniform4fv(this.addr,i)}function i1(e,t){let i=Pa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function r1(e,t){let i=Pa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function a1(e,t){let i=Pa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function n1(e,t){e.uniform1iv(this.addr,t)}function s1(e,t){e.uniform2iv(this.addr,t)}function o1(e,t){e.uniform3iv(this.addr,t)}function l1(e,t){e.uniform4iv(this.addr,t)}function h1(e,t){e.uniform1uiv(this.addr,t)}function c1(e,t){e.uniform2uiv(this.addr,t)}function u1(e,t){e.uniform3uiv(this.addr,t)}function d1(e,t){e.uniform4uiv(this.addr,t)}function p1(e,t,i){let r=this.cache,a=t.length,n=wo(i,a);Gt(r,n)||(e.uniform1iv(this.addr,n),Ht(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Ao(Rh):s=Ah;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function f1(e,t,i){let r=this.cache,a=t.length,n=wo(i,a);Gt(r,n)||(e.uniform1iv(this.addr,n),Ht(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Lh,n[s])}function m1(e,t,i){let r=this.cache,a=t.length,n=wo(i,a);Gt(r,n)||(e.uniform1iv(this.addr,n),Ht(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Ao(Ch):s=Nh;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function g1(e,t,i){let r=this.cache,a=t.length,n=wo(i,a);Gt(r,n)||(e.uniform1iv(this.addr,n),Ht(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Ph,n[s])}function v1(e){switch(e){case 5126:return $g;case 35664:return Qg;case 35665:return e1;case 35666:return t1;case 35674:return i1;case 35675:return r1;case 35676:return a1;case 5124:case 35670:return n1;case 35667:case 35671:return s1;case 35668:case 35672:return o1;case 35669:case 35673:return l1;case 5125:return h1;case 36294:return c1;case 36295:return u1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}function pd(e,t){e.seq.push(t),e.map[t.id]=t}function _1(e,t,i){let r=e.name,a=r.length;for(Po.lastIndex=0;;){let n=Po.exec(r),s=Po.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){pd(i,h===void 0?new pm(o,e,t):new fm(o,e,t));break}else{let u=i.map[o];u===void 0&&(u=new mm(o),pd(i,u)),i=u}}}function fd(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}function x1(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}function M1(e){gt._getMatrix(Bh,gt.workingColorSpace,e);let t=`mat3( ${Bh.elements.map(i=>i.toFixed(4))} )`;switch(gt.getTransfer(e)){case $a:return[t,"LinearTransferOETF"];case bt:return[t,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function md(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+x1(e.getShaderSource(t),s)}else return a}function y1(e,t){let i=M1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function S1(e,t){let i=_m[t];return i===void 0?(rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function b1(){gt.getLuminanceCoefficients(Un);let e=Un.x.toFixed(4),t=Un.y.toFixed(4),i=Un.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nn).join(`
`)}function E1(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function w1(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Nn(e){return e!==""}function gd(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Mh(e){return e.replace(xm,A1)}function A1(e,t){let i=ct[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mh(i)}function _d(e){return e.replace(Mm,R1)}function R1(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function xd(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C1(e){return ym[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function P1(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Sm[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function L1(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":bm[e.combine]||"ENVMAP_BLENDING_NONE"}function N1(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=C1(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=P1(i),c=L1(i),d=T1(i),g=E1(n),v=a.createProgram(),_,f,m=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Nn).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Nn).join(`
`),f.length>0&&(f+=`
`)):(_=[xd(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nn).join(`
`),f=[xd(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+u:"",i.envMap?"#define "+c:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ri?"#define TONE_MAPPING":"",i.toneMapping!==Ri?ct.tonemapping_pars_fragment:"",i.toneMapping!==Ri?S1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,y1("linearToOutputTexel",i.outputColorSpace),b1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Nn).join(`
`)),s=Mh(s),s=gd(s,i),s=vd(s,i),o=Mh(o),o=gd(o,i),o=vd(o,i),s=_d(s),o=_d(o),i.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",i.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=m+_+s,T=m+f+o,M=fd(a,a.VERTEX_SHADER,y),b=fd(a,a.FRAGMENT_SHADER,T);a.attachShader(v,M),a.attachShader(v,b),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function E(A){if(e.debug.checkShaderErrors){let C=a.getProgramInfoLog(v)||"",I=a.getShaderInfoLog(M)||"",D=a.getShaderInfoLog(b)||"",U=C.trim(),F=I.trim(),G=D.trim(),z=!0,ee=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,M,b);else{let X=md(a,M,"vertex"),j=md(a,b,"fragment");at("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+X+`
`+j)}else U!==""?rt("WebGLProgram: Program Info Log:",U):(F===""||G==="")&&(ee=!1);ee&&(A.diagnostics={runnable:z,programLog:U,vertexShader:{log:F,prefix:_},fragmentShader:{log:G,prefix:f}})}a.deleteShader(M),a.deleteShader(b),p=new Dn(a,v),x=w1(a,v)}let p;this.getUniforms=function(){return p===void 0&&E(this),p};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(v,gm)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=vm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=b,this}function I1(e){return e===vr||e===Ja||e===Ka}function D1(e,t,i,r,a,n){let s=new Cl,o=new Em,l=new Set,h=[],u=new Map,c=r.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function v(p,x,R,A,C,I){let D=A.fog,U=C.geometry,F=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=t.get(p.envMap||F,G),ee=d[p.type],X=r.precision;p.precision!==null&&(X=r.getMaxPrecision(p.precision),X!==p.precision&&rt("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=j!==void 0?j.length:0,Re=0;U.morphAttributes.position!==void 0&&(Re=1),U.morphAttributes.normal!==void 0&&(Re=2),U.morphAttributes.color!==void 0&&(Re=3);let ie,de,Ie,Je;if(ee){let K=Oi[ee];ie=K.vertexShader,de=K.fragmentShader}else{ie=p.vertexShader,de=p.fragmentShader;let K=o.getVertexShaderStage(p),ne=o.getFragmentShaderStage(p);o.update(p,K,ne),Ie=K.id,Je=ne.id}let We=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),ke=C.isInstancedMesh===!0,Xe=C.isBatchedMesh===!0,Me=!!p.map,tt=!!p.matcap,le=!!z,Te=le&&z.isPMREMTexture===!0,ge=!!p.aoMap,De=!!p.lightMap,Ee=!!p.bumpMap&&p.wireframe===!1,Ze=!!p.normalMap,Ke=!!p.displacementMap,Le=!!p.emissiveMap,st=!!p.metalnessMap,ut=!!p.roughnessMap,V=p.anisotropy>0,W=p.clearcoat>0,Q=p.diffuseRoughness>0,ve=p.dispersion>0,Y=p.retroreflectivity>0,_e=p.iridescence>0,se=p.sheen>0,Se=p.transmission>0,xe=V&&!!p.anisotropyMap,P=W&&!!p.clearcoatMap,S=W&&!!p.clearcoatNormalMap,H=W&&!!p.clearcoatRoughnessMap,ue=Q&&!!p.diffuseRoughnessMap,ae=_e&&!!p.iridescenceMap,Pe=_e&&!!p.iridescenceThicknessMap,Ce=se&&!!p.sheenColorMap,k=se&&!!p.sheenRoughnessMap,oe=!!p.specularMap,Ue=!!p.specularColorMap,et=!!p.specularIntensityMap,N=Se&&!!p.transmissionMap,ye=Se&&!!p.thicknessMap,he=!!p.gradientMap,we=!!p.alphaMap,Ve=p.alphaTest>0,Be=!!p.alphaHash,pe=!!p.extensions,L=Ri;p.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(L=e.toneMapping);let $=Te?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,B={shaderID:ee,shaderType:p.type,shaderName:p.name,vertexShader:ie,fragmentShader:de,defines:p.defines,customVertexShaderID:Ie,customFragmentShaderID:Je,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:Xe,batchingColor:Xe&&C._colorsTexture!==null,instancing:ke,instancingColor:ke&&C.instanceColor!==null,instancingMorph:ke&&C.morphTexture!==null,outputColorSpace:We===null?e.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Me,matcap:tt,envMap:le,envMapMode:le&&z.mapping,envMapPMREM:Te,envMapMaxLod:Te?$.length-1:null,envMapSize:Te?$[0].width:null,aoMap:ge,lightMap:De,bumpMap:Ee,normalMap:Ze,displacementMap:Ke,emissiveMap:Le,normalMapObjectSpace:Ze&&p.normalMapType===zc,normalMapTangentSpace:Ze&&p.normalMapType===Vs,packedNormalMap:Ze&&p.normalMapType===Vs&&I1(p.normalMap.format),metalnessMap:st,roughnessMap:ut,anisotropy:V,anisotropyMap:xe,clearcoat:W,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Q,diffuseRoughnessMap:ue,dispersion:ve,retroreflection:Y,iridescence:_e,iridescenceMap:ae,iridescenceThicknessMap:Pe,sheen:se,sheenColorMap:Ce,sheenRoughnessMap:k,specularMap:oe,specularColorMap:Ue,specularIntensityMap:et,transmission:Se,transmissionMap:N,thicknessMap:ye,gradientMap:he,opaque:p.transparent===!1&&p.blending===ua&&p.alphaToCoverage===!1,alphaMap:we,alphaTest:Ve,alphaHash:Be,combine:p.combine,mapUv:Me&&g(p.map.channel),aoMapUv:ge&&g(p.aoMap.channel),lightMapUv:De&&g(p.lightMap.channel),bumpMapUv:Ee&&g(p.bumpMap.channel),normalMapUv:Ze&&g(p.normalMap.channel),displacementMapUv:Ke&&g(p.displacementMap.channel),emissiveMapUv:Le&&g(p.emissiveMap.channel),metalnessMapUv:st&&g(p.metalnessMap.channel),roughnessMapUv:ut&&g(p.roughnessMap.channel),anisotropyMapUv:xe&&g(p.anisotropyMap.channel),clearcoatMapUv:P&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:k&&g(p.sheenRoughnessMap.channel),specularMapUv:oe&&g(p.specularMap.channel),specularColorMapUv:Ue&&g(p.specularColorMap.channel),specularIntensityMapUv:et&&g(p.specularIntensityMap.channel),transmissionMapUv:N&&g(p.transmissionMap.channel),thicknessMapUv:ye&&g(p.thicknessMap.channel),alphaMapUv:we&&g(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ze||V),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Me||we),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&Ze===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:fe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Re,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(K=>K.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:Me&&p.map.isVideoTexture===!0&&gt.getTransfer(p.map.colorSpace)===bt,decodeVideoTextureEmissive:Le&&p.emissiveMap.isVideoTexture===!0&&gt.getTransfer(p.emissiveMap.colorSpace)===bt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===kt,flipSided:p.side===$t,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:pe&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&p.extensions.multiDraw===!0||Xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return B.vertexUv1s=l.has(1),B.vertexUv2s=l.has(2),B.vertexUv3s=l.has(3),l.clear(),B}function _(p){let x=[];if(p.shaderID?x.push(p.shaderID):(x.push(p.customVertexShaderID),x.push(p.customFragmentShaderID)),p.defines!==void 0)for(let R in p.defines)x.push(R),x.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(f(x,p),m(x,p)),x.push(p.customProgramCacheKey),x.join()}function f(p,x){p.push(x.precision),p.push(x.outputColorSpace),p.push(x.envMapMode),p.push(x.envMapPMREM),p.push(x.envMapMaxLod),p.push(x.envMapSize),p.push(x.mapUv),p.push(x.alphaMapUv),p.push(x.lightMapUv),p.push(x.aoMapUv),p.push(x.bumpMapUv),p.push(x.normalMapUv),p.push(x.displacementMapUv),p.push(x.emissiveMapUv),p.push(x.metalnessMapUv),p.push(x.roughnessMapUv),p.push(x.anisotropyMapUv),p.push(x.clearcoatMapUv),p.push(x.clearcoatNormalMapUv),p.push(x.clearcoatRoughnessMapUv),p.push(x.diffuseRoughnessMapUv),p.push(x.iridescenceMapUv),p.push(x.iridescenceThicknessMapUv),p.push(x.sheenColorMapUv),p.push(x.sheenRoughnessMapUv),p.push(x.specularMapUv),p.push(x.specularColorMapUv),p.push(x.specularIntensityMapUv),p.push(x.transmissionMapUv),p.push(x.thicknessMapUv),p.push(x.combine),p.push(x.fogExp2),p.push(x.sizeAttenuation),p.push(x.morphTargetsCount),p.push(x.numSunLights),p.push(x.numDirLights),p.push(x.numPointLights),p.push(x.numSpotLights),p.push(x.numSpotLightMaps),p.push(x.numHemiLights),p.push(x.numRectAreaLights),p.push(x.numSunLightShadows),p.push(x.numDirLightShadows),p.push(x.numPointLightShadows),p.push(x.numSpotLightShadows),p.push(x.numSpotLightShadowsWithMaps),p.push(x.numLightProbeGrids),p.push(x.shadowMapType),p.push(x.toneMapping),p.push(x.numClippingPlanes),p.push(x.numClipIntersection),p.push(x.depthPacking)}function m(p,x){s.disableAll(),x.instancing&&s.enable(0),x.instancingColor&&s.enable(1),x.instancingMorph&&s.enable(2),x.matcap&&s.enable(3),x.envMap&&s.enable(4),x.normalMapObjectSpace&&s.enable(5),x.normalMapTangentSpace&&s.enable(6),x.clearcoat&&s.enable(7),x.iridescence&&s.enable(8),x.alphaTest&&s.enable(9),x.vertexColors&&s.enable(10),x.vertexAlphas&&s.enable(11),x.vertexUv1s&&s.enable(12),x.vertexUv2s&&s.enable(13),x.vertexUv3s&&s.enable(14),x.vertexTangents&&s.enable(15),x.anisotropy&&s.enable(16),x.alphaHash&&s.enable(17),x.batching&&s.enable(18),x.dispersion&&s.enable(19),x.retroreflection&&s.enable(24),x.diffuseRoughness&&s.enable(25),x.batchingColor&&s.enable(20),x.gradientMap&&s.enable(21),x.packedNormalMap&&s.enable(22),x.vertexNormals&&s.enable(23),p.push(s.mask),s.disableAll(),x.fog&&s.enable(0),x.useFog&&s.enable(1),x.flatShading&&s.enable(2),x.logarithmicDepthBuffer&&s.enable(3),x.reversedDepthBuffer&&s.enable(4),x.skinning&&s.enable(5),x.morphTargets&&s.enable(6),x.morphNormals&&s.enable(7),x.morphColors&&s.enable(8),x.premultipliedAlpha&&s.enable(9),x.shadowMapEnabled&&s.enable(10),x.doubleSided&&s.enable(11),x.flipSided&&s.enable(12),x.useDepthPacking&&s.enable(13),x.dithering&&s.enable(14),x.transmission&&s.enable(15),x.sheen&&s.enable(16),x.opaque&&s.enable(17),x.pointsUvs&&s.enable(18),x.decodeVideoTexture&&s.enable(19),x.decodeVideoTextureEmissive&&s.enable(20),x.alphaToCoverage&&s.enable(21),x.numLightProbeGrids>0&&s.enable(22),x.hasPositionAttribute&&s.enable(23),p.push(s.mask)}function y(p){let x=d[p.type],R;if(x){let A=Oi[x];R=Ea.clone(A.uniforms)}else R=p.uniforms;return R}function T(p,x){let R=u.get(x);return R!==void 0?++R.usedTimes:(R=new N1(e,x,p,a),h.push(R),u.set(x,R)),R}function M(p){if(--p.usedTimes===0){let x=h.indexOf(p);h[x]=h[h.length-1],h.pop(),u.delete(p.cacheKey),p.destroy()}}function b(p){o.remove(p)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:b,programs:h,dispose:E}}function U1(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function O1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Md(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function yd(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,v,_,f,m){let y=e[t];return y===void 0?(y={id:d.id,object:d,geometry:g,material:v,materialVariant:s(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},e[t]=y):(y.id=d.id,y.object=d,y.geometry=g,y.material=v,y.materialVariant=s(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=f,y.group=m),t++,y}function l(d,g,v,_,f,m,y){y.reversedDepth===!0&&(f=-f);let T=o(d,g,v,_,f,m);v.transmission>0?r.push(T):v.transparent===!0?a.push(T):i.push(T)}function h(d,g,v,_,f,m){let y=o(d,g,v,_,f,m);v.transmission>0?r.unshift(y):v.transparent===!0?a.unshift(y):i.unshift(y)}function u(d,g){i.length>1&&i.sort(d||O1),r.length>1&&r.sort(g||Md),a.length>1&&a.sort(g||Md)}function c(){for(let d=t,g=e.length;d<g;d++){let v=e[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:c,sort:u}}function F1(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new yd,e.set(r,[s])):a>=n.length?(s=new yd,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function B1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new O,color:new je};break;case"SpotLight":i={position:new O,direction:new O,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new O,color:new je,distance:0,decay:0};break;case"HemisphereLight":i={direction:new O,skyColor:new je,groundColor:new je};break;case"RectAreaLight":i={color:new je,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=i,i}}}function z1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}function V1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function k1(e){let t=new B1,i=z1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new O,n=new Tt,s=new Tt;function o(h){let u=0,c=0,d=0,g=0,v=0,_=0,f=0,m=0,y=0,T=0,M=0,b=0,E=0,p=0,x=0,R=0;h.sort(V1);for(let C=0,I=h.length;C<I;C++){let D=h[C],U=D.color,F=D.intensity,G=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vr?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=U.r*F,c+=U.g*F,d+=U.b*F;else if(D.isSunLight){let ee=t.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,j=i.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),r.sunShadow[v]=j,r.sunShadowMap[v]=z;let ce=X.getViewportCount();for(let Re=0;Re<ce;Re++)r.sunShadowMatrix[_+Re]=X.getMatrix(Re),r.sunShadowCascade[_+Re]=X._cascadeData[Re];_+=ce,v++}r.sun[g]=ee,g++}else if(D.isDirectionalLight){let ee=t.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,j=i.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,r.directionalShadow[f]=j,r.directionalShadowMap[f]=z,r.directionalShadowMatrix[f]=D.shadow.matrix,b++}r.directional[f]=ee,f++}else if(D.isSpotLight){let ee=t.get(D);ee.position.setFromMatrixPosition(D.matrixWorld),ee.color.copy(U).multiplyScalar(F),ee.distance=G,ee.coneCos=Math.cos(D.angle),ee.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ee.decay=D.decay,r.spot[y]=ee;let X=D.shadow;if(D.map&&(r.spotLightMap[x]=D.map,x++,X.updateMatrices(D),D.castShadow&&R++),r.spotLightMatrix[y]=X.matrix,D.castShadow){let j=i.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,r.spotShadow[y]=j,r.spotShadowMap[y]=z,p++}y++}else if(D.isRectAreaLight){let ee=t.get(D);ee.color.copy(U).multiplyScalar(F),ee.halfWidth.set(D.width*.5,0,0),ee.halfHeight.set(0,D.height*.5,0),r.rectArea[T]=ee,T++}else if(D.isPointLight){let ee=t.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),ee.distance=D.distance,ee.decay=D.decay,D.castShadow){let X=D.shadow,j=i.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,r.pointShadow[m]=j,r.pointShadowMap[m]=z,r.pointShadowMatrix[m]=D.shadow.matrix,E++}r.point[m]=ee,m++}else if(D.isHemisphereLight){let ee=t.get(D);ee.skyColor.copy(D.color).multiplyScalar(F),ee.groundColor.copy(D.groundColor).multiplyScalar(F),r.hemi[M]=ee,M++}}T>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Fe.LTC_FLOAT_1,r.rectAreaLTC2=Fe.LTC_FLOAT_2):(r.rectAreaLTC1=Fe.LTC_HALF_1,r.rectAreaLTC2=Fe.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=c,r.ambient[2]=d;let A=r.hash;(A.sunLength!==g||A.directionalLength!==f||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==T||A.hemiLength!==M||A.numSunShadows!==v||A.numDirectionalShadows!==b||A.numPointShadows!==E||A.numSpotShadows!==p||A.numSpotMaps!==x)&&(r.sun.length=g,r.directional.length=f,r.spot.length=y,r.rectArea.length=T,r.point.length=m,r.hemi.length=M,r.sunShadow.length=v,r.sunShadowMap.length=v,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.directionalShadowMatrix.length=b,r.pointShadow.length=E,r.pointShadowMap.length=E,r.pointShadowMatrix.length=E,r.spotShadow.length=p,r.spotShadowMap.length=p,r.spotLightMatrix.length=p+x-R,r.spotLightMap.length=x,r.numSpotLightShadowsWithMaps=R,A.sunLength=g,A.directionalLength=f,A.pointLength=m,A.spotLength=y,A.rectAreaLength=T,A.hemiLength=M,A.numSunShadows=v,A.numDirectionalShadows=b,A.numPointShadows=E,A.numSpotShadows=p,A.numSpotMaps=x,r.version=Am++)}function l(h,u){let c=0,d=0,g=0,v=0,_=0,f=0,m=u.matrixWorldInverse;for(let y=0,T=h.length;y<T;y++){let M=h[y];if(M.isSunLight){let b=r.sun[c];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),c++}else if(M.isDirectionalLight){let b=r.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),d++}else if(M.isSpotLight){let b=r.spot[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),v++}else if(M.isRectAreaLight){let b=r.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),s.identity(),n.copy(M.matrixWorld),n.premultiply(m),s.extractRotation(n),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),_++}else if(M.isPointLight){let b=r.point[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),g++}else if(M.isHemisphereLight){let b=r.hemi[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:r}}function Sd(e){let t=new k1(e),i=[],r=[],a=[];function n(c){u.camera=c,i.length=0,r.length=0,a.length=0}function s(c){c.isLightProbeGrid?a.push(c):i.push(c)}function o(c){r.push(c)}function l(){t.setup(i),a.sort((c,d)=>c.priority-d.priority||c.id-d.id)}function h(c){t.setupView(i,c)}let u={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:u,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o}}function q1(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Sd(e),t.set(a,[o])):n>=s.length?(o=new Sd(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}function G1(e,t,i){let r=new ba,a=new me,n=new me,s=new At,o=new Iu,l=new Du,h={},u=i.maxTextureSize,c={[fr]:$t,[$t]:fr,[kt]:kt},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Rm,fragmentShader:Cm}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let v=new It;v.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Dt(v,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let m=this.type;this.render=function(E,p,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===gc&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let R=e.getRenderTarget(),A=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),I=e.state;I.setBlending(mr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=m!==this.type;D&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(F=>F.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,F=E.length;U<F;U++){let G=E[U],z=G.shadow;if(z===void 0){rt("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);let ee=z.getFrameExtents();a.multiply(ee),n.copy(z.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(n.x=Math.floor(u/ee.x),a.x=n.x*ee.x,z.mapSize.x=n.x),a.y>u&&(n.y=Math.floor(u/ee.y),a.y=n.y*ee.y,z.mapSize.y=n.y));let X=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ca){if(G.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Kt(a.x,a.y,{format:vr,type:Yt,minFilter:si,magFilter:si,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new Zr(a.x,a.y,mi),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=Wi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Nt,z.map.depthTexture.magFilter=Nt}else G.isPointLight?(z.map=new Ro(a.x),z.map.depthTexture=new eh(a.x,Ci)):(z.map=new Kt(a.x,a.y),z.map.depthTexture=new Zr(a.x,a.y,Ci)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=Wi,this.type===ha?(z.map.depthTexture.compareFunction=X?xl:_l,z.map.depthTexture.minFilter=si,z.map.depthTexture.magFilter=si):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Nt,z.map.depthTexture.magFilter=Nt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==a.x||z.map.height!==a.y)&&z.map.setSize(a.x,a.y);let j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,x);let ce=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:x.layers;for(let Re=0;Re<j;Re++){let ie=z.getCamera(Re);if(G.isPointLight){let de=z.camera,Ie=z.matrix,Je=G.distance||de.far;Je!==de.far&&(de.far=Je,de.updateProjectionMatrix()),La.setFromMatrixPosition(G.matrixWorld),de.position.copy(La),Lo.copy(de.position),Lo.add(Pm[Re]),de.up.copy(Lm[Re]),de.lookAt(Lo),de.updateMatrixWorld(),Ie.makeTranslation(-La.x,-La.y,-La.z),zh.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),z._frustum.setFromProjectionMatrix(zh,de.coordinateSystem,de.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,Re),e.clear();else{Re===0&&(e.setRenderTarget(z.map),e.clear());let de=z.getViewport(Re);s.set(n.x*de.x,n.y*de.y,n.x*de.z,n.y*de.w),I.viewport(s)}r=z.getFrustum(Re),M(p,x,ie,G,ce,this.type)}z.isPointLightShadow!==!0&&this.type===ca&&y(z,x),z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,e.setRenderTarget(R,A,C)};function y(E,p){let x=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new Kt(a.x,a.y,{format:vr,type:Yt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(p,null,x,d,_,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(p,null,x,g,_,null)}function T(E,p,x,R){let A=null,C=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)A=C;else if(A=x.isPointLight===!0?l:o,e.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let I=A.uuid,D=p.uuid,U=h[I];U===void 0&&(U={},h[I]=U);let F=U[D];F===void 0&&(F=A.clone(),U[D]=F,p.addEventListener("dispose",b)),A=F}if(A.visible=p.visible,A.wireframe=p.wireframe,R===ca?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:c[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=e.properties.get(A);I.light=x}return A}function M(E,p,x,R,A,C){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===ca)&&(!E.frustumCulled||E.intersectsFrustum(r))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);let D=t.update(E),U=E.material;if(Array.isArray(U)){let F=D.groups;for(let G=0,z=F.length;G<z;G++){let ee=F[G],X=U[ee.materialIndex];if(X&&X.visible){let j=T(E,X,R,C);E.onBeforeShadow(e,E,p,x,D,j,ee),e.renderBufferDirect(x,null,D,j,E,ee),E.onAfterShadow(e,E,p,x,D,j,ee)}}}else if(U.visible){let F=T(E,U,R,C);E.onBeforeShadow(e,E,p,x,D,F,null),e.renderBufferDirect(x,null,D,F,E,null),E.onAfterShadow(e,E,p,x,D,F,null)}}let I=E.children;for(let D=0,U=I.length;D<U;D++)M(I[D],p,x,R,A,C)}function b(E){E.target.removeEventListener("dispose",b);for(let p in h){let x=h[p],R=E.target.uuid;R in x&&(x[R].dispose(),delete x[R])}}}function H1(e,t){function i(){let N=!1,ye=new At,he=null,we=new At(0,0,0,0);return{setMask:function(Ve){he!==Ve&&!N&&(e.colorMask(Ve,Ve,Ve,Ve),he=Ve)},setLocked:function(Ve){N=Ve},setClear:function(Ve,Be,pe,L,$){$===!0&&(Ve*=L,Be*=L,pe*=L),ye.set(Ve,Be,pe,L),we.equals(ye)===!1&&(e.clearColor(Ve,Be,pe,L),we.copy(ye))},reset:function(){N=!1,he=null,we.set(-1,0,0,0)}}}function r(){let N=!1,ye=!1,he=null,we=null,Ve=null;return{setReversed:function(Be){if(ye!==Be){let pe=t.get("EXT_clip_control");Be?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),ye=Be;let L=Ve;Ve=null,this.setClear(L)}},getReversed:function(){return ye},setTest:function(Be){Be?fe(e.DEPTH_TEST):ke(e.DEPTH_TEST)},setMask:function(Be){he!==Be&&!N&&(e.depthMask(Be),he=Be)},setFunc:function(Be){if(ye&&(Be=Jc[Be]),we!==Be){switch(Be){case Wn:e.depthFunc(e.NEVER);break;case Xn:e.depthFunc(e.ALWAYS);break;case jn:e.depthFunc(e.LESS);break;case da:e.depthFunc(e.LEQUAL);break;case Yn:e.depthFunc(e.EQUAL);break;case Jn:e.depthFunc(e.GEQUAL);break;case Kn:e.depthFunc(e.GREATER);break;case Zn:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}we=Be}},setLocked:function(Be){N=Be},setClear:function(Be){Ve!==Be&&(Ve=Be,ye&&(Be=1-Be),e.clearDepth(Be))},reset:function(){N=!1,he=null,we=null,Ve=null,ye=!1}}}function a(){let N=!1,ye=null,he=null,we=null,Ve=null,Be=null,pe=null,L=null,$=null;return{setTest:function(B){N||(B?fe(e.STENCIL_TEST):ke(e.STENCIL_TEST))},setMask:function(B){ye!==B&&!N&&(e.stencilMask(B),ye=B)},setFunc:function(B,K,ne){(he!==B||we!==K||Ve!==ne)&&(e.stencilFunc(B,K,ne),he=B,we=K,Ve=ne)},setOp:function(B,K,ne){(Be!==B||pe!==K||L!==ne)&&(e.stencilOp(B,K,ne),Be=B,pe=K,L=ne)},setLocked:function(B){N=B},setClear:function(B){$!==B&&(e.clearStencil(B),$=B)},reset:function(){N=!1,ye=null,he=null,we=null,Ve=null,Be=null,pe=null,L=null,$=null}}}let n=new i,s=new r,o=new a,l={},h=new WeakMap,u={},c={},d={},g=new WeakMap,v=[],_=null,f=!1,m=null,y=null,T=null,M=null,b=null,E=null,p=null,x=new je(0,0,0),R=0,A=!1,C=null,I=null,D=null,U=null,F=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=ee>=2);let j=null,ce={},Re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),de=new At().fromArray(Re),Ie=new At().fromArray(ie);function Je(N,ye,he,we){let Ve=new Uint8Array(4),Be=e.createTexture();e.bindTexture(N,Be),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let pe=0;pe<he;pe++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(ye,0,e.RGBA,1,1,we,0,e.RGBA,e.UNSIGNED_BYTE,Ve):e.texImage2D(ye+pe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ve);return Be}let We={};We[e.TEXTURE_2D]=Je(e.TEXTURE_2D,e.TEXTURE_2D,1),We[e.TEXTURE_CUBE_MAP]=Je(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[e.TEXTURE_2D_ARRAY]=Je(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),We[e.TEXTURE_3D]=Je(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),fe(e.DEPTH_TEST),s.setFunc(da),Ze(!1),Ke(jo),fe(e.CULL_FACE),De(mr);function fe(N){u[N]!==!0&&(e.enable(N),u[N]=!0)}function ke(N){u[N]!==!1&&(e.disable(N),u[N]=!1)}function Xe(N,ye){return N===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===ye&&d[e.READ_FRAMEBUFFER]===ye?!1:(e.bindFramebuffer(e.FRAMEBUFFER,ye),d[e.DRAW_FRAMEBUFFER]=ye,d[e.READ_FRAMEBUFFER]=ye,!0):d[N]===ye?!1:(e.bindFramebuffer(N,ye),d[N]=ye,!0)}function Me(N){return N===e.FRAMEBUFFER&&(N=e.DRAW_FRAMEBUFFER),d[N]||null}function tt(N,ye){let he=v,we=!1;if(N){he=g.get(ye),he===void 0&&(he=[],g.set(ye,he));let Ve=N.textures;if(he.length!==Ve.length||he[0]!==e.COLOR_ATTACHMENT0){for(let Be=0,pe=Ve.length;Be<pe;Be++)he[Be]=e.COLOR_ATTACHMENT0+Be;he.length=Ve.length,we=!0}}else he[0]!==e.BACK&&(he[0]=e.BACK,we=!0);we&&e.drawBuffers(he)}function le(N){return _!==N?(e.useProgram(N),_=N,!0):!1}let Te={[Ir]:e.FUNC_ADD,[_c]:e.FUNC_SUBTRACT,[xc]:e.FUNC_REVERSE_SUBTRACT};Te[Mc]=e.MIN,Te[yc]=e.MAX;let ge={[Sc]:e.ZERO,[bc]:e.ONE,[Tc]:e.SRC_COLOR,[Ko]:e.SRC_ALPHA,[Pc]:e.SRC_ALPHA_SATURATE,[Rc]:e.DST_COLOR,[wc]:e.DST_ALPHA,[Ec]:e.ONE_MINUS_SRC_COLOR,[Zo]:e.ONE_MINUS_SRC_ALPHA,[Cc]:e.ONE_MINUS_DST_COLOR,[Ac]:e.ONE_MINUS_DST_ALPHA,[Lc]:e.CONSTANT_COLOR,[Nc]:e.ONE_MINUS_CONSTANT_COLOR,[Ic]:e.CONSTANT_ALPHA,[Dc]:e.ONE_MINUS_CONSTANT_ALPHA};function De(N,ye,he,we,Ve,Be,pe,L,$,B){if(N===mr){f===!0&&(ke(e.BLEND),f=!1);return}if(f===!1&&(fe(e.BLEND),f=!0),N!==vc){if(N!==m||B!==A){if((y!==Ir||b!==Ir)&&(e.blendEquation(e.FUNC_ADD),y=Ir,b=Ir),B)switch(N){case ua:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gi:e.blendFunc(e.ONE,e.ONE);break;case Yo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Jo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:at("WebGLState: Invalid blending: ",N);break}else switch(N){case ua:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Yo:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jo:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",N);break}T=null,M=null,E=null,p=null,x.set(0,0,0),R=0,m=N,A=B}return}Ve=Ve||ye,Be=Be||he,pe=pe||we,(ye!==y||Ve!==b)&&(e.blendEquationSeparate(Te[ye],Te[Ve]),y=ye,b=Ve),(he!==T||we!==M||Be!==E||pe!==p)&&(e.blendFuncSeparate(ge[he],ge[we],ge[Be],ge[pe]),T=he,M=we,E=Be,p=pe),(L.equals(x)===!1||$!==R)&&(e.blendColor(L.r,L.g,L.b,$),x.copy(L),R=$),m=N,A=!1}function Ee(N,ye){N.side===kt?ke(e.CULL_FACE):fe(e.CULL_FACE);let he=N.side===$t;ye&&(he=!he),Ze(he),N.blending===ua&&N.transparent===!1?De(mr):De(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),n.setMask(N.colorWrite);let we=N.stencilWrite;o.setTest(we),we&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),st(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):ke(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(N){C!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),C=N)}function Ke(N){N!==fc?(fe(e.CULL_FACE),N!==I&&(N===jo?e.cullFace(e.BACK):N===mc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ke(e.CULL_FACE),I=N}function Le(N){N!==D&&(z&&e.lineWidth(N),D=N)}function st(N,ye,he){N?(fe(e.POLYGON_OFFSET_FILL),(U!==ye||F!==he)&&(U=ye,F=he,s.getReversed()&&(ye=-ye,he=-he),e.polygonOffset(ye,he))):ke(e.POLYGON_OFFSET_FILL)}function ut(N){N?fe(e.SCISSOR_TEST):ke(e.SCISSOR_TEST)}function V(N){N===void 0&&(N=e.TEXTURE0+G-1),j!==N&&(e.activeTexture(N),j=N)}function W(N,ye,he){he===void 0&&(j===null?he=e.TEXTURE0+G-1:he=j);let we=ce[he];we===void 0&&(we={type:void 0,texture:void 0},ce[he]=we),(we.type!==N||we.texture!==ye)&&(j!==he&&(e.activeTexture(he),j=he),e.bindTexture(N,ye||We[N]),we.type=N,we.texture=ye)}function Q(){let N=ce[j];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ve(){try{e.compressedTexImage2D(...arguments)}catch(N){at("WebGLState:",N)}}function Y(){try{e.compressedTexImage3D(...arguments)}catch(N){at("WebGLState:",N)}}function _e(){try{e.texSubImage2D(...arguments)}catch(N){at("WebGLState:",N)}}function se(){try{e.texSubImage3D(...arguments)}catch(N){at("WebGLState:",N)}}function Se(){try{e.compressedTexSubImage2D(...arguments)}catch(N){at("WebGLState:",N)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(N){at("WebGLState:",N)}}function P(){try{e.texStorage2D(...arguments)}catch(N){at("WebGLState:",N)}}function S(){try{e.texStorage3D(...arguments)}catch(N){at("WebGLState:",N)}}function H(){try{e.texImage2D(...arguments)}catch(N){at("WebGLState:",N)}}function ue(){try{e.texImage3D(...arguments)}catch(N){at("WebGLState:",N)}}function ae(N){return c[N]!==void 0?c[N]:e.getParameter(N)}function Pe(N,ye){c[N]!==ye&&(e.pixelStorei(N,ye),c[N]=ye)}function Ce(N){de.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),de.copy(N))}function k(N){Ie.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),Ie.copy(N))}function oe(N,ye){let he=h.get(ye);he===void 0&&(he=new WeakMap,h.set(ye,he));let we=he.get(N);we===void 0&&(we=e.getUniformBlockIndex(ye,N.name),e.uniformBlockBinding(ye,we,we),he.set(N,we))}function Ue(N,ye,he){let we=h.get(ye).get(N);l[we]!==he&&(e.bindBufferBase(e.UNIFORM_BUFFER,we,he),l[we]=he)}function et(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},c={},j=null,ce={},d={},l={},g=new WeakMap,v=[],_=null,f=!1,m=null,y=null,T=null,M=null,b=null,E=null,p=null,x=new je(0,0,0),R=0,A=!1,C=null,I=null,D=null,U=null,F=null,de.set(0,0,e.canvas.width,e.canvas.height),Ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:fe,disable:ke,bindFramebuffer:Xe,getBoundFramebuffer:Me,drawBuffers:tt,useProgram:le,setBlending:De,setMaterial:Ee,setFlipSided:Ze,setCullFace:Ke,setLineWidth:Le,setPolygonOffset:st,setScissorTest:ut,activeTexture:V,bindTexture:W,unbindTexture:Q,compressedTexImage2D:ve,compressedTexImage3D:Y,texImage2D:H,texImage3D:ue,pixelStorei:Pe,getParameter:ae,updateUBOMapping:oe,uniformBlockBinding:Ue,texStorage2D:P,texStorage3D:S,texSubImage2D:_e,texSubImage3D:se,compressedTexSubImage2D:Se,compressedTexSubImage3D:xe,scissor:Ce,viewport:k,reset:et}}function W1(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new me,u=new WeakMap,c=new Set,d,g=new WeakMap,v=new Set,_=new FinalizationRegistry(P=>v.delete(P)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return f?new OffscreenCanvas(P,S):Vn("canvas")}function y(P,S,H){let ue=1,ae=xe(P);if((ae.width>H||ae.height>H)&&(ue=H/Math.max(ae.width,ae.height)),ue<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Pe=Math.floor(ue*ae.width),Ce=Math.floor(ue*ae.height);d===void 0&&(d=m(Pe,Ce));let k=S?m(Pe,Ce):d;return k.width=Pe,k.height=Ce,k.getContext("2d").drawImage(P,0,0,Pe,Ce),rt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Pe+"x"+Ce+")."),k}else return"data"in P&&rt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function T(P){return P.type===mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){e.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(P,S,H,ue,ae,Pe=!1){if(P!==null){if(e[P]!==void 0)return e[P];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ce;ue&&(Ce=t.get("EXT_texture_norm16"),Ce||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=S;if(S===e.RED&&(H===e.FLOAT&&(k=e.R32F),H===e.HALF_FLOAT&&(k=e.R16F),H===e.UNSIGNED_BYTE&&(k=e.R8),H===e.UNSIGNED_SHORT&&Ce&&(k=Ce.R16_EXT),H===e.SHORT&&Ce&&(k=Ce.R16_SNORM_EXT)),S===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(k=e.R8UI),H===e.UNSIGNED_SHORT&&(k=e.R16UI),H===e.UNSIGNED_INT&&(k=e.R32UI),H===e.BYTE&&(k=e.R8I),H===e.SHORT&&(k=e.R16I),H===e.INT&&(k=e.R32I)),S===e.RG&&(H===e.FLOAT&&(k=e.RG32F),H===e.HALF_FLOAT&&(k=e.RG16F),H===e.UNSIGNED_BYTE&&(k=e.RG8),H===e.UNSIGNED_SHORT&&Ce&&(k=Ce.RG16_EXT),H===e.SHORT&&Ce&&(k=Ce.RG16_SNORM_EXT)),S===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(k=e.RG8UI),H===e.UNSIGNED_SHORT&&(k=e.RG16UI),H===e.UNSIGNED_INT&&(k=e.RG32UI),H===e.BYTE&&(k=e.RG8I),H===e.SHORT&&(k=e.RG16I),H===e.INT&&(k=e.RG32I)),S===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(k=e.RGB8UI),H===e.UNSIGNED_SHORT&&(k=e.RGB16UI),H===e.UNSIGNED_INT&&(k=e.RGB32UI),H===e.BYTE&&(k=e.RGB8I),H===e.SHORT&&(k=e.RGB16I),H===e.INT&&(k=e.RGB32I)),S===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),H===e.UNSIGNED_INT&&(k=e.RGBA32UI),H===e.BYTE&&(k=e.RGBA8I),H===e.SHORT&&(k=e.RGBA16I),H===e.INT&&(k=e.RGBA32I)),S===e.RGB&&(H===e.UNSIGNED_SHORT&&Ce&&(k=Ce.RGB16_EXT),H===e.SHORT&&Ce&&(k=Ce.RGB16_SNORM_EXT),H===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),S===e.RGBA){let oe=Pe?$a:gt.getTransfer(ae);H===e.FLOAT&&(k=e.RGBA32F),H===e.HALF_FLOAT&&(k=e.RGBA16F),H===e.UNSIGNED_BYTE&&(k=oe===bt?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT&&Ce&&(k=Ce.RGBA16_EXT),H===e.SHORT&&Ce&&(k=Ce.RGBA16_SNORM_EXT),H===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function p(P,S){let H;return P?S===null||S===Ci||S===Ur?H=e.DEPTH24_STENCIL8:S===mi?H=e.DEPTH32F_STENCIL8:S===pa&&(H=e.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ci||S===Ur?H=e.DEPTH_COMPONENT24:S===mi?H=e.DEPTH_COMPONENT32F:S===pa&&(H=e.DEPTH_COMPONENT16),H}function x(P,S){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nt&&P.minFilter!==si?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function R(P){let S=new WeakRef(P);r.get(P).__ref=S,v.add(S),_.register(P,S,S)}function A(P){let S=r.get(P).__ref;S!==void 0&&(v.delete(S),_.unregister(S))}function C(P){D(P.target)}function I(P){U(P.target)}function D(P){P.removeEventListener("dispose",C),A(P),G(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&c.delete(P)}function U(P){P.removeEventListener("dispose",I),A(P),ee(P)}function F(){for(let P of v){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):D(S))}v.clear(),c.clear()}function G(P){let S=r.get(P);if(S.__webglInit===void 0)return;let H=P.source,ue=g.get(H);if(ue){let ae=ue[S.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&z(P),Object.keys(ue).length===0&&g.delete(H)}r.remove(P)}function z(P){let S=r.get(P);e.deleteTexture(S.__webglTexture);let H=P.source,ue=g.get(H);delete ue[S.__cacheKey],s.memory.textures--}function ee(P){let S=r.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&D(H),P.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(S.__webglFramebuffer[ae]))for(let Pe=0;Pe<S.__webglFramebuffer[ae].length;Pe++)e.deleteFramebuffer(S.__webglFramebuffer[ae][Pe]);else e.deleteFramebuffer(S.__webglFramebuffer[ae]);S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer[ae])}else{if(Array.isArray(S.__webglFramebuffer))for(let ae=0;ae<S.__webglFramebuffer.length;ae++)e.deleteFramebuffer(S.__webglFramebuffer[ae]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&e.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ae=0;ae<S.__webglColorRenderbuffer.length;ae++)S.__webglColorRenderbuffer[ae]&&e.deleteRenderbuffer(S.__webglColorRenderbuffer[ae]);S.__webglDepthRenderbuffer&&e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ue=P.textures;for(let ae=0,Pe=ue.length;ae<Pe;ae++){let Ce=r.get(ue[ae]);Ce.__webglTexture&&(e.deleteTexture(Ce.__webglTexture),s.memory.textures--),r.remove(ue[ae])}r.remove(P)}let X=0;function j(){X=0}function ce(){return X}function Re(P){X=P}function ie(){let P=X;return P>=a.maxTextures&&rt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+a.maxTextures),X+=1,P}function de(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Ie(P,S){let H=r.get(P);if(P.isVideoTexture&&se(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let ue=P.image;if(ue===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{De(H,P,S);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+S)}function Je(P,S){let H=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){De(H,P,S);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+S)}function We(P,S){let H=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){De(H,P,S);return}i.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+S)}function fe(P,S){let H=r.get(P);if(P.version>0&&H.__version!==P.version){Ee(H,P,S);return}i.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+S)}let ke={[$n]:e.REPEAT,[Hi]:e.CLAMP_TO_EDGE,[Qn]:e.MIRRORED_REPEAT},Xe={[Nt]:e.NEAREST,[es]:e.NEAREST_MIPMAP_NEAREST,[ol]:e.NEAREST_MIPMAP_LINEAR,[si]:e.LINEAR,[Fc]:e.LINEAR_MIPMAP_NEAREST,[Dr]:e.LINEAR_MIPMAP_LINEAR},Me={[kc]:e.NEVER,[Ml]:e.ALWAYS,[qc]:e.LESS,[_l]:e.LEQUAL,[Gc]:e.EQUAL,[xl]:e.GEQUAL,[Hc]:e.GREATER,[Wc]:e.NOTEQUAL};function tt(P,S){let H=S.magFilter,ue=S.minFilter;if(S.type===mi&&S.format!==Wi&&S.format!==Xi&&t.has("OES_texture_float_linear")===!1&&((H!==Nt||ue!==Nt&&ue!==es)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Nt,ue=ue!==Nt&&ue!==si&&S.mipmaps.length>0?es:Nt),e.texParameteri(P,e.TEXTURE_WRAP_S,ke[S.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,ke[S.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,ke[S.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,Xe[H]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,Xe[ue]),S.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,Me[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nt||S.minFilter!==ol&&S.minFilter!==Dr||S.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||r.get(S).__currentAnisotropy){let ae=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),r.get(S).__currentAnisotropy=S.anisotropy}}}function le(P,S){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",C),R(S));let ue=S.source,ae=g.get(ue);ae===void 0&&(ae={},g.set(ue,ae));let Pe=de(S);if(Pe!==P.__cacheKey){ae[Pe]===void 0&&(ae[Pe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,H=!0),ae[Pe].usedTimes++;let Ce=ae[P.__cacheKey];Ce!==void 0&&(ae[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&z(S)),P.__cacheKey=Pe,P.__webglTexture=ae[Pe].texture}return H}function Te(P,S,H){return Math.floor(Math.floor(P/H)/S)}function ge(P,S,H,ue){let ae=P.updateRanges;if(ae.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,H,ue,S.data);else{ae.sort((Ue,et)=>Ue.start-et.start);let Pe=0;for(let Ue=1;Ue<ae.length;Ue++){let et=ae[Pe],N=ae[Ue],ye=et.start+et.count,he=Te(N.start,S.width,4),we=Te(et.start,S.width,4);N.start<=ye+1&&he===we&&Te(N.start+N.count-1,S.width,4)===he?et.count=Math.max(et.count,N.start+N.count-et.start):(++Pe,ae[Pe]=N)}ae.length=Pe+1;let Ce=i.getParameter(e.UNPACK_ROW_LENGTH),k=i.getParameter(e.UNPACK_SKIP_PIXELS),oe=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let Ue=0,et=ae.length;Ue<et;Ue++){let N=ae[Ue],ye=Math.floor(N.start/4),he=Math.ceil(N.count/4),we=ye%S.width,Ve=Math.floor(ye/S.width),Be=he;i.pixelStorei(e.UNPACK_SKIP_PIXELS,we),i.pixelStorei(e.UNPACK_SKIP_ROWS,Ve),i.texSubImage2D(e.TEXTURE_2D,0,we,Ve,Be,1,H,ue,S.data)}P.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Ce),i.pixelStorei(e.UNPACK_SKIP_PIXELS,k),i.pixelStorei(e.UNPACK_SKIP_ROWS,oe)}}function De(P,S,H){let ue=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=e.TEXTURE_3D);let ae=le(P,S),Pe=S.source;i.bindTexture(ue,P.__webglTexture,e.TEXTURE0+H);let Ce=r.get(Pe);if(Pe.version!==Ce.__version||ae===!0){if(i.activeTexture(e.TEXTURE0+H),!(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)){let pe=gt.getPrimaries(gt.workingColorSpace),L=S.colorSpace===ji?null:gt.getPrimaries(S.colorSpace),$=S.colorSpace===ji||pe===L?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$)}i.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let k=y(S.image,!1,a.maxTextureSize);k=Se(S,k);let oe=n.convert(S.format,S.colorSpace),Ue=n.convert(S.type),et=E(S.internalFormat,oe,Ue,S.normalized,S.colorSpace,S.isVideoTexture);tt(ue,S);let N,ye=S.mipmaps,he=S.isVideoTexture!==!0,we=Ce.__version===void 0||ae===!0,Ve=Pe.dataReady,Be=x(S,k);if(S.isDepthTexture)et=p(S.format===Xi,S.type),we&&(he?i.texStorage2D(e.TEXTURE_2D,1,et,k.width,k.height):i.texImage2D(e.TEXTURE_2D,0,et,k.width,k.height,0,oe,Ue,null));else if(S.isDataTexture)if(ye.length>0){he&&we&&i.texStorage2D(e.TEXTURE_2D,Be,et,ye[0].width,ye[0].height);for(let pe=0,L=ye.length;pe<L;pe++)N=ye[pe],he?Ve&&i.texSubImage2D(e.TEXTURE_2D,pe,0,0,N.width,N.height,oe,Ue,N.data):i.texImage2D(e.TEXTURE_2D,pe,et,N.width,N.height,0,oe,Ue,N.data);S.generateMipmaps=!1}else he?(we&&i.texStorage2D(e.TEXTURE_2D,Be,et,k.width,k.height),Ve&&ge(S,k,oe,Ue)):i.texImage2D(e.TEXTURE_2D,0,et,k.width,k.height,0,oe,Ue,k.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){he&&we&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Be,et,ye[0].width,ye[0].height,k.depth);for(let pe=0,L=ye.length;pe<L;pe++)if(N=ye[pe],S.format!==Pi)if(oe!==null)if(he){if(Ve)if(S.layerUpdates.size>0){let $=pc(N.width,N.height,S.format,S.type);for(let B of S.layerUpdates){let K=N.data.subarray(B*$/N.data.BYTES_PER_ELEMENT,(B+1)*$/N.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,B,N.width,N.height,1,oe,K)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,N.width,N.height,k.depth,oe,N.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,pe,et,N.width,N.height,k.depth,0,N.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ve&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,N.width,N.height,k.depth,oe,Ue,N.data):i.texImage3D(e.TEXTURE_2D_ARRAY,pe,et,N.width,N.height,k.depth,0,oe,Ue,N.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{he&&we&&i.texStorage2D(e.TEXTURE_2D,Be,et,ye[0].width,ye[0].height);for(let pe=0,L=ye.length;pe<L;pe++)N=ye[pe],S.format!==Pi?oe!==null?he?Ve&&i.compressedTexSubImage2D(e.TEXTURE_2D,pe,0,0,N.width,N.height,oe,N.data):i.compressedTexImage2D(e.TEXTURE_2D,pe,et,N.width,N.height,0,N.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ve&&i.texSubImage2D(e.TEXTURE_2D,pe,0,0,N.width,N.height,oe,Ue,N.data):i.texImage2D(e.TEXTURE_2D,pe,et,N.width,N.height,0,oe,Ue,N.data)}else if(S.isDataArrayTexture)if(he){if(we&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Be,et,k.width,k.height,k.depth),Ve)if(S.layerUpdates.size>0){let pe=pc(k.width,k.height,S.format,S.type);for(let L of S.layerUpdates){let $=k.data.subarray(L*pe/k.data.BYTES_PER_ELEMENT,(L+1)*pe/k.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,L,k.width,k.height,1,oe,Ue,$)}S.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,oe,Ue,k.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,et,k.width,k.height,k.depth,0,oe,Ue,k.data);else if(S.isData3DTexture)he?(we&&i.texStorage3D(e.TEXTURE_3D,Be,et,k.width,k.height,k.depth),Ve&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,oe,Ue,k.data)):i.texImage3D(e.TEXTURE_3D,0,et,k.width,k.height,k.depth,0,oe,Ue,k.data);else if(S.isFramebufferTexture){if(we)if(he)i.texStorage2D(e.TEXTURE_2D,Be,et,k.width,k.height);else{let pe=k.width,L=k.height;for(let $=0;$<Be;$++)i.texImage2D(e.TEXTURE_2D,$,et,pe,L,0,oe,Ue,null),pe>>=1,L>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let pe=e.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==pe){pe.appendChild(k),c.add(S),pe.onpaint=K=>{let ne=K.changedElements;for(let be of c)ne.includes(be.image)&&(be.needsUpdate=!0)},pe.requestPaint();return}let L;try{L=pe.getElementImageDefaultSize(k)}catch(K){if(K.name!=="InvalidStateError")throw K;pe.requestPaint();return}let $=Math.ceil(L.width),B=Math.ceil(L.height);if($===0||B===0)return;(we||P.__width!==$||P.__height!==B)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,$,B,0,e.RGBA,e.UNSIGNED_BYTE,null),P.__width=$,P.__height=B),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,k,{width:$,height:B}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ye.length>0){if(he&&we){let pe=xe(ye[0]);i.texStorage2D(e.TEXTURE_2D,Be,et,pe.width,pe.height)}for(let pe=0,L=ye.length;pe<L;pe++)N=ye[pe],he?Ve&&i.texSubImage2D(e.TEXTURE_2D,pe,0,0,oe,Ue,N):i.texImage2D(e.TEXTURE_2D,pe,et,oe,Ue,N);S.generateMipmaps=!1}else if(he){if(we){let pe=xe(k);i.texStorage2D(e.TEXTURE_2D,Be,et,pe.width,pe.height)}Ve&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,Ue,k)}else i.texImage2D(e.TEXTURE_2D,0,et,oe,Ue,k);T(S)&&S.mipmapsAutoUpdate===!0&&M(ue),Ce.__version=Pe.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ee(P,S,H){if(S.image.length!==6)return;let ue=le(P,S),ae=S.source;i.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+H);let Pe=r.get(ae);if(ae.version!==Pe.__version||ue===!0){i.activeTexture(e.TEXTURE0+H);let Ce=gt.getPrimaries(gt.workingColorSpace),k=S.colorSpace===ji?null:gt.getPrimaries(S.colorSpace),oe=S.colorSpace===ji||Ce===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Ue=S.isCompressedTexture||S.image[0].isCompressedTexture,et=S.image[0]&&S.image[0].isDataTexture,N=[];for(let K=0;K<6;K++)!Ue&&!et?N[K]=y(S.image[K],!0,a.maxCubemapSize):N[K]=et?S.image[K].image:S.image[K],N[K]=Se(S,N[K]);let ye=N[0],he=n.convert(S.format,S.colorSpace),we=n.convert(S.type),Ve=E(S.internalFormat,he,we,S.normalized,S.colorSpace),Be=S.isVideoTexture!==!0,pe=Pe.__version===void 0||ue===!0,L=ae.dataReady,$=x(S,ye);tt(e.TEXTURE_CUBE_MAP,S);let B;if(S.isDepthTexture){if(Ve=p(S.format===Xi,S.type),pe)if(Be)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ve,ye.width,ye.height);else for(let K=0;K<6;K++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ve,ye.width,ye.height,0,he,we,null)}else if(Ue){Be&&pe&&i.texStorage2D(e.TEXTURE_CUBE_MAP,$,Ve,ye.width,ye.height);for(let K=0;K<6;K++){B=N[K].mipmaps;for(let ne=0;ne<B.length;ne++){let be=B[ne];S.format!==Pi?he!==null?Be?L&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne,0,0,be.width,be.height,he,be.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne,Ve,be.width,be.height,0,be.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?L&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne,0,0,be.width,be.height,he,we,be.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne,Ve,be.width,be.height,0,he,we,be.data)}}}else{if(B=S.mipmaps,Be&&pe){B.length>0&&$++;let K=xe(N[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,$,Ve,K.width,K.height)}for(let K=0;K<6;K++)if(et){Be?L&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,N[K].width,N[K].height,he,we,N[K].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ve,N[K].width,N[K].height,0,he,we,N[K].data);for(let ne=0;ne<B.length;ne++){let be=B[ne].image[K].image;Be?L&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne+1,0,0,be.width,be.height,he,we,be.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne+1,Ve,be.width,be.height,0,he,we,be.data)}}else{Be?L&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,he,we,N[K]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ve,he,we,N[K]);for(let ne=0;ne<B.length;ne++){let be=B[ne];Be?L&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne+1,0,0,he,we,be.image[K]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne+1,Ve,he,we,be.image[K])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),Pe.__version=ae.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ze(P,S,H,ue,ae,Pe){let Ce=n.convert(H.format,H.colorSpace),k=n.convert(H.type),oe=E(H.internalFormat,Ce,k,H.normalized,H.colorSpace),Ue=r.get(S),et=r.get(H);if(et.__renderTarget=S,!Ue.__hasExternalTextures){let N=Math.max(1,S.width>>Pe),ye=Math.max(1,S.height>>Pe);ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY?i.texImage3D(ae,Pe,oe,N,ye,S.depth,0,Ce,k,null):i.texImage2D(ae,Pe,oe,N,ye,0,Ce,k,null)}i.bindFramebuffer(e.FRAMEBUFFER,P),_e(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,ae,et.__webglTexture,0,Y(S)):(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ue,ae,et.__webglTexture,Pe),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ke(P,S,H){if(e.bindRenderbuffer(e.RENDERBUFFER,P),S.depthBuffer){let ue=S.depthTexture,ae=ue&&ue.isDepthTexture?ue.type:null,Pe=p(S.stencilBuffer,ae),Ce=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Y(S),Pe,S.width,S.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,Y(S),Pe,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,Pe,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ce,e.RENDERBUFFER,P)}else{let ue=S.textures;for(let ae=0;ae<ue.length;ae++){let Pe=ue[ae],Ce=n.convert(Pe.format,Pe.colorSpace),k=n.convert(Pe.type),oe=E(Pe.internalFormat,Ce,k,Pe.normalized,Pe.colorSpace);_e(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Y(S),oe,S.width,S.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,Y(S),oe,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,oe,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Le(P,S,H){let ue=S.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=r.get(S.depthTexture);ae.__renderTarget=S;let Pe=ue?S.depthTexture.image[0]:S.depthTexture.image;(!ae.__webglTexture||Pe.width!==S.width||Pe.height!==S.height)&&(Pe.width=S.width,Pe.height=S.height,S.depthTexture.needsUpdate=!0),ue?fe(S.depthTexture,0):Ie(S.depthTexture,0);let Ce=ae.__webglTexture,k=Y(S),oe=ue?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,Ue=S.depthTexture.format===Xi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===Wi)_e(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ue,oe,Ce,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,Ue,oe,Ce,0);else if(S.depthTexture.format===Xi)_e(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ue,oe,Ce,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,Ue,oe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(P){let S=r.get(P),H=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ue=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){let ae=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",ae)};ue.addEventListener("dispose",ae),S.__depthDisposeCallback=ae}S.__boundDepthTexture=ue}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let ue=0;ue<6;ue++)Le(S.__webglFramebuffer[ue],P,ue);else P.texture.mipmaps.length>0?Le(S.__webglFramebuffer[0],P,0):Le(S.__webglFramebuffer,P,0);else if(H){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=e.createRenderbuffer(),Ke(S.__webglDepthbuffer[ue],P,!1);else{let ae=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pe=S.__webglDepthbuffer[ue];e.bindRenderbuffer(e.RENDERBUFFER,Pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,Pe)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Ke(S.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,ae)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function ut(P,S,H){let ue=r.get(P);S!==void 0&&Ze(ue.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&st(P)}function V(P){let S=P.texture,H=r.get(P),ue=r.get(S);P.addEventListener("dispose",I),R(P);let ae=P.textures,Pe=P.isWebGLCubeRenderTarget===!0,Ce=ae.length>1;if(Ce||(ue.__webglTexture===void 0&&(ue.__webglTexture=e.createTexture()),ue.__version=S.version,s.memory.textures++),Pe){H.__webglFramebuffer=[];for(let k=0;k<6;k++)if(S.mipmaps.length>0){H.__webglFramebuffer[k]=[];for(let oe=0;oe<S.mipmaps.length;oe++)H.__webglFramebuffer[k][oe]=e.createFramebuffer()}else H.__webglFramebuffer[k]=e.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let k=0;k<S.mipmaps.length;k++)H.__webglFramebuffer[k]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(Ce)for(let k=0,oe=ae.length;k<oe;k++){let Ue=r.get(ae[k]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=e.createTexture(),s.memory.textures++)}if(P.samples>0&&_e(P)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let k=0;k<ae.length;k++){let oe=ae[k];H.__webglColorRenderbuffer[k]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[k]);let Ue=n.convert(oe.format,oe.colorSpace),et=n.convert(oe.type),N=E(oe.internalFormat,Ue,et,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),ye=Y(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,ye,N,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,H.__webglColorRenderbuffer[k])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),Ke(H.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Pe){i.bindTexture(e.TEXTURE_CUBE_MAP,ue.__webglTexture),tt(e.TEXTURE_CUBE_MAP,S);for(let k=0;k<6;k++)if(S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)Ze(H.__webglFramebuffer[k][oe],P,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,oe);else Ze(H.__webglFramebuffer[k],P,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);T(S)?M(e.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}else if(Ce){for(let k=0,oe=ae.length;k<oe;k++){let Ue=ae[k],et=r.get(Ue),N=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(N,et.__webglTexture),tt(N,Ue),Ze(H.__webglFramebuffer,P,Ue,e.COLOR_ATTACHMENT0+k,N,0),T(Ue)&&M(N)}i.unbindTexture()}else{let k=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(k,ue.__webglTexture),tt(k,S),S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)Ze(H.__webglFramebuffer[oe],P,S,e.COLOR_ATTACHMENT0,k,oe);else Ze(H.__webglFramebuffer,P,S,e.COLOR_ATTACHMENT0,k,0);T(S)?M(k):S.mipmaps.length>0&&e.texParameteri(k,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&st(P)}function W(P){let S=P.textures;for(let H=0,ue=S.length;H<ue;H++){let ae=S[H];if(T(ae)&&ae.mipmapsAutoUpdate===!0){let Pe=b(P),Ce=r.get(ae).__webglTexture;i.bindTexture(Pe,Ce),M(Pe),i.unbindTexture()}}}let Q=[];function ve(P){if(P.samples>0){if(_e(P)===!1){let S=P.textures,H=P.width,ue=P.height,ae=e.COLOR_BUFFER_BIT,Pe=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ce=r.get(P),k=S.length>1;if(k)for(let oe=0;oe<S.length;oe++)i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let oe=0;oe<S.length;oe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=e.STENCIL_BUFFER_BIT)),k){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[oe]);let Ue=r.get(S[oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ue,0)}e.blitFramebuffer(0,0,H,ue,0,0,H,ue,ae,e.NEAREST),l===!0&&(Q.length=0,Q.push(e.COLOR_ATTACHMENT0+oe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Q.push(Pe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Q))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),k)for(let oe=0;oe<S.length;oe++){i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[oe]);let Ue=r.get(S[oe]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,Ue,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function Y(P){return Math.min(a.maxSamples,P.samples)}function _e(P){let S=r.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function se(P){let S=s.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function Se(P,S){let H=P.colorSpace,ue=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==fa&&H!==ji&&(gt.getTransfer(H)===bt?(ue!==Pi||ae!==hi)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",H)),S}function xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=ie,this.resetTextureUnits=j,this.getTextureUnits=ce,this.setTextureUnits=Re,this.setTexture2D=Ie,this.setTexture2DArray=Je,this.setTexture3D=We,this.setTextureCube=fe,this.rebindTextures=ut,this.setupRenderTarget=V,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=_e,this.dispose=F}function X1(e,t){function i(r,a=ji){let n,s=gt.getTransfer(a);if(r===hi)return e.UNSIGNED_BYTE;if(r===is)return e.UNSIGNED_SHORT_4_4_4_4;if(r===rs)return e.UNSIGNED_SHORT_5_5_5_1;if(r===cl)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===ul)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===ll)return e.BYTE;if(r===hl)return e.SHORT;if(r===pa)return e.UNSIGNED_SHORT;if(r===ts)return e.INT;if(r===Ci)return e.UNSIGNED_INT;if(r===mi)return e.FLOAT;if(r===Yt)return e.HALF_FLOAT;if(r===dl)return e.ALPHA;if(r===pl)return e.RGB;if(r===Pi)return e.RGBA;if(r===Wi)return e.DEPTH_COMPONENT;if(r===Xi)return e.DEPTH_STENCIL;if(r===as)return e.RED;if(r===ns)return e.RED_INTEGER;if(r===vr)return e.RG;if(r===ss)return e.RG_INTEGER;if(r===os)return e.RGBA_INTEGER;if(r===Wa||r===Xa||r===ja||r===Ya)if(s===bt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Wa)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Xa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ja)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ya)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Wa)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Xa)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ja)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ya)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ls||r===hs||r===cs||r===us)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===ls)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hs)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===cs)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===us)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ds||r===ps||r===fs||r===ms||r===gs||r===Ja||r===vs)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===ds||r===ps)return s===bt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===fs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===ms)return n.COMPRESSED_R11_EAC;if(r===gs)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Ja)return n.COMPRESSED_RG11_EAC;if(r===vs)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===_s||r===xs||r===Ms||r===ys||r===Ss||r===bs||r===Ts||r===Es||r===ws||r===As||r===Rs||r===Cs||r===Ps||r===Ls)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===_s)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ms)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ys)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ss)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ts)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Es)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ws)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===As)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Rs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cs)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ps)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ls)return s===bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ns||r===Is||r===Ds)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Ns)return s===bt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Is)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ds)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Us||r===Os||r===Ka||r===Fs)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Us)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Os)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ka)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fs)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ur?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}function j1(e,t){function i(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function r(f,m){m.color.getRGB(f.fogColor.value,hc(e)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function a(f,m,y,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?n(f,m):m.isMeshLambertMaterial?(n(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(f,m),c(f,m)):m.isMeshPhongMaterial?(n(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(f,m),d(f,m),m.isMeshPhysicalMaterial&&g(f,m,M)):m.isMeshMatcapMaterial?(n(f,m),v(f,m)):m.isMeshDepthMaterial?n(f,m):m.isMeshDistanceMaterial?(n(f,m),_(f,m)):m.isMeshNormalMaterial?n(f,m):m.isLineBasicMaterial?(s(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,y,T):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,i(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===$t&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,i(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===$t&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,i(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,i(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=t.get(m),T=y.envMap,M=y.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(Om.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Vh),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,f.aoMapTransform))}function s(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,T){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=T*.5,m.map&&(f.map.value=m.map,i(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function c(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,y){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,i(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let y=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Y1(e,t,i,r){let a={},n={};function s(y,T){let M=T.program;r.uniformBlockBinding(y,M,a[y.id])}function o(y,T){let M=a[y.id];M===void 0&&(v(y),M=l(y),a[y.id]=M,y.addEventListener("dispose",f));let b=T.program;r.updateUBOMapping(y,b);let E=t.render.frame;n[y.id]!==E&&(h(y),n[y.id]=E)}function l(y){let T=e.createBuffer(),M=y.__size,b=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,M,b),e.bindBuffer(e.UNIFORM_BUFFER,null),T}function h(y){let T=a[y.id],M=y.uniforms,b=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let E=0,p=M.length;E<p;E++){let x=M[E];if(Array.isArray(x))for(let R=0,A=x.length;R<A;R++)u(x[R],E,R,b);else u(x,E,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(y,T,M,b){if(d(y,T,M,b)===!0){let E=y.__offset,p=y.value;if(Array.isArray(p)){let x=0;for(let R=0;R<p.length;R++){let A=p[R],C=_(A,!0);c(A,y.__data,x),x+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else c(p,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,y.__data)}}function c(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function d(y,T,M,b){let E=y.value,p=T+"_"+M;if(Array.isArray(E)){b[p]===void 0&&(b[p]=[]);let x=b[p],R=!1;for(let A=0;A<E.length;A++)g(E[A],x,A)===!0&&(R=!0);return R}return g(E,b,p)}function g(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let b=T[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function v(y){let T=y.uniforms,M=0,b=16;for(let p=0,x=T.length;p<x;p++){let R=Array.isArray(T[p])?T[p]:[T[p]];for(let A=0,C=R.length;A<C;A++){let I=R[A],D=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(T[p])||Array.isArray(I.value),F=M;for(let z=0,ee=D.length;z<ee;z++){let X=D[z],j=_(X,U),ce=M%b,Re=ce%j.boundary,ie=ce+Re;M+=Re,ie!==0&&b-ie<j.storage&&(M+=b-ie),z===0&&(F=M),M+=j.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((M-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let E=M%b;return E>0&&(M+=b-E),y.__size=M,y.__cache={},this}function _(y,T){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(y){let T=y.target;T.removeEventListener("dispose",f),e.deleteBuffer(a[T.id]),delete a[T.id],delete n[T.id]}function m(){for(let y in a)e.deleteBuffer(a[y]);a={},n={}}return{bind:s,update:o,dispose:m}}function J1(){return Fi===null&&(Fi=new Yl(Fm,16,16,vr,Yt),Fi.name="DFG_LUT",Fi.minFilter=si,Fi.magFilter=si,Fi.wrapS=Hi,Fi.wrapT=Hi,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var bd,Td,Ed,wd,Ad,Rd,Cd,Pd,Ld,Nd,Id,Dd,Ud,Od,Fd,Bd,zd,Vd,kd,qd,Gd,Hd,Wd,Xd,jd,Yd,Jd,Kd,Zd,$d,Qd,ep,tp,ip,rp,ap,np,sp,op,lp,hp,cp,up,dp,pp,fp,mp,gp,vp,_p,xp,Mp,yp,Sp,bp,Tp,Ep,wp,Ap,Rp,Cp,Pp,Lp,Np,Ip,Dp,Up,Op,Fp,Bp,zp,Vp,kp,qp,Gp,Hp,Wp,Xp,jp,Yp,Jp,Kp,Zp,$p,Qp,ef,tf,rf,af,nf,sf,of,lf,hf,cf,uf,df,pf,ff,mf,gf,vf,_f,xf,Mf,yf,Sf,bf,Tf,Ef,wf,Af,Rf,Cf,Pf,Lf,Nf,If,Df,Uf,Of,Ff,Bf,zf,Vf,kf,qf,Gf,Hf,Wf,Xf,jf,Yf,Jf,Kf,Zf,$f,Qf,em,tm,im,ct,Ro,yh,rm,Sh,am,nm,Fe,Oi,In,sm,bh,Th,om,lm,Eh,wh,hm,cm,um,Co,dm,Ah,Rh,Ch,Ph,Lh,Nh,Ih,Dh,Uh,Oh,Fh,pm,fm,mm,Po,Dn,gm,vm,Bh,_m,Un,xm,Mm,ym,Sm,bm,Tm,Em,wm,Am,Rm,Cm,Pm,Lm,zh,La,Lo,Nm,Im,Dm,Um,Om,Vh,Fm,Fi,Bm,xi=Xt(()=>{hd(),hd(),bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Od=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fp=`#ifdef USE_ANISOTROPY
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,Mp=`uniform sampler2D dfgLUT;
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
}`,yp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,af=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lf=`float getShadowMask() {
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
}`,hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cf=`#ifdef USE_SKINNING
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
#endif`,uf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ff=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vf=`#ifdef USE_TRANSMISSION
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
#endif`,_f=`#ifdef USE_TRANSMISSION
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tf=`uniform sampler2D t2D;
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
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wf=`uniform float backgroundBlurriness;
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`#include <common>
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
}`,Pf=`#if DEPTH_PACKING == 3200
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
}`,Lf=`#define DISTANCE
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
}`,Nf=`#define DISTANCE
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
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Df=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uf=`uniform float scale;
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
}`,Of=`uniform vec3 diffuse;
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
}`,Ff=`#include <common>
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
}`,Bf=`uniform vec3 diffuse;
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
}`,zf=`#define LAMBERT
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
}`,Vf=`#define LAMBERT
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
}`,kf=`#define MATCAP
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
}`,qf=`#define MATCAP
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
}`,Gf=`#define NORMAL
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
}`,Hf=`#define NORMAL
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
}`,Wf=`#define PHONG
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
}`,Xf=`#define PHONG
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
}`,jf=`#define STANDARD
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
}`,Yf=`#define STANDARD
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
}`,Jf=`#define TOON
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
}`,Kf=`#define TOON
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
}`,Zf=`uniform float size;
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
}`,$f=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,em=`uniform vec3 color;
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
}`,tm=`uniform float rotation;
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
}`,im=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:bd,alphahash_pars_fragment:Td,alphamap_fragment:Ed,alphamap_pars_fragment:wd,alphatest_fragment:Ad,alphatest_pars_fragment:Rd,aomap_fragment:Cd,aomap_pars_fragment:Pd,batching_pars_vertex:Ld,batching_vertex:Nd,begin_vertex:Id,beginnormal_vertex:Dd,bsdfs:Ud,iridescence_fragment:Od,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:zd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:kd,color_fragment:qd,color_pars_fragment:Gd,color_pars_vertex:Hd,color_vertex:Wd,common:Xd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Yd,displacementmap_vertex:Jd,emissivemap_fragment:Kd,emissivemap_pars_fragment:Zd,colorspace_fragment:$d,colorspace_pars_fragment:Qd,envmap_fragment:ep,envmap_common_pars_fragment:tp,envmap_pars_fragment:ip,envmap_pars_vertex:rp,envmap_physical_pars_fragment:fp,envmap_vertex:ap,fog_vertex:np,fog_pars_vertex:sp,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:hp,lightmap_pars_fragment:cp,lights_lambert_fragment:up,lights_lambert_pars_fragment:dp,lights_pars_begin:pp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:vp,lights_phong_pars_fragment:_p,lights_physical_fragment:xp,lights_physical_pars_fragment:Mp,lights_fragment_begin:yp,lights_fragment_maps:Sp,lights_fragment_end:bp,lightprobes_pars_fragment:Tp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Rp,map_fragment:Cp,map_pars_fragment:Pp,map_particle_fragment:Lp,map_particle_pars_fragment:Np,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Up,morphcolor_vertex:Op,morphnormal_vertex:Fp,morphtarget_pars_vertex:Bp,morphtarget_vertex:zp,normal_fragment_begin:Vp,normal_fragment_maps:kp,normal_pars_fragment:qp,normal_pars_vertex:Gp,normal_vertex:Hp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:Jp,opaque_fragment:Kp,packing:Zp,premultiplied_alpha_fragment:$p,project_vertex:Qp,dithering_fragment:ef,dithering_pars_fragment:tf,roughnessmap_fragment:rf,roughnessmap_pars_fragment:af,shadowmap_pars_fragment:nf,shadowmap_pars_vertex:sf,shadowmap_vertex:of,shadowmask_pars_fragment:lf,skinbase_vertex:hf,skinning_pars_vertex:cf,skinning_vertex:uf,skinnormal_vertex:df,specularmap_fragment:pf,specularmap_pars_fragment:ff,tonemapping_fragment:mf,tonemapping_pars_fragment:gf,transmission_fragment:vf,transmission_pars_fragment:_f,uv_pars_fragment:xf,uv_pars_vertex:Mf,uv_vertex:yf,worldpos_vertex:Sf,background_vert:bf,background_frag:Tf,backgroundCube_vert:Ef,backgroundCube_frag:wf,cube_vert:Af,cube_frag:Rf,depth_vert:Cf,depth_frag:Pf,distance_vert:Lf,distance_frag:Nf,equirect_vert:If,equirect_frag:Df,linedashed_vert:Uf,linedashed_frag:Of,meshbasic_vert:Ff,meshbasic_frag:Bf,meshlambert_vert:zf,meshlambert_frag:Vf,meshmatcap_vert:kf,meshmatcap_frag:qf,meshnormal_vert:Gf,meshnormal_frag:Hf,meshphong_vert:Wf,meshphong_frag:Xf,meshphysical_vert:jf,meshphysical_frag:Yf,meshtoon_vert:Jf,meshtoon_frag:Kf,points_vert:Zf,points_frag:$f,shadow_vert:Qf,shadow_frag:em,sprite_vert:tm,sprite_frag:im},Ro=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ql(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _i(5,5,5),a=new Ct({name:"CubemapFromEquirect",uniforms:oa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:mr});a.uniforms.tEquirect.value=t;let n=new Dt(r,a),s=t.minFilter;return t.minFilter===Dr&&(t.minFilter=si),new So(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},yh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new So(1,10,null),this._boxMesh=new Dt(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===or||e.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ud(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}},rm=256,Sh=256,am=512,nm=class{constructor(e){this._cubeMapGenerator=new yh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(zo(6/a),16),rm),s=Math.min(2*n,Sh),o=2/s,l=2/n,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=Eo(n,!1,!1),i.texture.minFilter=si);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mg());let c=this._blurMaterial.uniforms;return c.envMap.value=u.texture,c.falloff.value=-.5/(h*h),c.level.value=Math.log2(u.width/s),c.sourceSize.value=s,c.radius.value=n>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===or||e.mapping===gr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(zo(i),Sh),am);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Fe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Oi={basic:{uniforms:ni([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:ni([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:ni([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:ni([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:ni([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new je(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:ni([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:ni([Fe.points,Fe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:ni([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:ni([Fe.common,Fe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:ni([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:ni([Fe.sprite,Fe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:ni([Fe.common,Fe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:ni([Fe.lights,Fe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}},Oi.physical={uniforms:ni([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},In={r:0,b:0,g:0},sm=new Tt,bh=new ot,bh.set(-1,0,0,0,1,0,0,0,1),Th=256,om=3,lm=20,Eh=256,wh=16,hm=3,cm=new O,um=new je,Co=class b0{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=cm}=n,l=this._renderer;this._setSize(s);let h=this._allocateTarget(),u=this._getSourceTarget(!0);i>0&&(u.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,v=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(um));let f=new So(r,a,u);return f.position.copy(o),f.update(l,t),l.autoClear=c,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=v,t.background=_,i>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Th,zo(t))}_fromTexture(t,i){t.mapping===or||t.mapping===gr?this._setSize(t.image.length===0?Th:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Eo(t,!1,!1),r=Math.log2(t)-om;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Eo(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yg(),this._integrationMaterial=Sg());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/wh);for(let s=0;s<=r;s++){let o=b0.lodToRoughness(s,r);if(s>r-hm)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Eh*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=bg());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}},dm={[Qo]:"LINEAR_TONE_MAPPING",[el]:"REINHARD_TONE_MAPPING",[tl]:"CINEON_TONE_MAPPING",[il]:"ACES_FILMIC_TONE_MAPPING",[al]:"AGX_TONE_MAPPING",[nl]:"NEUTRAL_TONE_MAPPING",[rl]:"CUSTOM_TONE_MAPPING"},Ah=new gi,Rh=new Zr(1,1),Ch=new eh(1),Ph=new wl,Lh=new eu,Nh=new Ql,Ih=[],Dh=[],Uh=new Float32Array(16),Oh=new Float32Array(9),Fh=new Float32Array(4),pm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zg(t.type)}},fm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v1(t.type)}},mm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Po=/(\w+)(\])?(\[|\.)?/g,Dn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);_1(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}},gm=37297,vm=0,Bh=new ot,_m={[Qo]:"Linear",[el]:"Reinhard",[tl]:"Cineon",[il]:"ACESFilmic",[al]:"AgX",[nl]:"Neutral",[rl]:"Custom"},Un=new O,xm=/^[ \t]*#include +<([\w\d./]+)>/gm,Mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,ym={[ha]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"},Sm={[gr]:"ENVMAP_MODE_REFRACTION"},bm={[$o]:"ENVMAP_BLENDING_MULTIPLY",[Uc]:"ENVMAP_BLENDING_MIX",[Oc]:"ENVMAP_BLENDING_ADD"},Tm=0,Em=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wm(e),t.set(e,i)),i}},wm=class{constructor(e){this.id=Tm++,this.code=e,this.usedTimes=0}},Am=0,Rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cm=`uniform sampler2D shadow_pass;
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
}`,Pm=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Lm=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],zh=new Tt,La=new O,Lo=new O,Nm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Im=`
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

}`,Dm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new th(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ct({vertexShader:Nm,fragmentShader:Im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Um=class extends _r{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,u=null,c=null,d=null,g=null,v=typeof XRWebGLBinding<"u",_=new Dm,f={},m=t.getContextAttributes(),y=null,T=null,M=[],b=[],E=new me,p=null,x=null,R=new pi;R.viewport=new At;let A=new pi;A.viewport=new At;let C=[R,A],I=new Ku,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let de=M[ie];return de===void 0&&(de=new Ks,M[ie]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ie){let de=M[ie];return de===void 0&&(de=new Ks,M[ie]=de),de.getGripSpace()},this.getHand=function(ie){let de=M[ie];return de===void 0&&(de=new Ks,M[ie]=de),de.getHandSpace()};function F(ie){let de=b.indexOf(ie.inputSource);if(de===-1)return;let Ie=M[de];Ie!==void 0&&(Ie.update(ie.inputSource,ie.frame,l||n),Ie.dispatchEvent({type:ie.type,data:ie.inputSource}))}function G(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",z);for(let ie=0;ie<M.length;ie++){let de=b[ie];de!==null&&(b[ie]=null,M[ie].disconnect(de))}D=null,U=null,_.reset();for(let ie in f)delete f[ie];if(e.setRenderTarget(y),d=null,c=null,u=null,r=null,T=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(p),e.setSize(E.width,E.height,!1),x!==null){let ie=x.camera;ie.fov=x.fov,ie.zoom=x.zoom,ie.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){a=ie,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){s=ie,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",G),r.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),p=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ie=null,Je=null;m.depth&&(Je=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?Xi:Wi,Ie=m.stencil?Ur:Ci);let We={colorFormat:t.RGBA8,depthFormat:Je,scaleFactor:a};u=this.getBinding(),c=u.createProjectionLayer(We),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),T=new Kt(c.textureWidth,c.textureHeight,{format:Pi,type:hi,depthTexture:new Zr(c.textureWidth,c.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Kt(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),Re.setContext(r),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(ie){for(let de=0;de<ie.removed.length;de++){let Ie=ie.removed[de],Je=b.indexOf(Ie);Je>=0&&(b[Je]=null,M[Je].disconnect(Ie))}for(let de=0;de<ie.added.length;de++){let Ie=ie.added[de],Je=b.indexOf(Ie);if(Je===-1){for(let fe=0;fe<M.length;fe++)if(fe>=b.length){b.push(Ie),Je=fe;break}else if(b[fe]===null){b[fe]=Ie,Je=fe;break}if(Je===-1)break}let We=M[Je];We&&We.connect(Ie)}}function ee(ie,de){de===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(de.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let de=ie.near,Ie=ie.far;_.texture!==null&&(_.depthNear>0&&(de=_.depthNear),_.depthFar>0&&(Ie=_.depthFar)),I.near=A.near=R.near=de,I.far=A.far=R.far=Ie,(D!==I.near||U!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=ie.layers.mask|6,R.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let Je=ie.parent,We=I.cameras;ee(I,Je);for(let fe=0;fe<We.length;fe++)ee(We[fe],Je);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),x===null&&ie.isPerspectiveCamera&&(x={camera:ie,fov:ie.fov,zoom:ie.zoom}),X(ie,I,Je)};function X(ie,de,Ie){Ie===null?ie.matrix.copy(de.matrixWorld):(ie.matrix.copy(Ie.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(de.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(de.projectionMatrix),ie.projectionMatrixInverse.copy(de.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Qa*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(c===null&&d===null))return o},this.setFoveation=function(ie){o=ie,c!==null&&(c.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(I)},this.getCameraTexture=function(ie){return f[ie]};let j=null;function ce(ie,de){if(h=de.getViewerPose(l||n),g=de,h!==null){let Ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let Je=!1;Ie.length!==I.cameras.length&&(I.cameras.length=0,Je=!0);for(let fe=0;fe<Ie.length;fe++){let ke=Ie[fe],Xe=null;if(d!==null)Xe=d.getViewport(ke);else{let tt=u.getViewSubImage(c,ke);Xe=tt.viewport,fe===0&&(e.setRenderTargetTextures(T,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(T))}let Me=C[fe];Me===void 0&&(Me=new pi,Me.layers.enable(fe),Me.viewport=new At,C[fe]=Me),Me.matrix.fromArray(ke.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(ke.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),fe===0&&(I.matrix.copy(Me.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Je===!0&&I.cameras.push(Me)}let We=r.enabledFeatures;if(We&&We.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let fe=u.getDepthInformation(Ie[0]);fe&&fe.isValid&&fe.texture&&_.init(fe,r.renderState)}if(We&&We.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let fe=0;fe<Ie.length;fe++){let ke=Ie[fe].camera;if(ke){let Xe=f[ke];Xe||(Xe=new th,f[ke]=Xe);let Me=u.getCameraImage(ke);Xe.sourceTexture=Me}}}}for(let Ie=0;Ie<M.length;Ie++){let Je=b[Ie],We=M[Ie];Je!==null&&We!==void 0&&We.update(Je,de,l||n)}j&&j(ie,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}let Re=new cd;Re.setAnimationLoop(ce),this.setAnimationLoop=function(ie){j=ie},this.dispose=function(){}}},Om=new Tt,Vh=new ot,Vh.set(-1,0,0,0,1,0,0,0,1),Fm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null,Bm=class{constructor(e={}){let{canvas:t=C0(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:c=!1,outputBufferType:d=hi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=n;let v=d,_=new Set([os,ss,ns]),f=new Set([hi,Ci,pa,Ur,is,rs]),m=new Uint32Array(4),y=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,b=null,E=[],p=[],x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,C=null,I=null,D=null,U=null;this._outputColorSpace=qt;let F=0,G=0,z=null,ee=-1,X=null,j=new At,ce=new At,Re=null,ie=new je(0),de=0,Ie=t.width,Je=t.height,We=1,fe=null,ke=null,Xe=new At(0,0,Ie,Je),Me=new At(0,0,Ie,Je),tt=!1,le=new ba,Te=new _u,ge=!1,De=!1,Ee=new Tt,Ze=new O,Ke=new At,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ut(){return z===null?We:1}let V=i;function W(w,q){return t.getContext(w,q)}let Q,ve,Y,_e,se,Se,xe,P,S,H,ue,ae,Pe,Ce,k,oe,Ue,et,N,ye,he,we,Ve;try{let w={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",L,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",B,!1),V===null){let q="webgl2";if(V=W(q,w),V===null)throw W(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(w){throw t.removeEventListener("webglcontextlost",L,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",B,!1),at("WebGLRenderer: "+w.message),w}function Be(){Q=new Eg(V),Q.init(),he=new X1(V,Q),ve=new xg(V,Q,e,he),Y=new H1(V,Q),ve.reversedDepthBuffer&&c&&Y.buffers.depth.setReversed(!0),I=V.createFramebuffer(),D=V.createFramebuffer(),U=V.createFramebuffer(),_e=new Rg(V),se=new U1,Se=new W1(V,Q,Y,se,ve,he,_e),xe=new Tg(R),P=new fg(V),we=new vg(V,P),S=new wg(V,P,_e,we),H=new Pg(V,S,P,we,_e),et=new Cg(V,ve,Se),k=new Mg(se),ue=new D1(R,xe,Q,ve,we,k),ae=new j1(R,se),Pe=new F1,Ce=new q1(Q),Ue=new gg(R,xe,Y,H,g,o),oe=new G1(R,H,ve),Ve=new Y1(V,_e,ve,Y),N=new _g(V,Q,_e),ye=new Ag(V,Q,_e),_e.programs=ue.programs,R.capabilities=ve,R.extensions=Q,R.properties=se,R.renderLists=Pe,R.shadowMap=oe,R.state=Y,R.info=_e}v!==hi&&(x=new Lg(v,t.width,t.height,s,r,a));let pe=new Um(R,V);this.xr=pe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return We},this.setPixelRatio=function(w){w===void 0||w===We||(We=w,this.setSize(Ie,Je,!1))},this.getSize=function(w){return w.set(Ie,Je)},this.setSize=function(w,q,te=!0){if(pe.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=w,Je=q,t.width=Math.floor(w*We),t.height=Math.floor(q*We),te===!0&&(t.style.width=w+"px",t.style.height=q+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(Ie*We,Je*We).floor()},this.setDrawingBufferSize=function(w,q,te){Ie=w,Je=q,We=te,t.width=Math.floor(w*te),t.height=Math.floor(q*te),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,w,q)},this.setEffects=function(w){if(v===hi){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let q=0;q<w.length;q++)if(w[q].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(Xe)},this.setViewport=function(w,q,te,Z){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,q,te,Z),Y.viewport(j.copy(Xe).multiplyScalar(ut()).round())},this.getScissor=function(w){return w.copy(Me)},this.setScissor=function(w,q,te,Z){w.isVector4?Me.set(w.x,w.y,w.z,w.w):Me.set(w,q,te,Z),Y.scissor(ce.copy(Me).multiplyScalar(ut()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(w){Y.setScissorTest(tt=w)},this.setOpaqueSort=function(w){fe=w},this.setTransparentSort=function(w){ke=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,te=!0){let Z=0;if(w){let J=!1;if(z!==null){let Ae=z.texture.format;J=_.has(Ae)}if(J){let Ae=z.texture.type,ze=f.has(Ae),Oe=Ue.getClearColor(),Ge=Ue.getClearAlpha(),nt=Oe.r,ht=Oe.g,_t=Oe.b;ze?(m[0]=nt,m[1]=ht,m[2]=_t,m[3]=Ge,V.clearBufferuiv(V.COLOR,0,m)):(y[0]=nt,y[1]=ht,y[2]=_t,y[3]=Ge,V.clearBufferiv(V.COLOR,0,y))}else Z|=V.COLOR_BUFFER_BIT}q&&(Z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),C=w},this.dispose=function(){t.removeEventListener("webglcontextlost",L,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",B,!1),x!==null&&x.dispose(),Ue.dispose(),Pe.dispose(),Ce.dispose(),Se.dispose(),se.dispose(),xe.dispose(),H.dispose(),S.dispose(),we.dispose(),Ve.dispose(),ue.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",ii),pe.removeEventListener("sessionend",Ne),mt.stop()};function L(w){w.preventDefault(),Zh("WebGLRenderer: Context Lost."),A=!0}function $(){Zh("WebGLRenderer: Context Restored."),A=!1;let w=_e.autoReset,q=oe.enabled,te=oe.autoUpdate,Z=oe.needsUpdate,J=oe.type;Be(),_e.autoReset=w,oe.enabled=q,oe.autoUpdate=te,oe.needsUpdate=Z,oe.type=J}function B(w){at("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function K(w){let q=w.target;q.removeEventListener("dispose",K),ne(q)}function ne(w){be(w),se.remove(w)}function be(w){let q=se.get(w).programs;q!==void 0&&(q.forEach(function(te){ue.releaseProgram(te)}),(w.isShaderMaterial||w.isNodeMaterial)&&ue.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,te,Z,J,Ae){q===null&&(q=Le);let ze=J.isMesh&&J.matrixWorld.determinantAffine()<0,Oe=vv(w,q,te,Z,J);Y.setMaterial(Z,ze);let Ge=te.index,nt=1;if(Z.wireframe===!0){if(Ge=S.getWireframeAttribute(te),Ge===void 0)return;nt=2}let ht=te.drawRange,_t=te.attributes.position,$e=ht.start*nt,Mt=(ht.start+ht.count)*nt;Ae!==null&&($e=Math.max($e,Ae.start*nt),Mt=Math.min(Mt,(Ae.start+Ae.count)*nt)),Ge!==null?($e=Math.max($e,0),Mt=Math.min(Mt,Ge.count)):_t!=null&&($e=Math.max($e,0),Mt=Math.min(Mt,_t.count));let Ft=Mt-$e;if(Ft<0||Ft===1/0)return;we.setup(J,Z,Oe,te,Ge);let Et,Rt=N;if(Ge!==null&&(Et=P.get(Ge),Rt=ye,Rt.setIndex(Et)),J.isMesh)Z.wireframe===!0?(Y.setLineWidth(Z.wireframeLinewidth*ut()),Rt.setMode(V.LINES)):Rt.setMode(V.TRIANGLES);else if(J.isLine){let Bt=Z.linewidth;Bt===void 0&&(Bt=1),Y.setLineWidth(Bt*ut()),J.isLineSegments?Rt.setMode(V.LINES):J.isLineLoop?Rt.setMode(V.LINE_LOOP):Rt.setMode(V.LINE_STRIP)}else J.isPoints?Rt.setMode(V.POINTS):J.isSprite&&Rt.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(Q.get("WEBGL_multi_draw"))Rt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Bt=J._multiDrawStarts,it=J._multiDrawCounts,li=J._multiDrawCount,ta=Ge?P.get(Ge).bytesPerElement:1,ia=se.get(Z).currentProgram.getUniforms();for(let ri=0;ri<li;ri++)ia.setValue(V,"_gl_DrawID",ri),Rt.render(Bt[ri]/ta,it[ri])}else if(J.isInstancedMesh)Rt.renderInstances($e,Ft,J.count);else if(te.isInstancedBufferGeometry){let Bt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,it=Math.min(te.instanceCount,Bt);Rt.renderInstances($e,Ft,it)}else Rt.render($e,Ft)};function vt(w,q,te,Z){C!==null&&w.isNodeMaterial&&C.setObject(Z,w),ge===!0&&k.setState(w,te,!1),w.transparent===!0&&w.side===kt&&w.forceSinglePass===!1?(w.side=$t,w.needsUpdate=!0,ki(w,q,Z),w.side=fr,w.needsUpdate=!0,ki(w,q,Z),w.side=kt):ki(w,q,Z)}this.compile=function(w,q,te=null){te===null&&(te=w),C!==null&&C.renderStart(w,q,te),b=Ce.get(te),b.init(q),p.push(b),te.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),w!==te&&w.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),De=this.localClippingEnabled,ge=k.init(this.clippingPlanes,De),ge===!0&&k.setGlobalState(this.clippingPlanes,q),C!==null&&oe.render(b.state.shadowsArray,te,q);let Z=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let ze=0;ze<Ae.length;ze++){let Oe=Ae[ze];vt(Oe,te,q,J),Z.add(Oe)}else vt(Ae,te,q,J),Z.add(Ae)}),b=p.pop(),C!==null&&C.renderEnd(),Z},this.compileAsync=function(w,q,te=null){let Z=this.compile(w,q,te);return new Promise(J=>{function Ae(){if(Z.forEach(function(ze){let Oe=se.get(ze).currentProgram;(Oe===void 0||Oe.isReady())&&Z.delete(ze)}),Z.size===0){J(w);return}setTimeout(Ae,10)}Q.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let yt=null;function Pt(w){yt&&yt(w)}function ii(){mt.stop()}function Ne(){mt.start()}let mt=new cd;mt.setAnimationLoop(Pt),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(w){yt=w,pe.setAnimationLoop(w),w===null?mt.stop():mt.start()},pe.addEventListener("sessionstart",ii),pe.addEventListener("sessionend",Ne),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(w,q);let te=pe.enabled===!0&&pe.isPresenting===!0,Z=x!==null&&(z===null||te)&&x.begin(R,z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(q),q=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,q,z),b=Ce.get(w,p.length),b.init(q),b.state.textureUnits=Se.getTextureUnits(),p.push(b),Ee.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Te.setFromArrayCamera(q):le.setFromProjectionMatrix(Ee,Mi,q.reversedDepth),De=this.localClippingEnabled,ge=k.init(this.clippingPlanes,De),M=Pe.get(w,E.length),M.init(),E.push(M),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ae=R.xr.getDepthSensingMesh();Ae!==null&&dt(Ae,q,-1/0,R.sortObjects)}dt(w,q,0,R.sortObjects),M.finish(),C!==null&&C.updateLights(b.state.lightsArray),R.sortObjects===!0&&M.sort(fe,ke),st=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,st&&Ue.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),ge===!0&&k.beginShadows();let J=b.state.shadowsArray;if(oe.render(J,w,q),ge===!0&&k.endShadows(),(Z&&x.hasRenderPass())===!1){let Ae=M.opaque,ze=M.transmissive;if(b.setupLights(),q.isArrayCamera){let Oe=q.cameras;if(ze.length>0)for(let Ge=0,nt=Oe.length;Ge<nt;Ge++){let ht=Oe[Ge];qe(Ae,ze,w,ht)}st&&Ue.render(w);for(let Ge=0,nt=Oe.length;Ge<nt;Ge++){let ht=Oe[Ge];oi(M,w,ht,ht.viewport)}}else ze.length>0&&qe(Ae,ze,w,q),st&&Ue.render(w),oi(M,w,q)}z!==null&&G===0&&(Se.updateMultisampleRenderTarget(z),Se.updateRenderTargetMipmap(z)),Z&&x.end(R),w.isScene===!0&&w.onAfterRender(R,w,q),we.resetDefaultState(),ee=-1,X=null,p.pop(),p.length>0?(b=p[p.length-1],Se.setTextureUnits(b.state.textureUnits),ge===!0&&k.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,E.pop(),E.length>0?M=E[E.length-1]:M=null,C!==null&&C.renderEnd()};function dt(w,q,te,Z){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)te=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Ae=q.isArrayCamera?Te:le;if(!w.frustumCulled||w.intersectsFrustum(Ae)){Z&&Ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ee);let ze=H.update(w),Oe=w.material;Oe.visible&&M.push(w,ze,Oe,te,Ke.z,null,q)}}else if(w.isMesh||w.isLine||w.isPoints){let Ae=q.isArrayCamera?Te:le;if(!w.frustumCulled||w.intersectsFrustum(Ae)){let ze=H.update(w),Oe=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ke.copy(w.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Ke.copy(ze.boundingSphere.center)),Ke.applyMatrix4(w.matrixWorld).applyMatrix4(Ee)),Array.isArray(Oe)){let Ge=ze.groups;for(let nt=0,ht=Ge.length;nt<ht;nt++){let _t=Ge[nt],$e=Oe[_t.materialIndex];$e&&$e.visible&&M.push(w,ze,$e,te,Ke.z,_t,q)}}else Oe.visible&&M.push(w,ze,Oe,te,Ke.z,null,q)}}}let J=w.children;for(let Ae=0,ze=J.length;Ae<ze;Ae++)dt(J[Ae],q,te,Z)}function oi(w,q,te,Z){let{opaque:J,transmissive:Ae,transparent:ze}=w;b.setupLightsView(te),ge===!0&&k.setGlobalState(R.clippingPlanes,te),Z&&Y.viewport(j.copy(Z)),J.length>0&&St(J,q,te),Ae.length>0&&St(Ae,q,te),ze.length>0&&St(ze,q,te),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function qe(w,q,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let _t=Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new Kt(1,1,{generateMipmaps:!0,type:_t?Yt:hi,minFilter:Dr,samples:Math.max(4,ve.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let J=b.state.transmissionRenderTarget[Z.id],Ae=Z.viewport||j;J.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);let ze=R.getRenderTarget(),Oe=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(J),R.getClearColor(ie),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),st&&Ue.render(te);let nt=R.toneMapping;R.toneMapping=Ri;let ht=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),ge===!0&&k.setGlobalState(R.clippingPlanes,Z),St(w,te,Z),Se.updateMultisampleRenderTarget(J),Se.updateRenderTargetMipmap(J),Q.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let $e=0,Mt=q.length;$e<Mt;$e++){let Ft=q[$e],{object:Et,geometry:Rt,material:Bt,group:it}=Ft;if(Bt.side===kt&&Et.layers.test(Z.layers)){let li=Bt.side;Bt.side=$t,Bt.needsUpdate=!0,rr(Et,te,Z,Rt,Bt,it),Bt.side=li,Bt.needsUpdate=!0,_t=!0}}_t===!0&&(Se.updateMultisampleRenderTarget(J),Se.updateRenderTargetMipmap(J))}R.setRenderTarget(ze,Oe,Ge),R.setClearColor(ie,de),ht!==void 0&&(Z.viewport=ht),R.toneMapping=nt}function St(w,q,te){let Z=q.isScene===!0?q.overrideMaterial:null;for(let J=0,Ae=w.length;J<Ae;J++){let ze=w[J],{object:Oe,geometry:Ge,group:nt}=ze,ht=ze.material;ht.allowOverride===!0&&Z!==null&&(ht=Z),Oe.layers.test(te.layers)&&rr(Oe,q,te,Ge,ht,nt)}}function rr(w,q,te,Z,J,Ae){C!==null&&J.isNodeMaterial&&C.setObject(w,J),w.onBeforeRender(R,q,te,Z,J,Ae),w.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(R,q,te,Z,w,Ae),J.transparent===!0&&J.side===kt&&J.forceSinglePass===!1?(J.side=$t,J.needsUpdate=!0,R.renderBufferDirect(te,q,Z,J,w,Ae),J.side=fr,J.needsUpdate=!0,R.renderBufferDirect(te,q,Z,J,w,Ae),J.side=kt):R.renderBufferDirect(te,q,Z,J,w,Ae),w.onAfterRender(R,q,te,Z,J,Ae)}function ar(w){let q=0;for(let te of w)te.texture!==null&&q++;return q}function ki(w,q,te){q.isScene!==!0&&(q=Le);let Z=se.get(w),J=b.state.lights,Ae=b.state.shadowsArray,ze=J.state.version,Oe=ue.getParameters(w,J.state,Ae,q,te,b.state.lightProbeGridArray),Ge=ue.getProgramCacheKey(Oe),nt=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?q.environment:null,Z.fog=q.fog;let ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=xe.get(w.envMap||Z.environment,ht),Z.envMapRotation=Z.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,nt===void 0&&(w.addEventListener("dispose",K),nt=new Map,Z.programs=nt,Z.programVariants=new Map);let _t=nt.get(Ge);if(_t!==void 0){if(Z.currentProgram===_t&&Z.lightsStateVersion===ze)return t0(w,Oe),_t}else Oe.uniforms=ue.getUniforms(w),C!==null&&w.isNodeMaterial&&C.build(w,te,Oe),w.onBeforeCompile(Oe,R),_t=ue.acquireProgram(Oe,Ge),nt.set(Ge,_t),Z.uniforms=Oe.uniforms;let $e=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($e.clippingPlanes=k.uniform),t0(w,Oe),Z.needsLights=xv(w),Z.lightsStateVersion=ze,Z.needsLights&&($e.ambientLightColor.value=J.state.ambient,$e.sunLights.value=J.state.sun,$e.sunLightShadows.value=J.state.sunShadow,$e.directionalLights.value=J.state.directional,$e.directionalLightShadows.value=J.state.directionalShadow,$e.spotLights.value=J.state.spot,$e.spotLightShadows.value=J.state.spotShadow,$e.rectAreaLights.value=J.state.rectArea,$e.ltc_1.value=J.state.rectAreaLTC1,$e.ltc_2.value=J.state.rectAreaLTC2,$e.pointLights.value=J.state.point,$e.pointLightShadows.value=J.state.pointShadow,$e.hemisphereLights.value=J.state.hemi,$e.sunShadowMatrix.value=J.state.sunShadowMatrix,$e.sunShadowCascade.value=J.state.sunShadowCascade,$e.directionalShadowMatrix.value=J.state.directionalShadowMatrix,$e.spotLightMatrix.value=J.state.spotLightMatrix,$e.spotLightMap.value=J.state.spotLightMap,$e.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=ar(b.state.lightProbeGridArray),Z.currentProgram=_t,Z.uniformsList=null,_t}function pr(w,q,te,Z,J){let Ae=se.get(w),ze=Ae.currentProgram.id+","+Z+","+J,Oe=Ae.programVariants.get(ze);return Oe===void 0?(Oe=ki(w,q,te),Ae.programVariants.set(ze,Oe)):(Ae.currentProgram=Oe,Ae.uniformsList=null,Ae.outputColorSpace=Z,Ae.toneMapping=J),Oe}function e0(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=Dn.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function t0(w,q){let te=se.get(w);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function vv(w,q,te,Z,J){q.isScene!==!0&&(q=Le),Se.resetTextureUnits();let Ae=q.fog,ze=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?q.environment:null,Oe=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:gt.workingColorSpace,Ge=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,nt=xe.get(Z.envMap||ze,Ge),ht=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,_t=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),$e=!!te.morphAttributes.position,Mt=!!te.morphAttributes.normal,Ft=!!te.morphAttributes.color,Et=Ri;Z.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Et=R.toneMapping);let Rt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Bt=Rt!==void 0?Rt.length:0,it=se.get(Z),li=b.state.lights;if(ge===!0&&(De===!0||w!==X)){let wt=w===X&&Z.id===ee;k.setState(Z,w,wt)}let ta=!1,ia=!1;Z.version===it.__version?it.needsLights&&it.lightsStateVersion!==li.state.version||J.isBatchedMesh&&it.batching===!1||!J.isBatchedMesh&&it.batching===!0||J.isBatchedMesh&&it.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&it.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&it.instancing===!1||!J.isInstancedMesh&&it.instancing===!0||J.isSkinnedMesh&&it.skinning===!1||!J.isSkinnedMesh&&it.skinning===!0||J.isInstancedMesh&&it.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&it.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&it.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&it.instancingMorph===!1&&J.morphTexture!==null||it.envMap!==nt||Z.fog===!0&&it.fog!==Ae||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==k.numPlanes||it.numIntersection!==k.numIntersection)||it.vertexAlphas!==ht||it.vertexTangents!==_t||it.morphTargets!==$e||it.morphNormals!==Mt||it.morphColors!==Ft||it.morphTargetsCount!==Bt||it.numLightProbeGrids!==ar(b.state.lightProbeGridArray)?ta=!0:(it.outputColorSpace!==Oe||it.toneMapping!==Et)&&(ia=!0):(ta=!0,it.__version=Z.version);let ri=it.currentProgram;(ta===!0||ia===!0)&&(ri=ia===!0?pr(Z,q,J,Oe,Et):ki(Z,q,J),C&&Z.isNodeMaterial&&C.onUpdateProgram(Z,ri,it));let Oo=!1,Lr=!1,ra=!1,xt=ri.getUniforms(),jt=it.uniforms;if(Y.useProgram(ri.program)&&(Oo=!0,Lr=!0,ra=!0),Z.id!==ee&&(ee=Z.id,Lr=!0),Oo||X!==w){Y.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xt.setValue(V,"projectionMatrix",w.projectionMatrix),xt.setValue(V,"viewMatrix",w.matrixWorldInverse);let wt=xt.map.cameraPosition;wt!==void 0&&wt.setValue(V,Ze.setFromMatrixPosition(w.matrixWorld)),ve.logarithmicDepthBuffer&&xt.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xt.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,Lr=!0,ra=!0)}if(it.needsLights&&(li.state.sunShadowMap.length>0&&xt.setValue(V,"sunShadowMap",li.state.sunShadowMap,Se),li.state.directionalShadowMap.length>0&&xt.setValue(V,"directionalShadowMap",li.state.directionalShadowMap,Se),li.state.spotShadowMap.length>0&&xt.setValue(V,"spotShadowMap",li.state.spotShadowMap,Se),li.state.pointShadowMap.length>0&&xt.setValue(V,"pointShadowMap",li.state.pointShadowMap,Se)),J.isSkinnedMesh){xt.setOptional(V,J,"bindMatrix"),xt.setOptional(V,J,"bindMatrixInverse");let wt=J.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),xt.setValue(V,"boneTexture",wt.boneTexture,Se))}J.isBatchedMesh&&(xt.setOptional(V,J,"batchingTexture"),xt.setValue(V,"batchingTexture",J._matricesTexture,Se),xt.setOptional(V,J,"batchingIdTexture"),xt.setValue(V,"batchingIdTexture",J._indirectTexture,Se),xt.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&xt.setValue(V,"batchingColorTexture",J._colorsTexture,Se));let qi=te.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&et.update(J,te,ri),(Lr||it.receiveShadow!==J.receiveShadow)&&(it.receiveShadow=J.receiveShadow,xt.setValue(V,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&q.environment!==null&&(jt.envMapIntensity.value=q.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=J1()),Lr){if(xt.setValue(V,"toneMappingExposure",R.toneMappingExposure),it.needsLights&&_v(jt,ra),Ae&&Z.fog===!0&&ae.refreshFogUniforms(jt,Ae),ae.refreshMaterialUniforms(jt,Z,We,Je,b.state.transmissionRenderTarget[w.id]),it.needsLights&&it.numLightProbeGrids>0){let wt=T,ai=0;for(let nr of b.state.lightProbeGridArray)nr.texture!==null&&(wt.textures[ai]=nr.texture,wt.min[ai]=nr.boundingBox.min,wt.max[ai]=nr.boundingBox.max,wt.resolution[ai]=nr.resolution,wt.intensity[ai]=nr.intensity,ai++);for(let nr in wt)wt[nr].length=ai;jt.probesSH.value=wt.textures,jt.probesMin.value=wt.min,jt.probesMax.value=wt.max,jt.probesResolution.value=wt.resolution,jt.probesIntensity.value=wt.intensity}Dn.upload(V,e0(it),jt,Se)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Dn.upload(V,e0(it),jt,Se),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xt.setValue(V,"center",J.center),xt.setValue(V,"modelViewMatrix",J.modelViewMatrix),xt.setValue(V,"normalMatrix",J.normalMatrix),xt.setValue(V,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let wt=Z.uniformsGroups;for(let ai=0,nr=wt.length;ai<nr;ai++){let r0=wt[ai];Ve.update(r0,ri),Ve.bind(r0,ri)}}return ri}function _v(w,q){w.ambientLightColor.needsUpdate=q,w.sunLights.needsUpdate=q,w.sunLightShadows.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function xv(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(w,q,te){let Z=se.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),se.get(w.texture).__webglTexture=q,se.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){let te=se.get(w);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,te=0){z=w,F=q,G=te;let Z=null,J=!1,Ae=!1;if(w){let ze=se.get(w);if(ze.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(V.FRAMEBUFFER,ze.__webglFramebuffer),j.copy(w.viewport),ce.copy(w.scissor),Re=w.scissorTest,Y.viewport(j),Y.scissor(ce),Y.setScissorTest(Re),ee=-1;return}else if(ze.__webglFramebuffer===void 0)Se.setupRenderTarget(w);else if(ze.__hasExternalTextures)Se.rebindTextures(w,se.get(w.texture).__webglTexture,se.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let nt=w.depthTexture;if(ze.__boundDepthTexture!==nt){if(nt!==null&&se.has(nt)&&(w.width!==nt.image.width||w.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(w)}}let Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ae=!0);let Ge=se.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ge[q])?Z=Ge[q][te]:Z=Ge[q],J=!0):w.samples>0&&Se.useMultisampledRTT(w)===!1?Z=se.get(w).__webglMultisampledFramebuffer:Array.isArray(Ge)?Z=Ge[te]:Z=Ge,j.copy(w.viewport),ce.copy(w.scissor),Re=w.scissorTest}else j.copy(Xe).multiplyScalar(We).round(),ce.copy(Me).multiplyScalar(We).round(),Re=tt;if(te!==0&&(Z=I),Y.bindFramebuffer(V.FRAMEBUFFER,Z)&&Y.drawBuffers(w,Z),Y.viewport(j),Y.scissor(ce),Y.setScissorTest(Re),J){let ze=se.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze.__webglTexture,te)}else if(Ae){let ze=q;for(let Oe=0;Oe<w.textures.length;Oe++){let Ge=se.get(w.textures[Oe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Oe,Ge.__webglTexture,te,ze)}}else if(w!==null&&te!==0){let ze=se.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ze.__webglTexture,te)}ee=-1};function i0(w){let q=se.get(w);return(q.__readFormat!==w.format||q.__readType!==w.type)&&(q.__readFormat=w.format,q.__readType=w.type,q.__formatReadable=ve.textureFormatReadable(w.format),q.__typeReadable=ve.textureTypeReadable(w.type)),q}this.readRenderTargetPixels=function(w,q,te,Z,J,Ae,ze,Oe=0){if(!(w&&w.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(Ge=Ge[ze]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge){let nt=Y.getBoundFramebuffer(V.READ_FRAMEBUFFER);Y.bindFramebuffer(V.READ_FRAMEBUFFER,Ge);try{let ht=w.textures[Oe],_t=ht.format,$e=ht.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Oe);let Mt=i0(ht);if(Mt.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-Z&&te>=0&&te<=w.height-J&&V.readPixels(q,te,Z,J,he.convert(_t),he.convert($e),Ae)}finally{Y.bindFramebuffer(V.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(w,q,te,Z,J,Ae,ze,Oe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(Ge=Ge[ze]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge)if(q>=0&&q<=w.width-Z&&te>=0&&te<=w.height-J){let nt=Y.getBoundFramebuffer(V.READ_FRAMEBUFFER);Y.bindFramebuffer(V.READ_FRAMEBUFFER,Ge);let ht=w.textures[Oe],_t=ht.format,$e=ht.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Oe);let Mt=i0(ht);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ft),V.bufferData(V.PIXEL_PACK_BUFFER,Ae.byteLength,V.STREAM_READ),V.readPixels(q,te,Z,J,he.convert(_t),he.convert($e),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Y.bindFramebuffer(V.READ_FRAMEBUFFER,nt);let Et=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await P0(V,Et,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ft),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ae),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ft),V.deleteSync(Et),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,te=0){let Z=Math.pow(2,-te),J=Math.floor(w.image.width*Z),Ae=Math.floor(w.image.height*Z),ze=q!==null?q.x:0,Oe=q!==null?q.y:0;Se.setTexture2D(w,0),Y.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,te,0,0,ze,Oe,J,Ae),Y.unbindTexture()},this.copyTextureToTexture=function(w,q,te=null,Z=null,J=0,Ae=0){let ze,Oe,Ge,nt,ht,_t,$e,Mt,Ft,Et=w.isCompressedTexture?w.mipmaps[Ae]:w.image;if(te!==null)ze=te.max.x-te.min.x,Oe=te.max.y-te.min.y,Ge=te.isBox3?te.max.z-te.min.z:1,nt=te.min.x,ht=te.min.y,_t=te.isBox3?te.min.z:0;else{let xt=Math.pow(2,-J);ze=Math.floor(w.width*xt),Oe=Math.floor(w.height*xt),w.isDataArrayTexture?Ge=Et.depth:w.isData3DTexture?Ge=Math.floor(Et.depth*xt):Ge=1,nt=0,ht=0,_t=0}Z!==null?($e=Z.x,Mt=Z.y,Ft=Z.z):($e=0,Mt=0,Ft=0);let Rt=he.convert(q.format),Bt=he.convert(q.type),it;q.isData3DTexture?(Se.setTexture3D(q,0),it=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Se.setTexture2DArray(q,0),it=V.TEXTURE_2D_ARRAY):(Se.setTexture2D(q,0),it=V.TEXTURE_2D),Y.activeTexture(V.TEXTURE0),Y.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),Y.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Y.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);let li=Y.getParameter(V.UNPACK_ROW_LENGTH),ta=Y.getParameter(V.UNPACK_IMAGE_HEIGHT),ia=Y.getParameter(V.UNPACK_SKIP_PIXELS),ri=Y.getParameter(V.UNPACK_SKIP_ROWS),Oo=Y.getParameter(V.UNPACK_SKIP_IMAGES);Y.pixelStorei(V.UNPACK_ROW_LENGTH,Et.width),Y.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Et.height),Y.pixelStorei(V.UNPACK_SKIP_PIXELS,nt),Y.pixelStorei(V.UNPACK_SKIP_ROWS,ht),Y.pixelStorei(V.UNPACK_SKIP_IMAGES,_t);let Lr=w.isDataArrayTexture||w.isData3DTexture,ra=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let xt=se.get(w),jt=se.get(q),qi=se.get(xt.__renderTarget),wt=se.get(jt.__renderTarget);Y.bindFramebuffer(V.READ_FRAMEBUFFER,qi.__webglFramebuffer),Y.bindFramebuffer(V.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let ai=0;ai<Ge;ai++)Lr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.get(w).__webglTexture,J,_t+ai),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.get(q).__webglTexture,Ae,Ft+ai)),V.blitFramebuffer(nt,ht,nt+ze,ht+Oe,$e,Mt,$e+ze,Mt+Oe,V.DEPTH_BUFFER_BIT,V.NEAREST);Y.bindFramebuffer(V.READ_FRAMEBUFFER,null),Y.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||se.has(w)){let xt=se.get(w),jt=se.get(q);Y.bindFramebuffer(V.READ_FRAMEBUFFER,D),Y.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let qi=0;qi<Ge;qi++)Lr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xt.__webglTexture,J,_t+qi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xt.__webglTexture,J),ra?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,jt.__webglTexture,Ae,Ft+qi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,jt.__webglTexture,Ae),J!==0?V.blitFramebuffer(nt,ht,nt+ze,ht+Oe,$e,Mt,$e+ze,Mt+Oe,V.COLOR_BUFFER_BIT,V.NEAREST):ra?V.copyTexSubImage3D(it,Ae,$e,Mt,Ft+qi,nt,ht,ze,Oe):V.copyTexSubImage2D(it,Ae,$e,Mt,nt,ht,ze,Oe);Y.bindFramebuffer(V.READ_FRAMEBUFFER,null),Y.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ra?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(it,Ae,$e,Mt,Ft,ze,Oe,Ge,Rt,Bt,Et.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(it,Ae,$e,Mt,Ft,Et.width,Et.height,Ge,Rt,Et.data):V.texSubImage3D(it,Ae,$e,Mt,Ft,ze,Oe,Ge,Rt,Bt,Et):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ae,$e,Mt,ze,Oe,Rt,Bt,Et.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ae,$e,Mt,Et.width,Et.height,Rt,Et.data):V.texSubImage2D(V.TEXTURE_2D,Ae,$e,Mt,ze,Oe,Rt,Bt,Et);Y.pixelStorei(V.UNPACK_ROW_LENGTH,li),Y.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ta),Y.pixelStorei(V.UNPACK_SKIP_PIXELS,ia),Y.pixelStorei(V.UNPACK_SKIP_ROWS,ri),Y.pixelStorei(V.UNPACK_SKIP_IMAGES,Oo),Ae===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&V.generateMipmap(it),Y.unbindTexture()},this.initRenderTarget=function(w){se.get(w).__webglFramebuffer===void 0&&Se.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Se.setTextureCube(w,0):w.isData3DTexture?Se.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Se.setTexture2DArray(w,0):Se.setTexture2D(w,0),Y.unbindTexture()},this.resetState=function(){F=0,G=0,z=null,Y.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}}),On,zm=Xt(()=>{On={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}}),Na,Vm,km,qm,kh,No=Xt(()=>{xi(),Na=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Vm=new Mo(-1,1,1,-1,0,1),km=class extends It{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},qm=new km,kh=class{constructor(e){this._mesh=new Dt(qm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}}),qh,Gm=Xt(()=>{xi(),No(),qh=class extends Na{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ea.clone(e.uniforms),this.material=new Ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new kh(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}}),Gh,Hm,K1=Xt(()=>{No(),Gh=class extends Na{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,s;this.inverse?(n=0,s=1):(n=1,s=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,n,4294967295),a.buffers.stencil.setClear(s),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},Hm=class extends Na{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}}),Wm,Z1=Xt(()=>{xi(),zm(),Gm(),K1(),Wm=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qh(On),this.copyPass.material.blending=mr,this.timer=new Zu}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let n=this.passes[r];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),n.needsSwap){if(i){let s=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}Gh!==void 0&&(n instanceof Gh?i=!0:n instanceof Hm&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}}),Xm,$1=Xt(()=>{xi(),No(),Xm=class extends Na{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new je}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=r}}}),jm,Q1=Xt(()=>{xi(),jm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}}),Io,ev=Xt(()=>{xi(),No(),zm(),Q1(),Io=class Kh extends Na{constructor(t,i=1,r,a){super(),this.strength=i,this.radius=r,this.threshold=a,this.resolution=t!==void 0?new me(t.x,t.y):new me(256,256),this.clearColor=new je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(n,s,{type:Yt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let c=new Kt(n,s,{type:Yt,depthBuffer:!1});c.texture.name="UnrealBloomPass.h"+u,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);let d=new Kt(n,s,{type:Yt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),n=Math.round(n/2),s=Math.round(s/2)}let o=jm;this.highPassUniforms=Ea.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ct({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ea.clone(On.uniforms),this.blendMaterial=new Ct({uniforms:this.copyUniforms,vertexShader:On.vertexShader,fragmentShader:On.fragmentShader,premultipliedAlpha:!0,blending:Gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new je,this._oldClearAlpha=1,this._basic=new Ni,this._fsQuad=new kh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let r=Math.round(t/2),a=Math.round(i/2);this.renderTargetBright.setSize(r,a);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(r,a),this.renderTargetsVertical[n].setSize(r,a),this.separableBlurMaterials[n].uniforms.invSize.value=new me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(t,i,r,a,n){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Kh.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Kh.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=s}_getSeparableBlurMaterial(t){let i=[],r=t/3;for(let s=0;s<t;s++)i.push(.39894*Math.exp(-.5*s*s/(r*r))/r);let a=[],n=[];for(let s=1;s<t;s+=2){let o=i[s],l=s+1<t?i[s+1]:0,h=o+l;a.push((s*o+(s+1)*l)/h),n.push(h)}return new Ct({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:a},gaussianWeights:{value:n}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ct({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}},Io.BlurDirectionX=new me(1,0),Io.BlurDirectionY=new me(0,1)}),Hh,tv=Xt(()=>{xi(),Hh=class T0 extends Dt{constructor(t,i={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,a=i.color!==void 0?new je(i.color):new je(8355711),n=i.textureWidth||512,s=i.textureHeight||512,o=i.clipBias||0,l=i.shader||T0.ReflectorShader,h=i.multisample!==void 0?i.multisample:4,u=new $i,c=new O,d=new O,g=new O,v=new Tt,_=new O(0,0,-1),f=new At,m=new O,y=new O,T=new At,M=new Tt,b=new Kt(n,s,{samples:h,type:Yt}),E=new Ct({name:l.name!==void 0?l.name:"unspecified",uniforms:Ea.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=b.texture,E.uniforms.color.value=a,E.uniforms.textureMatrix.value=M,this.material=E,this.onBeforeRender=function(p,x,R){let A=this.getReflectionCamera(R);if(d.setFromMatrixPosition(r.matrixWorld),g.setFromMatrixPosition(R.matrixWorld),v.extractRotation(r.matrixWorld),c.set(0,0,1),c.applyMatrix4(v),m.subVectors(d,g),m.dot(c)>0&&this.forceUpdate===!1)return;m.reflect(c).negate(),m.add(d),v.extractRotation(R.matrixWorld),_.set(0,0,-1),_.applyMatrix4(v),_.add(g),y.subVectors(d,_),y.reflect(c).negate(),y.add(d),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(v),A.up.reflect(c),A.lookAt(y),A.far=R.far,A.updateMatrixWorld(),A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(A.projectionMatrix),M.multiply(A.matrixWorldInverse),M.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(c,d),u.applyMatrix4(A.matrixWorldInverse),f.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=A.projectionMatrix;A.isOrthographicCamera?(T.x=(Math.sign(f.x)+C.elements[8])/C.elements[0],T.y=(Math.sign(f.y)+C.elements[9])/C.elements[5],T.z=-R.far,T.w=1):(T.x=(Math.sign(f.x)+C.elements[8])/C.elements[0],T.y=(Math.sign(f.y)+C.elements[9])/C.elements[5],T.z=-1,T.w=(1+C.elements[10])/C.elements[14]),f.multiplyScalar(2/f.dot(T)),C.elements[2]=f.x,C.elements[6]=f.y,A.isOrthographicCamera?(C.elements[10]=f.z-o,C.elements[14]=f.w-1):(C.elements[10]=f.z+1-o,C.elements[14]=f.w),r.visible=!1;let I=p.getRenderTarget(),D=p.xr.enabled,U=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(b),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(x,A),p.xr.enabled=D,p.shadowMap.autoUpdate=U,p.setRenderTarget(I);let F=R.viewport;F!==void 0&&p.state.viewport(F),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=()=>{super.dispose(),b.dispose(),r.material.dispose()},this.getReflectionCamera=function(p){let x=this._reflectionCameras.get(p);return x===void 0&&(x=p.clone(),this._reflectionCameras.set(p,x)),x}}},Hh.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function Ei(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;Ia.copy(t),Ia[r]=0,Ia.normalize();let h=.5*s/(s+o),u=1-Ia.angleTo(e)/l;return Math.sign(Ia[i])===1?u*h:o/(s+o)+h+h*(1-u)}var Ia,Fn,iv=Xt(()=>{xi(),Ia=new O,Fn=class E0 extends _i{constructor(t=1,i=1,r=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(t/2,i/2,r/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:n},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,h=new O,u=new O(t,i,r).divideScalar(2).subScalar(n),c=this.attributes.position.array,d=this.attributes.normal.array,g=this.attributes.uv.array,v=c.length/6,_=new O,f=.5/s;for(let m=0,y=0;m<c.length;m+=3,y+=2)switch(l.fromArray(c,m),h.copy(l),h.x-=Math.sign(h.x)*f,h.y-=Math.sign(h.y)*f,h.z-=Math.sign(h.z)*f,h.normalize(),c[m+0]=u.x*Math.sign(l.x)+h.x*n,c[m+1]=u.y*Math.sign(l.y)+h.y*n,c[m+2]=u.z*Math.sign(l.z)+h.z*n,d[m+0]=h.x,d[m+1]=h.y,d[m+2]=h.z,Math.floor(m/v)){case 0:_.set(1,0,0),g[y+0]=Ei(_,h,"z","y",n,r),g[y+1]=1-Ei(_,h,"y","z",n,i);break;case 1:_.set(-1,0,0),g[y+0]=1-Ei(_,h,"z","y",n,r),g[y+1]=1-Ei(_,h,"y","z",n,i);break;case 2:_.set(0,1,0),g[y+0]=1-Ei(_,h,"x","z",n,t),g[y+1]=Ei(_,h,"z","x",n,r);break;case 3:_.set(0,-1,0),g[y+0]=1-Ei(_,h,"x","z",n,t),g[y+1]=1-Ei(_,h,"z","x",n,r);break;case 4:_.set(0,0,1),g[y+0]=1-Ei(_,h,"x","y",n,t),g[y+1]=1-Ei(_,h,"y","x",n,i);break;case 5:_.set(0,0,-1),g[y+0]=Ei(_,h,"x","y",n,t),g[y+1]=1-Ei(_,h,"y","x",n,i);break}}static fromJSON(t){return new E0(t.width,t.height,t.depth,t.segments,t.radius)}}});function rv(e,t,i,r){let a=Array.from(e),n=t/i.resolution,s=(i.boundingBox.yMax-i.boundingBox.yMin+i.underlineThickness)*n,o=[],l=0,h=0;(r=="rtl"||r=="tb")&&a.reverse();for(let u=0;u<a.length;u++){let c=a[u];if(c===`
`)l=0,h-=s;else{let d=av(c,n,l,h,i);r=="tb"?(l=0,h+=i.ascender*n):l+=d.offsetX,o.push(d.path)}}return o}function av(e,t,i,r,a){let n=a.glyphs[e]||a.glyphs["?"];if(!n){console.error('THREE.Font: character "'+e+'" does not exists in font family '+a.familyName+".");return}let s=new ld,o,l,h,u,c,d,g,v;if(n.o){let _=n._cachedOutline||(n._cachedOutline=n.o.split(" "));for(let f=0,m=_.length;f<m;)switch(_[f++]){case"m":o=_[f++]*t+i,l=_[f++]*t+r,s.moveTo(o,l);break;case"l":o=_[f++]*t+i,l=_[f++]*t+r,s.lineTo(o,l);break;case"q":h=_[f++]*t+i,u=_[f++]*t+r,c=_[f++]*t+i,d=_[f++]*t+r,s.quadraticCurveTo(c,d,h,u);break;case"b":h=_[f++]*t+i,u=_[f++]*t+r,c=_[f++]*t+i,d=_[f++]*t+r,g=_[f++]*t+i,v=_[f++]*t+r,s.bezierCurveTo(c,d,g,v,h,u);break}}return{offsetX:n.ha*t,path:s}}var Ym,nv=Xt(()=>{xi(),Ym=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,i="ltr"){let r=[],a=rv(e,t,this.data,i);for(let n=0,s=a.length;n<s;n++)r.push(...a[n].toShapes());return r}}}),Wh,sv=Xt(()=>{Wh={glyphs:{0:{ha:714,o:"m 424 575 q 400 596 415 589 q 365 604 385 604 q 329 595 345 604 q 302 574 313 587 q 285 540 292 562 l 285 540 q 265 376 265 481 l 265 376 q 271 247 265 275 l 271 247 q 301 159 282 186 q 355 132 320 132 l 355 132 q 432 188 410 132 l 432 188 q 450 335 450 237 l 450 335 l 450 344 q 452 416 452 374 q 451 472 452 457 q 447 509 450 488 q 439 545 445 529 q 424 575 433 561 m 668 170 l 668 170 q 455 -17 613 22 l 455 -17 q 348 -29 406 -29 q 240 -14 290 -29 l 240 -14 q 94 82 147 13 q 24 246 41 152 l 24 246 q 15 331 20 267 l 15 331 l 13 363 q 154 695 13 593 l 154 695 q 360 767 237 755 l 360 767 l 367 767 q 619 662 535 767 q 703 355 703 557 l 703 355 q 668 170 703 261"},1:{ha:771,o:"m 546 716 l 546 688 l 545 545 q 548 298 545 401 l 548 298 l 552 -5 q 489 -17 540 -17 l 489 -17 l 447 -16 l 439 -16 l 419 -16 l 399 -16 l 368 -17 q 271 -15 319 -17 l 271 -15 l 263 -3 q 258 28 258 4 q 262 345 258 52 l 262 345 l 264 479 q 107 400 184 424 l 107 400 q 104 404 104 400 l 104 404 l 104 456 l 103 478 q 105 607 103 606 q 119 615 107 608 q 148 628 132 622 q 167 637 164 634 q 175 641 170 639 l 175 641 q 328 745 300 701 l 328 745 l 479 742 q 545 744 523 742 l 545 744 q 546 716 546 741 l 546 716"},2:{ha:712,o:"m 701 107 l 701 107 l 699 11 l 699 1 q 688 -12 699 -11 l 688 -12 l 487 -7 q 48 -17 277 -7 l 48 -17 l 42 -9 q 33 35 33 -3 q 34 117 33 73 l 34 117 l 34 120 q 35 181 35 160 l 35 181 q 113 240 35 189 l 113 240 l 197 296 q 331 398 285 357 l 331 398 q 411 529 411 471 l 411 529 q 396 570 411 555 q 356 584 380 584 q 320 573 333 584 q 304 547 307 562 l 304 547 q 287 502 294 506 l 287 502 q 241 501 271 501 l 241 501 l 93 501 l 71 502 l 52 502 q 33 506 36 502 l 33 506 q 46 593 37 565 l 46 593 q 92 674 59 640 q 169 728 124 708 l 169 728 q 365 764 256 764 l 365 764 q 626 687 537 764 l 626 687 q 693 537 693 630 l 693 537 q 586 320 693 418 l 586 320 q 446 215 533 272 l 446 215 l 412 185 l 650 189 q 691 168 680 189 q 701 107 701 148"},3:{ha:710,o:"m 311 297 l 311 297 l 272 296 q 252 306 257 296 q 246 356 246 316 q 249 418 246 396 q 264 439 252 439 l 264 439 l 283 439 l 293 439 l 303 439 q 375 459 349 439 q 400 529 400 479 l 400 529 q 385 573 400 556 q 340 590 369 590 q 300 576 311 590 l 300 576 q 293 567 295 570 l 293 567 q 282 533 288 562 l 282 533 l 283 534 l 281 528 q 270 504 276 509 l 270 504 q 79 507 176 504 l 79 507 l 61 507 l 53 507 q 24 516 27 507 l 24 516 q 27 551 25 524 q 36 600 28 579 l 36 600 q 124 717 65 680 l 124 717 l 124 717 q 361 765 208 765 l 361 765 q 450 759 418 765 q 514 742 481 753 l 514 742 q 625 672 579 720 q 671 553 671 625 q 627 447 671 482 q 518 390 583 411 l 518 390 q 649 320 611 361 q 688 213 688 279 l 688 213 q 528 -2 688 54 l 528 -2 q 321 -29 449 -29 l 321 -29 q 65 59 155 -29 l 65 59 q 12 218 16 101 l 12 218 q 17 224 12 224 l 17 224 l 259 228 q 267 222 266 228 l 267 222 q 340 145 277 145 l 340 145 q 390 164 372 145 q 408 208 408 182 q 400 251 408 234 l 400 251 q 359 288 387 280 q 311 297 331 297"},4:{ha:700,o:"m 651 302 l 683 302 l 694 302 q 706 299 703 302 q 710 285 709 295 l 710 285 l 708 283 l 711 160 q 704 108 711 108 l 704 108 l 676 108 l 665 107 l 623 107 q 625 6 625 62 l 625 6 q 615 -15 625 -14 l 615 -15 q 516 -14 549 -14 l 516 -14 l 498 -14 q 356 -17 405 -14 l 356 -17 l 355 -17 l 355 -17 l 344 -1 l 345 86 l 345 104 q 308 125 345 125 q 234 109 271 125 l 234 109 l 94 108 l 36 106 q -1 119 7 106 l -1 119 q 1 295 -1 228 l 1 295 q 61 421 29 364 q 146 557 94 478 l 146 557 l 146 556 q 159 577 153 566 l 159 577 q 259 734 235 695 l 259 734 q 289 739 264 739 q 318 739 313 739 l 318 739 l 362 741 q 524 744 459 744 l 524 744 l 615 744 l 623 742 q 623 741 623 741 l 623 741 l 623 718 l 620 436 l 620 389 l 620 377 l 619 350 q 651 302 619 302 l 651 302 m 710 284 l 710 285 l 714 290 l 717 284 l 710 284 m 718 281 l 718 281 l 717 284 l 720 284 q 718 281 720 281 m 380 323 l 380 347 l 381 413 q 348 579 381 577 l 348 579 q 331 565 336 573 l 331 565 l 306 521 q 288 487 301 511 q 267 450 274 463 l 267 450 l 240 402 q 188 310 211 353 l 188 310 l 194 296 l 194 284 l 205 273 l 221 273 l 357 275 q 380 302 378 285 l 380 302 l 380 312 l 380 323"},5:{ha:717,o:"m 90 201 l 171 201 l 306 198 q 315 177 310 195 l 315 177 q 352 145 331 151 l 352 145 q 413 240 413 145 l 413 240 q 398 318 413 296 q 350 340 384 340 q 308 305 316 340 l 308 305 l 308 304 q 307 295 307 301 q 305 285 306 290 q 295 280 304 281 l 295 280 q 194 281 261 281 l 194 281 l 82 281 q 64 329 64 281 l 64 329 l 64 349 l 64 356 l 63 463 q 62 560 62 529 l 62 560 l 62 654 q 63 694 62 680 l 63 694 l 63 712 q 72 752 63 739 l 72 752 q 138 751 96 751 l 138 751 l 619 747 l 626 747 q 648 740 644 747 l 648 740 l 648 614 q 646 577 648 587 q 636 568 645 568 l 636 568 l 626 568 q 306 566 446 568 l 306 566 q 302 532 302 550 q 301 510 302 514 l 301 510 l 298 463 q 298 453 298 461 q 297 443 297 445 l 297 443 q 451 492 371 492 l 451 492 q 624 426 559 492 q 689 256 689 360 l 689 256 q 670 145 689 194 l 670 145 q 543 10 635 55 l 543 10 q 352 -29 463 -29 q 156 13 240 -29 l 156 13 q 76 76 106 37 l 76 76 q 37 193 49 116 l 37 193 q 79 201 41 201 l 79 201 l 90 201 m 309 305 l 309 305 l 317 301 l 308 304 q 308 305 308 305 q 309 305 309 305"},6:{ha:711,o:"m 380 352 l 380 352 q 285 227 285 352 l 285 227 q 333 127 285 157 l 333 127 l 338 135 q 343 134 340 134 l 343 134 l 341 125 l 349 122 l 348 123 q 386 115 373 115 q 417 122 399 115 l 417 122 q 473 240 473 146 l 473 240 q 452 322 473 293 q 380 352 431 351 m 294 411 l 294 411 q 456 482 355 482 q 629 416 558 482 q 701 250 701 350 l 701 250 q 598 43 701 121 l 598 43 q 392 -26 517 -18 l 392 -26 q 238 -6 298 -25 q 151 36 177 13 l 151 36 l 151 35 q 41 220 69 118 l 41 220 q 26 365 26 285 l 26 365 q 70 570 26 480 q 195 712 113 660 q 385 771 277 765 l 385 771 q 621 673 550 767 l 621 673 q 667 557 658 624 l 667 557 q 431 546 625 546 l 431 546 q 420 544 421 546 l 420 544 l 419 574 q 382 590 409 590 l 382 590 q 310 541 329 590 l 310 541 q 294 448 294 499 l 294 448 l 294 426 q 294 411 294 420"},7:{ha:714,o:"m 37 557 l 37 694 l 35 725 q 48 755 35 755 l 48 755 q 568 749 224 755 l 568 749 l 669 747 q 681 675 681 746 l 681 675 l 681 652 q 658 494 681 541 q 607 398 636 447 l 607 398 q 393 -8 513 239 l 393 -8 q 379 -16 390 -16 l 379 -16 l 335 -15 l 312 -15 l 287 -15 l 244 -15 l 212 -15 q 94 -5 94 -15 l 94 -5 q 100 10 94 0 q 107 25 105 21 l 107 25 l 313 437 q 368 543 357 524 l 368 543 l 334 543 q 178 542 287 543 l 178 542 l 61 542 q 49 544 53 542 q 37 557 44 547 l 37 557"},8:{ha:708,o:"m 677 531 l 677 531 q 557 379 677 421 l 557 379 q 657 313 637 339 l 657 313 q 699 192 699 261 l 699 192 q 615 30 699 90 l 615 30 q 513 -15 571 -1 q 363 -29 456 -29 q 214 -16 271 -29 l 214 -16 q 66 67 113 7 l 66 67 q 18 191 27 116 l 18 191 q 150 373 29 313 l 150 373 q 41 533 41 423 l 41 533 q 61 624 41 583 l 61 624 q 177 731 95 697 q 353 766 260 766 l 353 766 q 608 688 517 766 l 608 688 q 677 531 677 631 m 447 209 l 447 209 q 357 315 447 315 l 357 315 q 292 286 317 315 q 267 213 267 256 l 267 213 q 295 144 271 169 q 359 118 318 118 q 424 143 400 118 q 447 209 447 168 m 355 616 l 355 616 q 299 586 319 616 q 280 523 280 556 l 280 523 q 359 430 280 430 l 359 430 q 418 457 399 430 q 437 524 437 484 l 437 524 q 355 616 437 616"},9:{ha:711,o:"m 55 185 l 55 185 q 69 200 63 195 l 69 200 l 294 197 q 304 178 298 195 q 319 153 310 161 q 346 146 328 146 q 375 150 363 146 q 395 162 387 155 q 409 181 403 169 l 409 181 q 430 278 426 211 l 430 278 l 430 289 q 430 299 430 291 q 431 307 431 306 l 431 307 q 293 266 372 269 l 293 266 q 143 303 213 266 q 43 409 74 340 l 43 409 q 24 489 26 446 l 24 489 q 177 718 36 641 l 177 718 q 354 762 258 762 l 354 762 q 611 664 528 762 l 611 664 l 611 665 q 678 538 659 605 q 698 387 698 471 l 698 387 q 622 93 698 205 l 622 93 q 303 -34 536 -34 l 303 -34 q 125 24 196 -34 l 125 24 q 55 185 60 72 m 247 491 l 247 491 q 344 384 253 384 q 436 500 436 384 q 345 616 436 616 l 345 616 q 260 560 284 616 l 260 560 q 247 491 247 530"},G:{ha:821,o:"m 788 35 l 788 28 q 788 26 788 28 l 788 26 l 787 22 l 787 22 l 787 21 q 787 20 787 21 l 787 20 q 675 -12 764 2 q 552 -27 585 -27 q 515 -26 519 -27 l 515 -26 l 490 -28 q 445 -30 451 -30 l 445 -30 q 133 73 240 -30 q 25 365 25 176 q 141 653 25 555 q 454 751 256 751 l 454 751 q 543 745 490 751 q 636 725 596 738 l 636 725 q 719 667 685 705 q 765 583 754 629 l 765 583 q 770 543 767 570 q 774 503 772 516 l 774 503 q 753 496 771 496 l 753 496 l 505 500 q 500 514 503 501 l 500 514 l 500 512 q 466 561 492 552 l 466 561 q 435 565 454 565 q 399 559 416 565 q 371 541 382 552 q 351 515 360 530 q 338 483 342 500 q 330 448 333 466 q 326 412 327 430 q 324 378 325 395 q 324 352 324 362 q 325 338 325 341 l 325 338 l 325 304 q 328 260 325 272 q 334 233 331 248 q 344 210 338 218 l 344 210 q 385 173 363 183 q 454 162 407 162 q 544 176 501 162 l 544 176 l 546 253 l 511 256 l 506 254 l 456 254 l 450 253 l 438 266 q 437 292 437 274 l 437 292 l 437 402 q 448 418 437 410 l 448 418 l 481 418 q 576 417 523 418 l 576 417 l 581 417 q 654 417 629 417 l 654 417 l 683 417 l 694 417 q 793 406 781 417 l 793 406 l 788 35"},O:{ha:803,o:"m 300 396 l 298 371 q 297 369 298 371 l 297 369 l 297 367 q 295 321 295 347 q 300 268 295 296 q 313 211 304 239 q 343 165 323 183 l 343 165 q 391 146 364 146 q 436 154 417 146 q 467 173 454 162 q 488 205 479 185 l 488 205 q 512 370 512 258 l 512 370 q 486 530 512 484 q 407 575 459 575 l 407 575 q 361 563 380 575 q 331 536 341 550 q 310 478 321 522 q 300 396 300 434 l 300 396 m 17 367 l 17 367 l 18 378 q 34 486 24 439 q 65 574 43 533 l 65 574 q 211 711 118 665 q 413 758 305 758 q 609 714 521 758 l 609 714 q 692 649 662 688 l 692 649 q 767 518 749 578 q 785 379 785 458 l 785 379 q 713 112 785 204 l 713 112 l 690 83 q 562 1 645 30 q 397 -28 479 -27 l 397 -28 q 168 30 258 -28 l 168 30 q 17 367 17 128"},D:{ha:805,o:"m 195 738 l 251 738 l 342 740 q 678 661 581 740 l 678 661 q 723 610 698 646 l 723 610 q 793 382 793 507 l 793 382 q 641 54 793 160 l 641 54 q 431 -11 549 -10 l 431 -11 l 429 -13 l 417 -13 l 287 -12 q 65 -16 198 -12 l 65 -16 q 56 25 56 1 l 56 25 l 57 43 l 57 119 l 58 228 l 58 406 q 57 498 57 468 l 57 498 l 57 578 l 57 589 l 57 729 q 110 736 57 733 q 195 738 164 738 l 195 738 m 458 569 l 458 569 q 396 592 430 589 l 396 592 q 365 593 385 592 q 335 594 344 593 l 335 594 q 323 574 326 581 l 323 574 l 314 556 l 314 529 q 318 300 314 444 l 318 300 l 321 159 q 341 141 324 144 l 341 141 q 418 147 391 142 l 418 147 q 515 381 515 182 l 515 381 q 458 569 515 529"},B:{ha:767,o:"m 53 545 l 53 545 l 53 555 l 53 585 q 55 729 53 648 l 55 729 l 54 730 l 81 732 q 246 739 208 739 l 246 739 l 474 739 q 667 690 590 739 l 667 690 q 712 627 695 667 q 729 538 729 588 l 729 538 q 600 375 729 442 l 600 375 q 712 310 673 354 q 750 202 750 266 l 750 202 q 649 30 750 89 l 649 30 q 460 -14 574 -14 l 460 -14 l 314 -12 q 64 -16 220 -12 l 64 -16 q 51 212 51 13 q 53 545 51 411 m 339 136 l 357 136 q 483 225 483 136 l 483 225 q 449 300 483 281 l 449 300 q 355 318 418 316 l 355 318 l 341 318 l 332 291 q 329 192 329 241 q 339 136 329 144 l 339 136 m 462 463 l 462 463 q 472 508 472 481 l 472 508 q 435 577 472 559 q 358 594 398 594 q 318 565 318 594 l 318 565 q 321 458 318 513 l 321 458 l 322 432 q 343 410 323 414 l 343 410 l 367 413 q 462 463 441 422"},Y:{ha:744,o:"m 663 736 l 747 736 l 763 736 q 771 724 768 734 l 771 724 l 756 695 l 756 696 l 724 635 q 631 458 652 502 l 631 458 l 615 426 q 523 243 588 374 l 523 243 q 522 193 522 227 l 522 193 l 522 -8 q 513 -16 520 -16 l 513 -16 l 233 -18 q 222 13 222 -4 l 222 13 l 223 74 l 223 88 l 224 103 l 224 139 q 172 357 224 241 l 172 357 q 139 426 161 382 l 139 426 l 66 572 q 51 602 63 577 q 23 654 38 626 l 23 654 l 23 654 q -16 733 -16 713 l -16 733 q 0 735 -16 735 l 0 735 l 125 735 q 282 734 229 735 l 282 734 q 363 499 297 731 l 363 499 l 385 421 q 490 733 435 554 l 490 733 q 563 737 491 737 l 563 737 l 625 737 q 663 736 647 737 l 663 736"},E:{ha:638,o:"m 55 534 l 56 604 l 53 733 q 57 731 54 733 l 57 731 q 616 738 428 738 l 616 738 q 619 735 618 737 l 619 735 l 619 598 q 618 565 619 578 l 618 565 q 589 557 615 557 l 589 557 l 585 557 q 339 561 467 557 l 339 561 q 338 545 339 557 q 336 529 337 534 l 336 529 l 334 511 q 331 446 332 492 l 331 446 l 482 450 q 539 451 521 451 l 539 451 l 546 451 q 585 449 576 451 q 595 439 595 447 l 595 439 l 594 435 l 594 423 l 597 298 l 596 297 l 596 298 q 359 291 448 291 l 359 291 l 336 291 l 336 172 l 601 181 q 629 174 623 181 l 629 174 q 628 138 628 162 l 628 138 l 632 5 q 621 -9 632 -7 l 621 -9 l 459 -7 q 269 -11 411 -7 l 269 -11 l 188 -13 q 63 -16 104 -16 l 63 -16 l 61 -15 l 62 -15 q 52 -5 57 -10 l 52 -5 l 52 12 l 55 534"},P:{ha:746,o:"m 57 59 l 57 323 l 58 523 l 58 727 q 67 728 59 728 l 67 728 l 85 728 q 101 729 96 728 l 101 729 l 162 731 q 198 732 185 732 l 198 732 l 275 732 l 419 735 q 483 733 448 735 l 483 733 l 487 733 q 508 734 503 734 l 508 734 q 675 672 605 734 l 675 672 q 728 595 708 642 q 748 498 748 548 q 737 413 748 448 q 711 354 727 378 l 711 354 q 461 238 646 255 l 461 238 l 356 234 q 351 52 351 117 l 351 52 l 352 37 l 352 -3 q 344 -12 350 -10 l 344 -12 l 65 -17 q 57 59 57 7 l 57 59 m 484 532 l 484 532 q 381 587 465 583 l 381 587 q 347 587 369 587 l 347 587 q 340 443 341 587 l 340 443 l 339 407 l 340 377 q 446 403 400 378 q 492 492 492 427 l 492 492 q 484 532 492 519"},R:{ha:762,o:"m 206 733 l 273 734 l 430 736 q 520 734 479 736 l 520 734 q 686 683 629 731 q 743 546 743 634 l 743 546 q 707 442 743 485 q 603 366 671 399 l 603 366 q 734 200 711 332 l 734 200 q 743 134 740 171 q 748 84 746 97 l 748 84 l 753 60 q 767 -4 761 16 l 767 -4 l 765 -5 q 613 -11 682 -11 q 492 -8 544 -11 l 492 -8 l 489 -8 q 457 136 474 -8 l 457 136 l 454 157 q 435 229 452 210 q 377 248 418 248 l 377 248 l 371 247 l 345 247 l 345 99 l 345 83 l 345 -6 q 338 -12 344 -11 l 338 -12 q 186 -14 284 -14 q 57 -15 88 -14 l 57 -15 l 54 -14 l 53 -14 q 50 -13 52 -14 l 50 -13 l 51 31 l 51 46 l 53 249 l 53 284 l 53 321 l 54 447 l 54 464 l 53 575 q 55 730 53 575 l 55 730 q 83 734 55 734 l 83 734 l 114 734 l 144 734 l 206 733 m 770 -2 l 770 -2 l 767 -4 l 767 -3 q 770 -2 767 -2 m 767 -4 l 767 -4 l 767 -4 q 767 -4 767 -4 l 767 -4 m 454 575 l 454 575 q 375 588 424 588 l 375 588 l 347 588 q 342 506 342 580 q 344 406 342 431 l 344 406 q 497 511 497 409 l 497 511 q 454 575 497 555"},U:{ha:789,o:"m 754 407 l 755 378 l 753 241 q 733 130 753 178 q 680 52 713 82 l 680 52 q 413 -30 589 -30 q 138 56 236 -30 l 138 56 q 79 133 103 85 q 51 241 56 181 l 51 241 q 53 618 53 445 l 53 618 q 51 669 51 618 q 55 733 51 721 l 55 733 l 65 733 q 261 737 137 737 l 261 737 q 293 734 270 735 q 325 733 316 734 l 325 733 l 340 731 q 345 465 344 634 l 345 465 l 342 269 q 398 171 342 171 l 398 171 q 439 192 422 171 q 456 239 455 213 l 456 239 l 458 244 l 459 409 l 460 423 q 457 642 460 537 l 457 642 l 456 678 q 455 716 455 699 q 460 740 455 733 l 460 740 q 745 738 649 740 l 745 738 q 753 732 748 735 l 753 732 l 753 732 l 758 729 q 754 491 754 636 l 754 491 l 754 407"},C:{ha:760,o:"m 24 389 l 24 389 q 63 557 36 500 l 63 557 q 219 710 115 665 l 219 710 q 419 751 311 751 l 419 751 q 685 651 601 751 l 685 651 q 743 504 735 592 l 743 504 l 747 458 q 642 451 739 451 l 642 451 l 564 452 l 558 452 l 516 453 l 504 452 l 494 452 q 473 492 480 452 q 452 545 466 532 q 418 558 438 558 q 385 551 399 558 q 361 535 371 544 q 346 508 352 525 l 346 508 q 332 444 334 478 q 329 368 329 410 l 329 368 l 329 356 l 327 307 q 403 169 327 172 l 403 169 q 431 176 423 169 l 431 176 q 467 250 452 194 l 467 250 q 476 270 471 262 l 476 270 l 494 270 l 517 269 l 596 269 l 620 270 l 666 269 l 694 269 l 723 269 l 743 269 q 751 258 749 268 l 751 258 l 750 242 q 723 138 745 185 l 723 138 q 592 10 681 52 q 396 -32 503 -32 l 396 -32 q 117 78 210 -32 q 24 389 24 188"},T:{ha:644,o:"m 652 593 l 653 554 q 649 538 653 538 l 649 538 q 473 540 649 538 l 473 540 q 472 392 472 492 q 472 252 472 291 l 472 252 l 474 -7 q 464 -14 472 -14 l 464 -14 l 361 -13 l 361 -13 l 329 -13 l 239 -13 q 185 -13 203 -13 l 185 -13 l 177 -6 q 170 2 176 -5 l 170 2 q 174 193 170 45 l 174 193 l 179 453 l 178 465 q 172 522 175 513 q 159 532 168 531 q 146 533 150 533 l 146 533 l 126 532 l 5 534 q -1 591 -1 546 l -1 591 l 0 634 l 0 647 q -2 730 -1 725 l -2 730 q 2 729 -1 730 l 2 729 l 624 735 q 647 732 643 735 q 652 722 652 729 l 652 722 l 652 593"},I:{ha:411,o:"m 49 -1 l 50 52 q 56 190 50 151 l 56 190 q 62 618 56 402 l 62 618 q 60 680 60 649 l 60 680 l 60 696 q 58 723 58 711 q 61 738 58 735 l 61 738 q 244 732 165 732 q 352 735 322 732 l 352 735 q 353 727 353 733 l 353 727 l 350 727 l 350 550 l 353 152 q 354 145 353 148 l 354 145 l 354 144 q 356 138 356 141 l 356 138 l 360 -4 q 351 -13 357 -10 l 351 -13 l 334 -13 l 61 -17 q 48 -10 56 -15 l 48 -10 l 49 -1"},N:{ha:843,o:"m 794 342 l 794 342 l 794 309 l 794 128 l 795 42 l 795 18 l 795 -5 q 771 -9 792 -9 l 771 -9 l 759 -9 l 605 -11 q 460 -10 508 -11 l 460 -10 q 407 132 453 -2 l 407 132 l 313 379 l 296 377 l 295 327 l 295 195 l 297 63 l 297 8 q 288 -15 297 -14 l 288 -15 q 195 -14 239 -14 l 195 -14 l 180 -14 l 106 -16 l 97 -16 l 62 -17 l 60 -16 q 44 6 44 0 l 44 6 l 44 15 l 44 25 l 47 215 q 53 689 47 529 l 53 689 l 54 730 q 390 738 54 734 l 390 738 q 399 716 393 736 l 399 716 l 399 718 l 402 708 q 490 470 438 604 q 542 333 542 336 l 542 333 l 559 334 l 561 732 q 632 736 561 736 l 632 736 l 755 734 l 791 734 q 794 342 794 572"},a:{ha:769,o:"m 253 321 l 275 324 l 280 324 l 292 324 q 318 326 309 324 l 318 326 l 344 330 q 425 366 412 334 l 425 366 q 432 405 432 381 l 432 405 q 429 424 429 410 q 415 453 429 438 q 382 468 401 468 l 382 468 l 380 468 q 333 388 333 468 l 333 388 q 325 385 331 384 q 298 386 319 386 l 298 386 l 46 386 q 63 459 48 420 l 63 459 q 175 567 92 534 q 339 603 258 600 l 339 603 l 369 604 l 384 606 q 390 604 387 606 l 390 604 l 396 604 l 418 605 q 449 602 425 605 l 449 602 l 463 600 q 474 600 467 600 q 505 596 481 600 q 563 580 528 593 l 563 580 q 708 400 683 533 l 708 400 q 719 275 719 344 l 719 275 q 722 255 722 264 l 722 255 l 720 221 l 720 165 q 720 156 720 164 l 720 156 l 719 123 l 719 119 q 721 112 721 116 l 721 112 l 720 107 l 720 97 q 734 9 720 51 l 734 9 l 739 -1 l 519 -1 l 501 -1 q 471 -1 481 -1 l 471 -1 q 441 79 456 28 l 441 79 q 420 49 435 65 q 397 32 404 32 l 397 32 q 287 -8 325 -3 l 287 -8 q 227 -18 231 -18 q 223 -18 223 -18 l 223 -18 q 47 63 106 -18 l 47 63 q 17 160 17 105 l 17 160 q 127 305 17 278 l 127 305 q 237 319 156 312 l 237 319 l 253 321 m 436 196 l 436 211 l 436 227 q 432 273 436 251 l 432 273 q 401 260 421 268 q 368 248 380 253 q 346 230 356 243 q 336 194 336 217 q 350 153 336 172 q 382 135 365 135 l 382 135 q 434 161 418 135 l 434 161 l 435 166 l 436 196"},u:{ha:751,o:"m 337 584 l 337 537 l 336 227 q 372 177 336 177 l 372 177 q 402 230 402 177 l 402 230 l 402 583 l 563 584 l 722 584 l 722 0 l 449 0 l 426 80 q 254 -18 363 -18 l 254 -18 q 97 36 161 -18 l 97 36 l 97 40 q 77 57 89 42 q 58 84 64 73 l 58 84 q 26 253 26 142 l 26 253 l 27 269 l 27 583 l 182 583 l 337 584"},l:{ha:376,o:"m 31 0 l 30 767 l 154 767 q 330 766 211 767 l 330 766 l 330 0 l 31 0"}," ":{ha:350,o:""}},resolution:1e3,familyName:"Bowlby",ascender:1111,descender:-455,underlinePosition:0,underlineThickness:0,boundingBox:{yMin:-300,yMax:1e3,xMin:0,xMax:1e3}}});function Xh(e,t,i,r,a){let n=[0,1,2].map(M=>Math.ceil((i[M]-t[M])/r)+1),[s,o,l]=n,h=new Float32Array(s*o*l).fill(9),u=(M,b,E)=>M+s*(b+o*E),c=4;for(let M=0;M<l;M+=c)for(let b=0;b<o;b+=c)for(let E=0;E<s;E+=c){let p=e(t[0]+(E+1.5)*r,t[1]+(b+1.5)*r,t[2]+(M+1.5)*r),x=Math.abs(p)>r*4.6;for(let R=M;R<Math.min(l,M+c);R++)for(let A=b;A<Math.min(o,b+c);A++)for(let C=E;C<Math.min(s,E+c);C++)h[u(C,A,R)]=x?p:e(t[0]+C*r,t[1]+A*r,t[2]+R*r)}let d=new Int32Array(s*o*l).fill(-1),g=[],v=[],_=[],f=[],m=r*.6;for(let M=0;M<l-1;M++)for(let b=0;b<o-1;b++)for(let E=0;E<s-1;E++){let p=0,x=0,R=0,A=0,C=j=>h[u(E+(j&1),b+(j>>1&1),M+(j>>2&1))];for(let j=0;j<8;j++)for(let ce of[1,2,4])if(!(j&ce)){let Re=C(j),ie=C(j|ce);if(Re<0!=ie<0){let de=Re/(Re-ie);x+=(j&1)+(ce===1?de:0),R+=(j>>1&1)+(ce===2?de:0),A+=(j>>2&1)+(ce===4?de:0),p++}}if(!p)continue;let I=t[0]+(E+x/p)*r,D=t[1]+(b+R/p)*r,U=t[2]+(M+A/p)*r,F=e(I+m,D,U)-e(I-m,D,U),G=e(I,D+m,U)-e(I,D-m,U),z=e(I,D,U+m)-e(I,D,U-m),ee=Math.hypot(F,G,z)||1;F/=ee,G/=ee,z/=ee;let X=Math.min(1,Math.max(0,e(I+F*.16,D+G*.16,U+z*.16)/.16*.75+.25));d[u(E,b,M)]=g.length/3,g.push(I,D,U),v.push(F,G,z),_.push(...a(I,D,U,F,G,z,X))}let y=(M,b,E,p,x)=>{M<0||b<0||E<0||p<0||(x?f.push(M,b,E,M,E,p):f.push(M,E,b,M,p,E))};for(let M=1;M<l-1;M++)for(let b=1;b<o-1;b++)for(let E=1;E<s-1;E++){let p=h[u(E,b,M)]<0;p!==h[u(E+1,b,M)]<0&&y(d[u(E,b-1,M-1)],d[u(E,b,M-1)],d[u(E,b,M)],d[u(E,b-1,M)],p),p!==h[u(E,b+1,M)]<0&&y(d[u(E-1,b,M-1)],d[u(E-1,b,M)],d[u(E,b,M)],d[u(E,b,M-1)],p),p!==h[u(E,b,M+1)]<0&&y(d[u(E-1,b-1,M)],d[u(E,b-1,M)],d[u(E,b,M)],d[u(E-1,b,M)],p)}let T=new It;return T.setAttribute("position",new lt(g,3)),T.setAttribute("normal",new lt(v,3)),T.setAttribute("color",new lt(_,3)),T.setIndex(f),T}function Bn(e={}){let t=new er({vertexColors:!e.color,color:e.color||"#fff",roughness:.56,metalness:0,clearcoat:.55,clearcoatRoughness:.38,envMapIntensity:1.05,emissive:"#ff5a10",emissiveIntensity:0}),i=(e.freq||9).toFixed(2),r=(e.amp||.5).toFixed(2);return t.customProgramCacheKey=()=>"crispy"+i+"_"+r,t.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOb;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOb=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOb; uniform mat3 normalMatrix;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float bl(vec3 p){float a=n3(p*${i});float b=n3(p*${i}*2.7+4.);return smoothstep(.35,.95,a)*.7+b*.35;}`).replace("#include <color_fragment>",`#include <color_fragment>
{float q=n3(vOb*3.1+2.),r=bl(vOb);diffuseColor.rgb*=mix(vec3(.62,.46,.38),vec3(1.22,1.16,1.05),smoothstep(.25,.75,q));diffuseColor.rgb*=.78+.42*r;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.012;float b0=bl(vOb);vec3 g=vec3(bl(vOb+vec3(e,0,0))-b0,bl(vOb+vec3(0,e,0))-b0,bl(vOb+vec3(0,0,e))-b0)/e;g=normalMatrix*g*.09*${r};normal=normalize(normal-(g-dot(g,normal)*normal));}`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
clearcoatNormal=normalize(mix(clearcoatNormal,normal,.55));`)},t}function ov(e=1.05){let t=new Ot,i=[Wt(Qe(-.15,0,0),Qe(.95,.5,.49)),Wt(Qe(-.6,.04,.06),Qe(.5,.47,.43),.2),Wt(Qe(.36,.06,.03),Qe(.52,.47,.43),.2),Wt(Qe(-.1,-.14,0),Qe(.72,.42,.44),.2),Wt(Qe(.99,.13,0),Qe(.38,.345,.32),.22),Wt(Qe(.97,-.02,.15),Qe(.25,.23,.19),.14),Cr(Qe(1.1,.07,0),Qe(1.44,.015,0),.2,.16,.14),Wt(Qe(1.49,.015,0),Qe(.055,.175,.185),.035),Cr(Qe(1.02,-.17,0),Qe(1.27,-.2,0),.14,.09,.1),Wt(Qe(1.12,.3,.15),Qe(.12,.06,.1),.08),Wt(Qe(.47,-.18,.3),Qe(.28,.3,.2),.16),Cr(Qe(.5,-.3,.33),Qe(.76,-.63,.37),.16,.1,.12),Cr(Qe(.76,-.63,.37),Qe(1.06,-.66,.36),.1,.078,.06),Wt(Qe(-.68,-.1,.29),Qe(.36,.37,.23),.16),Cr(Qe(-.78,-.25,.33),Qe(-1.03,-.56,.39),.2,.115,.12),Cr(Qe(-1.03,-.56,.39),Qe(-1.36,-.6,.38),.11,.08,.06),Km(Qe(.79,.55,.27),Qe(-.3,.85,.33),Qe(1,.3,.25),Qe(.27,.165,.058),.07)],r=Do(i),a=(A,C,I)=>r(A,C,Math.abs(I)),n=dr("#E8842A"),s=dr("#B53C0E"),o=dr("#6A1A06"),l=dr("#2A0A04"),h=Bn({freq:7.5,amp:e}),u=Xh(a,Qe(-1.56,-.86,-.68),Qe(1.66,.92,.68),.031,(A,C,I,D,U,F,G)=>{let z=Pr(s,n,tr(-.35,.8,U*.75+.25+.12*Math.sin(A*4)));return z=Pr(z,o,(1-G)*.95),z=Pr(z,o,tr(.62,.86,C)*.8),z=Pr(z,l,Math.max(tr(1.02,1.1,A)*tr(-.5,-.56,C),tr(-1.27,-1.36,A)*tr(-.42,-.5,C))),z=Pr(z,dr("#F0A05A"),tr(1.46,1.5,A)*.55),z}),c=He(u,h);t.add(c);let d=ft("#2A0A06",.35,{clearcoat:1}),g=new ti(1,28,20);for(let A of[1,-1])t.add(He(g,d,[1.537,.03,.068*A],[0,0,0],[.018,.05,.03]));let v=new Tn(Array.from({length:30},(A,C)=>{let I=C/29,D=I*Math.PI*3.6;return new O(-1.02-I*.3,.2+Math.sin(D)*.1+I*.1,Math.cos(D)*.1*(I<.1?I*10:1))})),_=Bn({color:"#A8380F"});t.add(He(new go(v,70,.034,10),_));let f=ft("#D9BE62",.38,{clearcoat:.5}),m=ft("#9A7A2C",.5);t.add(He(new Qt(.062,.066,4.05,20),f,[.06,.02,0],[0,0,Math.PI/2]));for(let A of[-1.86,-1.5,1.74,2.02])t.add(He(new Rn(.065,.014,8,24),m,[A,.02,0],[0,Math.PI/2,0]));let y=new ti(.15,32,24),T=y.attributes.position;for(let A=0;A<T.count;A++){let C=T.getY(A)/.15,I=Math.hypot(T.getX(A),T.getZ(A))/.15;T.setY(A,T.getY(A)-Math.sign(C)*.045*Math.exp(-I*I*9))}y.computeVertexNormals();let M=new Ot;M.add(He(y,ft("#C40C1C",.22,{clearcoat:1,clearcoatRoughness:.05})),He(new Qt(.009,.012,.09,8),ft("#4A2A12"),[.01,.15,0],[0,0,-.25]),He(g,ft("#2E9A3C",.4,{clearcoat:.6}),[.07,.17,.02],[.3,.2,.4],[.065,.01,.032])),M.position.set(1.42,-.255,0),M.rotation.set(.35,0,-.25),t.add(M);let b=new Ot,E=new Ot,p=ft("#fff",.12,{clearcoat:1}),x=ft("#120405",.08,{clearcoat:1}),R=[];for(let A of[1,-1]){b.add(He(new Rn(.066,.015,10,24,Math.PI),d,[1.2,.235,.243*A],[-.12*A,.72*A,Math.PI],[1,.7,1])),E.add(He(g,p,[1.17,.25,.205*A],[0,0,0],[.105,.115,.1]));let C=He(g,x,[1.232,.255,.262*A],[0,0,0],[.043,.048,.043]);R.push(C),E.add(C),E.add(He(new Mu(.018,.13,6,10),d,[1.2,.4,.22*A],[.9*A,.4*A,-.95]))}for(let A of[1,-1])t.add(He(g,new er({color:"#ff5c7a",roughness:.7,transparent:!0,opacity:.5,emissive:"#ff3b5c",emissiveIntensity:.08}),[1.22,.085,.292*A],[0,.45*A,0],[.085,.055,.02]));return E.visible=!1,t.add(b,E),{G:t,skin:h,tail:_,sleep:b,wake:E,pupils:R}}function lv(){let e=new Ol,t=(i,r,a,n)=>{let s=new Dt(new ei(...n),new Ni({color:new je(i).multiplyScalar(r),side:kt}));s.position.set(...a),s.lookAt(0,0,0),e.add(s)};return e.background=new je("#2b1512"),t("#fff2dc",9,[-2,6,4],[5,2.4]),t("#ffffff",5,[5,3,3],[1.2,4]),t("#ff7a2a",3.2,[0,-5,2],[8,3]),t("#7aa8ff",5,[-5,2,-5],[3,5]),t("#ffd9a0",2,[-6,0,4],[2,5]),e}function hv(){let e=(()=>{let o=7;return(l,h)=>(o=o*16807%2147483647,l+o/2147483647*(h-l))})(),t=(o,l,h=64)=>He(new uh(o.map(u=>new me(...u)),h),l),i=new ti(1,32,24),r=()=>t([[0,0],[1.15,0],[1.5,.12],[1.62,.2],[1.6,.235],[1.45,.17],[1.1,.06],[0,.06]],ft("#fff",.18,{clearcoat:1,side:kt})),a=new Ot;{let o=Do([Wt(Qe(-.25,.5,0),Qe(.72,.52,.56)),Wt(Qe(.15,.5,.05),Qe(.62,.42,.46),.2),Cr(Qe(.4,.5,0),Qe(1.12,.66,0),.33,.17,.22),Wt(Qe(-.7,.42,.1),Qe(.35,.36,.38),.2)]);a.add(r(),He(Xh(o,Qe(-1.3,-.2,-.8),Qe(1.5,1.2,.8),.035,(h,u,c,d,g,v,_)=>Pr(Pr(dr("#A83A0C"),dr("#E58A2C"),tr(-.3,.9,g)),dr("#5A1705"),1-_+tr(.85,1.15,h)*.5)),Bn({freq:10,amp:.7})));let l=ft("#F2E2C4",.4,{clearcoat:.4});a.add(He(new Qt(.075,.09,.5,18),l,[1.36,.72,0],[0,0,-1.36]),He(i,l,[1.6,.82,.06],[0,0,0],[.12,.1,.1]),He(i,l,[1.62,.72,-.06],[0,0,0],[.11,.1,.1]));for(let h=0;h<9;h++)a.add(He(i,ft("#3FA046",.5),[e(-1.2,1.1),.1,e(.75,1.15)],[e(0,3),e(0,3),0],[.1,.03,.06]))}let n=new Ot;{let o=document.createElement("canvas");o.width=o.height=512;let l=o.getContext("2d");l.fillStyle="#E9B587",l.fillRect(0,0,512,512),l.translate(256,256);for(let v=0;v<1500;v++){let _=v/1500,f=_*21,m=_*236;l.fillStyle=`hsl(${18+Math.sin(f*5)*5},${52+Math.sin(v)*8}%,${(Math.floor(f/Math.PI)%2?58:80)+Math.sin(v*1.7)*4}%)`,l.beginPath(),l.arc(Math.cos(f)*m,Math.sin(f)*m,13,0,7),l.fill()}l.fillStyle="#4FA04A";for(let v=0;v<46;v++){let _=e(0,6.3),f=e(0,60);l.beginPath(),l.ellipse(Math.cos(_)*f,Math.sin(_)*f,9,4,_,0,7),l.fill()}l.lineWidth=20,l.strokeStyle="#7A2408",l.beginPath(),l.arc(0,0,246,0,7),l.stroke();let h=new Ar(o);h.colorSpace=qt,h.anisotropy=8;let u=new er({map:h,roughness:.45,clearcoat:.7,clearcoatRoughness:.3}),c=Bn({color:"#B4440F",freq:8,amp:.8}),d=new ei(4.6,2.3,60,24),g=d.attributes.position;for(let v=0;v<g.count;v++){let _=g.getX(v),f=g.getY(v);g.setZ(v,.07*Math.cos(f*2.4)+.015*Math.sin(_*26)),g.setY(v,f*Math.sqrt(Math.max(.02,1-(_/2.4)**2)))}d.computeVertexNormals(),n.add(He(d,ft("#1F7A34",.4,{clearcoat:.5,side:kt}),[0,-.05,.1],[-Math.PI/2,0,.1])),[[-.95,.62,-.2,.62],[-.1,.6,.1,.6],[.78,.56,.38,.56]].forEach(([v,_,f,m])=>{let y=new Ot;y.add(He(new Qt(m,m,.3,72,1,!0),c,[0,0,0],[Math.PI/2,0,0]),He(new ih(m*.985,72),u,[0,0,.15]),He(new Rn(m*.97,.045,12,72),c,[0,0,.15])),y.position.set(v,_,f),y.rotation.set(-.32,.3,v),n.add(y)})}let s=new Ot;{let o=ft("#1b1718",.42,{metalness:.5,clearcoat:.4,side:kt}),l=ft("#6A3A1A",.6),h=t([[0,0],[1.3,0],[1.62,.22],[1.7,.22],[1.7,.28],[1.58,.28],[1.26,.08],[0,.08]],o);h.scale.set(1,1,.78),s.add(h,He(new Qt(1.75,1.75,.14,60),l,[0,-.09,0],[0,0,0],[1.12,1,.86]));let u=new An(1,1),c=u.attributes.position;for(let y=0;y<c.count;y++){let T=1+.22*Math.sin(c.getX(y)*9+c.getY(y)*7+c.getZ(y)*5);c.setXYZ(y,c.getX(y)*T,c.getY(y)*T,c.getZ(y)*T)}u.computeVertexNormals();let d=420,g=new Kr(u,ft("#ffffff",.4,{clearcoat:.7}),d),v=new Vt,_=["#8E3F12","#B5601E","#6B2A0C","#CF8A3C","#A24A14","#C41E1E","#4F9E3A","#F0E2C8"];for(let y=0;y<d;y++){let T=e(0,6.283),M=Math.sqrt(e(0,1))*1.24,b=e(.055,.115),E=y<d*.86?Math.floor(e(0,5)):5+Math.floor(e(0,3));v.position.set(Math.cos(T)*M,.1+(1-(M/1.3)**2)*e(.1,.42),Math.sin(T)*M*.76),v.rotation.set(e(0,6),e(0,6),e(0,6)),v.scale.set(b,b*e(.5,.9),b*e(.7,1.2)),E>5&&v.scale.multiplyScalar(.7),v.updateMatrix(),g.setMatrixAt(y,v.matrix),g.setColorAt(y,new je(_[E]))}s.add(g);let f=Do([Wt(Qe(0,0,0),Qe(.5,.09,.42)),Wt(Qe(.34,-.01,.16),Qe(.26,.07,.22),.12),Wt(Qe(-.34,-.01,.1),Qe(.25,.07,.26),.12),Wt(Qe(.05,-.01,-.3),Qe(.3,.07,.2),.12)]);s.add(He(Xh(f,Qe(-.75,-.2,-.7),Qe(.75,.25,.7),.035,()=>[1,.98,.94]),new er({vertexColors:!0,roughness:.3,clearcoat:.8}),[.05,.53,.12],[.18,.2,0]),He(i,ft("#FF9D00",.12,{clearcoat:1}),[.05,.62,.14],[0,0,0],[.2,.15,.2]));let m=ft("#4C9A2A",.35,{clearcoat:.8});s.add(He(new ti(.2,28,18,0,6.3,0,Math.PI/2),m,[1.05,.36,.55],[2.5,0,-.3]),He(new ih(.185,28),ft("#D9E27A",.25,{clearcoat:1}),[1.05,.37,.555],[-.62,0,-.3]))}return{pata:[a,"#F2B705",[0,.42,0],3.5],belly:[n,"#0B5B32",[0,.42,.1],3.75],sisig:[s,"#B80E22",[0,.16,0],3.75]}}var Qe,Jm,Wt,Cr,Km,Do,dr,Pr,tr,ft,He,cv=Xt(()=>{xi(),Qe=(e,t,i)=>[e,t,i],Jm=(e,t,i)=>{let r=Math.max(i-Math.abs(e-t),0)/i;return Math.min(e,t)-r*r*i*.25},Wt=(e,t,i=.12)=>({k:i,f:(r,a,n)=>{r-=e[0],a-=e[1],n-=e[2];let s=Math.hypot(r/t[0],a/t[1],n/t[2]),o=Math.hypot(r/(t[0]*t[0]),a/(t[1]*t[1]),n/(t[2]*t[2]));return o<1e-6?-Math.min(...t):s*(s-1)/o}}),Cr=(e,t,i,r,a=.12)=>{let n=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=n[0]*n[0]+n[1]*n[1]+n[2]*n[2];return{k:a,f:(o,l,h)=>{o-=e[0],l-=e[1],h-=e[2];let u=Math.min(1,Math.max(0,(o*n[0]+l*n[1]+h*n[2])/s));return Math.hypot(o-n[0]*u,l-n[1]*u,h-n[2]*u)-(i+(r-i)*u)}}},Km=(e,t,i,r,a)=>{let n=c=>{let d=Math.hypot(...c);return c.map(g=>g/d)},s=n(t),o=n(i),l=s[0]*o[0]+s[1]*o[1]+s[2]*o[2];o=n(o.map((c,d)=>c-s[d]*l));let h=[s[1]*o[2]-s[2]*o[1],s[2]*o[0]-s[0]*o[2],s[0]*o[1]-s[1]*o[0]],u=Wt([0,0,0],r,a);return{k:a,f:(c,d,g)=>(c-=e[0],d-=e[1],g-=e[2],u.f(c*s[0]+d*s[1]+g*s[2],c*h[0]+d*h[1]+g*h[2],c*o[0]+d*o[1]+g*o[2]))}},Do=e=>(t,i,r)=>{let a=e[0].f(t,i,r);for(let n=1;n<e.length;n++)a=Jm(a,e[n].f(t,i,r),e[n].k);return a},dr=e=>{let t=new je(e);return[t.r,t.g,t.b]},Pr=(e,t,i)=>(i=Math.min(1,Math.max(0,i)),e.map((r,a)=>r+(t[a]-r)*i)),tr=(e,t,i)=>(i=Math.min(1,Math.max(0,(i-e)/(t-e))),i*i*(3-2*i)),ft=(e,t=.5,i={})=>new er({color:e,roughness:t,...i}),He=(e,t,i=[0,0,0],r=[0,0,0],a=[1,1,1])=>{let n=new Dt(e,t);return n.position.set(...i),n.rotation.set(...r),n.scale.set(...a),n}});function ir(e,t,i,{n:r=260,v:a=60,c1:n=Bi(Uo),c2:s=n,trail:o=10,life:l=2.4,g:h=9,drag:u=1.15,size:c=1.6,core:d=!0,gain:g=1.6,tw:v=.8,delay:_=0,flat:f=0,gap:m=.035}={}){let y=wi(n,g),T=wi(s,g),M=re(0,6);for(let b=0;b<r;b++){let E=1-2*(b+.5)/r,p=Math.sqrt(1-E*E),x=b*2.399963+M,R=d&&b%4===0,A=a*(R?.5:1)*re(.92,1.06),C=l*re(.75,1.15),I=R?T:y,D=Math.cos(x)*p*A,U=E*A*(1-f)+a*.06,F=Math.sin(x)*p*A;for(let G=0;G<o;G++)e.put(i.x,i.y,i.z,D,U,F,I,t+_,C,u,c*(G?.8:1.25),h,G*m,G?v:v*.5,2.6)}}function uv(e,t,i='400 200px "Bowlby One", Impact, sans-serif'){let r=document.createElement("canvas"),a=r.getContext("2d",{willReadFrequently:!0});a.font=i;let n=Math.ceil(a.measureText(e).width)+10;r.width=n,r.height=230,a.font=i,a.textBaseline="middle",a.fillStyle="#fff",a.fillText(e,5,115);let s=a.getImageData(0,0,n,230).data,o=[];for(let l=0;l<230;l+=t)for(let h=0;h<n;h+=t)s[(l*n+h)*4+3]>128&&o.push([(h-n/2)/n,(115-l)/n,1-l/230]);return o}function zn(e,t,i,r,a,{c:n,step:s=7,life:o=2.6,g:l=3,size:h=1.8,drag:u=2.3,gain:c=1.8,trail:d=4,cols:g,z:v=0,tw:_=.6}={}){let f=wi(n||Bi(Uo),c),m=g&&g.map(y=>wi(y,c));for(let[y,T,M]of uv(r,s)){let b=m?m[Math.min(m.length-1,Math.max(0,Math.floor((1-M-.16)*m.length*1.4+re(-.3,.3))))]:f,E=o*re(.85,1.15);for(let p=0;p<d;p++)e.put(i.x,i.y,i.z,y*a*u,T*a*u,re(-v,v)*u,b,t+(v?re(0,.1):0),E,u,h*re(.8,1.2),l,p*.05,_,p?6:0)}}function dv(e=256){let t=document.createElement("canvas");t.width=t.height=e;let i=t.getContext("2d"),r=i.createImageData(e,e),a=(o,l)=>{let h=Math.sin(o*127.1+l*311.7)*43758.5453;return h-Math.floor(h)},n=(o,l)=>{let h=Math.floor(o),u=Math.floor(l),c=o-h,d=l-u,g=c*c*(3-2*c),v=d*d*(3-2*d);return(a(h,u)*(1-g)+a(h+1,u)*g)*(1-v)+(a(h,u+1)*(1-g)+a(h+1,u+1)*g)*v};for(let o=0;o<e;o++)for(let l=0;l<e;l++){let h=l/e*2-1,u=o/e*2-1,c=Math.hypot(h,u*1.12),d=0,g=.5,v=3.2;for(let m=0;m<6;m++)d+=g*n(h*v+9,u*v+5),g*=.52,v*=2.05;let _=Math.max(0,Math.min(1,(1-c)*1.5+(d-.52)*1.9))*Math.max(0,Math.min(1,(1-c)*3.2)),f=(o*e+l)*4;r.data[f]=r.data[f+1]=Math.min(255,d*300),r.data[f+2]=Math.max(0,Math.min(255,(1-(u*.5+.5))*200+(d-.4)*260)),r.data[f+3]=255*_}i.putImageData(r,0,0);let s=new Ar(t);return s.colorSpace=ji,s.premultiplyAlpha=!1,s}var re,Bi,fi,Da,jh,wi,Uo,Yh,Zm=Xt(()=>{xi(),re=(e,t)=>e+Math.random()*(t-e),Bi=e=>e[Math.random()*e.length|0],fi=Math.PI*2,Da=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+17.1;a*=.5;}return s;}`,jh=class{constructor(e,t){this.n=e,this.i=0;let i=this.g=new It,r=(a,n)=>{let s=new ui(new Float32Array(e*n),n);return s.setUsage(jc),i.setAttribute(a,s),s};this.P=r("position",3),this.V=r("aV",3),this.C=r("aC",3),this.A=r("aA",4),this.B=r("aB",4);for(let a=0;a<e;a++)this.A.array[a*4]=-999;this.m=new Ct({transparent:!0,depthWrite:!1,blending:Gi,uniforms:{t:{value:0},px:{value:t},mx:{value:60},gain:{value:1}},vertexShader:`attribute vec3 aV,aC;attribute vec4 aA,aB;uniform float t,px,mx;varying vec3 c;varying float a;
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float u=t-aA.x-aB.y,L=aA.y,k=aA.z;c=aC;a=0.;gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;if(u<0.||u>L)return;
      float e=1.-exp(-k*u);vec3 p=position+aV*e/k-vec3(0.,aB.x,0.)*(u/k-e/(k*k));vec4 mv=viewMatrix*vec4(p,1.);float q=u/L;
      a=(1.-q*q)*exp(-aB.y*aB.w);float tw=aB.z;if(tw>0.){float f=h(floor(t*22.)+aA.x*91.+position.x+aV.x*7.+aV.y*3.);a*=mix(1.,f*1.7,tw*smoothstep(.25,.6,q+step(50.,L)));}
      c*=1.+2.5*exp(-u*9.);a*=mix(1.,smoothstep(3.,75.,-mv.z),step(.3,aA.w));gl_Position=projectionMatrix*mv;float s=aA.w*px/-mv.z*(1.-.5*q)*(1.-.55*clamp(aB.y*2.,0.,1.));if(s<1.5){a*=max(s/1.5,.12);s=1.5;}gl_PointSize=min(s,mx);}`,fragmentShader:"uniform float gain;varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.||a<=0.)discard;float k=exp(-d*d*5.);gl_FragColor=vec4((c*k+vec3(1.)*pow(k,7.)*.7*dot(c,vec3(.4)))*a*gain,1.);}"}),this.o=new co(i,this.m),this.o.frustumCulled=!1,this.lo=1/0,this.hi=-1}put(e,t,i,r,a,n,s,o,l,h,u,c=0,d=0,g=0,v=2.6){let _=this.i;this.i=(_+1)%this.n;let f=_*3,m=_*4;this.P.array[f]=e,this.P.array[f+1]=t,this.P.array[f+2]=i,this.V.array[f]=r,this.V.array[f+1]=a,this.V.array[f+2]=n,this.C.array[f]=s.r,this.C.array[f+1]=s.g,this.C.array[f+2]=s.b,this.A.array[m]=o,this.A.array[m+1]=l,this.A.array[m+2]=h,this.A.array[m+3]=u,this.B.array[m]=c,this.B.array[m+1]=d,this.B.array[m+2]=g,this.B.array[m+3]=v,this.lo=Math.min(this.lo,_),this.hi=Math.max(this.hi,_)}tick(e){this.m.uniforms.t.value=e;for(let[t,i]of[[this.P,3],[this.V,3],[this.C,3],[this.A,4],[this.B,4]])t.clearUpdateRanges(),this.hi>=0&&(t.addUpdateRange(this.lo*i,(this.hi-this.lo+1)*i),t.needsUpdate=!0);this.lo=1/0,this.hi=-1}wipe(){for(let e=0;e<this.n;e++)this.A.array[e*4]=-1e9;this.lo=0,this.hi=this.n-1}},wi=(e,t=1)=>new je(e).multiplyScalar(t),Uo=["#ffb429","#ff3b3b","#46ff7a","#ffe9c0","#ff5ec4","#ff7a1a","#4fc3ff","#b98cff"],Yh=class{constructor(e,t,i){this.n=e,this.i=0;let r=new ei(1,1),a=this.g=new yo;a.index=r.index,a.setAttribute("position",r.attributes.position),a.setAttribute("uv",r.attributes.uv);let n=(s,o)=>{let l=new Er(new Float32Array(e*o),o);return a.setAttribute(s,l),l};this.P=n("aP",4),this.V=n("aV",4),this.L=n("aL",4),a.instanceCount=e;for(let s=0;s<e;s++)this.L.array[s*4]=-999;this.m=new Ct({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},map:{value:t},lp:{value:new O(0,-9999,0)},lc:{value:new je(0,0,0)},lr:{value:60},base:{value:new je("#0d0c1c")},top:{value:new je("#39446e")},hz:{value:new je(.03,.02,.045)},op:{value:1},near:{value:i?1.2:70}},vertexShader:"attribute vec4 aP,aV,aL;uniform float t,near;varying float vD;varying vec2 u;varying float a;varying vec3 w;void main(){u=uv;float q=t-aL.x;a=0.;gl_Position=vec4(2.);if(q<0.||q>aL.y)return;float f=q/aL.y,s=aP.w*(1.+aL.z*sqrt(f));vec3 c=aP.xyz+aV.xyz*(1.-exp(-q*.9))/.9;vec4 mv=viewMatrix*vec4(c,1.);float r=aV.w+q*.05*sign(aV.w-3.);vec2 p=position.xy*s;p=vec2(p.x*cos(r)-p.y*sin(r),p.x*sin(r)+p.y*cos(r));mv.xy+=p;w=c;vD=-mv.z;a=aL.w*min(1.,q*5.+step(500.,aL.y))*pow(1.-f,1.4)*smoothstep(near*.25,near*1.6,-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform sampler2D map;uniform vec3 lp,lc,base,top;uniform vec3 hz;uniform float lr,op;varying float vD;varying vec2 u;varying float a;varying vec3 w;void main(){vec4 m=texture2D(map,u);float al=m.a*a*op;if(al<.004)discard;float d=distance(w,lp)/lr;vec3 c=mix(base,top,smoothstep(.15,1.,m.b))*(.72+m.r*.4);c=mix(c,hz,1.-exp(-vD*.0011));c+=lc*(.45+m.r*.6)/(1.+d*d*4.);gl_FragColor=vec4(c,al);}"}),this.o=new Dt(a,this.m),this.o.frustumCulled=!1}put(e,t,i,r,a,n=[0,0,0],s=this.m.uniforms.t.value){let o=this.i*4;this.i=(this.i+1)%this.n,this.P.array.set([e.x,e.y,e.z,t],o),this.V.array.set([...n,re(0,fi)],o),this.L.array.set([s,i,r,a],o),this.dirty=!0}tick(e){this.m.uniforms.t.value=e,this.dirty&&(this.P.needsUpdate=this.V.needsUpdate=this.L.needsUpdate=!0,this.dirty=!1)}wipe(){for(let e=0;e<this.n;e++)this.L.array[e*4]=-999;this.dirty=!0}}});function pv(e,t,i){let r=new Ol,a={S:r,u:{t:{value:0}}};r.fog=new lu("#0d0a1c",9e-4);let n=new Co(e);a.env=n.fromScene(lv(),.04).texture,r.environment=a.env,r.environmentIntensity=.16,a.sky=new Ct({side:$t,depthWrite:!1,fog:!1,uniforms:{t:a.u.t,lit:{value:new je(0,0,0)},glow:{value:1},md:{value:new O(.42,.36,-.83).normalize()}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform float t,glow;uniform vec3 lit,md;varying vec3 d;${Da}
    float star(vec3 q,float s){vec3 p=q*s;vec3 a=abs(q);vec2 v=a.x>a.y&&a.x>a.z?p.yz/a.x:a.y>a.z?p.xz/a.y:p.xy/a.z;vec2 i=floor(v),f=fract(v)-.5;float h=h2(i+s);vec2 o=vec2(h2(i+3.1),h2(i+7.7))-.5;return step(.86,h)*smoothstep(.12,.0,length(f-o*.7))*max(0.,.55+.45*sin(t*(1.+h*3.)+h*60.))*(h-.8)*6.;}
    void main(){vec3 q=normalize(d);float y=q.y;vec3 c=mix(vec3(.035,.022,.06),vec3(.004,.006,.022),smoothstep(0.,.5,y));c+=vec3(.34,.12,.05)*exp(-max(y,0.)*9.)*glow*.75+vec3(.055,.032,.11)*exp(-max(y,0.)*3.2)*(.35+.65*glow);c=mix(c,vec3(.006,.006,.015),smoothstep(0.,-.12,y));
    float st=star(q,70.)+star(q,130.)*.6+star(q,34.)*1.5;float band=exp(-pow(dot(q,normalize(vec3(.5,.55,.6))),2.)*14.);vec2 sp=q.xz/(abs(y)+.35);c+=band*vec3(.05,.05,.11)*fbm(sp*4.+3.)*smoothstep(.0,.3,y);c+=st*smoothstep(-.02,.25,y)*vec3(.8,.88,1.)*(1.25-.75*glow);
    float m=dot(q,md);float disc=smoothstep(.99945,.9996,m);vec2 mu=(q-md*m).xy*90.;c+=disc*vec3(1.5,1.42,1.2)*(.62+.6*fbm(mu*1.6+4.))+vec3(.16,.17,.26)*pow(max(m,0.),900.)+vec3(.035,.04,.075)*pow(max(m,0.),40.);
    float cl=smoothstep(.5,.95,fbm(sp*vec2(1.3,2.2)+t*.006));c+=cl*(vec3(.02,.016,.035)+vec3(.12,.05,.03)*exp(-y*6.)*glow+lit*.09)*smoothstep(.02,.2,y);c+=lit*.02*exp(-max(y,0.)*2.);gl_FragColor=vec4(c*vec3(.34,.36,.44)+lit*.02,1.);}`});let s=new Dt(new ti(10,48,32),a.sky);s.frustumCulled=!1,s.renderOrder=-10,r.add(s);let o=t?900:1500,l=new yo().copy(new _i(1,1,1)),h=new Float32Array(o*4),u=new Float32Array(o*4);a.pow={value:new O(1,1,1)};let c=0,d=(W,Q,ve,Y,_e,se)=>{c>=o||(h.set([W,zi+Y/2,Q,se],c*4),u.set([ve,Y,_e,Math.random()],c*4),c++)};for(let W=0;W<270;W++){let Q=W%2,ve=Q?230:-230,Y=ve+(Math.random()+Math.random()+Math.random()-1.5)*430,_e=-re(470,860),se=Math.exp(-Math.pow((Y-ve)/130,2));d(Y,_e,re(16,34),26+Math.pow(Math.random(),1.5)*90+se*re(40,190),re(16,34),Y>0?0:1)}for(let W=0;W<150;W++){let Q=re(-900,900);d(Q,-re(440,475),re(14,40),re(8,34),20,Q>0?0:1)}for(;c<o;){let W=re(0,fi),Q=34+Math.pow(Math.random(),.75)*620,ve=Math.cos(W)*Q,Y=Math.sin(W)*Q;if(Y<-14-Math.abs(ve)*.06)continue;let _e=15;d(Math.round(ve/_e)*_e+re(-2,2),Math.round(Y/_e)*_e+re(-2,2),re(8,12),Q<80?re(6,20):re(6,26)+(Math.random()<.05?re(20,60):0),re(8,12),2)}l.setAttribute("o",new Er(h,4)),l.setAttribute("z",new Er(u,4)),l.instanceCount=o,a.city=new Ct({uniforms:{t:a.u.t,pow:a.pow,lit:a.sky.uniforms.lit},vertexShader:"attribute vec4 o,z;uniform vec3 pow;varying vec3 n,wp;varying vec2 u;varying float r,p,dist,ht;void main(){n=normal;wp=o.xyz+position*z.xyz;r=z.w;u=abs(normal.x)>.5?vec2(wp.z,wp.y):vec2(wp.x,wp.y);float s=o.w<.5?pow.x:o.w<1.5?pow.y:pow.z;p=clamp((s*1.3-r)*6.,0.,1.);ht=position.y+.5;vec4 mv=viewMatrix*vec4(wp,1.);dist=-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:`uniform float t;uniform vec3 lit;varying vec3 n,wp;varying vec2 u;varying float r,p,dist,ht;${Da}
    void main(){vec3 c=vec3(.007,.008,.016)*(1.+ht);c+=max(n.y,0.)*vec3(.012,.013,.024);c+=lit*(max(n.y,0.)*.03+max(-n.z,0.)*.0+.006);
    if(abs(n.y)<.5){float fy=3.4,fx=mix(2.2,4.2,fract(r*7.3));vec2 g=vec2(u.x/fx,(wp.y+${(-zi).toFixed(1)})/fy),i=floor(g),f=fract(g);float h=h2(i+floor(r*999.));float on=step(mix(.62,.93,fract(r*13.7)),h);float w=smoothstep(.12,.2,f.x)*smoothstep(.88,.8,f.x)*smoothstep(.2,.28,f.y)*smoothstep(.85,.76,f.y);float aa=clamp(dist*.0011,0.,1.);w=mix(w,.3,aa);vec3 wc=mix(vec3(1.,.62,.26),mix(vec3(.72,.86,1.),vec3(1.,.82,.6),fract(r*5.1)),step(.55,fract(h*17.)));float fl=step(.985,h)*step(.5,fract(t*.7+h*9.));c+=wc*on*w*(.1+.55*fract(h*43.)*fract(h*43.))*p*(1.-fl);if(fract(r*31.)>.9&&ht>.975)c+=mix(vec3(1.,.15,.3),vec3(.2,.6,1.),step(.5,fract(r*57.)))*.4*p;}
    float hz=1.-exp(-dist*.00085);c=mix(c,vec3(.011,.0065,.015)*(.4+.6*p)+lit*.012,hz*.75);gl_FragColor=vec4(c,1.);}`});let g=new Dt(l,a.city);g.frustumCulled=!1,r.add(g);let v=t?2600:6e3,_=new Float32Array(v*3),f=new Float32Array(v*4);for(let W=0;W<v;W++){let Q=30+Math.pow(Math.random(),.8)*800,ve=re(0,fi),Y=Math.cos(ve)*Q,_e=Math.sin(ve)*Q,se=2;if(Math.random()<.5?Y=(Math.round(Y/15)+.5)*15:_e=(Math.round(_e/15)+.5)*15,_e<-14){if(Math.random()<.75){W--;continue}_e=-re(436,442),Y=re(-900,900),se=Y>0?0:1}_.set([Y,zi+re(3,5),_e],W*3);let Se=Math.random();f.set(Se<.7?[1,.55,.2,se]:Se<.9?[1,.85,.6,se]:[.4,.7,1,se],W*4)}let m=new It;m.setAttribute("position",new ui(_,3)),m.setAttribute("c",new ui(f,4)),a.lamp=new Ct({transparent:!0,depthWrite:!1,blending:Gi,uniforms:{pow:a.pow,px:{value:700}},vertexShader:"attribute vec4 c;uniform vec3 pow;uniform float px;varying vec3 k;void main(){float s=c.w<.5?pow.x:c.w<1.5?pow.y:pow.z;float r=fract(sin(position.x*12.9+position.z*78.2)*43758.5);k=c.rgb*clamp((s*1.3-r)*6.,0.,1.)*2.6;vec4 mv=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(3.6*px/-mv.z,1.7,16.);}",fragmentShader:"varying vec3 k;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(k*exp(-d*d*4.)*step(d,1.),1.);}"});let y=new co(m,a.lamp);y.frustumCulled=!1,r.add(y);let T=t?512:1024;a.sea=new Hh(new ei(4200,2600),{textureWidth:T,textureHeight:T,clipBias:.02,multisample:0,shader:{name:"dagat",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},lit:{value:new je}},vertexShader:"uniform mat4 textureMatrix;varying vec4 q;varying vec3 w;void main(){q=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t;uniform vec3 lit;varying vec4 q;varying vec3 w;${Da}
    void main(){vec3 V=cameraPosition-w;float D=length(V);V/=D;float fr=.03+.97*pow(1.-max(V.y,0.),4.);vec2 p=w.xz;float a=n2(p*.16+vec2(t*.35,t*.22))+.5*n2(p*.43-vec2(t*.5,-t*.3))+.25*n2(p*1.3+t*.8)-.87,b=n2(p*.16+vec2(-t*.3,t*.27)+40.)+.5*n2(p*.43+vec2(t*.4,t*.35)+9.)+.25*n2(p*1.3-t*.7)-.87;vec2 uv=q.xy/q.w,k=vec2(a*.012,b*.055)*(.45+.55*clamp(60./D,0.,1.));vec3 c=vec3(0.);for(int i=0;i<6;i++){float f=float(i)/5.-.5;c+=texture2D(tDiffuse,uv+k+vec2(a*.004*f,f*.05)).rgb;}c/=6.;c=min(c,vec3(5.));float sp=smoothstep(.5,.8,a+b);c=c*fr*1.9+vec3(.003,.005,.012)+sp*vec3(.02,.025,.04)*fr+lit*.012*fr;c=mix(c,vec3(.03,.016,.032),(1.-exp(-D*.0006))*.35);gl_FragColor=vec4(c,1.);}`}}),a.sea.rotation.x=-Math.PI/2,a.sea.position.set(0,zi,-1322),r.add(a.sea);let M=He(new ei(4200,2400),new Ni({color:"#050509"}),[0,zi-.1,1188],[-Math.PI/2,0,0]);r.add(M);let b=new Ot;a.roof=b;let E=ft("#5a5250",.82,{envMapIntensity:.6});E.onBeforeCompile=W=>{W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;${Da}`).replace("#include <color_fragment>",`#include <color_fragment>
float q=fbm(vW.xz*1.3+vW.y),w=fbm(vW.xz*7.+vW.y*5.);diffuseColor.rgb*=.45+.75*q+.35*(w-.5);vec2 tl=abs(fract(vW.xz/1.4)-.5);diffuseColor.rgb*=mix(1.,.45,smoothstep(.485,.496,max(tl.x,tl.y)));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.22,.9,smoothstep(.38,.6,q));`)},b.add(He(new _i(17,26,15),E,[0,-13,.5]));let p=ft("#6d4a3c",.85);for(let[W,Q,ve,Y]of[[0,-6.8,17,.3],[-8.4,.5,.3,15],[8.4,.5,.3,15]])b.add(He(new _i(ve,.85,Y),p,[W,.42,Q]),He(new _i(ve+.12,.08,Y+.12),E,[W,.88,Q]));let x=document.createElement("canvas");x.width=1024,x.height=512;{let W=x.getContext("2d");for(let Q=0;Q<5;Q++){let ve=30+Q*3%11;W.fillStyle=`hsl(${20+Q*2},48%,${ve*.62}%)`,W.fillRect(0,Q*103,1024,101);for(let Y=0;Y<90;Y++){W.strokeStyle=`rgba(${Math.random()<.5?"20,8,2":"190,120,60"},${re(.04,.16)})`,W.lineWidth=re(.5,2.5);let _e=Q*103+re(2,99);W.beginPath(),W.moveTo(0,_e),W.bezierCurveTo(340,_e+re(-9,9),680,_e+re(-9,9),1024,_e+re(-6,6)),W.stroke()}}}let R=new Ar(x);R.colorSpace=qt,R.anisotropy=8;let A=new er({map:R,roughness:.42,clearcoat:.45,clearcoatRoughness:.35});b.add(He(new Fn(3.1,.07,1.15,4,.02),A,[.15,.74,0]));let C=ft("#3a2010",.6);for(let W of[-1.25,1.55])for(let Q of[-.45,.45])b.add(He(new _i(.08,.72,.08),C,[W,.36,Q]));let I=new ei(2,.62,90,16),D=I.attributes.position;for(let W=0;W<D.count;W++){let Q=D.getX(W),ve=D.getY(W);D.setZ(W,.012*Math.cos(ve*9)+.003*Math.sin(Q*95)),D.setY(W,ve*Math.pow(Math.max(.02,1-Math.pow(Math.abs(Q)/1.02,3)),.5))}I.computeVertexNormals(),b.add(He(I,ft("#1c7a35",.32,{clearcoat:.8,side:kt}),[.72,.785,.06],[-Math.PI/2,0,0]));{let W=110,Q=new Float32Array(W*4),ve=new Float32Array(W*4),Y=new yo().copy(new _i(1,1,1));for(let se=0;se<W;se++){let Se=re(-85,85),xe=-re(24,150),P=re(-15,-3)-(Math.abs(Se)<14?5:0),S=P-zi;Q.set([Se,zi+S/2,xe,Se>0?0:1],se*4),ve.set([re(4,10),S,re(4,9),Math.random()],se*4)}Y.setAttribute("o",new Er(Q,4)),Y.setAttribute("z",new Er(ve,4)),Y.instanceCount=W;let _e=new Dt(Y,a.city);_e.frustumCulled=!1,b.add(_e)}{let W=(Y,_e,se)=>{let Se=document.createElement("canvas");Se.width=Y,Se.height=_e;let xe=Se.getContext("2d"),P=xe.createRadialGradient(Y/2,_e/2,0,Y/2,_e/2,Y/2);se.forEach(([H,ue])=>P.addColorStop(H,ue)),xe.fillStyle=P,xe.fillRect(0,0,Y,_e);let S=new Ar(Se);return S.colorSpace=qt,S},Q=W(256,256,[[0,"rgba(255,255,255,1)"],[.45,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]);for(let[Y,_e,se,Se,xe,P,S]of[[0,-9,-38,150,20,"#5a3a9a",.09],[-20,-10,-85,230,34,"#27509a",.11],[30,-6,-190,520,80,"#b0472e",.09],[0,6,-380,1100,150,"#3a2c78",.12]])b.add(He(new ei(Se,xe),new Ni({map:Q,color:P,transparent:!0,opacity:S,depthWrite:!1,blending:Gi,fog:!1}),[Y,_e,se]));let ve=W(128,128,[[0,"rgba(255,255,255,.95)"],[.55,"rgba(255,255,255,.6)"],[.72,"rgba(255,255,255,.75)"],[1,"rgba(255,255,255,0)"]]);for(let[Y,_e,se,Se,xe,P]of[[-2.05,2.86,2.2,.2,"#ffb04a",.5],[-1.74,2.62,2,.11,"#ff7a3a",.55],[-2.3,2.45,1.8,.15,"#ffd98a",.35],[2,2.9,2.1,.22,"#ffc04a",.45],[1.72,2.66,2.3,.1,"#ff5a3a",.55],[2.32,2.38,1.7,.14,"#ffe0a0",.35],[-.78,3.6,2.2,.14,"#ffb04a",.45],[.82,3.66,2,.17,"#ffd98a",.4]])b.add(He(new ei(Se,Se),new Ni({map:ve,color:xe,transparent:!0,opacity:P,depthWrite:!1,blending:Gi,fog:!1}),[Y,_e,se]))}let U=hv(),F=(W,Q,ve,Y,_e=0)=>{let se=U[W][0];se.scale.setScalar(Y),se.position.set(Q,.8,ve),se.rotation.y=_e,b.add(se)};F("sisig",.38,.16,.125,.2),F("pata",.98,.08,.13,.5),U.belly[0].children[0].visible=!1,F("belly",1.44,.12,.115,-.25);{let W=new ti(1,28,20),Q=[["#ff7a10",.055,9],["#4a1030",.024,26],["#9ac43a",.05,5],["#e8b820",.06,4]];for(let[ve,Y,_e]of Q){let se=new Kr(W,ft(ve,.35,{clearcoat:.8}),_e),Se=new Vt;for(let xe=0;xe<_e;xe++){let P=re(0,fi),S=Math.sqrt(Math.random())*.15;Se.position.set(-.98+Math.cos(P)*S,.84+Y+re(0,.09)*(1-S*5),.12+Math.sin(P)*S),Se.scale.setScalar(Y),Se.updateMatrix(),se.setMatrixAt(xe,Se.matrix)}b.add(se)}b.add(He(new uh([[0,0],[.1,0],[.19,.06],[.215,.1],[.205,.1],[.18,.065],[.09,.015],[0,.015]].map(ve=>new me(...ve)),48),ft("#d8c8a8",.3,{clearcoat:1,side:kt}),[-.98,.78,.12]))}let G=new Ot;a.lap=G;let z=ft("#8d9099",.28,{metalness:.9,envMapIntensity:2.2}),ee=ft("#08080a",.3,{clearcoat:.6});G.add(He(new Fn(.92,.026,.6,4,.012),z,[0,.013,0]));{let W=document.createElement("canvas");W.width=900,W.height=380;let Q=W.getContext("2d");Q.fillStyle="#101014",Q.fillRect(0,0,900,380);for(let Y=0;Y<5;Y++)for(let _e=0;_e<14;_e++)Q.fillStyle="#24242b",Q.beginPath(),Q.roundRect(12+_e*62.8,12+Y*73,56,64,9),Q.fill(),Q.fillStyle="rgba(255,190,120,.8)",Q.fillRect(35+_e*62.8,38+Y*73,10,10);let ve=new Ar(W);ve.colorSpace=qt,G.add(He(new ei(.82,.31),new er({map:ve,roughness:.5,emissiveMap:ve,emissive:"#fff",emissiveIntensity:.3}),[0,.0275,-.09],[-Math.PI/2,0,0])),G.add(He(new ei(.3,.17),ft("#7b7e87",.25,{metalness:.8}),[0,.0272,.18],[-Math.PI/2,0,0]))}let X=new Ot;X.position.set(0,.024,-.29),X.rotation.x=-.2,X.add(He(new Fn(.92,.62,.018,4,.009),z,[0,.31,-.01]),He(new Fn(.905,.605,.004,2,.002),ee,[0,.31,0])),a.cv=document.createElement("canvas"),a.cv.width=1024,a.cv.height=660,a.ct=new Ar(a.cv),a.ct.colorSpace=qt,a.ct.anisotropy=8,a.screen=He(new ei(.875,.564),new Ni({map:a.ct,color:new je(1.15,1.15,1.15)}),[0,.312,.004]),X.add(a.screen),(()=>{{let W=new Ot,Q=ft("#ffd21f",.4,{clearcoat:.5}),ve=ft("#ff7a1a",.45),Y=ft("#101010",.2),_e=He(new ti(.085,24,18),Q,[0,.07,0]);_e.scale.set(1.15,.85,1);let se=He(new ti(.024,16,12),ve,[.105,.155,0]);se.scale.set(1.3,.5,1),W.add(_e,se,He(new ti(.035,16,12),Q,[-.095,.1,0]),He(new ti(.056,24,18),Q,[.045,.165,0]),He(new ti(.011,8,8),Y,[.085,.185,.033]),He(new ti(.011,8,8),Y,[.085,.185,-.033]),He(new Qt(0,.033,.085,20),ft("#d3122c",.45),[.035,.25,0],[0,0,.18]),He(new ti(.012,10,8),ft("#ffc81e",.3),[.027,.294,0])),W.position.set(-.74,.776,.43),W.rotation.y=-.9,b.add(W)}{let W=document.createElement("canvas");W.width=300,W.height=240;let Q=W.getContext("2d");Q.fillStyle="#ffd84a",Q.fillRect(0,0,300,240),Q.fillStyle="#3a0710",Q.textAlign="center",Q.font='800 62px "Baloo 2", sans-serif',Q.fillText("HUWAG",150,100),Q.fillText("I-DEPLOY",150,175);let ve=new Ar(W);ve.colorSpace=qt,X.add(He(new ei(.17,.136),new er({map:ve,roughness:.7,emissiveMap:ve,emissive:"#fff",emissiveIntensity:.22}),[.39,.57,.016],[0,0,-.13]))}{let W=new Ot,Q=new An(1,2),ve=Q.attributes.position;for(let _e=0;_e<ve.count;_e++){let se=ve.getX(_e),Se=ve.getY(_e),xe=ve.getZ(_e),P=1+.3*Math.sin(se*8+Se*5)*Math.sin(xe*7+se*3);ve.setXYZ(_e,se*P,Se*P,xe*P)}Q.computeVertexNormals();let Y=ft("#e59b3a",.55,{clearcoat:.4,emissive:"#5a2405",emissiveIntensity:.5});for(let _e=0;_e<22;_e++){let se=He(Q,Y,[-.62+_e*.062+re(-.015,.015),1.57+re(-.05,.05),-1.75+re(-.05,.05)],[re(0,6),re(0,6),re(0,6)],[re(.07,.11),re(.035,.06),re(.055,.085)]);W.add(se)}W.visible=!1,a.chich=W,b.add(W)}})(),G.add(X),G.position.set(-.33,.776,.14),G.rotation.y=.06,b.add(G);let j=ft("#26201e",.55,{metalness:.7,side:kt});b.add(He(new Qt(.42,.42,2.3,40,1,!0,Math.PI*.5,Math.PI),j,[.15,.72,-1.75],[0,0,Math.PI/2]));for(let W of[-.9,1.2])b.add(He(new Qt(.025,.025,.5,8),j,[W,.2,-1.55]),He(new Qt(.025,.025,.5,8),j,[W,.2,-1.95]));a.coal=new Ct({uniforms:{t:a.u.t,k:{value:1}},vertexShader:"varying vec3 w,n;void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t,k;varying vec3 w,n;${Da} void main(){float h=fbm(w.xz*17.+vec2(t*.1,w.y*14.-t*.22));float e=smoothstep(.44,.74,h)*(1.1-.75*max(n.y,0.));gl_FragColor=vec4(vec3(.018,.014,.013)*(1.+n.y)+vec3(1.5,.24,.025)*e*e*k+vec3(.7,.4,.1)*pow(e,6.)*k,1.);}`});{let W=new Kr(new An(1,1),a.coal,260),Q=new Vt;for(let ve=0;ve<260;ve++){let Y=re(-.33,.33);Q.position.set(re(-.95,1.25),.47+Math.abs(Y)*.5+re(0,.1),-1.75+Y),Q.scale.set(re(.04,.085),re(.035,.06),re(.04,.08)),Q.rotation.set(re(0,6),re(0,6),0),Q.updateMatrix(),W.setMatrixAt(ve,Q.matrix)}b.add(W)}let ce=ft("#b99a4a",.5);for(let W of[-1.02,1.32]){b.add(He(new Qt(.04,.05,1.5,12),ce,[W,.74,-1.75]));for(let Q of[1,-1])b.add(He(new Qt(.026,.03,.34,10),ce,[W,1.56,-1.75+.09*Q],[.55*Q,0,0]))}a.pig=ov(.28),a.rig=new Ot,a.rig.rotation.order="ZYX",a.rig.add(a.pig.G),a.rig.scale.setScalar(.6),a.home=new O(.12,1.57,-1.75),a.rig.position.copy(a.home),a.rig.traverse(W=>{W.castShadow=!0}),r.add(a.rig),a.pig.G.traverse(W=>{W.isMesh&&W.layers.set(1)});let Re=ft("#3b3f46",.4,{metalness:.7}),ie=i?2.5:5.6;for(let W of[-ie,ie])b.add(He(new Qt(.05,.06,3.6,12),Re,[W,1.8,-4.4]),He(new Qt(.05,.06,3.6,12),Re,[W*1.02,1.8,2.2]));let de=[[[-ie,3.5,-4.4],[ie,3.5,-4.4],1.15],[[-ie,3.5,-4.4],[-ie*1.02,3.5,2.2],.7],[[ie,3.5,-4.4],[ie*1.02,3.5,2.2],.7]],Ie=[],Je=ft("#0a0a0a",.7);for(let[W,Q,ve]of de){let Y=Se=>new O(W[0]+(Q[0]-W[0])*Se,W[1]-ve*4*Se*(1-Se),W[2]+(Q[2]-W[2])*Se),_e=Array.from({length:30},(Se,xe)=>Y(xe/29));b.add(He(new go(new Tn(_e),60,.009,5),Je));let se=i?11:19;for(let Se=1;Se<se;Se++){let xe=Y(Se/se);xe.y-=.09,Ie.push(xe)}}Ie.sort((W,Q)=>W.x-Q.x),a.bulbs=new Kr(new ti(.052,14,12),new Ni({color:"#fff"}),Ie.length),a.bulbs.pos=Ie;{let W=new Vt;Ie.forEach((Q,ve)=>{W.position.copy(Q),W.updateMatrix(),a.bulbs.setMatrixAt(ve,W.matrix),a.bulbs.setColorAt(ve,new je(3.6,1.75,.6))})}b.add(a.bulbs);{let W=a.sea.onBeforeRender;a.sea.onBeforeRender=(...Q)=>{a.seaOn!==!1&&W.apply(a.sea,Q)}}a.parols=[];let We=(()=>{let W=[],Q=[];for(let Y=0;Y<5;Y++){let _e=Math.PI/2+Y/5*fi,se=fi/5/2,Se=[Math.cos(_e)*1,Math.sin(_e)*1,0];for(let xe of[1,-1]){let P=[Math.cos(_e+se*xe)*.42,Math.sin(_e+se*xe)*.42,0];for(let S of[.3,-.3])W.push(...xe*S>0?[0,0,S,...Se,...P]:[0,0,S,...P,...Se]),Q.push(...xe*S>0?[0,.5,1,.5,.42,xe>0?1:0]:[0,.5,.42,xe>0?1:0,1,.5])}}let ve=new It;return ve.setAttribute("position",new lt(W,3)),ve.setAttribute("uv",new lt(Q,2)),ve.computeVertexNormals(),ve})(),fe=i?[[-1.35,2.28,-4.3,.36],[1.35,2.28,-4.3,.36],[-2.4,2,-1.6,.3],[2.4,2,-1.6,.3]]:[[-3.1,2.18,-4.3,.42],[3.1,2.18,-4.3,.42],[-4.6,2.35,-2.2,.4],[4.6,2.35,-2.2,.4],[-1.25,1.98,-4.35,.28],[1.45,1.98,-4.35,.28]],ke=[["#ff2a3a","#ffd23a"],["#18b85a","#ffe9a0"],["#ff4fa8","#ffd23a"],["#2a7bff","#fff0b0"],["#ffb020","#ff3030"],["#a044ff","#ffd0f0"]];fe.forEach(([W,Q,ve,Y],_e)=>{let se=new Ot,Se=new Ct({side:kt,uniforms:{t:a.u.t,on:{value:1},a:{value:new je(ke[_e][0])},b:{value:new je(ke[_e][1])}},vertexShader:"varying vec2 u;varying vec3 n;void main(){u=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,on;uniform vec3 a,b;varying vec2 u;varying vec3 n;void main(){float r=u.x,w=.5+.5*sin(r*13.-t*3.2);vec3 c=mix(a,b,smoothstep(.35,.65,w));float rib=smoothstep(.02,.05,abs(fract(r*5.)-.5)*.2+.02)*smoothstep(0.,.05,abs(u.y-.5)+.01);c*=mix(1.0,.42,r)*(.72+.35*normalize(n).z)*mix(.4,1.,rib);gl_FragColor=vec4(c*on+a*.02,1.);}"});se.add(new Dt(We,Se));let xe=new Ni({color:new je(ke[_e][1]).multiplyScalar(.8)});se.add(new Dt(new Rn(1.06,.025,8,60),xe));for(let P of[-1,1])for(let S=0;S<7;S++)se.add(He(new ei(.035,.75),Se,[P*.62+(S-3)*.035,-1.18,0],[0,0,P*.06+(S-3)*.03]));se.position.set(W,Q,ve),se.scale.setScalar(Y),b.add(se),a.parols.push({g:se,m:Se,ring:xe,rc:xe.color.clone()}),b.add(He(new Qt(.005,.005,.9,4),Je,[W,Q+Y*1.05+.4,ve]))});let Xe=new Ym(Wh),Me=new Ot,tt=i?.56:1,le=1.4*tt;a.letters=[];let Te=new ti(.034*Math.sqrt(tt),10,8),ge=(W,Q)=>{let ve=[...W].map(se=>{let Se=Xe.generateShapes(se,le);return{c:se,sh:Se,w:Wh.glyphs[se].ha/1e3*le}}),Y=ve.reduce((se,Se)=>se+Se.w*1.02,0),_e=-Y/2;return ve.forEach(se=>{let Se=new Ot,xe=new Au(se.sh,{depth:.2*tt,bevelEnabled:!0,bevelSize:.018*tt,bevelThickness:.03*tt,bevelSegments:3,curveSegments:10}),P=new er({color:"#8a0614",roughness:.75,emissive:"#ff1c1c",emissiveIntensity:.85,envMapIntensity:2}),S=ft("#d79a3a",.24,{metalness:1,envMapIntensity:5});Se.add(new Dt(xe,[P,S]));let H=[];se.sh.forEach(k=>[k,...k.holes].forEach(oe=>{let Ue=oe.getLength(),et=Math.max(6,Math.round(Ue/(.125*tt)));oe.getSpacedPoints(et).slice(0,-1).forEach(N=>H.push(N))}));let ue=se.w/2,ae=le*.36,Pe=new Kr(Te,new Ni,H.length),Ce=new Vt;H.forEach((k,oe)=>{Ce.position.set(k.x+(ue-k.x)*.055,k.y+(ae-k.y)*.055,.25*tt),Ce.updateMatrix(),Pe.setMatrixAt(oe,Ce.matrix),Pe.setColorAt(oe,new je(3,1.65,.6))}),Se.add(Pe),Se.position.set(_e,Q,0),_e+=se.w*1.02,Me.add(Se),a.letters.push({g:Se,fm:P,I:Pe,n:H.length,on:1,row:W,w:se.w,h:le*.72})}),Y};ge("GOODBYE",1.17*tt);let De=ge("PRODUCTION",0);for(let W=0;W<=8;W++)Me.add(He(new _i(.05*tt,2.5*tt+2.2,.05*tt),Re,[-De/2+De*W/8,tt*1.1-1.1,-.12]));for(let W of[-.12,1.06,2.25])Me.add(He(new _i(De+.2,.05*tt,.05*tt),Re,[0,W*tt,-.1]));Me.position.set(0,i?2.95:2.62,-5.9),a.sign=Me,b.add(Me),b.traverse(W=>{W.isMesh&&(W.receiveShadow=!0,!W.material.isShaderMaterial&&!W.material.isMeshBasicMaterial&&(W.castShadow=!0))}),r.add(b),Me.traverse(W=>{W.castShadow=!1}),$m(b),a.parols.forEach(W=>W.g.traverse(Q=>Q.layers.enable(0)));let Ee=new O;a.lap.updateWorldMatrix(!0,!0);let Ze=[[.13,.792,.02],[.3,.784,-.12],[.2,.784,-.34],[-.2,.784,-.4],[-.62,.784,-.44],[-.9,.79,-.52],[-1.05,.72,-.68],[-1.18,.75,-1.05],[-1.2,1.2,-1.5],[-1.12,1.53,-1.72],[-.98,1.58,-1.75]].map(W=>new O(...W));a.cord=new Tn(Ze,!1,"centripetal"),a.cordM=ft("#c9a878",.85),a.cordM.onBeforeCompile=W=>{W.uniforms.cut=a.cut,W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying float vC;varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=uv.x;vR=uv.y;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
uniform float cut;varying float vC;varying float vR;`).replace("#include <color_fragment>",`#include <color_fragment>
if(vC<cut)discard;diffuseColor.rgb*=.55+.6*step(.5,fract(vC*150.+vR*2.));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(9.,2.4,.3)*exp(-(vC-cut)*90.)*step(.0001,cut);`)},a.cut={value:0};let Ke=new Dt(new go(a.cord,260,.011,8),a.cordM);Ke.castShadow=!0,Ke.layers.set(1),r.add(Ke);let Le=a.L={};Le.moon=new _h("#8ea6ff",.55),Le.moon.position.set(12,16,-14),Le.key=new ju("#ffc078",90,22,.75,.7,2),Le.key.position.set(-2.6,5.2,3.4),Le.key.target.position.set(.2,.9,-1),Le.key.castShadow=!0,Le.key.shadow.mapSize.set(t?1024:2048,t?1024:2048),Le.key.shadow.bias=-6e-4,Le.key.shadow.normalBias=.02,Le.key.shadow.radius=6,Le.key.shadow.camera.near=1,Le.key.shadow.camera.far=16,Le.coal=new Rr("#ff5a18",5,7,2),Le.coal.position.set(.15,.85,-1.55),Le.sign=new Rr("#ff8a3a",26,16,1.7),Le.sign.position.set(0,3.2,-4.3),Le.fire=new Rr("#ff8a30",0,60,1.8),Le.boom=new _h("#ffd9a0",0),Le.boom.position.set(0,80,-30),Le.spark=new Rr("#ffb050",0,3,2),Le.rim=new Rr("#4f7dff",7,8,2),Le.rim.position.set(-2.5,2.3,-2.9),Le.rim2=new Rr("#7a5cff",5,7,2),Le.rim2.position.set(2.8,1.9,-2.4),Le.fill=new Rr("#ffb87a",3.2,6,2),Le.fill.position.set(1.7,1.9,1.7),r.add(Le.rim,Le.rim2,Le.fill),r.add(Le.moon,Le.key,Le.key.target,Le.coal,Le.sign,Le.fire,Le.boom,Le.spark),Object.values(Le).forEach(W=>W.layers.enable(1)),a.tex=dv(t?128:256),a.clouds=new Yh(t?110:210,a.tex,!1);let st=a.clouds.n;for(let W=0;W<st;W++){let Q=W*2.39996,ve=40+Math.sqrt(W/st)*1150;a.clouds.put(new O(Math.cos(Q)*ve,330+re(-16,16)-ve*.02,Math.sin(Q)*ve-60),re(230,420)*(1+ve/1300),1e6,0,re(.5,.85),[0,0,0],-10)}a.clouds.m.uniforms.lr.value=260,a.clouds.o.layers.set(1),a.clouds.o.renderOrder=2,r.add(a.clouds.o),a.smoke=new Yh(t?220:420,a.tex,!0),a.smoke.m.uniforms.base.value.set("#15121c"),a.smoke.m.uniforms.top.value.set("#4b4a66"),a.smoke.o.layers.set(1),a.smoke.o.renderOrder=3,r.add(a.smoke.o);let ut=new An(1,4),V=ut.attributes.position;for(let W=0;W<V.count;W++){let Q=V.getX(W),ve=V.getY(W),Y=V.getZ(W),_e=1+.16*Math.sin(Q*5+ve*3)+.1*Math.sin(Y*8+Q*4);V.setXYZ(W,Q*_e,(ve*.3+.38*(Q*Q+Y*Y*.6))*_e,Y*.72*_e)}return ut.computeVertexNormals(),a.chm=Bn({color:"#D9762A",freq:3.2,amp:1.1}),a.ch=new Kr(ut,a.chm,90),a.ch.frustumCulled=!1,a.ch.visible=!1,a.ch.layers.set(1),r.add(a.ch),a}var zi,$m,fv=Xt(()=>{xi(),tv(),iv(),nv(),sv(),cv(),Zm(),zi=-26,$m=e=>(e.traverse(t=>t.layers.set(1)),e)}),ea,Qm,Jh,Ye,Vi,mv=Xt(()=>{ea=(e,t)=>e+Math.random()*(t-e),Qm=e=>e[Math.random()*e.length|0],Jh=Math.PI*2,Ye=(()=>{let e,t,i,r,a,n,s,o,l=!1,h,u,c={};function d(p,{body:x,decay:R,lp:A,rate:C,sub:I,drive:D,echo:U=[],tail:F=0,debris:G=0}){let z=e.sampleRate,ee=p*z|0,X=e.createBuffer(2,ee,z);for(let j=0;j<2;j++){let ce=X.getChannelData(j),Re=0,ie=0,de=0,Ie=0,Je=0,We=0;for(let Xe=0;Xe<ee;Xe++){let Me=Xe/z,tt=Math.random()*2-1,le=110+A*Math.exp(-Me*C),Te=1-Math.exp(-Jh*le/z);Re+=Te*(tt-Re),ie+=Te*(Re-ie);let ge=Math.min(9,Math.sqrt(z/2/le)*.95);de+=.02*(tt-de),Ie+=Jh*(I+190*Math.exp(-Me*26))/z,G&&Me>.12&&Math.random()<G*Math.exp(-Me*1.5)/z*90&&(We=.5+Math.random()*.5),We*=.9965,Je=tt-Je*.5;let De=(Me<.0035?tt*1.6:0)+tt*Math.exp(-Me*85)*1.1+ie*ge*x*Math.exp(-Me/R)+Math.sin(Ie)*1.25*Math.exp(-Me/(R*.75))+de*5*F*Math.exp(-Me/1.5)*Math.min(1,Me*8);ce[Xe]=Math.tanh(De*D)+Je*We*.32}for(let[Xe,Me]of U){let tt=(Xe+j*.013)*z|0,le=0;for(let ge=ee-1;ge>=tt;ge--);let Te=ce.slice(0,ee-tt);for(let ge=0;ge<Te.length;ge++)le+=.22*(Te[ge]-le),ce[ge+tt]+=le*Me}let fe=0;for(let Xe=0;Xe<ee;Xe++)fe=Math.max(fe,Math.abs(ce[Xe]));let ke=Math.min(1,ee);for(let Xe=0;Xe<ee;Xe++)ce[Xe]=ce[Xe]/fe*Math.min(ke,(ee-Xe)/(z*.25))}return X}function g(){if(e){e.resume();return}let p=window.AudioContext||window.webkitAudioContext;if(!p)return;e=new p;let x=F=>{let G=e.createGain();return G.gain.value=F,G};o=x(l?0:1),s=e.createWaveShaper();let R=new Float32Array(4097);for(let F=0;F<4097;F++){let G=(F/2048-1)*2;R[F]=Math.tanh(G*1.35)*.985}s.curve=R;let A=x(.5);A.connect(s).connect(o).connect(e.destination),r=x(1.5),r.connect(A);let C=e.createDynamicsCompressor();C.threshold.value=-20,C.ratio.value=5,t=x(1),i=x(.62),t.connect(C).connect(i).connect(A),n=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let I=n.getChannelData(0);for(let F=0;F<I.length;F++)I[F]=Math.random()*2-1;let D=e.createBuffer(2,e.sampleRate*1.8,e.sampleRate);for(let F=0;F<2;F++){let G=D.getChannelData(F);for(let z=0;z<G.length;z++)G[z]=(Math.random()*2-1)*Math.pow(1-z/G.length,3.5)}let U=e.createConvolver();U.buffer=D,a=x(.25),a.connect(U).connect(t),c.s=[0,1,2].map(()=>d(.75,{body:1.1,decay:.075,lp:7500,rate:26,sub:72,drive:2.6,echo:[[.09,.3],[.21,.16]]})),setTimeout(()=>{c.m=d(1.9,{body:1.25,decay:.24,lp:5200,rate:9,sub:58,drive:3,tail:.3,echo:[[.13,.4],[.31,.26],[.55,.14]]}),setTimeout(()=>{c.xl=d(4.6,{body:1.5,decay:.62,lp:6500,rate:4.2,sub:46,drive:3.8,tail:.85,debris:1.6,echo:[[.17,.5],[.42,.36],[.8,.24],[1.3,.14]]})},60)},60)}let v=()=>e&&e.state!=="closed";function _(p){let x=Ye.ear&&p?Ye.ear():null;if(!x)return{d:0,delay:0,gain:1,lp:0,pan:null,wet:0};let R=p.x-x.p.x,A=p.y-x.p.y,C=p.z-x.p.z,I=Math.hypot(R,A,C);return{d:I,delay:Math.min(1.8,Math.max(0,I-4)/340),gain:1/(1+Math.max(0,I-6)/210),lp:I<12?0:Math.max(800,17e3*Math.exp(-I/300)),pan:Math.max(-.9,Math.min(.9,(R*x.r.x+A*x.r.y+C*x.r.z)/(I||1))),wet:Math.min(.85,I/450)}}function f(p,x,R,A){let C=_(A);m(p,x*C.gain,R,C.pan===null?ea(-.3,.3):C.pan,C.lp,C.delay,C.wet)}function m(p,x,R=1,A=0,C,I=0,D=0){if(!v()||!p)return;let U=e.createBufferSource(),F=e.createGain();U.buffer=p,U.playbackRate.value=R,F.gain.value=x;let G=U;if(C){let ee=e.createBiquadFilter();ee.type="lowpass",ee.frequency.value=C,G=G.connect(ee)}if(e.createStereoPanner){let ee=e.createStereoPanner();ee.pan.value=A,G=G.connect(ee)}if(G.connect(F).connect(r),D){let ee=e.createGain();ee.gain.value=D,F.connect(ee).connect(a)}U.start(e.currentTime+I);let z=e.currentTime+I;D<.45&&(i.gain.cancelScheduledValues(z),i.gain.setTargetAtTime(.62-Math.min(.5,x*.4),z,.005),i.gain.setTargetAtTime(.62,z+.2+x*.3,.25))}function y(p,x,R,A,C=.002){p.gain.setValueAtTime(1e-4,x),p.gain.exponentialRampToValueAtTime(R,x+C),p.gain.exponentialRampToValueAtTime(1e-4,x+A)}function T(p,x,R,A,C,I,D){let U=e.createBufferSource();U.buffer=n,U.loop=!0;let F=e.createBiquadFilter();F.type=R,F.frequency.setValueAtTime(A,p),F.frequency.exponentialRampToValueAtTime(C,p+x);let G=e.createGain();y(G,p,I,x),U.connect(F).connect(G),D.forEach(z=>G.connect(z)),U.start(p,Math.random()),U.stop(p+x+.05)}function M(p,x,R,A,C,I,D,U){let F=e.createOscillator();F.type=x,F.frequency.setValueAtTime(R,p),F.frequency.exponentialRampToValueAtTime(A,p+C);let G=e.createGain();return y(G,p,I,C,U),F.connect(G),D.forEach(z=>G.connect(z)),F.start(p),F.stop(p+C+.05),F}function b(p,x,R,A,C=.05){let I=e.createBufferSource();I.buffer=n,I.loop=!0;let D=e.createBiquadFilter();D.type=p,D.frequency.value=x,D.Q.value=R;let U=e.createGain();return U.gain.value=0,U.gain.setTargetAtTime(A,e.currentTime,C),I.connect(D).connect(U).connect(t),I.start(),{g:U,b:D,s:I}}let E=(p,x=.04)=>{p.g.gain.setTargetAtTime(0,e.currentTime,x),p.s.stop(e.currentTime+x*8)};return{get ac(){return e},get bus(){return t},get wet(){return a},nz:T,osc:M,init:g,mute(p){l=p,o&&o.gain.setTargetAtTime(p?0:1,e.currentTime,.02)},pop(p=1,x){f(Qm(c.s||[null]),Math.min(1,.5+.42*p),ea(.92,1.2)/(.85+p*.2),x)},boom(p=1,x){p>=1?f(c.xl||c.m,1.25,p>1.3?.92:1.06,x):f(c.m||c.s&&c.s[0],.65+p*.5,ea(.92,1.1),x)},far(p){f(c.m,.8,ea(.85,1.15),p)},crackle(p=24,x=1.1,R){if(v()){let A=_(R);for(let C=0;C<p;C++)T(e.currentTime+A.delay+.15+Math.random()*x,.035,"highpass",2200*(A.lp?.6:1),A.lp?Math.min(5200,A.lp):5200,ea(.15,.6)*A.gain,[t,a])}},tick(){v()&&T(e.currentTime,.018,"highpass",3500,6500,ea(.06,.25),[t])},hiss(p){v()&&(p&&!h?h=b("bandpass",5200,.6,.15):!p&&h&&(E(h),h=null))},roar(p){v()&&(p&&!u?u=[b("lowpass",700,.8,.9,.08),b("bandpass",1600,.5,.5,.15)]:!p&&u&&(u.forEach(x=>E(x,.05)),u=null))},whistle(p=1.2){if(!v())return;let x=e.currentTime,R=M(x,"sine",620,3300,p,.34,[t,a],.1),A=e.createOscillator(),C=e.createGain();A.frequency.value=17,C.gain.value=70,A.connect(C).connect(R.frequency),A.start(x),A.stop(x+p)},ping(){if(!v())return;let p=e.currentTime;M(p,"sine",780,800,.09,.2,[t]),M(p+.08,"sine",1170,1180,.16,.2,[t])},fizzle(){v()&&T(e.currentTime,.7,"highpass",5e3,900,.3,[t])},torotot(){if(!v())return;let p=e.currentTime;[[0,.13],[.18,.13],[.36,.75]].forEach(([x,R],A)=>{let C=p+x;[233,236,349].forEach((I,D)=>{let U=e.createOscillator();U.type="sawtooth",U.frequency.setValueAtTime(I*.9,C),U.frequency.linearRampToValueAtTime(I*(A===2?1.12:1),C+R*.5),U.frequency.linearRampToValueAtTime(I*.94,C+R);let F=e.createBiquadFilter();F.type="bandpass",F.frequency.value=950,F.Q.value=1.4;let G=e.createGain();y(G,C,D===2?.2:.42,R,.02),U.connect(F).connect(G),G.connect(t),G.connect(a),U.start(C),U.stop(C+R+.05)})})}}})(),Vi=e=>{try{navigator.vibrate&&navigator.vibrate(e)}catch{}}}),gv=w0(()=>{xi(),Z1(),$1(),ev(),Gm(),fv(),Zm(),mv();var e=L=>document.querySelector(L),t=document.body,i=(L,$,B)=>new O(L,$,B),r=L=>L*L*(3-2*L),a=L=>1-Math.pow(1-L,3),n=L=>Math.min(1,Math.max(0,L)),s=(L,$,B)=>L+($-L)*B,o=innerHeight>innerWidth,l=Math.min(innerWidth,innerHeight)<600||/Android|iPhone|iPad/i.test(navigator.userAgent),h=matchMedia("(prefers-reduced-motion: reduce)").matches,u,c,d,g,v,_,f,m,y=0,T=0,M=Math.min(devicePixelRatio||1,l?1.6:1.5);function b(){u=new Bm({canvas:e("#c"),antialias:!1,powerPreference:"high-performance"}),u.shadowMap.enabled=!0,u.shadowMap.type=ha,u.toneMapping=Ri,u.outputColorSpace=fa,u.info.autoReset=!0,c=pv(u,l,o),d=new pi(40,1,.05,6e3),d.layers.enable(1),c.roof.traverse(ne=>{[].concat(ne.material||[]).forEach(be=>{be.isMeshPhysicalMaterial&&be.metalness<.3&&!be.userData.soft&&(be.userData.soft=1,be.clearcoat*=.45,be.roughness=Math.max(be.roughness,.46))})}),c.mats=new Map,c.S.traverse(ne=>{[].concat(ne.material||[]).forEach(be=>{be.isMeshStandardMaterial&&!c.mats.has(be)&&(c.mats.set(be,be.envMapIntensity||1),be.envMap=c.env)})}),f=new jh(l?42e3:9e4,700),m=new jh(l?12e3:26e3,700),c.S.add(f.o,m.o),f.o.renderOrder=m.o.renderOrder=5;let L=90,$=new It,B=new Float32Array(L*3),K=new Float32Array(L*4);for(let ne=0;ne<L;ne++)B.set([re(-.9,1.2),.55,-1.75+re(-.3,.3)],ne*3),K.set([re(0,9),re(2.2,5),re(-.3,.3),re(.35,.8)],ne*4);$.setAttribute("position",new ui(B,3)),$.setAttribute("b",new ui(K,4)),c.baga=new co($,new Ct({transparent:!0,depthWrite:!1,blending:Gi,uniforms:{t:c.u.t,px:{value:700}},vertexShader:"attribute vec4 b;uniform float t,px;varying float a;void main(){float u=mod(t+b.x,b.y)/b.y;vec3 p=position;p.y+=u*b.w*3.6;p.x+=sin(u*7.+b.x*9.)*.12*(1.+u*2.)+b.z*u;p.z+=cos(u*6.+b.x*5.)*.12;vec4 mv=viewMatrix*vec4(p,1.);a=(1.-u)*smoothstep(0.,.1,u)*(.6+.4*sin(t*20.+b.x*40.));gl_Position=projectionMatrix*mv;gl_PointSize=clamp(.022*px/-mv.z,1.4,14.);}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(5.,1.5,.25)*exp(-d*d*5.)*a,1.);}"})),c.baga.frustumCulled=!1,c.baga.layers.set(1),c.S.add(c.baga),c.flame=new Dt(new Qt(.02,.16,1,28,24,!0).translate(0,-.5,0),new Ct({transparent:!0,depthWrite:!1,side:kt,blending:Gi,uniforms:{t:c.u.t,k:{value:0}},vertexShader:"varying vec2 u;varying vec3 n,e;uniform float t;void main(){u=uv;vec3 p=position;float q=1.-uv.y;p.xz*=1.+.35*sin(q*16.-t*60.)*q;n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);e=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float t,k;varying vec2 u;varying vec3 n,e;void main(){float q=clamp(1.-u.y,0.,.999);float f=pow(abs(dot(n,e))+.0001,1.6)*pow(1.-q,1.5)*(.75+.25*sin(q*40.-t*90.));gl_FragColor=vec4(mix(vec3(1.,.9,.65)*3.2,vec3(2.6,.6,.06),smoothstep(0.,.5,q))*f*k,1.);}"})),c.flame.layers.enable(1),c.S.add(c.flame),g=new Wm(u,new Kt(4,4,{type:Yt,samples:2})),g.addPass(new Xm(c.S,d)),v=new Io(new me(256,256),.34,.6,1);{let ne=v.materialHighPassFilter,be="texture2D( tDiffuse, vUv )";ne.fragmentShader.includes(be)||console.error("bloom guard"),ne.fragmentShader=ne.fragmentShader.replace(be,"min(max("+be+",vec4(0.)),vec4(40.))")}g.addPass(v),_=new qh({uniforms:{tDiffuse:{value:null},t:{value:0},ex:{value:1.2},fl:{value:0},ca:{value:.0011},asp:{value:1},fade:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t,ex,fl,ca,asp,fade;varying vec2 u;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec2 d=u-.5;float r2=dot(d,d);vec2 o=d*r2*ca*14.;vec3 c=vec3(texture2D(tDiffuse,u+o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-o).b);c=min(max(c,vec3(0.)),vec3(60.))*ex+vec3(1.,.86,.62)*fl;c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.28);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.1);c+=vec3(-.006,.0,.014)*(1.-l);c*=1.-smoothstep(.16,.78,r2*mix(1.,1.25,step(1.,asp)))*.62;float g=fract(sin(dot(u*vec2(913.,717.)+t,vec2(12.9898,78.233)))*43758.5453)-.5;c+=g*.028*(1.-l*.6);gl_FragColor=vec4(c*fade,1.);}`}),g.addPass(_),E()}function E(){y=innerWidth,T=innerHeight,u.setPixelRatio(M),u.setSize(y,T,!1),g.setPixelRatio(M),g.setSize(y,T),v.setSize(y*M/2,T*M/2),d.aspect=y/T,_.uniforms.asp.value=y/T,d.updateProjectionMatrix()}var p=0,x=0,R=0,A=1,C=0,I=[],D=new Set,U=0,F=1,G=i(0,0,0),z=0,ee="idle",X=L=>new Promise($=>I.push([x+L,$,C])),j=(L,$)=>new Promise(B=>{let K=0,ne=C,be=vt=>{if(ne!==C)return D.delete(be);K=Math.min(L,K+vt),$(K/L,vt),K>=L&&(D.delete(be),B())};D.add(be)}),ce={p:i(0,2,6),l:i(0,2,0),f:40,r:0},Re={p:i(0,0,0),l:i(0,0,0),f:40,r:0},ie={p:i(0,0,0),l:i(0,0,0),f:40,r:0},de=null,Ie=1,Je=1,We=0,fe=(L,$=0)=>{Re.p.copy(ce.p),Re.l.copy(ce.l),Re.f=ce.f,Re.r=ce.r,de=L,Ie=$?0:1,Je=$||1,We=0},ke={x:0,y:0,sx:0,sy:0},Xe={idle:(L,$)=>{let B=Math.sin($*.21)*.85,K=1-r(Math.min(1,$/7));o?(L.p.set(B*.6+ke.sx*.35,1.95+ke.sy*.15,5.7+Math.sin($*.11)*.2+K*2.2),L.l.set(0,2.12,-2.2),L.f=57):(L.p.set(B+ke.sx*.6,1.78+ke.sy*.22+Math.sin($*.13)*.06+K*1.3,5.15+K*3),L.l.set(0,1.9,-2.4),L.f=42)},home:(L,$)=>{let B=Math.sin($*.17)*.55,K=1-r(Math.min(1,$/5));o?(L.p.set(B*.5+ke.sx*.3,2.25+K*1.6,6.5+K*3),L.l.set(0,2.25,-2.2),L.f=60):(L.p.set(B+ke.sx*.5,2.15+K*1.5+ke.sy*.2,6.1+K*3.2),L.l.set(0,1.95,-2.4),L.f=46)},code:(L,$)=>{let B=Math.min(1,$/9);o?(L.p.set(-.3+ke.sx*.04,1.42-B*.05,2.05-B*.22),L.l.set(-.33,1.36,-.4),L.f=48):(L.p.set(-.3+ke.sx*.05,1.27,1.62-B*.2),L.l.set(-.3,1.27,-.6),L.f=45)},sign:(L,$)=>{o?(L.p.set(0,1.75,3.7),L.l.set(0,2.9,-5),L.f=56):(L.p.set(.2,1.6,1.9+$*.1),L.l.set(0,3.1,-5),L.f=56)},face:(L,$)=>{let B=c.rig.position;L.p.set(B.x+(o?1.7:1.42)-$*.03,B.y+.16,B.z+(o?2.1:1.12)),L.l.set(B.x+(o?.74:.56),B.y+.06,B.z),L.f=38},low:(L,$)=>{let B=c.rig.position;L.p.set(-2.5,.42,o?.9:.1),L.l.set(B.x*.7,Math.max(1.6,B.y),B.z),L.f=o?62:56},bay:(L,$)=>{L.p.set(Math.sin($*.05)*6+ke.sx*5,zi+7+Math.sin($*.4)*.25+ke.sy*2,-22-Math.min($,40)*.25),L.l.set(ke.sx*-6,o?62:56,-330),L.f=o?64:54,L.r=Math.sin($*.3)*.004}},Me={th:.9,ph:.7,R:3.4,f:48,lx:0};Xe.orbit=L=>{let $=c.rig.position;L.p.set($.x+Me.R*Math.cos(Me.ph)*Math.sin(Me.th),$.y+Me.R*Math.sin(Me.ph),$.z+Me.R*Math.cos(Me.ph)*Math.cos(Me.th)),L.l.set($.x,$.y+Me.lx,$.z),L.f=Me.f+(o?10:0)};var tt=[],le={pad(L,$=.1,B=700,K=2){let ne=Ye.ac;if(!ne)return;let be=ne.currentTime,vt=ne.createBiquadFilter(),yt=ne.createGain();vt.type="lowpass",vt.frequency.setValueAtTime(B*.4,be),vt.frequency.linearRampToValueAtTime(B,be+K*1.5),yt.gain.setValueAtTime(0,be),yt.gain.linearRampToValueAtTime($,be+K),vt.connect(yt),yt.connect(Ye.bus),yt.connect(Ye.wet);let Pt=[];L.forEach(Ne=>[-7,0,6].forEach(mt=>{let dt=ne.createOscillator();dt.type="sawtooth",dt.frequency.value=440*Math.pow(2,(Ne-69)/12),dt.detune.value=mt+re(-2,2),dt.connect(vt),dt.start(),Pt.push(dt)}));let ii={G:yt,f:vt,os:Pt};return tt.push(ii),ii},stop(L=.6){let $=Ye.ac;$&&(tt.forEach(B=>{B.G.gain.cancelScheduledValues($.currentTime),B.G.gain.setTargetAtTime(0,$.currentTime,L/3),B.os.forEach(K=>K.stop($.currentTime+L*3))}),tt=[])},rise(L){let $=this.pad([38,45,50,57,62],.16,900,L*.8),B=Ye.ac;$&&($.f.frequency.cancelScheduledValues(B.currentTime),$.f.frequency.setValueAtTime(200,B.currentTime),$.f.frequency.exponentialRampToValueAtTime(5200,B.currentTime+L),$.os.forEach(K=>K.detune.linearRampToValueAtTime(K.detune.value+200,B.currentTime+L)))},bell(L,$=.12,B=0){let K=Ye.ac;if(!K)return;let ne=440*Math.pow(2,(L-69)/12),be=K.currentTime+B;Ye.osc(be,"sine",ne,ne,2.4,$,[Ye.bus,Ye.wet],.004),Ye.osc(be,"sine",ne*2.76,ne*2.76,.8,$*.3,[Ye.bus,Ye.wet],.003)},async finale(L){let $=[[38,50,57,62,66],[43,50,55,59,67],[45,52,57,61,64],[38,50,57,62,69]],B=[[74,78,81,86],[74,79,83,86],[73,76,81,85],[74,78,81,90]];for(let K=0;K<24&&L===C;K++){this.stop(1.6),this.pad($[K%4],K<8?.15:.09,1700,.7);for(let ne=0;ne<8;ne++)this.bell(B[K%4][ne%4]+(ne>3?12:0)*(ne%2),.075,ne*.42);await X(3.4)}}},Te=()=>{let L=Ye.ac;if(!L)return;let $=L.currentTime;Ye.osc($,"sawtooth",190,26,1.1,.5,[Ye.bus,Ye.wet],.01),Ye.osc($,"square",95,14,.9,.22,[Ye.bus],.01),Ye.nz($,.12,"lowpass",2500,300,.9,[Ye.bus,Ye.wet])},ge=7,De=()=>[`// final_v${ge}_FINAL_totoo_na`,"parol.on()","bumbilya.on()","makati.on()","bgc.on()","maynila.on()","production.on()","// huwag galawin, gumagana to","lechon.sleep()"],Ee={li:-1,c:0,off:0,lines:De()},Ze=45,Ke=Ze*.6,Le=74,st=L=>118+L*59;function ut(){let L=c.cv.getContext("2d");if(Ee.off>=1){L.fillStyle="#000",L.fillRect(0,0,1024,660),c.ct.needsUpdate=!0;return}let $=L.createLinearGradient(0,0,0,660);if($.addColorStop(0,"#2b0d18"),$.addColorStop(1,"#170710"),L.fillStyle=$,L.fillRect(0,0,1024,660),L.fillStyle="#3b1623",L.fillRect(0,0,1024,58),["#ff5f57","#febc2e","#28c840"].forEach((B,K)=>{L.fillStyle=B,L.beginPath(),L.arc(32+K*32,29,9,0,7),L.fill()}),L.font='500 23px "JetBrains Mono", monospace',L.fillStyle="#d9a8b4",L.textBaseline="middle",L.fillText("production.js",142,30),L.font=`500 ${Ze}px "JetBrains Mono", monospace`,Ee.lines.forEach((B,K)=>{let ne=B.startsWith("//");for(let be=0;be<B.length;be++){let vt=K<Ee.li||K===Ee.li&&be<Ee.c,yt=K===Ee.li?Ee.c-be:99;if(vt&&yt>7)L.globalAlpha=.1,L.fillStyle="#ff7a3a";else if(vt)L.globalAlpha=1-yt/8,L.fillStyle="#ffb14a";else{L.globalAlpha=1;let Pt=B.indexOf(".");L.fillStyle=ne?"#b98693":be<Pt?"#ffd05a":be===Pt||B[be]==="("||B[be]===")"?"#fff":"#ff8ca0"}L.fillText(B[be],Le+be*Ke,st(K)+(vt?Math.min(6,yt):0))}}),L.globalAlpha=1,Ee.li>=0&&Ee.lit){let B=Le+Ee.c*Ke,K=st(Ee.li),ne=re(70,105),be=L.createRadialGradient(B,K,0,B,K,ne);be.addColorStop(0,"#fffbe8"),be.addColorStop(.16,"rgba(255,214,110,.95)"),be.addColorStop(.45,"rgba(255,120,30,.38)"),be.addColorStop(1,"rgba(255,60,0,0)"),L.fillStyle=be,L.fillRect(B-ne,K-ne,ne*2,ne*2)}if(Ee.off>0){L.fillStyle="#000";let B=Ee.off*330;L.fillRect(0,0,1024,B),L.fillRect(0,660-B,1024,B)}c.ct.needsUpdate=!0}var V=(L,$)=>c.screen.localToWorld(i((L/1024-.5)*.875,(.5-$/660)*.564,.012)),W=["#ffc04a","#ff8a2a","#fff0c8","#ff5a2a"];function Q(L,$,B=1,K=.012,ne=.6){for(let be=0;be<$;be++){let vt=re(0,fi),yt=re(-1,1),Pt=Math.sqrt(1-yt*yt),ii=B*re(.2,1.2);for(let Ne=0;Ne<3;Ne++)f.put(L.x,L.y,L.z,Math.cos(vt)*Pt*ii,yt*ii+B*.25,Math.sin(vt)*Pt*ii+B*.15,wi(Bi(W),2.4),p,ne*re(.5,1.2),1.6,K,4.5,Ne*.012,0,14)}}async function ve(L,$){Ee.li=L,Ee.c=0,Ee.lit=!0;let B=Ee.lines[L].length;await j(B/$,K=>{Ee.c=K*B;let ne=V(Le+Ee.c*Ke,st(L));Q(ne,l?2:4,.9,.009,.45),c.L.spark.position.copy(ne).add(i(0,0,.12)),c.L.spark.intensity=re(.1,.22),Math.random()<.5&&Ye.tick()})}var Y=L=>{let $=e("#chat");if($.innerHTML="",!L)return;let B=document.createElement("div");B.innerHTML="<b>Mang Boy</b>",B.append(L),$.append(B),Ye.ping()},_e=(L,$)=>c.letters.filter(B=>B.row===L).forEach($);async function se(){if(ee!=="idle")return;ee="on",C++,I=[],D.clear(),Y(""),Ye.init(),Vi(20),t.classList.add("play"),document.activeElement?.blur?.(),le.pad([26,38,45],.13,380,3),fe(Xe.code,1.9),await X(1.25),Ye.hiss(!0),await ve(0,40),Ye.pop(.5,V(Le+24*Ke,st(0))),Q(V(Le+24*Ke,st(0)),40,1.6),await ve(1,20),c.parols.forEach((B,K)=>setTimeout(()=>{ee==="on"&&(B.off=1,Ye.pop(.7,B.g.position),Q(B.g.position,70,2.6,.03,.9),U=.02)},K*95)),Vi(40),await ve(2,22),Se(),Y("Boss, nawala yung ilaw??"),await ve(3,20),Te(),Ye.boom(.7,i(230,0,-520)),U=.03,j(1.3,B=>{c.pow.value.x=1-B}),await ve(4,18),Te(),Ye.boom(.7,i(-230,0,-520)),U=.03,j(1.3,B=>{c.pow.value.y=1-B}),Y("pati BGC boss"),await ve(5,22),Te(),Ye.boom(.8,i(0,0,-90)),U=.04,j(1.5,B=>{c.pow.value.z=1-B,F=1-B}),await ve(6,24),Ye.hiss(!1),c.L.spark.intensity=0,Ee.lit=!1,fe(Xe.sign,.55),await X(.5);let L=c.letters.filter(B=>B.row==="PRODUCTION");for(let B=0;B<L.length;B++){let K=L[B];K.on=0;let ne=K.g.localToWorld(i(K.w/2,K.h/2,.3));Q(ne,l?60:110,4.2,.045,1.1),Ye.pop(.75+B*.03,ne),Vi(25),U=.03,await X(.115)}Ye.boom(.8,i(0,2,-4.3)),U=.07,await X(1.15),Y("BOSS YUNG PRODUCTION"),await X(.75),fe(Xe.code,.8),await X(.7),Ye.hiss(!0),await ve(7,40),Ye.pop(.6),_e("GOODBYE",B=>{B.fl=1}),await ve(8,20),Ee.lit=!1,await j(.22,B=>{Ee.off=B}),Ye.pop(.4);let $=c.cord.getPointAt(0);fe(B=>{let K=c.cut.value,ne=c.cord.getPointAt(n(K+.03)),be=r(n((K-.35)/.5));B.p.set(ne.x+s(.62,1.05,be),ne.y+s(.3,.22,be),ne.z+s(.1,1.15,be)+(o?.25:0)),B.l.copy(ne),B.f=o?52:44},.9),await j(3.3,B=>{let K=B<.5?1.7*B*B+.15*B:B;c.cut.value=Math.max(5e-4,K),c.cordM.userData.k=K,$=c.cord.getPointAt(Math.min(1,K)),Q($,l?4:8,1.3,.011,.5),c.L.spark.position.copy($).add(i(.03,.1,.06)),c.L.spark.intensity=re(.25,.55),Math.random()<.7&&Ye.tick(),Math.random()<.3&&c.smoke.put($,.08,1.4,3,.3,[0,.25,0])}),Ye.hiss(!1),Ye.fizzle(),le.stop(.4),c.L.spark.intensity=0;for(let B=0;B<8;B++)c.smoke.put($,.14,2,3,.4,[re(-.1,.1),.3,re(-.1,.1)]);await X(.7),fe(Xe.face,1.1),await X(.75),Y("hay salamat, tumigil din"),await X(1.7),Y(""),await S()}async function Se(){let L=c.bulbs.count,$=C;for(let B=0;B<L&&$===C;B++)c.bulbs.off=B+1,B%2===0&&Q(c.bulbs.pos[B],l?14:26,1.9,.022,.8),B%4===0&&(Ye.pop(.45,c.bulbs.pos[B]),U=.015),await X(.028)}var xe={rz:0,roll:0,yaw:0,glow:0,awake:!1,flame:0,look:0,s:.6},P=()=>c.rig.localToWorld(i(-1.9,0,0));async function S(){xe.awake=!0,Ye.pop(1),Vi([20,30,20]),Q(P(),160,3,.02,.9),U=.03,await X(.75),Y("BOSS YUNG BABOY"),Ye.roar(!0),Ye.crackle(40,1.2),await j(.75,Ne=>{xe.roll=Math.sin(x*60)*.12,xe.flame=.35*Ne,U=.02+Ne*.02}),fe(Xe.low,.5),await j(.7,Ne=>{xe.roll=Math.sin(x*60)*.14,xe.flame=.35+Ne*.4,U=.035}),le.rise(6.2),Ye.boom(.95),Vi(400),Y("");for(let Ne=0;Ne<(l?40:90);Ne++){let mt=re(0,fi),dt=re(2,7);c.smoke.put(i(.1,.5,-1.75),re(.5,1.1),re(2.5,5),3.2,.5,[Math.cos(mt)*dt,re(.1,1),Math.sin(mt)*dt])}Q(i(.1,1.2,-1.75),300,8,.035,1.4);let L=c.rig.position,$=L.x,B=L.z;xe.roll=0,j(2.8,Ne=>{c.pow.value.z=n(Ne*1.5)*(Math.random()<.15&&Ne<.6?.5:1),F=Ne*.7}),await j(1.5,Ne=>{let mt=r(n(Ne*1.7));xe.rz=Math.PI/2*mt,xe.flame=1,L.y=c.home.y+.5*mt+15*Math.pow(Ne,3.2),xe.roll=Ne*Ne*3,U=.09*(1-Ne*.5)});let K=L.y,ne=xe.roll;Me={th:-.35,ph:-.9,R:5.2,f:50,lx:0},fe(Xe.orbit,1.15),Ye.whistle(4.2),await j(5,(Ne,mt)=>{let dt=Ne;L.y=K+27*dt*5*(1-dt*.35)*.55+505*Math.pow(dt,1.75)*(1.28-.28*dt),L.x=$+Math.sin(Ne*13)*.35,L.z=B+Math.sin(Ne*9)*.3,xe.rz=Math.PI/2+Math.sin(Ne*23)*.06,xe.roll=ne+Ne*26;let oi=r(n(Ne/.22)),qe=r(n((Ne-.6)/.4));Me.ph=s(s(-.9,1,oi),-.12,qe),Me.th=-.35+Ne*2.6,Me.R=s(s(5.2,3.1,oi),3.5,qe),Me.f=50+14*Math.sin(Math.min(1,Ne*1.3)*Math.PI),U=.05,xe.flame=1}),Ye.roar(!1),le.stop(.15);let be=xe.roll,vt=L.y,yt=Me.th,Pt=Math.round(be/fi)*fi;A=.55,await j(1.7,Ne=>{let mt=r(Ne);xe.flame=Math.max(0,1-Ne*5),L.y=vt+7*Math.sin(Ne*Math.PI/2),xe.rz=Math.PI/2*(1-mt)+.06,xe.roll=be+(Pt-be)*mt,xe.yaw=0,Me.th=yt+(Math.ceil(yt/fi)*fi+.82-yt)*mt*1,Me.ph=s(-.12,.1,mt),Me.R=s(3.5,o?3.3:2.5,mt),Me.f=42,U=0}),le.bell(86,.1),await X(.85);let ii=xe.s;await j(.42,Ne=>{xe.glow=2.2*Ne*Ne,xe.s=ii*(1+.28*Ne*Ne),Me.R+=.012,U=.03*Ne}),await ue()}var H=[];async function ue(){let L=c.rig.position.clone();t.classList.add("boom"),xe.glow=0,c.rig.visible=!1,xe.flame=0,Ye.boom(1.5,L),Ye.crackle(90,3,L),Vi([600]),_.uniforms.fl.value=2.4,U=.5,A=.3,z=1,G.set(1,.62,.3),c.clouds.m.uniforms.lp.value.copy(L).y-=60;let $={gain:2},B=l?.42:1;ir(f,p,L,{n:620*B,v:78,c1:"#ffb030",c2:"#fff0c8",trail:14,life:4.4,g:8,drag:.95,size:1.5,gain:2.1,gap:.05}),ir(f,p,L,{n:340*B,v:44,c1:"#ff3a2a",c2:"#ff9a3a",trail:10,life:3.4,g:6,size:1.5,delay:.06}),ir(f,p,L,{n:260*B,v:112,c1:"#fff2d8",trail:9,life:2.6,g:5,drag:1.3,size:1.1,flat:.93,core:!1}),ir(f,p,L,{n:700*B,v:22,c1:"#ffd27a",trail:2,life:3,g:5,drag:1,size:.5,tw:1});for(let Ne=0;Ne<(l?36:80);Ne++){let mt=re(0,fi),dt=re(-1,1),oi=Math.sqrt(1-dt*dt),qe=re(6,26);c.smoke.put(L,re(5,11),re(3,6),2.6,.2,[Math.cos(mt)*oi*qe,dt*qe,Math.sin(mt)*oi*qe])}H=[],c.smoke.m.uniforms.near.value=16,c.ch.visible=!0;let K=ce.p.clone().sub(L).normalize();for(let Ne=0;Ne<c.ch.count;Ne++){let mt=i(re(-1,1),re(-1,1),re(-1,1)).normalize();Ne<26&&mt.multiplyScalar(.42).add(K).normalize(),H.push({p:L.clone(),v:mt.multiplyScalar(re(7,30)),a:re(0,6),b:re(0,6),va:re(-6,6),vb:re(-6,6),s:re(.16,.55)})}let ne=ce.p.clone().sub(L);ne.y*=.5,ne.normalize();let be=ce.p.clone();fe(Ne=>{},0),de=Ne=>{let mt=a(n(We/1.5)),dt=r(n((We-1)/2));Ne.p.copy(L).addScaledVector(ne,s(s(3,17,mt),o?165:125,dt)).y+=dt*6,Ne.l.copy(L).y-=dt*8,Ne.f=s(48,58,dt)},j(1.5,Ne=>{A=.3+.7*Ne*Ne*Ne}),await X(1.9),[[-52,12,-20],[50,20,-10],[-18,44,-40],[26,-20,6]].forEach(([Ne,mt,dt],oi)=>setTimeout(()=>{ee==="on"&&(ir(f,p,L.clone().add(i(Ne,mt,dt)),{n:220*B,v:34,trail:10,life:2.6,size:1.2}),Ye.boom(.6,L.clone().add(i(Ne,mt,dt))),z=Math.max(z,.6),Vi(40))},oi*210)),await X(1.5),le.pad([38,45,50],.1,500,2),A=1,c.ch.visible=!1,fe(Xe.bay,3.1),await X(2.75),F=.25;let vt=o?.5:1,yt=[["404",-118,128,"#ff4a3a"],["500",120,112,"#ffb030"],["NaN",0,172,"#4fc3ff"],["502",-126,62,"#46ff7a"],["null",126,58,"#ff5ec4"]];for(let[Ne,mt,dt,oi]of yt){let qe=i(mt*vt,dt,-330);zn(f,p,qe,Ne,o?62:96,{c:oi,step:l?9:7,size:2,gain:2.2}),ir(f,p,qe,{n:90,v:62,c1:"#ffe9c0",trail:6,life:1.3,core:!1,flat:0,size:1.1}),G.set(...wi(oi).toArray()),z=.7,Ye.boom(.75,qe),Ye.crackle(10,.9,qe),Vi(40),await X(.52)}await X(.95),le.stop(.3),await X(.45);let Pt=i(0,o?118:116,-330),ii=o?168:290;Ye.boom(1.4,Pt),Ye.crackle(70,3,Pt),Vi([400,60,200]),_.uniforms.fl.value=.8,G.set(1,.7,.35),z=1.3,U=.12,zn(m,p,Pt,"2027",ii,{step:l?6:4,life:1e5,g:0,size:o?2:2.5,gain:2.1,trail:1,cols:["#fff0c8","#ffcf50","#ff9a20","#ff5a18"],z:1.2,tw:.35}),zn(f,p,Pt,"2027",ii*1.02,{step:l?12:8,life:3.4,g:7,size:1.6,cols:["#fff4dc","#ffc04a","#ff8a2a"],trail:6,z:14}),ir(f,p,Pt,{n:420*B,v:120,c1:"#ffb030",c2:"#ffe9c0",trail:12,life:4.6,g:9,size:1.7,gap:.06}),j(1.6,Ne=>{c.pow.value.set(Ne,Ne,1),F=s(.25,1,Ne)}),c.parols.forEach(Ne=>{Ne.off=0}),le.finale(C);for(let Ne=0;Ne<11;Ne++)setTimeout(()=>{if(ee!=="on"&&ee!=="end")return;let mt=Ne%2?1:-1,dt=i(mt*re(120,250)*vt,re(70,200),-re(330,420));Ue(dt,Ne)},350+Ne*260);await X(3.2),Ye.torotot(),e("#end").hidden=!1,t.classList.add("tapos"),ee="end",ae(C),e("#revert").focus({preventScroll:!0}),Pe(C)}async function ae(L){await X(5.5),L===C&&(await j(.6,$=>{_.uniforms.fade.value=1-$}),c.smoke.wipe(),c.smoke.m.uniforms.near.value=1.2,c.ch.visible=!1,c.rig.visible=!1,c.chich.visible=!0,c.pow.value.set(1,1,1),F=1,c.bulbs.off=0,c.parols.forEach($=>{$.off=0}),c.letters.forEach($=>{$.on=1,$.fl=0}),Ee={li:-1,c:0,off:0,lines:["// 2027: walang deploy","parol.on()","bumbilya.on()","makati.on()","bgc.on()","maynila.on()","production.on()","// gumagana ulit. wag galawin","lechon.eat()"]},ut(),m.wipe(),zn(m,p,i(0,o?92:66,-330),"2027",o?130:185,{step:l?6:4,life:1e5,g:0,size:2.2,gain:2.1,trail:1,cols:["#fff0c8","#ffcf50","#ff9a20","#ff5a18"],z:1.2,tw:.35}),t.classList.add("home"),fe(Xe.home),Y("Happy New Year boss! Chicharon tayo"),await j(.9,$=>{_.uniforms.fade.value=$}),await X(2.6),L===C&&Y(""))}async function Pe(L){let $=o?.42:1;for(let B=0;L===C;B++){let K=i(Bi([-1,1])*re(120,250)*$,re(60,190),-re(300,420)),ne=B%5;if(!document.hidden&&(Ce(K,ne),B%6===5))for(let be=-3;be<=3;be++)setTimeout(()=>L===C&&ir(f,p,i(be*62*$,34,-400),{n:l?60:130,v:55,c1:"#ffc860",trail:14,life:3.6,g:10,drag:1.4,size:1.1,gap:.06}),(be+3)*90);await X(re(.35,1))}}function Ce(L,$=Bi([0,1,2,3])){let B=C,K=.9;for(let ne=0;ne<46;ne++)f.put(L.x+re(-1,1),zi+4,L.z,0,(L.y-zi)*1.35,0,wi("#ffd9a0",1.4),p,K,.75,.9,9,ne*.012,.4,7);setTimeout(()=>{if(B===C)if($===4){let ne=Bi(Uo);zn(f,p,L,Bi(["404","500","NaN","502","null","418"]),70,{c:ne,step:l?10:8}),G.set(...wi(ne).toArray()),z=Math.max(z,.55),Ye.far(L)}else Ue(L,$===1?2:$)},K*1e3)}function k(){C++,I=[],D.clear(),ge++,ee="idle",A=1,le.stop(.4),Ye.roar(!1),Ye.hiss(!1),f.wipe(),m.wipe(),c.smoke.wipe(),c.smoke.m.uniforms.near.value=1.2,c.rig.visible=!0,c.chich.visible=!1,c.ch.visible=!1,c.rig.position.copy(c.home),Object.assign(xe,{rz:0,roll:0,yaw:0,glow:0,awake:!1,flame:0,s:.6}),c.pow.value.set(1,1,1),F=1,c.cut.value=0,Ee={li:-1,c:0,off:0,lines:De()},c.bulbs.off=0,c.parols.forEach(L=>{L.off=0}),c.letters.forEach(L=>{L.on=1,L.fl=0}),z=0,e("#end").hidden=!0,t.className="handa",fe(Xe.idle),_.uniforms.fade.value=0,j(.8,L=>{_.uniforms.fade.value=L}),ut(),oe(),setTimeout(()=>ee==="idle"&&Y("Boss ok na? Wag nyo na galawin ha"),1200),e("#light").focus({preventScroll:!0})}async function oe(){let L=C,$=0;for(await X(.6);L===C&&ee==="idle";){let B=$%3!==2,K=i(Bi([-1,1])*re(60,B?330:190)*(o?.45:1),re(55,B?150:105),-re(B?470:300,B?660:420));Ue(K,$++,B?.85:1),await X(re(.6,1.5))}}function Ue(L,$=0,B=1){let K=l?.5:1,[ne,be]=Bi([["#ffc04a","#fff0c8"],["#ff3a2a","#ffb030"],["#3aff86","#eafff0"],["#4aa8ff","#f0f8ff"],["#ff4fb0","#ffd0ec"],["#b070ff","#ffe6a0"]]),vt=$%4,yt=vt===0?{n:300*K,v:80,c1:ne,trail:5,life:2.3,g:8,drag:1.5,size:2,gain:2.2,gap:.025}:vt===1?{n:230*K,v:86,c1:ne,c2:be,trail:16,life:3,g:8,drag:1.25,size:1.6,gain:1.9,gap:.045}:vt===2?{n:190*K,v:62,c1:"#ffb040",c2:"#ffd890",trail:24,life:4.8,g:13,drag:1.75,size:1.4,gain:1.7,gap:.075,core:!1}:{n:150*K,v:92,c1:ne,trail:9,life:2.4,g:6,drag:1.3,size:2.1,gain:2.2,flat:.9,core:!1};yt.v*=B,ir(f,p,L,yt),vt===3&&ir(f,p,L,{n:90*K,v:34*B,c1:be,trail:4,life:1.8,size:1.5,gain:2}),f.put(L.x,L.y,L.z,0,0,0,wi("#fff6e0",2.2),p,.16,0,26*B,0,0,0,0);for(let Pt=0;Pt<(l?4:8);Pt++)c.smoke.put(L,re(7,15)*B,re(3.5,6),2.4,.17,[re(-9,9),re(-5,8),re(-5,5)]);G.set(...wi(ne).toArray()),z=Math.max(z,.75),Ye.boom(.6,L),(vt===1||vt===2)&&Ye.crackle(vt===2?30:16,1.6,L)}var et=i(0,0,0),N=new Vt,ye=new je,he=0,we=0,Ve=0;function Be(L){requestAnimationFrame(Be);let $=(L-R)/1e3||0;R=L;let B=Math.min(.05,$),K=B*A;x+=B,p+=K,c.u.t.value=p,$<.2&&(he+=$,++we===70&&(he/we>.027&&M>.75&&!window.__lock&&(M=Math.max(.75,M*.82),E()),he=we=0));for(let qe of[...D])qe(B);if(I.length){let qe=I.filter(St=>St[0]<=x);I=I.filter(St=>St[0]>x),qe.forEach(St=>St[2]===C&&St[1]())}ke.sx+=(ke.x-ke.sx)*B*2.5,ke.sy+=(ke.y-ke.sy)*B*2.5;let ne=c.rig;if((ee==="idle"||ee==="on"&&!xe.awake)&&(xe.roll=Math.sin(x*.55)*.38),xe.look+=B*30,ne.rotation.set(0,xe.yaw,xe.rz),c.pig.G.rotation.x=xe.roll,ne.scale.setScalar(xe.s),c.pig.skin.emissiveIntensity=xe.glow,c.pig.tail.emissiveIntensity=xe.glow,c.pig.sleep.visible=!xe.awake,c.pig.wake.visible=xe.awake,xe.awake&&c.pig.pupils.forEach(qe=>{qe.position.y=.255+Math.sin(xe.look)*.012}),ne.updateMatrixWorld(!0),c.flame.material.uniforms.k.value=xe.flame,c.flame.visible=xe.flame>.01,c.flame.visible){let qe=P(),St=ne.localToWorld(i(1,0,0)).sub(ne.localToWorld(i(0,0,0))).normalize();c.flame.position.copy(qe),c.flame.quaternion.setFromUnitVectors(i(0,1,0),St),c.flame.scale.set(1+xe.flame*.5,.5+xe.flame*1.5+re(0,.3),1+xe.flame*.5);let rr=(ne.position.y-(ne.ly??ne.position.y))/Math.max(B,.001)*.45;for(let ar=0;ar<(l?7:16)*xe.flame;ar++){let ki=re(4,11);for(let pr=0;pr<3;pr++)f.put(qe.x+re(-.03,.03),qe.y-re(0,.1),qe.z+re(-.03,.03),-St.x*ki+re(-1,1),-St.y*ki+rr+re(-1,1),-St.z*ki+re(-1,1),wi(Bi(W),2.6),p,re(.25,1.1),.9,.045,5,pr*.012,.3,10)}Math.random()<.8*xe.flame&&c.smoke.put(qe.clone().addScaledVector(St,-.7),re(.3,.6),re(2,4.5),4+Math.min(4,ne.position.y*.03),.42,[-St.x*2+re(-.4,.4),-St.y*3,re(-.4,.4)])}ne.ly=ne.position.y,c.L.fire.position.copy(P()).add(i(.1,-.1,.3)),c.L.fire.intensity=xe.flame*re(5,8),c.smoke.m.uniforms.lp.value.copy(c.L.fire.position),c.smoke.m.uniforms.lc.value.setRGB(.9,.34,.09).multiplyScalar(xe.flame),c.smoke.m.uniforms.lr.value=3.5,z>.02&&!c.rig.visible&&(c.smoke.m.uniforms.lp.value.copy(ne.position),c.smoke.m.uniforms.lc.value.setRGB(.8,.36,.13).multiplyScalar(z),c.smoke.m.uniforms.lr.value=60);let be=c.bulbs,vt=be.off||0,yt=1-vt/be.count;for(let qe=0;qe<be.count;qe++){let St=qe<vt?0:.8+.2*Math.sin(x*2+qe*1.7);be.setColorAt(qe,ye.setRGB(.02+2*St,.02+.96*St,.02+.31*St))}be.instanceColor.needsUpdate=!0,c.parols.forEach((qe,St)=>{let rr=qe.off?0:1;qe.m.uniforms.on.value+=(rr-qe.m.uniforms.on.value)*Math.min(1,B*14),qe.ring.color.copy(qe.rc).multiplyScalar(.03+.97*qe.m.uniforms.on.value),qe.g.rotation.y=Math.sin(x*.5+St)*.22});let Pt=0;c.letters.forEach((qe,St)=>{let rr=qe.on*(qe.fl?Math.sin(x*47+St)+Math.sin(x*31)>-.9?.8:.1:1);Pt+=rr,qe.fm.emissiveIntensity=.3*rr;for(let ar=0;ar<qe.n;ar++){let ki=(Math.floor(x*7)-ar)%4===0?1:.42,pr=rr*ki;qe.I.setColorAt(ar,ye.setRGB(.03+2*pr,.025+1.04*pr,.02+.32*pr))}qe.I.instanceColor.needsUpdate=!0});let ii=.85+.15*Math.sin(x*9)*Math.sin(x*5.3);c.L.coal.intensity=2.6*ii,c.L.sign.intensity=5*Pt/17,c.L.key.intensity=9+40*yt;let Ne=.05+.13*yt+z*.08+(ne.position.y>60?.42:0);Math.abs(Ne-(c.ek||0))>.002&&(c.ek=Ne,c.mats.forEach((qe,St)=>{St.envMapIntensity=qe*Ne})),z*=Math.pow(.3,K);let mt=c.sky.uniforms.lit.value.setRGB(G.x,G.y,G.z).multiplyScalar(z*.8);if(c.sea.material.uniforms.lit.value.copy(mt),c.sea.material.uniforms.t.value=p,c.sky.uniforms.glow.value=F,c.L.boom.intensity=z*5,c.clouds.m.uniforms.lc.value.setRGB(1.5*G.x,1.5*G.y,1.5*G.z).multiplyScalar(z),xe.flame>.3&&ne.position.y>200?(c.clouds.m.uniforms.lp.value.copy(ne.position),c.clouds.m.uniforms.lc.value.setRGB(.9,.4,.14),c.clouds.m.uniforms.lr.value=60):c.clouds.m.uniforms.lr.value=230,c.clouds.o.visible=ce.p.y>40,c.roof.visible=ce.p.y<260&&ce.p.z>-15,c.baga.visible=c.roof.visible,c.sea.visible=ce.p.y<300,Ve++,c.seaOn=!c.roof.visible||ce.p.y>6||Ve%5===0,u.shadowMap.autoUpdate=!1,u.shadowMap.needsUpdate=c.roof.visible&&ce.p.y<60&&(Ve%3===0||xe.awake),c.ch.visible&&(H.forEach((qe,St)=>{qe.v.y-=7*K,qe.v.multiplyScalar(Math.exp(-.25*K)),qe.p.addScaledVector(qe.v,K),qe.a+=qe.va*K,qe.b+=qe.vb*K,N.position.copy(qe.p),N.rotation.set(qe.a,qe.b,0),N.scale.setScalar(qe.s),N.updateMatrix(),c.ch.setMatrixAt(St,N.matrix)}),c.ch.instanceMatrix.needsUpdate=!0),Ee.li>=0&&ee==="on"&&!c.codeDone&&(ut(),c.codeDone=Ee.off>=1),ee!=="on"&&(c.codeDone=!1),We+=B,de){ie.r=0,ie.p.copy(ce.p),ie.l.copy(ce.l),de(ie,We),Ie=Math.min(1,Ie+B/Je);let qe=r(Ie);ce.p.lerpVectors(Re.p,ie.p,qe),ce.l.lerpVectors(Re.l,ie.l,qe),ce.f=s(Re.f,ie.f,qe),ce.r=s(Re.r,ie.r,qe)}let dt=h?0:U;d.position.copy(ce.p).add(et.set(Math.sin(x*.9)*.006+re(-dt,dt),Math.sin(x*1.3)*.006+re(-dt,dt),0)),d.lookAt(et.copy(ce.l)),d.rotateZ(ce.r+re(-dt,dt)*.12),Math.abs(d.fov-ce.f)>.01&&(d.fov=ce.f,d.updateProjectionMatrix()),U*=Math.pow(.02,B),d.near=ce.p.y>60?.3:.05,d.updateProjectionMatrix();let oi=T*M/2/Math.tan(d.fov*Math.PI/360);[f.m,m.m,c.lamp,c.baga.material].forEach(qe=>{qe.uniforms.px.value=oi}),f.tick(p),m.tick(p),c.clouds.tick(p),c.smoke.tick(p),_.uniforms.t.value=x%10,_.uniforms.fl.value*=Math.pow(h?1e-6:8e-4,B),_.uniforms.ex.value=s(1.5,1.15,yt*.5+F*.5),v.strength=.29,g.render(B)}addEventListener("pointermove",L=>{ke.x=L.clientX/innerWidth*2-1,ke.y=1-L.clientY/innerHeight*2}),e("#light").addEventListener("click",se),e("#revert").addEventListener("click",k),e("#mute").addEventListener("click",L=>{let $=L.currentTarget,B=$.getAttribute("aria-pressed")!=="true";$.setAttribute("aria-pressed",B),$.setAttribute("aria-label",B?"Buksan ang tunog":"Patayin ang tunog"),Ye.mute(B)}),e("#share").addEventListener("click",async L=>{let $=L.currentTarget,B={title:"GOODBYE PRODUCTION",text:"Huwag mag-deploy ng December 31.",url:location.href};try{navigator.share?await navigator.share(B):(await navigator.clipboard.writeText(B.url),$.textContent="Nakopya ang link",setTimeout(()=>{$.textContent="I-share"},1800))}catch{}}),e("#c").addEventListener("pointerdown",L=>{if(ee!=="end")return;let $=i(L.clientX/innerWidth*2-1,1-L.clientY/innerHeight*2,.5).unproject(d).sub(d.position).normalize(),B=(-330-d.position.z)/$.z;if(B>0){let K=d.position.clone().addScaledVector($,B);K.y=Math.max(10,K.y),Ce(K),Vi(20)}});var pe;addEventListener("resize",()=>{clearTimeout(pe),pe=setTimeout(E,100)}),(async()=>{try{await Promise.race([Promise.all([document.fonts.load('40px "Bowlby One"'),document.fonts.load('500 40px "JetBrains Mono"')]),new Promise(L=>setTimeout(L,2500))]),await new Promise(L=>setTimeout(L,30)),b()}catch(L){console.error(L),t.classList.add("wala");return}Ye.ear=()=>({p:d.position,r:new O().setFromMatrixColumn(d.matrixWorld,0)}),ut(),fe(Xe.idle),requestAnimationFrame(Be),oe(),await X(.25),t.classList.add("handa"),await j(1.6,L=>{_.uniforms.fade.value=r(L)}),await X(1),ee==="idle"&&Y("Boss, live na! Wag nyo na galawin ha")})(),location.hash==="#test"&&(window.__f={get W(){return c},get phase(){return ee},get pr(){return M},get R(){return u},get bloom(){return v},set pr(L){M=L,E()},get C(){return ce},pig:xe,shot:fe,SH:Xe})});gv()})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
