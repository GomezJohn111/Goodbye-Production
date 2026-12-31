(()=>{var Qt=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(r){throw i=[r],r}},C0=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};function P0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function L0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Xn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function N0(){let e=Xn("canvas");return e.style.display="block",e}function ac(...e){let t="THREE."+e.shift();zr?zr("log",t,...e):console.log(t,...e)}function nc(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function lt(...e){e=nc(e);let t="THREE."+e.shift();if(zr)zr("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function ht(...e){e=nc(e);let t="THREE."+e.shift();if(zr)zr("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Ii(...e){let t=e.join(" ");t in Cl||(Cl[t]=!0,lt(...e))}function I0(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function sa(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ii[e&255]+ii[e>>8&255]+ii[e>>16&255]+ii[e>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[i&63|128]+ii[i>>8&255]+"-"+ii[i>>16&255]+ii[i>>24&255]+ii[r&255]+ii[r>>8&255]+ii[r>>16&255]+ii[r>>24&255]).toLowerCase()}function _t(e,t,i){return Math.max(t,Math.min(i,e))}function D0(e,t){return(e%t+t)%t}function Wo(e,t,i){return(1-i)*e+i*t}function Xo(e){return Math.pow(2,Math.floor(Math.log2(e)))}function jo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function U0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=jo(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function O0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=jo(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}function F0(){let e={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Pt&&(a.r=cr(a.r),a.g=cr(a.g),a.b=cr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Pt&&(a.r=oa(a.r),a.g=oa(a.g),a.b=oa(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Zi?nn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ga]:{primaries:t,whitePoint:r,transfer:nn,toXYZ:Ll,fromXYZ:Nl,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:t,whitePoint:r,transfer:Pt,toXYZ:Ll,fromXYZ:Nl,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),e}function cr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function oa(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function Yo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ru.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}function Jo(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}function Ko(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Ar.fromArray(e,n);let o=a.x*Math.abs(Ar.x)+a.y*Math.abs(Ar.y)+a.z*Math.abs(Ar.z),l=t.dot(Ar),h=i.dot(Ar),c=r.dot(Ar);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}function B0(e,t,i,r,a,n,s,o){let l;if(t.side===si?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===_r,o),l===null)return null;En.copy(o),En.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(En);return h<i.near||h>i.far?null:{distance:h,point:En.clone(),object:e}}function jn(e,t,i,r,a,n,s,o,l,h){e.getVertexAttribute("position",o,_n),e.getVertexAttribute("position",l,xn),e.getVertexAttribute("position",h,Mn);let c=B0(e,t,i,r,_n,xn,Mn,eh);if(c){let d=new O;Wl.getBarycoord(eh,_n,xn,Mn,d),a&&(e.getVertexAttribute("uv",o,yn),e.getVertexAttribute("uv",l,Sn),e.getVertexAttribute("uv",h,bn),c.uv=new ve().addScaledVector(yn,d.x).addScaledVector(Sn,d.y).addScaledVector(bn,d.z)),n&&(e.getVertexAttribute("uv1",o,yn),e.getVertexAttribute("uv1",l,Sn),e.getVertexAttribute("uv1",h,bn),c.uv1=new ve().addScaledVector(yn,d.x).addScaledVector(Sn,d.y).addScaledVector(bn,d.z)),s&&(e.getVertexAttribute("normal",o,Zl),e.getVertexAttribute("normal",l,$l),e.getVertexAttribute("normal",h,Ql),c.normal=new O().addScaledVector(Zl,d.x).addScaledVector($l,d.y).addScaledVector(Ql,d.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new O,materialIndex:0};Wl.getNormal(_n,xn,Mn,f.normal),c.face=f,c.barycoord=d}return c}function sc(e,t,i,r,a,n,s){let o=go.distanceSqToPoint(e);if(o<i){let l=new O;go.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}function Zo(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,d){let f=(s-n)/h-(o-n)/(h+c)+(o-s)/c,m=(o-s)/c-(l-s)/(c+d)+(l-o)/d;f*=c,m*=c,a(s,o,f,m)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}function oc(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function z0(e,t){let i=1-e;return i*i*t}function V0(e,t){return 2*(1-e)*e*t}function k0(e,t){return e*e*t}function Ga(e,t,i,r){return z0(e,t)+V0(e,i)+k0(e,r)}function q0(e,t){let i=1-e;return i*i*i*t}function G0(e,t){let i=1-e;return 3*i*i*e*t}function H0(e,t){return 3*(1-e)*e*e*t}function W0(e,t){return e*e*e*t}function Ha(e,t,i,r,a){return q0(e,t)+G0(e,i)+H0(e,r)+W0(e,a)}function X0(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=lc(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=Z0(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let c=o,d=l;for(let f=i;f<a;f+=i){let m=e[f],u=e[f+1];m<o&&(o=m),u<l&&(l=u),m>c&&(c=m),u>d&&(d=u)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return Wa(n,s,i,o,l,h,0),s}function lc(e,t,i,r,a){let n;if(a===lg(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=dc(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=dc(s/r|0,e[s],e[s+1],n);return n&&la(n,n.next)&&(Ya(n),n=n.next),n}function Ur(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(la(i,i.next)||Bt(i.prev,i,i.next)===0)){if(Ya(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Wa(e,t,i,r,a,n,s){if(!e)return;!s&&n&&ig(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?Y0(e,r,a,n):j0(e)){t.push(l.i,e.i,h.i),Ya(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=J0(Ur(e),t),Wa(e,t,i,r,a,n,2)):s===2&&K0(e,t,i,r,a,n):Wa(Ur(e),t,i,r,a,n,1);break}}}function j0(e){let t=e.prev,i=e,r=e.next;if(Bt(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(a,n,s),d=Math.min(o,l,h),f=Math.max(a,n,s),m=Math.max(o,l,h),u=r.next;for(;u!==t;){if(u.x>=c&&u.x<=f&&u.y>=d&&u.y<=m&&Xa(a,o,n,l,s,h,u.x,u.y)&&Bt(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Y0(e,t,i,r){let a=e.prev,n=e,s=e.next;if(Bt(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,d=n.y,f=s.y,m=Math.min(o,l,h),u=Math.min(c,d,f),_=Math.max(o,l,h),v=Math.max(c,d,f),g=$o(m,u,t,i,r),y=$o(_,v,t,i,r),b=e.prevZ,x=e.nextZ;for(;b&&b.z>=g&&x&&x.z<=y;){if(b.x>=m&&b.x<=_&&b.y>=u&&b.y<=v&&b!==a&&b!==s&&Xa(o,c,l,d,h,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=m&&x.x<=_&&x.y>=u&&x.y<=v&&x!==a&&x!==s&&Xa(o,c,l,d,h,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=g;){if(b.x>=m&&b.x<=_&&b.y>=u&&b.y<=v&&b!==a&&b!==s&&Xa(o,c,l,d,h,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=y;){if(x.x>=m&&x.x<=_&&x.y>=u&&x.y<=v&&x!==a&&x!==s&&Xa(o,c,l,d,h,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function J0(e,t){let i=e;do{let r=i.prev,a=i.next.next;!la(r,a)&&cc(r,i,i.next,a)&&ja(r,a)&&ja(a,r)&&(t.push(r.i,i.i,a.i),Ya(i),Ya(i.next),i=e=a),i=i.next}while(i!==e);return Ur(i)}function K0(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ng(s,o)){let l=uc(s,o);s=Ur(s,s.next),l=Ur(l,l.next),Wa(s,t,i,r,a,n,0),Wa(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Z0(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=lc(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(ag(h))}a.sort($0);for(let n=0;n<a.length;n++)i=Q0(a[n],i);return i}function $0(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function Q0(e,t){let i=eg(e,t);if(!i)return t;let r=uc(i,e);return Ur(r,r.next),Ur(i,i.next)}function eg(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(la(e,i))return i;do{if(la(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&hc(a<h?r:n,a,l,h,a<h?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);ja(i,e)&&(d<c||d===c&&(i.x>s.x||i.x===s.x&&tg(s,i)))&&(s=i,c=d)}i=i.next}while(i!==o);return s}function tg(e,t){return Bt(e.prev,e,t.prev)<0&&Bt(t.next,e,e.next)<0}function ig(e,t,i,r){let a=e;do a.z===0&&(a.z=$o(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,rg(a)}function rg(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function $o(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function ag(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function hc(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Xa(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&hc(e,t,i,r,a,n,s,o)}function ng(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!sg(e,t)&&(ja(e,t)&&ja(t,e)&&og(e,t)&&(Bt(e.prev,e,t.prev)||Bt(e,t.prev,t))||la(e,t)&&Bt(e.prev,e,e.next)>0&&Bt(t.prev,t,t.next)>0)}function Bt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function la(e,t){return e.x===t.x&&e.y===t.y}function cc(e,t,i,r){let a=Jn(Bt(e,t,i)),n=Jn(Bt(e,t,r)),s=Jn(Bt(i,r,e)),o=Jn(Bt(i,r,t));return!!(a!==n&&s!==o||a===0&&Yn(e,i,t)||n===0&&Yn(e,r,t)||s===0&&Yn(i,e,r)||o===0&&Yn(i,t,r))}function Yn(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Jn(e){return e>0?1:e<0?-1:0}function sg(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&cc(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function ja(e,t){return Bt(e.prev,e,e.next)<0?Bt(e,t,e.next)>=0&&Bt(e,e.prev,t)>=0:Bt(e,t,e.prev)<0||Bt(e,e.next,t)<0}function og(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function uc(e,t){let i=Qo(e.i,e.x,e.y),r=Qo(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function dc(e,t,i,r){let a=Qo(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function Ya(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Qo(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lg(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}function pc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function fc(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}function hg(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}function ha(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(mc(a))a.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(mc(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function ui(e){let t={};for(let i=0;i<e.length;i++){let r=ha(e[i]);for(let a in r)t[a]=r[a]}return t}function mc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cg(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function gc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bt.workingColorSpace}function ca(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Kn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function vc(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function ug(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function dg(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=vc(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=ug(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}function _c(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function xc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}function pg(){this._document.hidden===!1&&this.reset()}function Mc(e,t,i,r){let a=fg(r);switch(i){case xl:return e*t;case cs:return e*t/a.components*a.byteLength;case us:return e*t/a.components*a.byteLength;case yr:return e*t*2/a.components*a.byteLength;case ds:return e*t*2/a.components*a.byteLength;case Ml:return e*t*3/a.components*a.byteLength;case Oi:return e*t*4/a.components*a.byteLength;case ps:return e*t*4/a.components*a.byteLength;case Za:case $a:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Qa:case en:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ms:case vs:return Math.max(e,16)*Math.max(t,8)/4;case fs:case gs:return Math.max(e,8)*Math.max(t,8)/2;case _s:case xs:case ys:case Ss:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ms:case tn:case bs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ts:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Es:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ws:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case As:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Rs:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Cs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ps:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ls:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ns:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Is:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ds:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Us:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Os:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Fs:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Bs:case zs:case Vs:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ks:case qs:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rn:case Gs:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function fg(e){switch(e){case fi:case ml:return{byteLength:1,components:1};case ma:case gl:case ti:return{byteLength:2,components:1};case ls:case hs:return{byteLength:2,components:4};case Ui:case os:case xi:return{byteLength:4,components:1};case vl:case _l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var yc,el,Sc,ua,bc,da,_r,si,Yt,xr,pa,ji,tl,il,Tc,Or,Ec,wc,Ac,Rc,Cc,Pc,Lc,Nc,rl,al,Ic,Dc,Uc,Oc,Fc,Bc,zc,Vc,kc,Zn,$n,Qn,fa,es,ts,is,rs,nl,qc,Gc,Di,sl,ol,ll,hl,cl,ul,dl,pl,ur,Mr,Ja,Ka,as,Yi,ns,zt,ss,fl,di,Hc,Fr,fi,ml,gl,ma,os,Ui,xi,ti,ls,hs,Br,vl,_l,xl,Ml,Oi,Ji,Ki,cs,us,yr,ds,ps,Za,$a,Qa,en,fs,ms,gs,vs,_s,xs,Ms,ys,Ss,tn,bs,Ts,Es,ws,As,Rs,Cs,Ps,Ls,Ns,Is,Ds,Us,Os,Fs,Bs,zs,Vs,ks,qs,rn,Gs,an,Hs,Ws,yl,Sl,bl,Tl,Wc,Xs,Xc,Zi,Xt,ga,nn,Pt,js,jc,Yc,Jc,Kc,El,Zc,$c,wl,Al,Qc,eu,Rl,wi,va,tu,Cl,zr,iu,Sr,ii,Ys,sn,ve,br,O,Js,Pl,ut,Ks,Ll,Nl,bt,_a,ru,au,Zs,nu,$s,Mi,Dt,su,ri,Il,ou,Lt,Vr,Ai,lu,hu,dr,on,mi,Dl,Ul,kr,Ol,cu,Fl,qr,$i,ln,xa,uu,du,Bl,zl,Vl,kl,pu,Gr,Qs,eo,to,jt,qt,fu,io,ql,Ri,Tr,Xe,ai,mu,Gl,Ci,Qi,ro,er,Hr,Wr,Hl,ao,no,so,oo,lo,ho,Wl,Er,tr,Pi,hn,Xr,jr,Yr,pr,fr,wr,Ma,cn,un,Ar,gu,Wt,dn,vu,gi,Xl,jl,ft,_u,ya,co,Jr,xu,yi,uo,Kr,vi,Sa,Fi,pn,fn,Vt,po,Mu,yu,ir,Su,Zr,rr,fo,mn,gn,Yl,Li,Jl,Rr,vn,Kl,_n,xn,Mn,Zl,$l,Ql,yn,Sn,bn,mo,Tn,eh,En,Ot,th,Cr,$r,ih,wn,rh,bu,ba,Ta,Qr,Pr,Tu,An,Ea,ah,Eu,wu,nh,go,Rn,Cn,vo,sh,mr,ea,oh,lh,Si,Au,hh,oi,Ru,Bi,_o,Cu,ch,uh,xo,Mo,yo,Pn,dh,Pu,ph,Lu,fh,mh,gh,Ln,Nu,Nn,vh,Iu,wa,Du,Uu,In,_h,ni,li,Dn,So,Aa,Ou,Fu,Ft,Bu,zu,ar,Vu,ku,Ra,qu,Gu,Hu,Wu,zi,Ca,Xu,ju,Yu,xh,Pa,Ju,Ku,Zu,$u,bo,To,Mh,yh,Eo,Un,On,Vi,Sh,gr,bh,Th,_i,Qu,ed,td,Lr,wo,id,Eh,Ao,ta,ia,Ro,rd,ad,Co,nd,Po,sd,od,ld,hd,cd,ud,dd,Fn,pd,kt,mg,gg,wh,fd,md,gd=Qt(()=>{yc=0,el=1,Sc=2,ua=1,bc=2,da=3,_r=0,si=1,Yt=2,xr=0,pa=1,ji=2,tl=3,il=4,Tc=5,Or=100,Ec=101,wc=102,Ac=103,Rc=104,Cc=200,Pc=201,Lc=202,Nc=203,rl=204,al=205,Ic=206,Dc=207,Uc=208,Oc=209,Fc=210,Bc=211,zc=212,Vc=213,kc=214,Zn=0,$n=1,Qn=2,fa=3,es=4,ts=5,is=6,rs=7,nl=0,qc=1,Gc=2,Di=0,sl=1,ol=2,ll=3,hl=4,cl=5,ul=6,dl=7,pl=300,ur=301,Mr=302,Ja=303,Ka=304,as=1e3,Yi=1001,ns=1002,zt=1003,ss=1004,fl=1005,di=1006,Hc=1007,Fr=1008,fi=1009,ml=1010,gl=1011,ma=1012,os=1013,Ui=1014,xi=1015,ti=1016,ls=1017,hs=1018,Br=1020,vl=35902,_l=35899,xl=1021,Ml=1022,Oi=1023,Ji=1026,Ki=1027,cs=1028,us=1029,yr=1030,ds=1031,ps=1033,Za=33776,$a=33777,Qa=33778,en=33779,fs=35840,ms=35841,gs=35842,vs=35843,_s=36196,xs=37492,Ms=37496,ys=37488,Ss=37489,tn=37490,bs=37491,Ts=37808,Es=37809,ws=37810,As=37811,Rs=37812,Cs=37813,Ps=37814,Ls=37815,Ns=37816,Is=37817,Ds=37818,Us=37819,Os=37820,Fs=37821,Bs=36492,zs=36494,Vs=36495,ks=36283,qs=36284,rn=36285,Gs=36286,an=2300,Hs=2301,Ws=2302,yl=2303,Sl=2400,bl=2401,Tl=2402,Wc=3200,Xs=0,Xc=1,Zi="",Xt="srgb",ga="srgb-linear",nn="linear",Pt="srgb",js=7680,jc=519,Yc=512,Jc=513,Kc=514,El=515,Zc=516,$c=517,wl=518,Al=519,Qc=35044,eu=35048,Rl="300 es",wi=2e3,va=2001,tu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array},typeof Float16Array<"u"&&(tu.Float16Array=Float16Array),Cl={},zr=null,iu={[Zn]:Zn,[Qn]:is,[es]:es,[fa]:ts,[$n]:$n,[is]:Qn,[rs]:rs,[ts]:fa},Sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ys=Math.PI/180,sn=180/Math.PI,ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},br=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],d=a[n+0],f=a[n+1],m=a[n+2],u=a[n+3];if(c!==u||o!==d||l!==f||h!==m){let _=o*d+l*f+h*m+c*u;_<0&&(d=-d,f=-f,m=-m,u=-u,_=-_);let v=1-s;if(_<.9995){let g=Math.acos(_),y=Math.sin(g);v=Math.sin(v*g)/y,s=Math.sin(s*g)/y,o=o*v+d*s,l=l*v+f*s,h=h*v+m*s,c=c*v+u*s}else{o=o*v+d*s,l=l*v+f*s,h=h*v+m*s,c=c*v+u*s;let g=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=g,l*=g,h*=g,c*=g}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],d=a[n+1],f=a[n+2],m=a[n+3];return e[t]=s*m+h*c+o*f-l*d,e[t+1]=o*m+h*d+l*c-s*f,e[t+2]=l*m+h*f+s*d-o*c,e[t+3]=h*m-s*c-o*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),d=o(i/2),f=o(r/2),m=o(a/2);switch(n){case"XYZ":this._x=d*h*c+l*f*m,this._y=l*f*c-d*h*m,this._z=l*h*m+d*f*c,this._w=l*h*c-d*f*m;break;case"YXZ":this._x=d*h*c+l*f*m,this._y=l*f*c-d*h*m,this._z=l*h*m-d*f*c,this._w=l*h*c+d*f*m;break;case"ZXY":this._x=d*h*c-l*f*m,this._y=l*f*c+d*h*m,this._z=l*h*m+d*f*c,this._w=l*h*c-d*f*m;break;case"ZYX":this._x=d*h*c-l*f*m,this._y=l*f*c+d*h*m,this._z=l*h*m-d*f*c,this._w=l*h*c+d*f*m;break;case"YZX":this._x=d*h*c+l*f*m,this._y=l*f*c+d*h*m,this._z=l*h*m-d*f*c,this._w=l*h*c-d*f*m;break;case"XZY":this._x=d*h*c-l*f*m,this._y=l*f*c-d*h*m,this._z=l*h*m+d*f*c,this._w=l*h*c+d*f*m;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=i+s+c;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(a-l)*f,this._z=(n-r)*f}else if(i>s&&i>c){let f=2*Math.sqrt(1+i-s-c);this._w=(h-o)/f,this._x=.25*f,this._y=(r+n)/f,this._z=(a+l)/f}else if(s>c){let f=2*Math.sqrt(1+s-i-c);this._w=(a-l)/f,this._x=(r+n)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+c-i-s);this._w=(n-r)/f,this._x=(a+l)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*r-s*i),h=2*(s*t-a*r),c=2*(a*i-n*t);return this.x=t+o*l+n*c-s*h,this.y=i+o*h+s*l-a*c,this.z=r+o*c+a*h-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=r*o-a*s,this.y=a*n-i*o,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Js.copy(this).projectOnVector(e),this.sub(Js)}reflect(e){return this.sub(Js.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Js=new O,Pl=new br,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,o,l)}set(e,t,i,r,a,n,s,o,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=s,h[3]=t,h[4]=a,h[5]=o,h[6]=i,h[7]=n,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],o=i[6],l=i[1],h=i[4],c=i[7],d=i[2],f=i[5],m=i[8],u=r[0],_=r[3],v=r[6],g=r[1],y=r[4],b=r[7],x=r[2],T=r[5],w=r[8];return a[0]=n*u+s*g+o*x,a[3]=n*_+s*y+o*T,a[6]=n*v+s*b+o*w,a[1]=l*u+h*g+c*x,a[4]=l*_+h*y+c*T,a[7]=l*v+h*b+c*w,a[2]=d*u+f*g+m*x,a[5]=d*_+f*y+m*T,a[8]=d*v+f*b+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8];return t*n*h-t*s*l-i*a*h+i*s*o+r*a*l-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8],c=h*n-s*l,d=s*o-h*a,f=l*a-n*o,m=t*c+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/m;return e[0]=c*u,e[1]=(r*l-h*i)*u,e[2]=(s*i-r*n)*u,e[3]=d*u,e[4]=(h*t-r*o)*u,e[5]=(r*a-s*t)*u,e[6]=f*u,e[7]=(i*o-l*t)*u,e[8]=(n*t-i*a)*u,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*n+l*s)+n+e,-r*l,r*o,-r*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ks.makeScale(e,t)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ks.makeRotation(-e)),this}translate(e,t){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ks.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ks=new ut,Ll=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nl=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bt=F0(),ru=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_a===void 0&&(_a=Xn("canvas")),_a.width=e.width,_a.height=e.height;let r=_a.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=_a}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=cr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cr(t[i]/255)*255):t[i]=cr(t[i]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},au=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=sa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Yo(r[n].image)):a.push(Yo(r[n]))}else a=Yo(r);i.url=a}return t||(e.images[this.uuid]=i),i}},nu=0,$s=new O,Mi=class Ho extends Sr{constructor(t=Ho.DEFAULT_IMAGE,i=Ho.DEFAULT_MAPPING,r=Yi,a=Yi,n=di,s=Fr,o=Oi,l=fi,h=Ho.DEFAULT_ANISOTROPY,c=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=sa(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($s).x}get height(){return this.source.getSize($s).y}get depth(){return this.source.getSize($s).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){lt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){lt(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case ns:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case ns:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}},Mi.DEFAULT_IMAGE=null,Mi.DEFAULT_MAPPING=pl,Mi.DEFAULT_ANISOTROPY=1,Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=e.elements,s=n[0],o=n[4],l=n[8],h=n[1],c=n[5],d=n[9],f=n[2],m=n[6],u=n[10];if(Math.abs(o-h)<.01&&Math.abs(l-f)<.01&&Math.abs(d-m)<.01){if(Math.abs(o+h)<.1&&Math.abs(l+f)<.1&&Math.abs(d+m)<.1&&Math.abs(s+c+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(s+1)/2,g=(c+1)/2,y=(u+1)/2,b=(o+h)/4,x=(l+f)/4,T=(d+m)/4;return v>g&&v>y?v<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(v),r=b/i,a=x/i):g>y?g<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(g),i=b/r,a=T/r):y<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(y),i=x/a,r=T/a),this.set(i,r,a,t),this}let _=Math.sqrt((m-d)*(m-d)+(l-f)*(l-f)+(h-o)*(h-o));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(l-f)/_,this.z=(h-o)/_,this.w=Math.acos((s+c+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},su=class extends Sr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Mi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends su{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Il=class extends Mi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ou=class extends Mi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Lt=class o0{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,o,l,h,c,d,f,m,u,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,d,f,m,u,_,v)}set(t,i,r,a,n,s,o,l,h,c,d,f,m,u,_,v){let g=this.elements;return g[0]=t,g[4]=i,g[8]=r,g[12]=a,g[1]=n,g[5]=s,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=d,g[14]=f,g[3]=m,g[7]=u,g[11]=_,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o0().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Vr.setFromMatrixColumn(t,0).length(),n=1/Vr.setFromMatrixColumn(t,1).length(),s=1/Vr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let f=s*c,m=s*d,u=o*c,_=o*d;i[0]=l*c,i[4]=-l*d,i[8]=h,i[1]=m+u*h,i[5]=f-_*h,i[9]=-o*l,i[2]=_-f*h,i[6]=u+m*h,i[10]=s*l}else if(t.order==="YXZ"){let f=l*c,m=l*d,u=h*c,_=h*d;i[0]=f+_*o,i[4]=u*o-m,i[8]=s*h,i[1]=s*d,i[5]=s*c,i[9]=-o,i[2]=m*o-u,i[6]=_+f*o,i[10]=s*l}else if(t.order==="ZXY"){let f=l*c,m=l*d,u=h*c,_=h*d;i[0]=f-_*o,i[4]=-s*d,i[8]=u+m*o,i[1]=m+u*o,i[5]=s*c,i[9]=_-f*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let f=s*c,m=s*d,u=o*c,_=o*d;i[0]=l*c,i[4]=u*h-m,i[8]=f*h+_,i[1]=l*d,i[5]=_*h+f,i[9]=m*h-u,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let f=s*l,m=s*h,u=o*l,_=o*h;i[0]=l*c,i[4]=_-f*d,i[8]=u*d+m,i[1]=d,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=m*d+u,i[10]=f-_*d}else if(t.order==="XZY"){let f=s*l,m=s*h,u=o*l,_=o*h;i[0]=l*c,i[4]=-d,i[8]=h*c,i[1]=f*d+_,i[5]=s*c,i[9]=m*d-u,i[2]=u*d-m,i[6]=o*c,i[10]=_*d+f}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lu,t,hu)}lookAt(t,i,r){let a=this.elements;return mi.subVectors(t,i),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),dr.crossVectors(r,mi),dr.lengthSq()===0&&(Math.abs(r.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),dr.crossVectors(r,mi)),dr.normalize(),on.crossVectors(mi,dr),a[0]=dr.x,a[4]=on.x,a[8]=mi.x,a[1]=dr.y,a[5]=on.y,a[9]=mi.y,a[2]=dr.z,a[6]=on.z,a[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],d=r[5],f=r[9],m=r[13],u=r[2],_=r[6],v=r[10],g=r[14],y=r[3],b=r[7],x=r[11],T=r[15],w=a[0],p=a[4],M=a[8],R=a[12],A=a[1],C=a[5],I=a[9],D=a[13],U=a[2],B=a[6],G=a[10],F=a[14],ie=a[3],J=a[7],H=a[11],fe=a[15];return n[0]=s*w+o*A+l*U+h*ie,n[4]=s*p+o*C+l*B+h*J,n[8]=s*M+o*I+l*G+h*H,n[12]=s*R+o*D+l*F+h*fe,n[1]=c*w+d*A+f*U+m*ie,n[5]=c*p+d*C+f*B+m*J,n[9]=c*M+d*I+f*G+m*H,n[13]=c*R+d*D+f*F+m*fe,n[2]=u*w+_*A+v*U+g*ie,n[6]=u*p+_*C+v*B+g*J,n[10]=u*M+_*I+v*G+g*H,n[14]=u*R+_*D+v*F+g*fe,n[3]=y*w+b*A+x*U+T*ie,n[7]=y*p+b*C+x*B+T*J,n[11]=y*M+b*I+x*G+T*H,n[15]=y*R+b*D+x*F+T*fe,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],f=t[10],m=t[14],u=t[3],_=t[7],v=t[11],g=t[15],y=l*m-h*f,b=o*m-h*d,x=o*f-l*d,T=s*m-h*c,w=s*f-l*c,p=s*d-o*c;return i*(_*y-v*b+g*x)-r*(u*y-v*T+g*w)+a*(u*b-_*T+g*p)-n*(u*x-_*w+v*p)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(s*c-o*h)-r*(n*c-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],f=t[10],m=t[11],u=t[12],_=t[13],v=t[14],g=t[15],y=i*o-r*s,b=i*l-a*s,x=i*h-n*s,T=r*l-a*o,w=r*h-n*o,p=a*h-n*l,M=c*_-d*u,R=c*v-f*u,A=c*g-m*u,C=d*v-f*_,I=d*g-m*_,D=f*g-m*v,U=y*D-b*I+x*C+T*A-w*R+p*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(o*D-l*I+h*C)*B,t[1]=(a*I-r*D-n*C)*B,t[2]=(_*p-v*w+g*T)*B,t[3]=(f*w-d*p-m*T)*B,t[4]=(l*A-s*D-h*R)*B,t[5]=(i*D-a*A+n*R)*B,t[6]=(v*x-u*p-g*b)*B,t[7]=(c*p-f*x+m*b)*B,t[8]=(s*I-o*A+h*M)*B,t[9]=(r*A-i*I-n*M)*B,t[10]=(u*w-_*x+g*y)*B,t[11]=(d*x-c*w-m*y)*B,t[12]=(o*R-s*C-l*M)*B,t[13]=(i*C-r*R+a*M)*B,t[14]=(_*b-u*T-v*y)*B,t[15]=(c*T-d*b+f*y)*B,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,d=o+o,f=n*h,m=n*c,u=n*d,_=s*c,v=s*d,g=o*d,y=l*h,b=l*c,x=l*d,T=r.x,w=r.y,p=r.z;return a[0]=(1-(_+g))*T,a[1]=(m+x)*T,a[2]=(u-b)*T,a[3]=0,a[4]=(m-x)*w,a[5]=(1-(f+g))*w,a[6]=(v+y)*w,a[7]=0,a[8]=(u+b)*p,a[9]=(v-y)*p,a[10]=(1-(f+_))*p,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Vr.set(a[0],a[1],a[2]).length(),o=Vr.set(a[4],a[5],a[6]).length(),l=Vr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Ai.copy(this);let h=1/s,c=1/o,d=1/l;return Ai.elements[0]*=h,Ai.elements[1]*=h,Ai.elements[2]*=h,Ai.elements[4]*=c,Ai.elements[5]*=c,Ai.elements[6]*=c,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,i.setFromRotationMatrix(Ai),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=wi,l=!1){let h=this.elements,c=2*n/(i-t),d=2*n/(r-a),f=(i+t)/(i-t),m=(r+a)/(r-a),u,_;if(l)u=n/(s-n),_=s*n/(s-n);else if(o===wi)u=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===va)u=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=wi,l=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),f=-(i+t)/(i-t),m=-(r+a)/(r-a),u,_;if(l)u=1/(s-n),_=s/(s-n);else if(o===wi)u=-2/(s-n),_=-(s+n)/(s-n);else if(o===va)u=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=u,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Vr=new O,Ai=new Lt,lu=new O(0,0,0),hu=new O(1,1,1),dr=new O,on=new O,mi=new O,Dl=new Lt,Ul=new br,kr=class l0{constructor(t=0,i=0,r=0,a=l0.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],f=a[6],m=a[10];switch(i){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-_t(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,m),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dl,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}},kr.DEFAULT_ORDER="XYZ",Ol=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cu=0,Fl=new O,qr=new br,$i=new Lt,ln=new O,xa=new O,uu=new O,du=new br,Bl=new O(1,0,0),zl=new O(0,1,0),Vl=new O(0,0,1),kl={type:"added"},pu={type:"removed"},Gr={type:"childadded",child:null},Qs={type:"childremoved",child:null},eo=!0,to=!0,jt=class h0 extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=h0.DEFAULT_UP.clone();let t=new O,i=new kr,r=new br,a=new O(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Lt},normalMatrix:{value:new ut}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=eo,this.matrixWorldAutoUpdate=to,this.matrixWorldNeedsUpdate=!1,this.layers=new Ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return qr.setFromAxisAngle(t,i),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,i){return qr.setFromAxisAngle(t,i),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(Bl,t)}rotateY(t){return this.rotateOnAxis(zl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,i){return Fl.copy(t).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Bl,t)}translateY(t){return this.translateOnAxis(zl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?ln.copy(t):ln.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(xa,ln,this.up):$i.lookAt(ln,xa,this.up),this.quaternion.setFromRotationMatrix($i),a&&($i.extractRotation(a.matrixWorld),qr.setFromRotationMatrix($i),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kl),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(pu),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kl),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,uu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),d=s(t.shapes),f=s(t.skeletons),m=s(t.animations),u=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),f.length>0&&(r.skeletons=f),m.length>0&&(r.animations=m),u.length>0&&(r.nodes=u)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),to}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),to=t}},jt.DEFAULT_UP=new O(0,1,0),qt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fu={type:"move"},io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let u of e.hand.values()){let _=t.getJointPose(u,i),v=this._getHandJoint(l,u);_!==null&&(v.matrix.fromArray(_.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=_.radius),v.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(fu)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Tr={h:0,s:0,l:0},Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=bt.workingColorSpace){if(e=D0(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Jo(n,a,e+1/3),this.g=Jo(n,a,e),this.b=Jo(n,a,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=Xt){function i(a){a!==void 0&&parseFloat(a)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=ql[e.toLowerCase()];return i!==void 0?this.setHex(i,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return bt.workingToColorSpace(ai.copy(this),e),Math.round(_t(ai.r*255,0,255))*65536+Math.round(_t(ai.g*255,0,255))*256+Math.round(_t(ai.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(ai.copy(this),t);let i=ai.r,r=ai.g,a=ai.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=Xt){bt.workingToColorSpace(ai.copy(this),e);let t=ai.r,i=ai.g,r=ai.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Tr),Ri.s===0&&(Ri.h=Tr.h),Tr.s===0&&(Tr.h=Ri.h);let i=Wo(Ri.h,Tr.h,t),r=Wo(Ri.s,Tr.s,t),a=Wo(Ri.l,Tr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Xe,Xe.NAMES=ql,mu=class c0{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(t),this.density=i}clone(){return new c0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Gl=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kr,this.environmentIntensity=1,this.environmentRotation=new kr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new O,Qi=new O,ro=new O,er=new O,Hr=new O,Wr=new O,Hl=new O,ao=new O,no=new O,so=new O,oo=new Dt,lo=new Dt,ho=new Dt,Wl=class ka{constructor(t=new O,i=new O,r=new O){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ci.subVectors(t,i),a.cross(Ci);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Ci.subVectors(a,i),Qi.subVectors(r,i),ro.subVectors(t,i);let s=Ci.dot(Ci),o=Ci.dot(Qi),l=Ci.dot(ro),h=Qi.dot(Qi),c=Qi.dot(ro),d=s*h-o*o;if(d===0)return n.set(0,0,0),null;let f=1/d,m=(h*l-o*c)*f,u=(s*c-o*l)*f;return n.set(1-m-u,u,m)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,er.x),l.addScaledVector(s,er.y),l.addScaledVector(o,er.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return oo.setScalar(0),lo.setScalar(0),ho.setScalar(0),oo.fromBufferAttribute(t,i),lo.fromBufferAttribute(t,r),ho.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(oo,n.x),s.addScaledVector(lo,n.y),s.addScaledVector(ho,n.z),s}static isFrontFacing(t,i,r,a){return Ci.subVectors(r,i),Qi.subVectors(t,i),Ci.cross(Qi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ci.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ka.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ka.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return ka.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return ka.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ka.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Hr.subVectors(a,r),Wr.subVectors(n,r),ao.subVectors(t,r);let l=Hr.dot(ao),h=Wr.dot(ao);if(l<=0&&h<=0)return i.copy(r);no.subVectors(t,a);let c=Hr.dot(no),d=Wr.dot(no);if(c>=0&&d<=c)return i.copy(a);let f=l*d-c*h;if(f<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),i.copy(r).addScaledVector(Hr,s);so.subVectors(t,n);let m=Hr.dot(so),u=Wr.dot(so);if(u>=0&&m<=u)return i.copy(n);let _=m*h-l*u;if(_<=0&&h>=0&&u<=0)return o=h/(h-u),i.copy(r).addScaledVector(Wr,o);let v=c*u-m*d;if(v<=0&&d-c>=0&&m-u>=0)return Hl.subVectors(n,a),o=(d-c)/(d-c+(m-u)),i.copy(a).addScaledVector(Hl,o);let g=1/(v+_+f);return s=_*g,o=f*g,i.copy(r).addScaledVector(Hr,s).addScaledVector(Wr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Er=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Pi):Pi.fromBufferAttribute(a,n),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hn.copy(i.boundingBox)),hn.applyMatrix4(e.matrixWorld),this.union(hn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ma),cn.subVectors(this.max,Ma),Xr.subVectors(e.a,Ma),jr.subVectors(e.b,Ma),Yr.subVectors(e.c,Ma),!Ko(gu,Xr,jr,Yr,cn)))return!1;pr.subVectors(jr,Xr),fr.subVectors(Yr,jr),wr.subVectors(Xr,Yr);let t=[0,-pr.z,pr.y,0,-fr.z,fr.y,0,-wr.z,wr.y,pr.z,0,-pr.x,fr.z,0,-fr.x,wr.z,0,-wr.x,-pr.y,pr.x,0,-fr.y,fr.x,0,-wr.y,wr.x,0];return Ko(t,Xr,jr,Yr,cn)?(un.crossVectors(pr,fr),t=[un.x,un.y,un.z],Ko(t,Xr,jr,Yr,cn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tr=[new O,new O,new O,new O,new O,new O,new O,new O],Pi=new O,hn=new Er,Xr=new O,jr=new O,Yr=new O,pr=new O,fr=new O,wr=new O,Ma=new O,cn=new O,un=new O,Ar=new O,gu=[1,0,0,0,1,0,0,0,1],Wt=new O,dn=new ve,vu=0,gi=class extends Sr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qc,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=e!==void 0?jo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXY(t,dn.x,dn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):U0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):O0(e,this.array)}},Xl=class extends gi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},jl=class extends gi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ft=class extends gi{constructor(e,t,i){super(new Float32Array(e),t,i)}},_u=new Er,ya=new O,co=new O,Jr=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_u.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ya,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(co)),this.expandByPoint(ya.copy(e.center).sub(co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xu=0,yi=new Lt,uo=new jt,Kr=new O,vi=new Er,Sa=new Er,Fi=new O,pn=new O,fn=new O,Vt=class u0 extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(P0(t)?jl:Xl)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new ut().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,i,r){return yi.makeTranslation(t,i,r),this.applyMatrix4(yi),this}scale(t,i,r){return yi.makeScale(t,i,r),this.applyMatrix4(yi),this}lookAt(t){return uo.lookAt(t),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ft(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];vi.setFromBufferAttribute(n),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,vi.min),fn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(pn),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let r=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(vi.min,Sa.min),fn.addVectors(vi.max,Sa.max),vi.expandByPoint(pn),vi.expandByPoint(fn)):(vi.expandByPoint(Sa.min),vi.expandByPoint(Sa.max))}vi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Fi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Fi));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Fi.fromBufferAttribute(o,h),l&&(Kr.fromBufferAttribute(t,h),Fi.add(Kr)),a=Math.max(a,r.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new gi(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(r.count);for(let R=0;R<r.count;R++)o[R]=new O,l[R]=new O;let c=new O,d=new O,f=new O,m=new ve,u=new ve,_=new ve,v=new O,g=new O;function y(R,A,C){h[R]=h[A]=h[C]=1,c.fromBufferAttribute(r,R),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,C),m.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),_.fromBufferAttribute(n,C),d.sub(c),f.sub(c),u.sub(m),_.sub(m);let I=1/(u.x*_.y-_.x*u.y);isFinite(I)&&(v.copy(d).multiplyScalar(_.y).addScaledVector(f,-u.y).multiplyScalar(I),g.copy(f).multiplyScalar(u.x).addScaledVector(d,-_.x).multiplyScalar(I),o[R].add(v),o[A].add(v),o[C].add(v),l[R].add(g),l[A].add(g),l[C].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,A=b.length;R<A;++R){let C=b[R],I=C.start,D=C.count;for(let U=I,B=Math.min(t.count,I+D);U<B;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let x=new O,T=new O,w=new O,p=new O;function M(R){w.fromBufferAttribute(a,R),p.copy(w);let A=o[R];x.copy(A),x.sub(w.multiplyScalar(w.dot(A))).normalize(),x.lengthSq()===0&&(Math.abs(p.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(p,x).normalize()),T.crossVectors(p,A);let C=T.dot(l[R])<0?-1:1;s.setXYZW(R,x.x,x.y,x.z,C)}for(let R=0,A=r.count;R<A;++R)h[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new gi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let f=0,m=r.count;f<m;f++)r.setXYZ(f,0,0,0);let a=new O,n=new O,s=new O,o=new O,l=new O,h=new O,c=new O,d=new O;if(t)for(let f=0,m=t.count;f<m;f+=3){let u=t.getX(f+0),_=t.getX(f+1),v=t.getX(f+2);a.fromBufferAttribute(i,u),n.fromBufferAttribute(i,_),s.fromBufferAttribute(i,v),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),o.fromBufferAttribute(r,u),l.fromBufferAttribute(r,_),h.fromBufferAttribute(r,v),o.add(c),l.add(c),h.add(c),r.setXYZ(u,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(v,h.x,h.y,h.z)}else for(let f=0,m=i.count;f<m;f+=3)a.fromBufferAttribute(i,f+0),n.fromBufferAttribute(i,f+1),s.fromBufferAttribute(i,f+2),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),r.setXYZ(f+0,c.x,c.y,c.z),r.setXYZ(f+1,c.x,c.y,c.z),r.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Fi.fromBufferAttribute(t,i),Fi.normalize(),t.setXYZ(i,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,f=new h.constructor(l.length*c),m=0,u=0;for(let _=0,v=l.length;_<v;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*c;for(let g=0;g<c;g++)f[u++]=h[m++]}return new gi(f,c,d)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new u0,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,d=h.length;c<d;c++){let f=h[c],m=t(f,r);l.push(m)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,f=h.length;d<f;d++){let m=h[d];c.push(m.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],d=n[h];for(let f=0,m=d.length;f<m;f++)c.push(d[f].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},po=new O,Mu=new O,yu=new ut,ir=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=po.subVectors(i,t).cross(Mu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(po),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||yu.getNormalMatrix(e),r=this.coplanarPoint(po).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Su=0,Zr=class extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=sa(),this.name="",this.type="Material",this.blending=pa,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ir().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rr=new O,fo=new O,mn=new O,gn=new O,Yl=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){fo.copy(e).add(t).multiplyScalar(.5),mn.copy(t).sub(e).normalize(),gn.copy(this.origin).sub(fo);let a=e.distanceTo(t)*.5,n=-this.direction.dot(mn),s=gn.dot(this.direction),o=-gn.dot(mn),l=gn.lengthSq(),h=Math.abs(1-n*n),c,d,f,m;if(h>0)if(c=n*o-s,d=n*s-o,m=a*h,c>=0)if(d>=-m)if(d<=m){let u=1/h;c*=u,d*=u,f=c*(c+n*d+2*s)+d*(n*c+d+2*o)+l}else d=a,c=Math.max(0,-(n*d+s)),f=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(n*d+s)),f=-c*c+d*(d+2*o)+l;else d<=-m?(c=Math.max(0,-(-n*a+s)),d=c>0?-a:Math.min(Math.max(-a,-o),a),f=-c*c+d*(d+2*o)+l):d<=m?(c=0,d=Math.min(Math.max(-a,-o),a),f=d*(d+2*o)+l):(c=Math.max(0,-(n*a+s)),d=c>0?a:Math.min(Math.max(-a,-o),a),f=-c*c+d*(d+2*o)+l);else d=n>0?-a:a,c=Math.max(0,-(n*d+s)),f=-c*c+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(fo).addScaledVector(mn,d),f}intersectSphere(e,t){if(e.radius<0)return null;rr.subVectors(e.center,this.origin);let i=rr.dot(this.direction),r=rr.dot(rr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,c=e.x-n.x,d=e.y-n.y,f=e.z-n.z,m=t.x-n.x,u=t.y-n.y,_=t.z-n.z,v=i.x-n.x,g=i.y-n.y,y=i.z-n.z,b=Math.abs(o),x=Math.abs(l),T=Math.abs(h),w,p,M,R,A,C,I,D,U,B,G,F;if(b>=x&&b>=T?(M=o,C=c,U=m,F=v,o>=0?(w=l,p=h,R=d,A=f,I=u,D=_,B=g,G=y):(w=h,p=l,R=f,A=d,I=_,D=u,B=y,G=g)):x>=T?(M=l,C=d,U=u,F=g,l>=0?(w=h,p=o,R=f,A=c,I=_,D=m,B=y,G=v):(w=o,p=h,R=c,A=f,I=m,D=_,B=v,G=y)):(M=h,C=f,U=_,F=y,h>=0?(w=o,p=l,R=c,A=d,I=m,D=u,B=v,G=g):(w=l,p=o,R=d,A=c,I=u,D=m,B=g,G=v)),M===0)return null;let ie=w/M,J=p/M,H=1/M,fe=R-ie*C,_e=A-J*C,ee=I-ie*U,ae=D-J*U,Ne=B-ie*F,ke=G-J*F,je=Ne*ae-ke*ee,Te=fe*ke-_e*Ne,nt=ee*_e-ae*fe;if(r){if(je<0||Te<0||nt<0)return null}else if((je<0||Te<0||nt<0)&&(je>0||Te>0||nt>0))return null;let tt=je+Te+nt;if(tt===0)return null;let Ee=H*(je*C+Te*U+nt*F);return(tt>0?Ee<0:Ee>0)?null:this.at(Ee/tt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends Zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jl=new Lt,Rr=new Yl,vn=new Jr,Kl=new O,_n=new O,xn=new O,Mn=new O,Zl=new O,$l=new O,Ql=new O,yn=new ve,Sn=new ve,bn=new ve,mo=new Dt,Tn=new Dt,eh=new O,En=new O,Ot=class extends jt{constructor(e=new Vt,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){Tn.setScalar(0);for(let l=0,h=n.length;l<h;l++){let c=o[l];c!==0&&(mo.fromBufferAttribute(n[l],t),s?Tn.addScaledVector(mo,c):Tn.addScaledVector(mo.sub(i),c))}i.add(Tn)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vn.copy(i.boundingSphere),vn.applyMatrix4(a),Rr.copy(e.ray).recast(e.near),!(vn.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(vn,Kl)===null||Rr.origin.distanceToSquared(Kl)>(e.far-e.near)**2))&&(Jl.copy(a).invert(),Rr.copy(e.ray).applyMatrix4(Jl),!(i.boundingBox!==null&&Rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,f=a.drawRange;if(s!==null)if(Array.isArray(n))for(let m=0,u=d.length;m<u;m++){let _=d[m],v=n[_.materialIndex],g=Math.max(_.start,f.start),y=Math.min(s.count,Math.min(_.start+_.count,f.start+f.count));for(let b=g,x=y;b<x;b+=3){let T=s.getX(b),w=s.getX(b+1),p=s.getX(b+2);r=jn(this,v,e,i,l,h,c,T,w,p),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),u=Math.min(s.count,f.start+f.count);for(let _=m,v=u;_<v;_+=3){let g=s.getX(_),y=s.getX(_+1),b=s.getX(_+2);r=jn(this,n,e,i,l,h,c,g,y,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let m=0,u=d.length;m<u;m++){let _=d[m],v=n[_.materialIndex],g=Math.max(_.start,f.start),y=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let b=g,x=y;b<x;b+=3){let T=b,w=b+1,p=b+2;r=jn(this,v,e,i,l,h,c,T,w,p),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),u=Math.min(o.count,f.start+f.count);for(let _=m,v=u;_<v;_+=3){let g=_,y=_+1,b=_+2;r=jn(this,n,e,i,l,h,c,g,y,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}},th=class extends Mi{constructor(e=null,t=1,i=1,r,a,n,s,o,l=zt,h=zt,c,d){super(null,n,s,o,l,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cr=class extends gi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new Lt,ih=new Lt,wn=[],rh=new Er,bu=new Lt,ba=new Ot,Ta=new Jr,Qr=class extends Ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,bu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$r),rh.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(rh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$r),Ta.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),e.ray.intersectsSphere(Ta)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,$r),ih.multiplyMatrices(i,$r),ba.matrixWorld=ih,ba.raycast(e,wn);for(let n=0,s=wn.length;n<s;n++){let o=wn[n];o.instanceId=a,o.object=this,t.push(o)}wn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new th(new Float32Array(r*this.count),r,this.count,cs,xi));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Pr=new Jr,Tu=new ve(.5,.5),An=new O,Ea=class{constructor(e=new ir,t=new ir,i=new ir,r=new ir,a=new ir,n=new ir){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wi,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],f=a[7],m=a[8],u=a[9],_=a[10],v=a[11],g=a[12],y=a[13],b=a[14],x=a[15];if(r[0].setComponents(l-n,f-h,v-m,x-g).normalize(),r[1].setComponents(l+n,f+h,v+m,x+g).normalize(),r[2].setComponents(l+s,f+c,v+u,x+y).normalize(),r[3].setComponents(l-s,f-c,v-u,x-y).normalize(),i)r[4].setComponents(o,d,_,b).normalize(),r[5].setComponents(l-o,f-d,v-_,x-b).normalize();else if(r[4].setComponents(l-o,f-d,v-_,x-b).normalize(),t===wi)r[5].setComponents(l+o,f+d,v+_,x+b).normalize();else if(t===va)r[5].setComponents(o,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let t=Tu.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(An.x=r.normal.x>0?e.max.x:e.min.x,An.y=r.normal.y>0?e.max.y:e.min.y,An.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(An)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ah=new Lt,Eu=class d0{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Ea),r[a].setFromProjectionMatrix(ah,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Ea),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new d0().copy(this)}},wu=class extends Zr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nh=new Lt,go=new Yl,Rn=new Jr,Cn=new O,vo=class extends jt{constructor(e=new Vt,t=new wu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rn.copy(i.boundingSphere),Rn.applyMatrix4(r),Rn.radius+=a,e.ray.intersectsSphere(Rn)===!1)return;nh.copy(r).invert(),go.copy(e.ray).applyMatrix4(nh);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let f=c,m=d;f<m;f++){let u=l.getX(f);Cn.fromBufferAttribute(h,u),sc(Cn,u,o,r,e,t,this)}}else{let c=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let f=c,m=d;f<m;f++)Cn.fromBufferAttribute(h,f),sc(Cn,f,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}},sh=class extends Mi{constructor(e=[],t=ur,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mr=class extends Mi{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ea=class extends Mi{constructor(e,t,i=Ui,r,a,n,s=zt,o=zt,l,h=Ji,c=1){if(h!==Ji&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oh=class extends ea{constructor(e,t=Ui,i=ur,r,a,n=zt,s=zt,o,l=Ji){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lh=class extends Mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Si=class p0 extends Vt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],d=[],f=0,m=0;u("z","y","x",-1,-1,r,i,t,s,n,0),u("z","y","x",1,-1,r,i,-t,s,n,1),u("x","z","y",1,1,t,r,i,a,s,2),u("x","z","y",1,-1,t,r,-i,a,s,3),u("x","y","z",1,-1,t,i,r,a,n,4),u("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(d,2));function u(_,v,g,y,b,x,T,w,p,M,R){let A=x/p,C=T/M,I=x/2,D=T/2,U=w/2,B=p+1,G=M+1,F=0,ie=0,J=new O;for(let H=0;H<G;H++){let fe=H*C-D;for(let _e=0;_e<B;_e++){let ee=_e*A-I;J[_]=ee*y,J[v]=fe*b,J[g]=U,h.push(J.x,J.y,J.z),J[_]=0,J[v]=0,J[g]=w>0?1:-1,c.push(J.x,J.y,J.z),d.push(_e/p),d.push(1-H/M),F+=1}}for(let H=0;H<M;H++)for(let fe=0;fe<p;fe++){let _e=f+fe+B*H,ee=f+fe+B*(H+1),ae=f+(fe+1)+B*(H+1),Ne=f+(fe+1)+B*H;l.push(_e,ee,Ne),l.push(ee,ae,Ne),ie+=6}o.addGroup(m,ie,R),m+=ie,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new p0(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Au=class f0 extends Vt{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],c=i/2,d=Math.PI/2*t,f=i,m=2*d+f,u=r*2+n,_=a+1,v=new O,g=new O;for(let y=0;y<=u;y++){let b=0,x=0,T=0,w=0;if(y<=r){let R=y/r,A=R*Math.PI/2;x=-c-t*Math.cos(A),T=t*Math.sin(A),w=-t*Math.cos(A),b=R*d}else if(y<=r+n){let R=(y-r)/n;x=-c+R*i,T=t,w=0,b=d+R*f}else{let R=(y-r-n)/r,A=R*Math.PI/2;x=c+t*Math.sin(A),T=t*Math.cos(A),w=t*Math.sin(A),b=d+f+R*d}let p=Math.max(0,Math.min(1,b/m)),M=0;y===0?M=-.5/a:y===u&&(M=.5/a);for(let R=0;R<=a;R++){let A=R/a,C=A*Math.PI*2,I=Math.sin(C),D=Math.cos(C);g.x=-T*D,g.y=x,g.z=T*I,o.push(g.x,g.y,g.z),v.set(-T*D,w,T*I),v.normalize(),l.push(v.x,v.y,v.z),h.push(A+M,p)}if(y>0){let R=(y-1)*_;for(let A=0;A<a;A++){let C=R+A,I=R+A+1,D=y*_+A,U=y*_+A+1;s.push(C,I,D),s.push(I,U,D)}}}this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new f0(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},hh=class m0 extends Vt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new O,c=new ve;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=i;d++,f+=3){let m=r+d/i*a;h.x=t*Math.cos(m),h.y=t*Math.sin(m),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[f]/t+1)/2,c.y=(s[f+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new m0(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oi=class g0 extends Vt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],d=[],f=[],m=[],u=0,_=[],v=r/2,g=0;y(),s===!1&&(t>0&&b(!0),i>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(m,2));function y(){let x=new O,T=new O,w=0,p=(i-t)/r;for(let M=0;M<=n;M++){let R=[],A=M/n,C=A*(i-t)+t;for(let I=0;I<=a;I++){let D=I/a,U=D*l+o,B=Math.sin(U),G=Math.cos(U);T.x=C*B,T.y=-A*r+v,T.z=C*G,d.push(T.x,T.y,T.z),x.set(B,p,G).normalize(),f.push(x.x,x.y,x.z),m.push(D,1-A),R.push(u++)}_.push(R)}for(let M=0;M<a;M++)for(let R=0;R<n;R++){let A=_[R][M],C=_[R+1][M],I=_[R+1][M+1],D=_[R][M+1];(t>0||R!==0)&&(c.push(A,C,D),w+=3),(i>0||R!==n-1)&&(c.push(C,I,D),w+=3)}h.addGroup(g,w,0),g+=w}function b(x){let T=u,w=new ve,p=new O,M=0,R=x===!0?t:i,A=x===!0?1:-1;for(let I=1;I<=a;I++)d.push(0,v*A,0),f.push(0,A,0),m.push(.5,.5),u++;let C=u;for(let I=0;I<=a;I++){let D=I/a*l+o,U=Math.cos(D),B=Math.sin(D);p.x=R*B,p.y=v*A,p.z=R*U,d.push(p.x,p.y,p.z),f.push(0,A,0),w.x=U*.5+.5,w.y=B*.5*A+.5,m.push(w.x,w.y),u++}for(let I=0;I<a;I++){let D=T+I,U=C+I;x===!0?c.push(U,U+1,D):c.push(U+1,U,D),M+=3}h.addGroup(g,M,x===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new g0(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ru=class v0 extends Vt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),c(),this.setAttribute("position",new ft(n,3)),this.setAttribute("normal",new ft(n.slice(),3)),this.setAttribute("uv",new ft(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new O,x=new O,T=new O;for(let w=0;w<i.length;w+=3)m(i[w+0],b),m(i[w+1],x),m(i[w+2],T),l(b,x,T,y)}function l(y,b,x,T){let w=T+1,p=[];for(let M=0;M<=w;M++){p[M]=[];let R=y.clone().lerp(x,M/w),A=b.clone().lerp(x,M/w),C=w-M;for(let I=0;I<=C;I++)I===0&&M===w?p[M][I]=R:p[M][I]=R.clone().lerp(A,I/C)}for(let M=0;M<w;M++)for(let R=0;R<2*(w-M)-1;R++){let A=Math.floor(R/2);R%2===0?(f(p[M][A+1]),f(p[M+1][A]),f(p[M][A])):(f(p[M][A+1]),f(p[M+1][A+1]),f(p[M+1][A]))}}function h(y){let b=new O;for(let x=0;x<n.length;x+=3)b.x=n[x+0],b.y=n[x+1],b.z=n[x+2],b.normalize().multiplyScalar(y),n[x+0]=b.x,n[x+1]=b.y,n[x+2]=b.z}function c(){let y=new O;for(let b=0;b<n.length;b+=3){y.x=n[b+0],y.y=n[b+1],y.z=n[b+2];let x=v(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;s.push(x,1-T)}u(),d()}function d(){for(let y=0;y<s.length;y+=6){let b=s[y+0],x=s[y+2],T=s[y+4],w=Math.max(b,x,T),p=Math.min(b,x,T);w>.9&&p<.1&&(b<.2&&(s[y+0]+=1),x<.2&&(s[y+2]+=1),T<.2&&(s[y+4]+=1))}}function f(y){n.push(y.x,y.y,y.z)}function m(y,b){let x=y*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function u(){let y=new O,b=new O,x=new O,T=new O,w=new ve,p=new ve,M=new ve;for(let R=0,A=0;R<n.length;R+=9,A+=6){y.set(n[R+0],n[R+1],n[R+2]),b.set(n[R+3],n[R+4],n[R+5]),x.set(n[R+6],n[R+7],n[R+8]),w.set(s[A+0],s[A+1]),p.set(s[A+2],s[A+3]),M.set(s[A+4],s[A+5]),T.copy(y).add(b).add(x).divideScalar(3);let C=v(T);_(w,A+0,y,C),_(p,A+2,b,C),_(M,A+4,x,C)}}function _(y,b,x,T){T<0&&y.x===1&&(s[b]=y.x-1),x.x===0&&x.z===0&&(s[b]=T/2/Math.PI+.5)}function v(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new v0(t.vertices,t.indices,t.radius,t.detail)}},Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,d=(n-h)/c;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new ve:new O);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],a=[],n=[],s=new O,o=new Lt;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new O)}a[0]=new O,n[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),n[f]=n[f-1].clone(),s.crossVectors(r[f-1],r[f]),s.length()>Number.EPSILON){s.normalize();let m=Math.acos(_t(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(o.makeRotationAxis(s,m))}n[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(_t(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(o.makeRotationAxis(r[m],f*m)),n[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_o=class extends Bi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new ve){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=o-this.aX,f=l-this.aY;o=d*h-f*c+this.aX,l=d*c+f*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cu=class extends _o{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}},ch=new O,uh=new O,xo=new Zo,Mo=new Zo,yo=new Zo,Pn=class extends Bi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(uh.subVectors(r[0],r[1]).add(r[0]),l=uh);let c=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(ch.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=ch),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(c),f),u=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f);u<1e-4&&(u=1),m<1e-4&&(m=u),_<1e-4&&(_=u),xo.initNonuniformCatmullRom(l.x,c.x,d.x,h.x,m,u,_),Mo.initNonuniformCatmullRom(l.y,c.y,d.y,h.y,m,u,_),yo.initNonuniformCatmullRom(l.z,c.z,d.z,h.z,m,u,_)}else this.curveType==="catmullrom"&&(xo.initCatmullRom(l.x,c.x,d.x,h.x,this.tension),Mo.initCatmullRom(l.y,c.y,d.y,h.y,this.tension),yo.initCatmullRom(l.z,c.z,d.z,h.z,this.tension));return i.set(xo.calc(o),Mo.calc(o),yo.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},dh=class extends Bi{constructor(e=new ve,t=new ve,i=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ve){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ha(e,r.x,a.x,n.x,s.x),Ha(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pu=class extends Bi{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ha(e,r.x,a.x,n.x,s.x),Ha(e,r.y,a.y,n.y,s.y),Ha(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ph=class extends Bi{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lu=class extends Bi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fh=class extends Bi{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Ga(e,r.x,a.x,n.x),Ga(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mh=class extends Bi{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Ga(e,r.x,a.x,n.x),Ga(e,r.y,a.y,n.y),Ga(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gh=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(oc(s,o.x,l.x,h.x,c.x),oc(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ve().fromArray(r))}return this}},Ln=Object.freeze({__proto__:null,ArcCurve:Cu,CatmullRomCurve3:Pn,CubicBezierCurve:dh,CubicBezierCurve3:Pu,EllipseCurve:_o,LineCurve:ph,LineCurve3:Lu,QuadraticBezierCurve:fh,QuadraticBezierCurve3:mh,SplineCurve:gh}),Nu=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ln[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Ln[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Nn=class extends Nu{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ph(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new fh(this.currentPoint.clone(),new ve(e,t),new ve(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new dh(this.currentPoint.clone(),new ve(e,t),new ve(i,r),new ve(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new gh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new _o(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vh=class extends Nn{constructor(e){super(e),this.uuid=sa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Nn().fromJSON(r))}return this}},Iu=class{static triangulate(e,t,i=2){return X0(e,t,i)}},wa=class _0{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return _0.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];pc(t),fc(r,t);let s=t.length;i.forEach(pc);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,fc(r,i[l]);let o=Iu.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}},Du=class x0 extends Vt{constructor(t=new vh([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,f=i.bevelEnabled!==void 0?i.bevelEnabled:!0,m=i.bevelThickness!==void 0?i.bevelThickness:.2,u=i.bevelSize!==void 0?i.bevelSize:m-.1,_=i.bevelOffset!==void 0?i.bevelOffset:0,v=i.bevelSegments!==void 0?i.bevelSegments:3,g=i.extrudePath,y=i.UVGenerator!==void 0?i.UVGenerator:Uu,b,x=!1,T,w,p,M;if(g){b=g.getSpacedPoints(c),x=!0,f=!1;let he=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(c,he),w=new O,p=new O,M=new O}f||(v=0,m=0,u=0,_=0);let R=o.extractPoints(h),A=R.shape,C=R.holes;!wa.isClockWise(A)&&(A=A.reverse());for(let he=0,Me=C.length;he<Me;he++){let me=C[he];wa.isClockWise(me)&&(C[he]=me.reverse())}function I(he){let Me=10000000000000001e-36,me=he[0];for(let Ce=1;Ce<=he.length;Ce++){let qe=Ce%he.length,Ye=he[qe],Je=Ye.x-me.x,xe=Ye.y-me.y,dt=Je*Je+xe*xe,mt=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(me.x),Math.abs(me.y)),V=Me*mt*mt;if(dt<=V){he.splice(qe,1),Ce--;continue}me=Ye}}I(A),C.forEach(I);let D=C.length,U=A;for(let he=0;he<D;he++){let Me=C[he];A=A.concat(Me)}function B(he,Me,me){return Me||ht("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Me,me)}let G=A.length;function F(he,Me,me){let Ce,qe,Ye,Je=he.x-Me.x,xe=he.y-Me.y,dt=me.x-he.x,mt=me.y-he.y,V=Je*Je+xe*xe,W=Je*mt-xe*dt;if(Math.abs(W)>Number.EPSILON){let te=Math.sqrt(V),Se=Math.sqrt(dt*dt+mt*mt),Z=Me.x-xe/te,ce=Me.y+Je/te,oe=me.x-mt/Se,le=me.y+dt/Se,rt=((oe-Z)*mt-(le-ce)*dt)/(Je*mt-xe*dt);Ce=Z+Je*rt-he.x,qe=ce+xe*rt-he.y;let P=Ce*Ce+qe*qe;if(P<=2)return new ve(Ce,qe);Ye=Math.sqrt(P/2)}else{let te=!1;Je>Number.EPSILON?dt>Number.EPSILON&&(te=!0):Je<-Number.EPSILON?dt<-Number.EPSILON&&(te=!0):Math.sign(xe)===Math.sign(mt)&&(te=!0),te?(Ce=-xe,qe=Je,Ye=Math.sqrt(V)):(Ce=Je,qe=xe,Ye=Math.sqrt(V/2))}return new ve(Ce/Ye,qe/Ye)}let ie=[];for(let he=0,Me=U.length,me=Me-1,Ce=he+1;he<Me;he++,me++,Ce++)me===Me&&(me=0),Ce===Me&&(Ce=0),ie[he]=F(U[he],U[me],U[Ce]);let J=[],H,fe=ie.concat();for(let he=0,Me=D;he<Me;he++){let me=C[he];H=[];for(let Ce=0,qe=me.length,Ye=qe-1,Je=Ce+1;Ce<qe;Ce++,Ye++,Je++)Ye===qe&&(Ye=0),Je===qe&&(Je=0),H[Ce]=F(me[Ce],me[Ye],me[Je]);J.push(H),fe=fe.concat(H)}let _e;if(v===0)_e=wa.triangulateShape(U,C);else{let he=[],Me=[];for(let me=0;me<v;me++){let Ce=me/v,qe=m*Math.cos(Ce*Math.PI/2),Ye=u*Math.sin(Ce*Math.PI/2)+_;for(let Je=0,xe=U.length;Je<xe;Je++){let dt=B(U[Je],ie[Je],Ye);Te(dt.x,dt.y,-qe),Ce===0&&he.push(dt)}for(let Je=0,xe=D;Je<xe;Je++){let dt=C[Je];H=J[Je];let mt=[];for(let V=0,W=dt.length;V<W;V++){let te=B(dt[V],H[V],Ye);Te(te.x,te.y,-qe),Ce===0&&mt.push(te)}Ce===0&&Me.push(mt)}}_e=wa.triangulateShape(he,Me)}let ee=_e.length,ae=u+_;for(let he=0;he<G;he++){let Me=f?B(A[he],fe[he],ae):A[he];x?(p.copy(T.normals[0]).multiplyScalar(Me.x),w.copy(T.binormals[0]).multiplyScalar(Me.y),M.copy(b[0]).add(p).add(w),Te(M.x,M.y,M.z)):Te(Me.x,Me.y,0)}for(let he=1;he<=c;he++)for(let Me=0;Me<G;Me++){let me=f?B(A[Me],fe[Me],ae):A[Me];x?(p.copy(T.normals[he]).multiplyScalar(me.x),w.copy(T.binormals[he]).multiplyScalar(me.y),M.copy(b[he]).add(p).add(w),Te(M.x,M.y,M.z)):Te(me.x,me.y,d/c*he)}for(let he=v-1;he>=0;he--){let Me=he/v,me=m*Math.cos(Me*Math.PI/2),Ce=u*Math.sin(Me*Math.PI/2)+_;for(let qe=0,Ye=U.length;qe<Ye;qe++){let Je=B(U[qe],ie[qe],Ce);Te(Je.x,Je.y,d+me)}for(let qe=0,Ye=C.length;qe<Ye;qe++){let Je=C[qe];H=J[qe];for(let xe=0,dt=Je.length;xe<dt;xe++){let mt=B(Je[xe],H[xe],Ce);x?Te(mt.x,mt.y+b[c-1].y,b[c-1].x+me):Te(mt.x,mt.y,d+me)}}}Ne(),ke();function Ne(){let he=a.length/3;if(f){let Me=0,me=G*Me;for(let Ce=0;Ce<ee;Ce++){let qe=_e[Ce];nt(qe[2]+me,qe[1]+me,qe[0]+me)}Me=c+v*2,me=G*Me;for(let Ce=0;Ce<ee;Ce++){let qe=_e[Ce];nt(qe[0]+me,qe[1]+me,qe[2]+me)}}else{for(let Me=0;Me<ee;Me++){let me=_e[Me];nt(me[2],me[1],me[0])}for(let Me=0;Me<ee;Me++){let me=_e[Me];nt(me[0]+G*c,me[1]+G*c,me[2]+G*c)}}r.addGroup(he,a.length/3-he,0)}function ke(){let he=a.length/3,Me=0;je(U,Me),Me+=U.length;for(let me=0,Ce=C.length;me<Ce;me++){let qe=C[me];je(qe,Me),Me+=qe.length}r.addGroup(he,a.length/3-he,1)}function je(he,Me){let me=he.length;for(;--me>=0;){let Ce=me,qe=me-1;qe<0&&(qe=he.length-1);for(let Ye=0,Je=c+v*2;Ye<Je;Ye++){let xe=G*Ye,dt=G*(Ye+1),mt=Me+Ce+xe,V=Me+qe+xe,W=Me+qe+dt,te=Me+Ce+dt;tt(mt,V,W,te)}}}function Te(he,Me,me){l.push(he),l.push(Me),l.push(me)}function nt(he,Me,me){Ee(he),Ee(Me),Ee(me);let Ce=a.length/3,qe=y.generateTopUV(r,a,Ce-3,Ce-2,Ce-1);ze(qe[0]),ze(qe[1]),ze(qe[2])}function tt(he,Me,me,Ce){Ee(he),Ee(Me),Ee(Ce),Ee(Me),Ee(me),Ee(Ce);let qe=a.length/3,Ye=y.generateSideWallUV(r,a,qe-6,qe-3,qe-2,qe-1);ze(Ye[0]),ze(Ye[1]),ze(Ye[3]),ze(Ye[1]),ze(Ye[2]),ze(Ye[3])}function Ee(he){a.push(l[he*3+0]),a.push(l[he*3+1]),a.push(l[he*3+2])}function ze(he){n.push(he.x),n.push(he.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return hg(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Ln[a.type]().fromJSON(a)),new x0(r,t.options)}},Uu={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new ve(n,s),new ve(o,l),new ve(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],d=t[r*3+2],f=t[a*3],m=t[a*3+1],u=t[a*3+2],_=t[n*3],v=t[n*3+1],g=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new ve(s,1-l),new ve(h,1-d),new ve(f,1-u),new ve(_,1-g)]:[new ve(o,1-l),new ve(c,1-d),new ve(m,1-u),new ve(v,1-g)]}},In=class M0 extends Ru{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new M0(t.radius,t.detail)}},_h=class y0 extends Vt{constructor(t=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=_t(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,d=new O,f=new ve,m=new O,u=new O,_=new O,v=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:v=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,m.x=g*1,m.y=-v,m.z=g*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:v=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,m.x=g*1,m.y=-v,m.z=g*0,u.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(u)}for(let y=0;y<=i;y++){let b=r+y*c*a,x=Math.sin(b),T=Math.cos(b);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*x,d.y=t[w].y,d.z=t[w].x*T,s.push(d.x,d.y,d.z),f.x=y/i,f.y=w/(t.length-1),o.push(f.x,f.y);let p=l[3*w+0]*x,M=l[3*w+1],R=l[3*w+0]*T;h.push(p,M,R)}}for(let y=0;y<i;y++)for(let b=0;b<t.length-1;b++){let x=b+y*t.length,T=x,w=x+t.length,p=x+t.length+1,M=x+1;n.push(T,w,M),n.push(p,M,w)}this.setIndex(n),this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new y0(t.points,t.segments,t.phiStart,t.phiLength)}},ni=class S0 extends Vt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,d=t/o,f=i/l,m=[],u=[],_=[],v=[];for(let g=0;g<c;g++){let y=g*f-s;for(let b=0;b<h;b++){let x=b*d-n;u.push(x,-y,0),_.push(0,0,1),v.push(b/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let b=y+h*g,x=y+h*(g+1),T=y+1+h*(g+1),w=y+1+h*g;m.push(b,x,w),m.push(x,T,w)}this.setIndex(m),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new S0(t.width,t.height,t.widthSegments,t.heightSegments)}},li=class b0 extends Vt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],d=new O,f=new O,m=[],u=[],_=[],v=[];for(let g=0;g<=r;g++){let y=[],b=g/r,x=s+b*o,T=t*Math.cos(x),w=Math.sqrt(t*t-T*T),p=0;g===0&&s===0?p=.5/i:g===r&&l===Math.PI&&(p=-.5/i);for(let M=0;M<=i;M++){let R=M/i,A=a+R*n;d.x=-w*Math.cos(A),d.y=T,d.z=w*Math.sin(A),u.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),v.push(R+p,1-b),y.push(h++)}c.push(y)}for(let g=0;g<r;g++)for(let y=0;y<i;y++){let b=c[g][y+1],x=c[g][y],T=c[g+1][y],w=c[g+1][y+1];(g!==0||s>0)&&m.push(b,x,w),(g!==r-1||l<Math.PI)&&m.push(x,T,w)}this.setIndex(m),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new b0(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Dn=class T0 extends Vt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],f=new O,m=new O,u=new O;for(let _=0;_<=r;_++){let v=s+_/r*o;for(let g=0;g<=a;g++){let y=g/a*n;m.x=(t+i*Math.cos(v))*Math.cos(y),m.y=(t+i*Math.cos(v))*Math.sin(y),m.z=i*Math.sin(v),h.push(m.x,m.y,m.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),u.subVectors(m,f).normalize(),c.push(u.x,u.y,u.z),d.push(g/a),d.push(_/r)}}for(let _=1;_<=r;_++)for(let v=1;v<=a;v++){let g=(a+1)*_+v-1,y=(a+1)*(_-1)+v-1,b=(a+1)*(_-1)+v,x=(a+1)*_+v;l.push(g,y,x),l.push(y,b,x)}this.setIndex(l),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new T0(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},So=class E0 extends Vt{constructor(t=new mh(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new O,l=new O,h=new ve,c=new O,d=[],f=[],m=[],u=[];_(),this.setIndex(u),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(m,2));function _(){for(let b=0;b<i;b++)v(b);v(n===!1?i:0),y(),g()}function v(b){c=t.getPointAt(b/i,c);let x=s.normals[b],T=s.binormals[b];for(let w=0;w<=a;w++){let p=w/a*Math.PI*2,M=Math.sin(p),R=-Math.cos(p);l.x=R*x.x+M*T.x,l.y=R*x.y+M*T.y,l.z=R*x.z+M*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=i;b++)for(let x=1;x<=a;x++){let T=(a+1)*(b-1)+(x-1),w=(a+1)*b+(x-1),p=(a+1)*b+x,M=(a+1)*(b-1)+x;u.push(T,w,M),u.push(w,p,M)}}function y(){for(let b=0;b<=i;b++)for(let x=0;x<=a;x++)h.x=b/i,h.y=x/a,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new E0(new Ln[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Aa={clone:ha,merge:ui},Ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends Zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ou,this.fragmentShader=Fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bu=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zu=class extends Zr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xs,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ar=class extends zu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Vu=class extends Zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ku=class extends Zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ra=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qu=class extends Ra{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case bl:a=e,s=2*t-i;break;case Tl:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case bl:n=e,o=2*i-t;break;case Tl:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),u=m*m,_=u*m,v=-d*_+2*d*u-d*m,g=(1+d)*_+(-1.5-2*d)*u+(-.5+d)*m+1,y=(-1-f)*_+(1.5+f)*u+.5*m,b=f*_-f*u;for(let x=0;x!==s;++x)a[x]=v*n[h+x]+g*n[l+x]+y*n[o+x]+b*n[c+x];return a}},Gu=class extends Ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let d=0;d!==s;++d)a[d]=n[l+d]*c+n[o+d]*h;return a}},Hu=class extends Ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wu=class extends Ra{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,c=this.outTangents;if(!h||!c){let m=(i-t)/(r-t),u=1-m;for(let _=0;_!==s;++_)a[_]=n[l+_]*u+n[o+_]*m;return a}let d=s*2,f=e-1;for(let m=0;m!==s;++m){let u=n[l+m],_=n[o+m],v=f*d+m*2,g=c[v],y=c[v+1],b=e*d+m*2,x=h[b],T=h[b+1],w=dg(i,t,g,x,r);a[m]=vc(w,u,y,T,_)}return a}},zi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Kn(e.settings)&&(i.settings={inTangents:ca(e.settings.inTangents,Array),outTangents:ca(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case an:t=this.InterpolantFactoryMethodDiscrete;break;case Hs:t=this.InterpolantFactoryMethodLinear;break;case Ws:t=this.InterpolantFactoryMethodSmooth;break;case yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return lt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return an;case this.InterpolantFactoryMethodLinear:return Hs;case this.InterpolantFactoryMethodSmooth:return Ws;case this.InterpolantFactoryMethodBezier:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Kn(this.settings)&&(_c(this.settings.inTangents,e),_c(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Kn(this.settings)&&(xc(this.settings.inTangents,e),xc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){ht("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){ht("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&L0(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){ht("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ws,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,d=c-i,f=c+i;for(let m=0;m!==i;++m){let u=t[c+m];if(u!==t[d+m]||u!==t[f+m]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,d=n*i;for(let f=0;f!==i;++f)t[d+f]=t[c+f]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Kn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}},zi.prototype.ValueTypeName="",zi.prototype.TimeBufferType=Float32Array,zi.prototype.ValueBufferType=Float32Array,zi.prototype.DefaultInterpolation=Hs,Ca=class extends zi{constructor(e,t,i){super(e,t,i)}},Ca.prototype.ValueTypeName="bool",Ca.prototype.ValueBufferType=Array,Ca.prototype.DefaultInterpolation=an,Ca.prototype.InterpolantFactoryMethodLinear=void 0,Ca.prototype.InterpolantFactoryMethodSmooth=void 0,Xu=class extends zi{constructor(e,t,i,r){super(e,t,i,r)}},Xu.prototype.ValueTypeName="color",ju=class extends zi{constructor(e,t,i,r){super(e,t,i,r)}},ju.prototype.ValueTypeName="number",Yu=class extends Ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)br.slerpFlat(a,0,n,l-s,n,l,o);return a}},xh=class extends zi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Yu(this.times,this.values,this.getValueSize(),e)}},xh.prototype.ValueTypeName="quaternion",xh.prototype.InterpolantFactoryMethodSmooth=void 0,Pa=class extends zi{constructor(e,t,i){super(e,t,i)}},Pa.prototype.ValueTypeName="string",Pa.prototype.ValueBufferType=Array,Pa.prototype.DefaultInterpolation=an,Pa.prototype.InterpolantFactoryMethodLinear=void 0,Pa.prototype.InterpolantFactoryMethodSmooth=void 0,Ju=class extends zi{constructor(e,t,i,r){super(e,t,i,r)}},Ju.prototype.ValueTypeName="vector",Ku=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let f=l[c],m=l[c+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zu=new Ku,$u=class{constructor(e){this.manager=e!==void 0?e:Zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}},$u.DEFAULT_MATERIAL_NAME="__DEFAULT",bo=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},To=new Lt,Mh=new O,yh=new O,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ea,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mh),yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){To.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(To,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===va||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(To)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Un=new O,On=new br,Vi=new O,Sh=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Un,On,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Un,On,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Un,On,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Un,On,Vi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},gr=new O,bh=new ve,Th=new ve,_i=class extends Sh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sn*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,bh,Th),t.subVectors(Th,bh)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ys*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qu=class extends Eo{constructor(){super(new _i(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=sn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ed=class extends bo{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new Qu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},td=class extends Eo{constructor(){super(new _i(90,1,.5,500)),this.isPointLightShadow=!0}},Lr=class extends bo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wo=class extends Sh{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},id=class extends Eo{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eh=class extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new id}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ao=class extends Vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ta=-90,ia=1,Ro=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _i(ta,ia,e,t);r.layers=this.layers,this.add(r);let a=new _i(ta,ia,e,t);a.layers=this.layers,this.add(a);let n=new _i(ta,ia,e,t);n.layers=this.layers,this.add(n);let s=new _i(ta,ia,e,t);s.layers=this.layers,this.add(s);let o=new _i(ta,ia,e,t);o.layers=this.layers,this.add(o);let l=new _i(ta,ia,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let u=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=u,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},rd=class extends _i{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ad=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=pg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}},Co="\\[\\]\\.:\\/",nd=new RegExp("["+Co+"]","g"),Po="[^"+Co+"]",sd="[^"+Co.replace("\\.","")+"]",od=/((?:WC+[\/:])*)/.source.replace("WC",Po),ld=/(WCOD+)?/.source.replace("WCOD",sd),hd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Po),cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Po),ud=new RegExp("^"+od+ld+hd+cd+"$"),dd=["material","materials","bones","map"],Fn=["__proto__","constructor","prototype"],pd=class{constructor(e,t,i){let r=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class qa{constructor(t,i,r){this.path=i,this.parsedPath=r||qa.parseTrackName(i),this.node=qa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new qa.Composite(t,i,r):new qa(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nd,"")}static parseTrackName(t){let i=ud.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);dd.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=qa.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fn.includes(r)||Fn.includes(i.objectIndex)||Fn.includes(a)||Fn.includes(n)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;ht("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}},kt.Composite=pd,kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray],kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],mg=new Float32Array(1),gg=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},wh=new ve,fd=class{constructor(e=new ve(1/0,1/0),t=new ve(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},md=class{constructor(){this.type="ShapePath",this.color=new Xe,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Nn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(o,l){let h=!1,c=l.length;for(let d=0,f=c-1;d<c;f=d++){let m=l[d],u=l[f];m.y>o.y!=u.y>o.y&&o.x<(u.x-m.x)*(o.y-m.y)/(u.y-m.y)+m.x&&(h=!h)}return h}function t(o,l){let h=l.getCenter(new ve);if(e(h,o))return h;let c=h.y,d=[],f=o.length;for(let m=0;m<f;m++){let u=o[m],_=o[(m+1)%f];if(u.y>c!=_.y>c){let v=u.x+(c-u.y)*(_.x-u.x)/(_.y-u.y);d.push(v)}}return d.length>1&&(d.sort((m,u)=>m-u),h.x=(d[0]+d[1])/2),h}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(lt('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let r=i==="nonzero"?o=>o!==0:o=>(o&1)!==0,a=[];for(let o of this.subPaths){let l=o.getPoints();if(l.length<3)continue;let h=wa.area(l);if(h===0)continue;let c=new fd;for(let d=0;d<l.length;d++)c.expandByPoint(l[d]);a.push({subPath:o,points:l,boundingBox:c,interiorPoint:t(l,c),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}a.sort((o,l)=>l.absArea-o.absArea);for(let o=0;o<a.length;o++){let l=a[o],h=0;for(let c=o-1;c>=0;c--){let d=a[c];if(d.boundingBox.containsBox(l.boundingBox)&&e(l.interiorPoint,d.points)){l.container=d.exclude?d.container:d,h=d.winding,l.winding+=h;break}}r(l.winding)===r(h)&&(l.exclude=!0)}for(let o of a)o.exclude||(o.role=o.container===null||o.container.role==="hole"?"outer":"hole");let n=[],s=new Map;for(let o of a){if(o.exclude||o.role!=="outer")continue;let l=new vh;l.curves=o.subPath.curves,n.push(l),s.set(o,l)}for(let o of a){if(o.exclude||o.role!=="hole")continue;let l=s.get(o.container);if(!l)continue;let h=new Nn;h.curves=o.subPath.curves,l.holes.push(h)}return n}},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function vd(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function vg(e){let t=new WeakMap;function i(l,h){let c=l.array,d=l.usage,f=c.byteLength,m=e.createBuffer();e.bindBuffer(h,m),e.bufferData(h,c,d),l.onUploadCallback();let u;if(c instanceof Float32Array)u=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=e.HALF_FLOAT;else if(c instanceof Uint16Array)u=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=e.SHORT;else if(c instanceof Uint32Array)u=e.UNSIGNED_INT;else if(c instanceof Int32Array)u=e.INT;else if(c instanceof Int8Array)u=e.BYTE;else if(c instanceof Uint8Array)u=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,c){let d=h.array,f=h.updateRanges;if(e.bindBuffer(c,l),f.length===0)e.bufferSubData(c,0,d);else{f.sort(a);let m=0;for(let u=1;u<f.length;u++){let _=f[m],v=f[u];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++m,f[m]=v)}f.length=m+1;for(let u=0,_=f.length;u<_;u++){let v=f[u];e.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,i(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,l,h),c.version=l.version}}return{get:n,remove:s,update:o}}function Lo(e,t,i){return new Do(e,{minFilter:Fr,generateMipmaps:t,type:ti,colorSpace:ga,depthBuffer:i})}function La(e,t,i){return new Ft({name:e,uniforms:t,vertexShader:vt.cube_vert,fragmentShader:i,side:si,blending:xr,depthTest:!1,depthWrite:!1})}function _d(e){return La(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xd(e){return La(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function _g(){return La("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function xg(e,t,i,r,a,n){let s=new Xe(0),o=a===!0?0:1,l,h,c=null,d=0,f=null,m=new WeakMap,u=null;function _(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let p=w.mapping;(p===ur||p===Mr||p===Ja||p===Ka)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=v(T):w=t.get(w)}return w}function v(T){let w=T.background,p=m.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(T,p));let M=T.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==M){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;u===null&&(u=new dm(e)),p.renderTarget=u.fromTexture(w,M,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function g(T){let w=!1,p=_(T);p===null?b(s,o):p&&p.isColor&&(b(p,1),w=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,n):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(T,w){let p=_(w);p&&p.isCubeTexture?(h===void 0&&(h=new Ot(new Si(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:ha(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ph),h.material.toneMapped=bt.getTransfer(p.colorSpace)!==Pt,(c!==p||d!==p.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,c=p,d=p.version,f=e.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ot(new ni(2,2),new Ft({name:"BackgroundMaterial",uniforms:ha(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=bt.getTransfer(p.colorSpace)!==Pt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(c!==p||d!==p.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,c=p,d=p.version,f=e.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,w){T.getRGB(zn,gc(e)),i.buffers.color.setClear(zn.r,zn.g,zn.b,w,n)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return s},setClearColor:function(T,w=1){s.set(T),o=w,b(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(s,o)},render:g,addToRenderList:y,dispose:x}}function Mg(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=f(null),n=a,s=!1;function o(C,I,D,U,B){let G=!1,F=d(C,U,D,I);n!==F&&(n=F,h(n.object)),G=m(C,U,D,B),G&&u(C,U,D,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(G||s)&&(s=!1,x(C,I,D,U),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function h(C){return e.bindVertexArray(C)}function c(C){return e.deleteVertexArray(C)}function d(C,I,D,U){let B=U.wireframe===!0,G=r[I.id];G===void 0&&(G={},r[I.id]=G);let F=C.isInstancedMesh===!0?C.id:0,ie=G[F];ie===void 0&&(ie={},G[F]=ie);let J=ie[D.id];J===void 0&&(J={},ie[D.id]=J);let H=J[B];return H===void 0&&(H=f(l()),J[B]=H),H}function f(C){let I=[],D=[],U=[];for(let B=0;B<i;B++)I[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:U,object:C,attributes:{},index:null}}function m(C,I,D,U){let B=n.attributes,G=I.attributes,F=0,ie=D.getAttributes();for(let J in ie)if(ie[J].location>=0){let H=B[J],fe=G[J];if(fe===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor)),H===void 0||H.attribute!==fe||fe&&H.data!==fe.data)return!0;F++}return n.attributesNum!==F||n.index!==U}function u(C,I,D,U){let B={},G=I.attributes,F=0,ie=D.getAttributes();for(let J in ie)if(ie[J].location>=0){let H=G[J];H===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(H=C.instanceColor));let fe={};fe.attribute=H,H&&H.data&&(fe.data=H.data),B[J]=fe,F++}n.attributes=B,n.attributesNum=F,n.index=U}function _(){let C=n.newAttributes;for(let I=0,D=C.length;I<D;I++)C[I]=0}function v(C){g(C,0)}function g(C,I){let D=n.newAttributes,U=n.enabledAttributes,B=n.attributeDivisors;D[C]=1,U[C]===0&&(e.enableVertexAttribArray(C),U[C]=1),B[C]!==I&&(e.vertexAttribDivisor(C,I),B[C]=I)}function y(){let C=n.newAttributes,I=n.enabledAttributes;for(let D=0,U=I.length;D<U;D++)I[D]!==C[D]&&(e.disableVertexAttribArray(D),I[D]=0)}function b(C,I,D,U,B,G,F){F===!0?e.vertexAttribIPointer(C,I,D,B,G):e.vertexAttribPointer(C,I,D,U,B,G)}function x(C,I,D,U){_();let B=U.attributes,G=D.getAttributes(),F=I.defaultAttributeValues;for(let ie in G){let J=G[ie];if(J.location>=0){let H=B[ie];if(H===void 0&&(ie==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),ie==="instanceColor"&&C.instanceColor&&(H=C.instanceColor)),H!==void 0){let fe=H.normalized,_e=H.itemSize,ee=t.get(H);if(ee===void 0)continue;let ae=ee.buffer,Ne=ee.type,ke=ee.bytesPerElement,je=Ne===e.INT||Ne===e.UNSIGNED_INT||H.gpuType===os;if(H.isInterleavedBufferAttribute){let Te=H.data,nt=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,tt=H.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ee=0;Ee<J.locationSize;Ee++)g(J.location+Ee,Te.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ee=0;Ee<J.locationSize;Ee++)v(J.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Ee=0;Ee<J.locationSize;Ee++)b(J.location+Ee,_e/J.locationSize,Ne,fe,nt*ke,(tt+_e/J.locationSize*Ee)*ke,je)}else{if(H.isInstancedBufferAttribute){for(let Te=0;Te<J.locationSize;Te++)g(J.location+Te,H.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Te=0;Te<J.locationSize;Te++)v(J.location+Te);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Te=0;Te<J.locationSize;Te++)b(J.location+Te,_e/J.locationSize,Ne,fe,_e*ke,_e/J.locationSize*Te*ke,je)}}else if(F!==void 0){let fe=F[ie];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(J.location,fe);break;case 3:e.vertexAttrib3fv(J.location,fe);break;case 4:e.vertexAttrib4fv(J.location,fe);break;default:e.vertexAttrib1fv(J.location,fe)}}}}y()}function T(){R();for(let C in r){let I=r[C];for(let D in I){let U=I[D];for(let B in U){let G=U[B];for(let F in G)c(G[F].object),delete G[F];delete U[B]}}delete r[C]}}function w(C){if(r[C.id]===void 0)return;let I=r[C.id];for(let D in I){let U=I[D];for(let B in U){let G=U[B];for(let F in G)c(G[F].object),delete G[F];delete U[B]}}delete r[C.id]}function p(C){for(let I in r){let D=r[I];for(let U in D){let B=D[U];if(B[C.id]===void 0)continue;let G=B[C.id];for(let F in G)c(G[F].object),delete G[F];delete B[C.id]}}}function M(C){for(let I in r){let D=r[I],U=C.isInstancedMesh===!0?C.id:0,B=D[U];if(B!==void 0){for(let G in B){let F=B[G];for(let ie in F)c(F[ie].object),delete F[ie];delete B[G]}delete D[U],Object.keys(D).length===0&&delete r[I]}}}function R(){A(),s=!0,n!==a&&(n=a,h(n.object))}function A(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:v,disableUnusedAttributes:y}}function yg(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function s(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function Sg(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(p){return!(p!==Oi&&r.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==fi&&p!==xi&&!M&&r.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(lt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),u=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:T,samples:w}}function bg(e){let t=this,i=null,r=0,a=!1,n=!1,s=new ir,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||r!==0||a;return a=f,r=d.length,m},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,f){i=c(d,f,0)},this.setState=function(d,f,m){let u=d.clippingPlanes,_=d.clipIntersection,v=d.clipShadows,g=e.get(d);if(!a||u===null||u.length===0||n&&!v)n?c(null):h();else{let y=n?0:r,b=y*4,x=g.clippingState||null;l.value=x,x=c(u,f,b,m);for(let T=0;T!==b;++T)x[T]=i[T];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,f,m,u){let _=d!==null?d.length:0,v=null;if(_!==0){if(v=l.value,u!==!0||v===null){let g=m+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<g)&&(v=new Float32Array(g));for(let b=0,x=m;b!==_;++b,x+=4)s.copy(d[b]).applyMatrix4(y,o),s.normal.toArray(v,x),v[x+3]=s.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,v}}function Tg(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nh}u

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
	`)}function Eg(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ih}},`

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
	`)}function wg(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mm}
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
	`)}function Ag(e){let t=new WeakMap,i=new WeakMap,r=null;function a(f,m=!1){return f==null?null:m?s(f):n(f)}function n(f){if(f&&f.isTexture){let m=f.mapping;if(m===Ja||m===Ka)if(t.has(f)){let u=t.get(f).texture;return o(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let _=new Do(u.height);return _.fromEquirectangularTexture(e,f),t.set(f,_),f.addEventListener("dispose",h),o(_.texture,f.mapping)}else return null}}return f}function s(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,u=m===Ja||m===Ka,_=m===ur||m===Mr;if(u||_){let v=i.get(f),g=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return r===null&&(r=new Uo(e)),v=u?r.fromEquirectangular(f,v):r.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,i.set(f,v),v.texture;if(v!==void 0)return v.texture;{let y=f.image;return u&&y&&y.height>0||_&&y&&l(y)?(r===null&&(r=new Uo(e)),v=u?r.fromEquirectangular(f):r.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,i.set(f,v),f.addEventListener("dispose",c),v.texture):null}}}return f}function o(f,m){return m===Ja?f.mapping=ur:m===Ka&&(f.mapping=Mr),f}function l(f){let m=0,u=6;for(let _=0;_<u;_++)f[_]!==void 0&&m++;return m===u}function h(f){let m=f.target;m.removeEventListener("dispose",h);let u=t.get(m);u!==void 0&&(t.delete(m),u.dispose())}function c(f){let m=f.target;m.removeEventListener("dispose",c);let u=i.get(m);u!==void 0&&(i.delete(m),u.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Rg(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Ii("WebGLRenderer: "+r+" extension not supported."),a}}}function Cg(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(u=>delete a[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",o),delete a[u.id],s.unregister(u);let _=n.get(u);_&&(t.remove(_),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function h(u,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),s.register(_,_.id,_),i.memory.geometries++),_}function c(u){let _=u.attributes;for(let v in _)t.update(_[v],e.ARRAY_BUFFER)}function d(u){let _=u.index,v=u.attributes.position,g=0;if(v===void 0)return;let y=_!==null?_.count:v.count-1,b=v.count>=65535?jl:Xl,x=new b(Math.ceil(y/3)*6,1),T=x.array;if(_!==null){let p=_.array;g=_.version;for(let M=0,R=0;M<y;M+=3){let A=p[M+0],C=p[M+1],I=p[M+2];T[R++]=A,T[R++]=C,T[R++]=C,T[R++]=I,T[R++]=I,T[R++]=A}}else{g=v.version;for(let p=0,M=0;p<y;p+=3){let R=p+0,A=p+1,C=p+2;T[M++]=R,T[M++]=A,T[M++]=A,T[M++]=C,T[M++]=C,T[M++]=R}}x.version=g;let w=n.get(u);w&&t.remove(w),n.set(u,x)}function f(u){let _=n.get(u);if(_){let v=u.index;v!==null&&_.version<v.version&&d(u)}else d(u);return n.get(u)}function m(){for(let u in a){let _=a[u].deref();_!==void 0&&l(_)}}return{get:h,update:c,getWireframeAttribute:f,dispose:m}}function Pg(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,f){e.drawElements(r,f,n,d*s),i.update(f,r,1)}function h(d,f,m){m!==0&&(e.drawElementsInstanced(r,f,n,d*s,m),i.update(f,r,m))}function c(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,f,0,n,d,0,m);let u=0;for(let _=0;_<m;_++)u+=f[_];i.update(u,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Lg(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:ht("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Ng(e,t,i){let r=new WeakMap,a=new Dt;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,f=r.get(o);if(f===void 0||f.count!==d){let m=function(){M.dispose(),r.delete(o),o.removeEventListener("dispose",m)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;u===!0&&(x=1),_===!0&&(x=2),v===!0&&(x=3);let T=o.attributes.position.count*x,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let p=new Float32Array(T*w*4*d),M=new Il(p,T,w,d);M.type=xi,M.needsUpdate=!0;let R=x*4;for(let A=0;A<d;A++){let C=g[A],I=y[A],D=b[A],U=T*w*4*A;for(let B=0;B<C.count;B++){let G=B*R;u===!0&&(a.fromBufferAttribute(C,B),p[U+G+0]=a.x,p[U+G+1]=a.y,p[U+G+2]=a.z,p[U+G+3]=0),_===!0&&(a.fromBufferAttribute(I,B),p[U+G+4]=a.x,p[U+G+5]=a.y,p[U+G+6]=a.z,p[U+G+7]=0),v===!0&&(a.fromBufferAttribute(D,B),p[U+G+8]=a.x,p[U+G+9]=a.y,p[U+G+10]=a.z,p[U+G+11]=D.itemSize===4?a.w:1)}}f={count:d,texture:M,size:new ve(T,w)},r.set(o,f),o.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];let u=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",u),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:n}}function Ig(e,t,i,r,a){let n=new WeakMap;function s(h){let c=a.render.frame,d=h.geometry,f=t.get(h,d);if(n.get(f)!==c&&(t.update(f),n.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let m=h.skeleton;n.get(m)!==c&&(m.update(),n.set(m,c))}return f}function o(){n=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:o}}function Dg(e,t,i,r,a,n){let s=new ri(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Vt;c.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ft([0,2,0,0,2,0],2));let d=new Bu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ot(c,d),m=new wo(-1,1,1,-1,0,1),u=null,_=null,v=!1,g,y=null,b=[],x=!1,T=performance.now();this.setSize=function(w,p){s.setSize(w,p),o!==null&&o.setSize(w,p),l!==null&&l.setSize(w,p);for(let M=0;M<b.length;M++){let R=b[M];R.setSize&&R.setSize(w,p)}},this.setEffects=function(w){b=w,x=b.length>0&&b[0].isRenderPass===!0;let p=s.width,M=s.height;b.length>0&&o===null&&(o=new ri(p,M,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new ri(p,M,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let R=a===!0&&b.some(A=>A.needsDepthTexture===!0);R!==(s.depthTexture!==null)&&(R===!0&&h===null&&(h=new ea(p,M),n===!0&&(h.format=Ki,h.type=Br)),s.dispose(),s.depthTexture=R?h:null,s.resolveDepthBuffer=R,s.storeMultisampledDepthBuffer=R);for(let A=0;A<b.length;A++){let C=b[A];C.setSize&&C.setSize(p,M),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(w,p){if(v||w.toneMapping===Di&&b.length===0)return!1;if(y=p,p!==null){let M=p.width,R=p.height;(s.width!==M||s.height!==R)&&this.setSize(M,R)}return x===!1&&w.setRenderTarget(s),g=w.toneMapping,w.toneMapping=Di,!0},this.hasRenderPass=function(){return x},this.end=function(w){w.toneMapping=g,v=!0;let p=performance.now(),M=(p-T)/1e3;T=p;let R=s,A=o;for(let C=0;C<b.length;C++){let I=b[C];I.enabled!==!1&&(I.render(w,A,R,M),I.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(u!==w.outputColorSpace||_!==w.toneMapping){u=w.outputColorSpace,_=w.toneMapping,d.defines={},bt.getTransfer(u)===Pt&&(d.defines.SRGB_TRANSFER="");let C=xm[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(y),w.render(f,m),y=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}function Na(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Vh[a];if(n===void 0&&(n=new Float32Array(a),Vh[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Jt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Kt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function No(e,t){let i=kh[t];i===void 0&&(i=new Int32Array(t),kh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Ug(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Og(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Jt(i,t))return;e.uniform2fv(this.addr,t),Kt(i,t)}}function Fg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Jt(i,t))return;e.uniform3fv(this.addr,t),Kt(i,t)}}function Bg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Jt(i,t))return;e.uniform4fv(this.addr,t),Kt(i,t)}}function zg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Jt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Kt(i,t)}else{if(Jt(i,r))return;Hh.set(r),e.uniformMatrix2fv(this.addr,!1,Hh),Kt(i,r)}}function Vg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Jt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Kt(i,t)}else{if(Jt(i,r))return;Gh.set(r),e.uniformMatrix3fv(this.addr,!1,Gh),Kt(i,r)}}function kg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Jt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Kt(i,t)}else{if(Jt(i,r))return;qh.set(r),e.uniformMatrix4fv(this.addr,!1,qh),Kt(i,r)}}function qg(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Gg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Jt(i,t))return;e.uniform2iv(this.addr,t),Kt(i,t)}}function Hg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Jt(i,t))return;e.uniform3iv(this.addr,t),Kt(i,t)}}function Wg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Jt(i,t))return;e.uniform4iv(this.addr,t),Kt(i,t)}}function Xg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function jg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Jt(i,t))return;e.uniform2uiv(this.addr,t),Kt(i,t)}}function Yg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Jt(i,t))return;e.uniform3uiv(this.addr,t),Kt(i,t)}}function Jg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Jt(i,t))return;e.uniform4uiv(this.addr,t),Kt(i,t)}}function Io(e){return e.version===0&&(e.compareFunction=Al,e.needsUpdate=!0),e}function Kg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=Io(Uh):n=Dh,i.setTexture2D(t||n,a)}function Zg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Bh,a)}function $g(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Io(Oh):n=zh,i.setTextureCube(t||n,a)}function Qg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Fh,a)}function e1(e){switch(e){case 5126:return Ug;case 35664:return Og;case 35665:return Fg;case 35666:return Bg;case 35674:return zg;case 35675:return Vg;case 35676:return kg;case 5124:case 35670:return qg;case 35667:case 35671:return Gg;case 35668:case 35672:return Hg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return jg;case 36295:return Yg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Qg}}function t1(e,t){e.uniform1fv(this.addr,t)}function i1(e,t){let i=Na(t,this.size,2);e.uniform2fv(this.addr,i)}function r1(e,t){let i=Na(t,this.size,3);e.uniform3fv(this.addr,i)}function a1(e,t){let i=Na(t,this.size,4);e.uniform4fv(this.addr,i)}function n1(e,t){let i=Na(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function s1(e,t){let i=Na(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function o1(e,t){let i=Na(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function l1(e,t){e.uniform1iv(this.addr,t)}function h1(e,t){e.uniform2iv(this.addr,t)}function c1(e,t){e.uniform3iv(this.addr,t)}function u1(e,t){e.uniform4iv(this.addr,t)}function d1(e,t){e.uniform1uiv(this.addr,t)}function p1(e,t){e.uniform2uiv(this.addr,t)}function f1(e,t){e.uniform3uiv(this.addr,t)}function m1(e,t){e.uniform4uiv(this.addr,t)}function g1(e,t,i){let r=this.cache,a=t.length,n=No(i,a);Jt(r,n)||(e.uniform1iv(this.addr,n),Kt(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Io(Uh):s=Dh;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function v1(e,t,i){let r=this.cache,a=t.length,n=No(i,a);Jt(r,n)||(e.uniform1iv(this.addr,n),Kt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Bh,n[s])}function _1(e,t,i){let r=this.cache,a=t.length,n=No(i,a);Jt(r,n)||(e.uniform1iv(this.addr,n),Kt(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Io(Oh):s=zh;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function x1(e,t,i){let r=this.cache,a=t.length,n=No(i,a);Jt(r,n)||(e.uniform1iv(this.addr,n),Kt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Fh,n[s])}function M1(e){switch(e){case 5126:return t1;case 35664:return i1;case 35665:return r1;case 35666:return a1;case 35674:return n1;case 35675:return s1;case 35676:return o1;case 5124:case 35670:return l1;case 35667:case 35671:return h1;case 35668:case 35672:return c1;case 35669:case 35673:return u1;case 5125:return d1;case 36294:return p1;case 36295:return f1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return x1}}function Md(e,t){e.seq.push(t),e.map[t.id]=t}function y1(e,t,i){let r=e.name,a=r.length;for(Oo.lastIndex=0;;){let n=Oo.exec(r),s=Oo.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){Md(i,h===void 0?new Mm(o,e,t):new ym(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new Sm(o),Md(i,c)),i=c}}}function yd(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}function S1(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}function b1(e){bt._getMatrix(Wh,bt.workingColorSpace,e);let t=`mat3( ${Wh.elements.map(i=>i.toFixed(4))} )`;switch(bt.getTransfer(e)){case nn:return[t,"LinearTransferOETF"];case Pt:return[t,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Sd(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+S1(e.getShaderSource(t),s)}else return a}function T1(e,t){let i=b1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function E1(e,t){let i=Em[t];return i===void 0?(lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function w1(){bt.getLuminanceCoefficients(kn);let e=kn.x.toFixed(4),t=kn.y.toFixed(4),i=kn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bn).join(`
`)}function R1(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function C1(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Bn(e){return e!==""}function bd(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Td(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ah(e){return e.replace(wm,P1)}function P1(e,t){let i=vt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(i)}function Ed(e){return e.replace(Am,L1)}function L1(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function wd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function N1(e){return Rm[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function I1(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Cm[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function D1(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Pm[e.combine]||"ENVMAP_BLENDING_NONE"}function U1(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=N1(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=I1(i),d=D1(i),f=A1(i),m=R1(n),u=a.createProgram(),_,v,g=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(Bn).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(Bn).join(`
`),v.length>0&&(v+=`
`)):(_=[wd(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bn).join(`
`),v=[wd(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Di?"#define TONE_MAPPING":"",i.toneMapping!==Di?vt.tonemapping_pars_fragment:"",i.toneMapping!==Di?E1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,T1("linearToOutputTexel",i.outputColorSpace),w1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Bn).join(`
`)),s=Ah(s),s=bd(s,i),s=Td(s,i),o=Ah(o),o=bd(o,i),o=Td(o,i),s=Ed(s),o=Ed(o),i.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",i.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=g+_+s,b=g+v+o,x=yd(a,a.VERTEX_SHADER,y),T=yd(a,a.FRAGMENT_SHADER,b);a.attachShader(u,x),a.attachShader(u,T),i.index0AttributeName!==void 0?a.bindAttribLocation(u,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(u,0,"position"),a.linkProgram(u);function w(A){if(e.debug.checkShaderErrors){let C=a.getProgramInfoLog(u)||"",I=a.getShaderInfoLog(x)||"",D=a.getShaderInfoLog(T)||"",U=C.trim(),B=I.trim(),G=D.trim(),F=!0,ie=!0;if(a.getProgramParameter(u,a.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,u,x,T);else{let J=Sd(a,x,"vertex"),H=Sd(a,T,"fragment");ht("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(u,a.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+J+`
`+H)}else U!==""?lt("WebGLProgram: Program Info Log:",U):(B===""||G==="")&&(ie=!1);ie&&(A.diagnostics={runnable:F,programLog:U,vertexShader:{log:B,prefix:_},fragmentShader:{log:G,prefix:v}})}a.deleteShader(x),a.deleteShader(T),p=new Vn(a,u),M=C1(a,u)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(u,bm)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(u),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Tm++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=x,this.fragmentShader=T,this}function O1(e){return e===yr||e===tn||e===rn}function F1(e,t,i,r,a,n){let s=new Ol,o=new Nm,l=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function u(p,M,R,A,C,I){let D=A.fog,U=C.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,F=t.get(p.envMap||B,G),ie=f[p.type],J=r.precision;p.precision!==null&&(J=r.getMaxPrecision(p.precision),J!==p.precision&&lt("WebGLProgram.getParameters:",p.precision,"not supported, using",J,"instead."));let H=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,fe=H!==void 0?H.length:0,_e=0;U.morphAttributes.position!==void 0&&(_e=1),U.morphAttributes.normal!==void 0&&(_e=2),U.morphAttributes.color!==void 0&&(_e=3);let ee,ae,Ne,ke;if(ie){let Be=ki[ie];ee=Be.vertexShader,ae=Be.fragmentShader}else{ee=p.vertexShader,ae=p.fragmentShader;let Be=o.getVertexShaderStage(p),yt=o.getFragmentShaderStage(p);o.update(p,Be,yt),Ne=Be.id,ke=yt.id}let je=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),nt=C.isInstancedMesh===!0,tt=C.isBatchedMesh===!0,Ee=!!p.map,ze=!!p.matcap,he=!!F,Me=he&&F.isPMREMTexture===!0,me=!!p.aoMap,Ce=!!p.lightMap,qe=!!p.bumpMap&&p.wireframe===!1,Ye=!!p.normalMap,Je=!!p.displacementMap,xe=!!p.emissiveMap,dt=!!p.metalnessMap,mt=!!p.roughnessMap,V=p.anisotropy>0,W=p.clearcoat>0,te=p.diffuseRoughness>0,Se=p.dispersion>0,Z=p.retroreflectivity>0,ce=p.iridescence>0,oe=p.sheen>0,le=p.transmission>0,rt=V&&!!p.anisotropyMap,P=W&&!!p.clearcoatMap,S=W&&!!p.clearcoatNormalMap,X=W&&!!p.clearcoatRoughnessMap,ue=te&&!!p.diffuseRoughnessMap,ne=ce&&!!p.iridescenceMap,Le=ce&&!!p.iridescenceThicknessMap,Pe=oe&&!!p.sheenColorMap,k=oe&&!!p.sheenRoughnessMap,$=!!p.specularMap,Ie=!!p.specularColorMap,Qe=!!p.specularIntensityMap,L=le&&!!p.transmissionMap,ye=le&&!!p.thicknessMap,pe=!!p.gradientMap,Re=!!p.alphaMap,Ve=p.alphaTest>0,Fe=!!p.alphaHash,de=!!p.extensions,at=Di;p.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(at=e.toneMapping);let Mt=Me?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,et={shaderID:ie,shaderType:p.type,shaderName:p.name,vertexShader:ee,fragmentShader:ae,defines:p.defines,customVertexShaderID:Ne,customFragmentShaderID:ke,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:J,batching:tt,batchingColor:tt&&C._colorsTexture!==null,instancing:nt,instancingColor:nt&&C.instanceColor!==null,instancingMorph:nt&&C.morphTexture!==null,outputColorSpace:je===null?e.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ee,matcap:ze,envMap:he,envMapMode:he&&F.mapping,envMapPMREM:Me,envMapMaxLod:Me?Mt.length-1:null,envMapSize:Me?Mt[0].width:null,aoMap:me,lightMap:Ce,bumpMap:qe,normalMap:Ye,displacementMap:Je,emissiveMap:xe,normalMapObjectSpace:Ye&&p.normalMapType===Xc,normalMapTangentSpace:Ye&&p.normalMapType===Xs,packedNormalMap:Ye&&p.normalMapType===Xs&&O1(p.normalMap.format),metalnessMap:dt,roughnessMap:mt,anisotropy:V,anisotropyMap:rt,clearcoat:W,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:te,diffuseRoughnessMap:ue,dispersion:Se,retroreflection:Z,iridescence:ce,iridescenceMap:ne,iridescenceThicknessMap:Le,sheen:oe,sheenColorMap:Pe,sheenRoughnessMap:k,specularMap:$,specularColorMap:Ie,specularIntensityMap:Qe,transmission:le,transmissionMap:L,thicknessMap:ye,gradientMap:pe,opaque:p.transparent===!1&&p.blending===pa&&p.alphaToCoverage===!1,alphaMap:Re,alphaTest:Ve,alphaHash:Fe,combine:p.combine,mapUv:Ee&&m(p.map.channel),aoMapUv:me&&m(p.aoMap.channel),lightMapUv:Ce&&m(p.lightMap.channel),bumpMapUv:qe&&m(p.bumpMap.channel),normalMapUv:Ye&&m(p.normalMap.channel),displacementMapUv:Je&&m(p.displacementMap.channel),emissiveMapUv:xe&&m(p.emissiveMap.channel),metalnessMapUv:dt&&m(p.metalnessMap.channel),roughnessMapUv:mt&&m(p.roughnessMap.channel),anisotropyMapUv:rt&&m(p.anisotropyMap.channel),clearcoatMapUv:P&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:k&&m(p.sheenRoughnessMap.channel),specularMapUv:$&&m(p.specularMap.channel),specularColorMapUv:Ie&&m(p.specularColorMap.channel),specularIntensityMapUv:Qe&&m(p.specularIntensityMap.channel),transmissionMapUv:L&&m(p.transmissionMap.channel),thicknessMapUv:ye&&m(p.thicknessMap.channel),alphaMapUv:Re&&m(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ye||V),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Ee||Re),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&Ye===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Te,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:_e,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Be=>Be.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:Ee&&p.map.isVideoTexture===!0&&bt.getTransfer(p.map.colorSpace)===Pt,decodeVideoTextureEmissive:xe&&p.emissiveMap.isVideoTexture===!0&&bt.getTransfer(p.emissiveMap.colorSpace)===Pt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Yt,flipSided:p.side===si,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:de&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&p.extensions.multiDraw===!0||tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function _(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let R in p.defines)M.push(R),M.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(v(M,p),g(M,p)),M.push(p.customProgramCacheKey),M.join()}function v(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function g(p,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.diffuseRoughness&&s.enable(25),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),p.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),p.push(s.mask)}function y(p){let M=f[p.type],R;if(M){let A=ki[M];R=Aa.clone(A.uniforms)}else R=p.uniforms;return R}function b(p,M){let R=c.get(M);return R!==void 0?++R.usedTimes:(R=new U1(e,M,p,a),h.push(R),c.set(M,R)),R}function x(p){if(--p.usedTimes===0){let M=h.indexOf(p);h[M]=h[h.length-1],h.pop(),c.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function w(){o.dispose()}return{getParameters:u,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:T,programs:h,dispose:w}}function B1(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function z1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Ad(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Rd(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,u,_,v,g){let y=e[t];return y===void 0?(y={id:f.id,object:f,geometry:m,material:u,materialVariant:s(f),groupOrder:_,renderOrder:f.renderOrder,z:v,group:g},e[t]=y):(y.id=f.id,y.object=f,y.geometry=m,y.material=u,y.materialVariant=s(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=v,y.group=g),t++,y}function l(f,m,u,_,v,g,y){y.reversedDepth===!0&&(v=-v);let b=o(f,m,u,_,v,g);u.transmission>0?r.push(b):u.transparent===!0?a.push(b):i.push(b)}function h(f,m,u,_,v,g){let y=o(f,m,u,_,v,g);u.transmission>0?r.unshift(y):u.transparent===!0?a.unshift(y):i.unshift(y)}function c(f,m){i.length>1&&i.sort(f||z1),r.length>1&&r.sort(m||Ad),a.length>1&&a.sort(m||Ad)}function d(){for(let f=t,m=e.length;f<m;f++){let u=e[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:d,sort:c}}function V1(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Rd,e.set(r,[s])):a>=n.length?(s=new Rd,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function k1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new O,color:new Xe};break;case"SpotLight":i={position:new O,direction:new O,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new O,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new O,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":i={color:new Xe,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=i,i}}}function q1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}function G1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function H1(e){let t=new k1,i=q1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new O,n=new Lt,s=new Lt;function o(h){let c=0,d=0,f=0,m=0,u=0,_=0,v=0,g=0,y=0,b=0,x=0,T=0,w=0,p=0,M=0,R=0;h.sort(G1);for(let C=0,I=h.length;C<I;C++){let D=h[C],U=D.color,B=D.intensity,G=D.distance,F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===yr?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=U.r*B,d+=U.g*B,f+=U.b*B;else if(D.isSunLight){let ie=t.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,H=i.get(D);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),r.sunShadow[u]=H,r.sunShadowMap[u]=F;let fe=J.getViewportCount();for(let _e=0;_e<fe;_e++)r.sunShadowMatrix[_+_e]=J.getMatrix(_e),r.sunShadowCascade[_+_e]=J._cascadeData[_e];_+=fe,u++}r.sun[m]=ie,m++}else if(D.isDirectionalLight){let ie=t.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,H=i.get(D);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,r.directionalShadow[v]=H,r.directionalShadowMap[v]=F,r.directionalShadowMatrix[v]=D.shadow.matrix,T++}r.directional[v]=ie,v++}else if(D.isSpotLight){let ie=t.get(D);ie.position.setFromMatrixPosition(D.matrixWorld),ie.color.copy(U).multiplyScalar(B),ie.distance=G,ie.coneCos=Math.cos(D.angle),ie.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ie.decay=D.decay,r.spot[y]=ie;let J=D.shadow;if(D.map&&(r.spotLightMap[M]=D.map,M++,J.updateMatrices(D),D.castShadow&&R++),r.spotLightMatrix[y]=J.matrix,D.castShadow){let H=i.get(D);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,r.spotShadow[y]=H,r.spotShadowMap[y]=F,p++}y++}else if(D.isRectAreaLight){let ie=t.get(D);ie.color.copy(U).multiplyScalar(B),ie.halfWidth.set(D.width*.5,0,0),ie.halfHeight.set(0,D.height*.5,0),r.rectArea[b]=ie,b++}else if(D.isPointLight){let ie=t.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),ie.distance=D.distance,ie.decay=D.decay,D.castShadow){let J=D.shadow,H=i.get(D);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,r.pointShadow[g]=H,r.pointShadowMap[g]=F,r.pointShadowMatrix[g]=D.shadow.matrix,w++}r.point[g]=ie,g++}else if(D.isHemisphereLight){let ie=t.get(D);ie.skyColor.copy(D.color).multiplyScalar(B),ie.groundColor.copy(D.groundColor).multiplyScalar(B),r.hemi[x]=ie,x++}}b>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=f;let A=r.hash;(A.sunLength!==m||A.directionalLength!==v||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==b||A.hemiLength!==x||A.numSunShadows!==u||A.numDirectionalShadows!==T||A.numPointShadows!==w||A.numSpotShadows!==p||A.numSpotMaps!==M)&&(r.sun.length=m,r.directional.length=v,r.spot.length=y,r.rectArea.length=b,r.point.length=g,r.hemi.length=x,r.sunShadow.length=u,r.sunShadowMap.length=u,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.directionalShadowMatrix.length=T,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=p,r.spotShadowMap.length=p,r.spotLightMatrix.length=p+M-R,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=R,A.sunLength=m,A.directionalLength=v,A.pointLength=g,A.spotLength=y,A.rectAreaLength=b,A.hemiLength=x,A.numSunShadows=u,A.numDirectionalShadows=T,A.numPointShadows=w,A.numSpotShadows=p,A.numSpotMaps=M,r.version=Dm++)}function l(h,c){let d=0,f=0,m=0,u=0,_=0,v=0,g=c.matrixWorldInverse;for(let y=0,b=h.length;y<b;y++){let x=h[y];if(x.isSunLight){let T=r.sun[d];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(g),d++}else if(x.isDirectionalLight){let T=r.directional[f];T.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(g),f++}else if(x.isSpotLight){let T=r.spot[u];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(g),u++}else if(x.isRectAreaLight){let T=r.rectArea[_];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(g),s.identity(),n.copy(x.matrixWorld),n.premultiply(g),s.extractRotation(n),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),_++}else if(x.isPointLight){let T=r.point[m];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(g),m++}else if(x.isHemisphereLight){let T=r.hemi[v];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:r}}function Cd(e){let t=new H1(e),i=[],r=[],a=[];function n(d){c.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o}}function W1(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Cd(e),t.set(a,[o])):n>=s.length?(o=new Cd(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}function X1(e,t,i){let r=new Ea,a=new ve,n=new ve,s=new Dt,o=new Vu,l=new ku,h={},c=i.maxTextureSize,d={[_r]:si,[si]:_r,[Yt]:Yt},f=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Um,fragmentShader:Om}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let u=new Vt;u.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ot(u,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let g=this.type;this.render=function(w,p,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===bc&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ua);let R=e.getRenderTarget(),A=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),I=e.state;I.setBlending(xr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=g!==this.type;D&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=w.length;U<B;U++){let G=w[U],F=G.shadow;if(F===void 0){lt("WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;a.copy(F.mapSize);let ie=F.getFrameExtents();a.multiply(ie),n.copy(F.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/ie.x),a.x=n.x*ie.x,F.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/ie.y),a.y=n.y*ie.y,F.mapSize.y=n.y));let J=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=J,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===da){if(G.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new ri(a.x,a.y,{format:yr,type:ti,minFilter:di,magFilter:di,generateMipmaps:!1}),F.map.texture.name=G.name+".shadowMap",F.map.depthTexture=new ea(a.x,a.y,xi),F.map.depthTexture.name=G.name+".shadowMapDepth",F.map.depthTexture.format=Ji,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=zt,F.map.depthTexture.magFilter=zt}else G.isPointLight?(F.map=new Do(a.x),F.map.depthTexture=new oh(a.x,Ui)):(F.map=new ri(a.x,a.y),F.map.depthTexture=new ea(a.x,a.y,Ui)),F.map.depthTexture.name=G.name+".shadowMap",F.map.depthTexture.format=Ji,this.type===ua?(F.map.depthTexture.compareFunction=J?wl:El,F.map.depthTexture.minFilter=di,F.map.depthTexture.magFilter=di):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=zt,F.map.depthTexture.magFilter=zt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==a.x||F.map.height!==a.y)&&F.map.setSize(a.x,a.y);let H=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();G.isPointLight!==!0&&F.updateMatrices(G,M);let fe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let _e=0;_e<H;_e++){let ee=F.getCamera(_e);if(G.isPointLight){let ae=F.camera,Ne=F.matrix,ke=G.distance||ae.far;ke!==ae.far&&(ae.far=ke,ae.updateProjectionMatrix()),Ia.setFromMatrixPosition(G.matrixWorld),ae.position.copy(Ia),Fo.copy(ae.position),Fo.add(Fm[_e]),ae.up.copy(Bm[_e]),ae.lookAt(Fo),ae.updateMatrixWorld(),Ne.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Xh.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Xh,ae.coordinateSystem,ae.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,_e),e.clear();else{_e===0&&(e.setRenderTarget(F.map),e.clear());let ae=F.getViewport(_e);s.set(n.x*ae.x,n.y*ae.y,n.x*ae.z,n.y*ae.w),I.viewport(s)}r=F.getFrustum(_e),x(p,M,ee,G,fe,this.type)}F.isPointLightShadow!==!0&&this.type===da&&y(F,M),F.needsUpdate=!1}g=this.type,v.needsUpdate=!1,e.setRenderTarget(R,A,C)};function y(w,p){let M=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new ri(a.x,a.y,{format:yr,type:ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(p,null,M,f,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(p,null,M,m,_,null)}function b(w,p,M,R){let A=null,C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)A=C;else if(A=M.isPointLight===!0?l:o,e.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let I=A.uuid,D=p.uuid,U=h[I];U===void 0&&(U={},h[I]=U);let B=U[D];B===void 0&&(B=A.clone(),U[D]=B,p.addEventListener("dispose",T)),A=B}if(A.visible=p.visible,A.wireframe=p.wireframe,R===da?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:d[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=e.properties.get(A);I.light=M}return A}function x(w,p,M,R,A,C){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===da)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let D=t.update(w),U=w.material;if(Array.isArray(U)){let B=D.groups;for(let G=0,F=B.length;G<F;G++){let ie=B[G],J=U[ie.materialIndex];if(J&&J.visible){let H=b(w,J,R,C);w.onBeforeShadow(e,w,p,M,D,H,ie),e.renderBufferDirect(M,null,D,H,w,ie),w.onAfterShadow(e,w,p,M,D,H,ie)}}}else if(U.visible){let B=b(w,U,R,C);w.onBeforeShadow(e,w,p,M,D,B,null),e.renderBufferDirect(M,null,D,B,w,null),w.onAfterShadow(e,w,p,M,D,B,null)}}let I=w.children;for(let D=0,U=I.length;D<U;D++)x(I[D],p,M,R,A,C)}function T(w){w.target.removeEventListener("dispose",T);for(let p in h){let M=h[p],R=w.target.uuid;R in M&&(M[R].dispose(),delete M[R])}}}function j1(e,t){function i(){let L=!1,ye=new Dt,pe=null,Re=new Dt(0,0,0,0);return{setMask:function(Ve){pe!==Ve&&!L&&(e.colorMask(Ve,Ve,Ve,Ve),pe=Ve)},setLocked:function(Ve){L=Ve},setClear:function(Ve,Fe,de,at,Mt){Mt===!0&&(Ve*=at,Fe*=at,de*=at),ye.set(Ve,Fe,de,at),Re.equals(ye)===!1&&(e.clearColor(Ve,Fe,de,at),Re.copy(ye))},reset:function(){L=!1,pe=null,Re.set(-1,0,0,0)}}}function r(){let L=!1,ye=!1,pe=null,Re=null,Ve=null;return{setReversed:function(Fe){if(ye!==Fe){let de=t.get("EXT_clip_control");Fe?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),ye=Fe;let at=Ve;Ve=null,this.setClear(at)}},getReversed:function(){return ye},setTest:function(Fe){Fe?Te(e.DEPTH_TEST):nt(e.DEPTH_TEST)},setMask:function(Fe){pe!==Fe&&!L&&(e.depthMask(Fe),pe=Fe)},setFunc:function(Fe){if(ye&&(Fe=iu[Fe]),Re!==Fe){switch(Fe){case Zn:e.depthFunc(e.NEVER);break;case $n:e.depthFunc(e.ALWAYS);break;case Qn:e.depthFunc(e.LESS);break;case fa:e.depthFunc(e.LEQUAL);break;case es:e.depthFunc(e.EQUAL);break;case ts:e.depthFunc(e.GEQUAL);break;case is:e.depthFunc(e.GREATER);break;case rs:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Re=Fe}},setLocked:function(Fe){L=Fe},setClear:function(Fe){Ve!==Fe&&(Ve=Fe,ye&&(Fe=1-Fe),e.clearDepth(Fe))},reset:function(){L=!1,pe=null,Re=null,Ve=null,ye=!1}}}function a(){let L=!1,ye=null,pe=null,Re=null,Ve=null,Fe=null,de=null,at=null,Mt=null;return{setTest:function(et){L||(et?Te(e.STENCIL_TEST):nt(e.STENCIL_TEST))},setMask:function(et){ye!==et&&!L&&(e.stencilMask(et),ye=et)},setFunc:function(et,Be,yt){(pe!==et||Re!==Be||Ve!==yt)&&(e.stencilFunc(et,Be,yt),pe=et,Re=Be,Ve=yt)},setOp:function(et,Be,yt){(Fe!==et||de!==Be||at!==yt)&&(e.stencilOp(et,Be,yt),Fe=et,de=Be,at=yt)},setLocked:function(et){L=et},setClear:function(et){Mt!==et&&(e.clearStencil(et),Mt=et)},reset:function(){L=!1,ye=null,pe=null,Re=null,Ve=null,Fe=null,de=null,at=null,Mt=null}}}let n=new i,s=new r,o=new a,l={},h=new WeakMap,c={},d={},f={},m=new WeakMap,u=[],_=null,v=!1,g=null,y=null,b=null,x=null,T=null,w=null,p=null,M=new Xe(0,0,0),R=0,A=!1,C=null,I=null,D=null,U=null,B=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,ie=0,J=e.getParameter(e.VERSION);J.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(J)[1]),F=ie>=1):J.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),F=ie>=2);let H=null,fe={},_e=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),ae=new Dt().fromArray(_e),Ne=new Dt().fromArray(ee);function ke(L,ye,pe,Re){let Ve=new Uint8Array(4),Fe=e.createTexture();e.bindTexture(L,Fe),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let de=0;de<pe;de++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(ye,0,e.RGBA,1,1,Re,0,e.RGBA,e.UNSIGNED_BYTE,Ve):e.texImage2D(ye+de,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ve);return Fe}let je={};je[e.TEXTURE_2D]=ke(e.TEXTURE_2D,e.TEXTURE_2D,1),je[e.TEXTURE_CUBE_MAP]=ke(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),je[e.TEXTURE_2D_ARRAY]=ke(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),je[e.TEXTURE_3D]=ke(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Te(e.DEPTH_TEST),s.setFunc(fa),Ye(!1),Je(el),Te(e.CULL_FACE),Ce(xr);function Te(L){c[L]!==!0&&(e.enable(L),c[L]=!0)}function nt(L){c[L]!==!1&&(e.disable(L),c[L]=!1)}function tt(L,ye){return L===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===ye&&f[e.READ_FRAMEBUFFER]===ye?!1:(e.bindFramebuffer(e.FRAMEBUFFER,ye),f[e.DRAW_FRAMEBUFFER]=ye,f[e.READ_FRAMEBUFFER]=ye,!0):f[L]===ye?!1:(e.bindFramebuffer(L,ye),f[L]=ye,!0)}function Ee(L){return L===e.FRAMEBUFFER&&(L=e.DRAW_FRAMEBUFFER),f[L]||null}function ze(L,ye){let pe=u,Re=!1;if(L){pe=m.get(ye),pe===void 0&&(pe=[],m.set(ye,pe));let Ve=L.textures;if(pe.length!==Ve.length||pe[0]!==e.COLOR_ATTACHMENT0){for(let Fe=0,de=Ve.length;Fe<de;Fe++)pe[Fe]=e.COLOR_ATTACHMENT0+Fe;pe.length=Ve.length,Re=!0}}else pe[0]!==e.BACK&&(pe[0]=e.BACK,Re=!0);Re&&e.drawBuffers(pe)}function he(L){return _!==L?(e.useProgram(L),_=L,!0):!1}let Me={[Or]:e.FUNC_ADD,[Ec]:e.FUNC_SUBTRACT,[wc]:e.FUNC_REVERSE_SUBTRACT};Me[Ac]=e.MIN,Me[Rc]=e.MAX;let me={[Cc]:e.ZERO,[Pc]:e.ONE,[Lc]:e.SRC_COLOR,[rl]:e.SRC_ALPHA,[Fc]:e.SRC_ALPHA_SATURATE,[Uc]:e.DST_COLOR,[Ic]:e.DST_ALPHA,[Nc]:e.ONE_MINUS_SRC_COLOR,[al]:e.ONE_MINUS_SRC_ALPHA,[Oc]:e.ONE_MINUS_DST_COLOR,[Dc]:e.ONE_MINUS_DST_ALPHA,[Bc]:e.CONSTANT_COLOR,[zc]:e.ONE_MINUS_CONSTANT_COLOR,[Vc]:e.CONSTANT_ALPHA,[kc]:e.ONE_MINUS_CONSTANT_ALPHA};function Ce(L,ye,pe,Re,Ve,Fe,de,at,Mt,et){if(L===xr){v===!0&&(nt(e.BLEND),v=!1);return}if(v===!1&&(Te(e.BLEND),v=!0),L!==Tc){if(L!==g||et!==A){if((y!==Or||T!==Or)&&(e.blendEquation(e.FUNC_ADD),y=Or,T=Or),et)switch(L){case pa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ji:e.blendFunc(e.ONE,e.ONE);break;case tl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case il:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ht("WebGLState: Invalid blending: ",L);break}else switch(L){case pa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ji:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case tl:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",L);break}b=null,x=null,w=null,p=null,M.set(0,0,0),R=0,g=L,A=et}return}Ve=Ve||ye,Fe=Fe||pe,de=de||Re,(ye!==y||Ve!==T)&&(e.blendEquationSeparate(Me[ye],Me[Ve]),y=ye,T=Ve),(pe!==b||Re!==x||Fe!==w||de!==p)&&(e.blendFuncSeparate(me[pe],me[Re],me[Fe],me[de]),b=pe,x=Re,w=Fe,p=de),(at.equals(M)===!1||Mt!==R)&&(e.blendColor(at.r,at.g,at.b,Mt),M.copy(at),R=Mt),g=L,A=!1}function qe(L,ye){L.side===Yt?nt(e.CULL_FACE):Te(e.CULL_FACE);let pe=L.side===si;ye&&(pe=!pe),Ye(pe),L.blending===pa&&L.transparent===!1?Ce(xr):Ce(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),n.setMask(L.colorWrite);let Re=L.stencilWrite;o.setTest(Re),Re&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),dt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Te(e.SAMPLE_ALPHA_TO_COVERAGE):nt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(L){C!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),C=L)}function Je(L){L!==yc?(Te(e.CULL_FACE),L!==I&&(L===el?e.cullFace(e.BACK):L===Sc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):nt(e.CULL_FACE),I=L}function xe(L){L!==D&&(F&&e.lineWidth(L),D=L)}function dt(L,ye,pe){L?(Te(e.POLYGON_OFFSET_FILL),(U!==ye||B!==pe)&&(U=ye,B=pe,s.getReversed()&&(ye=-ye,pe=-pe),e.polygonOffset(ye,pe))):nt(e.POLYGON_OFFSET_FILL)}function mt(L){L?Te(e.SCISSOR_TEST):nt(e.SCISSOR_TEST)}function V(L){L===void 0&&(L=e.TEXTURE0+G-1),H!==L&&(e.activeTexture(L),H=L)}function W(L,ye,pe){pe===void 0&&(H===null?pe=e.TEXTURE0+G-1:pe=H);let Re=fe[pe];Re===void 0&&(Re={type:void 0,texture:void 0},fe[pe]=Re),(Re.type!==L||Re.texture!==ye)&&(H!==pe&&(e.activeTexture(pe),H=pe),e.bindTexture(L,ye||je[L]),Re.type=L,Re.texture=ye)}function te(){let L=fe[H];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(L){ht("WebGLState:",L)}}function Z(){try{e.compressedTexImage3D(...arguments)}catch(L){ht("WebGLState:",L)}}function ce(){try{e.texSubImage2D(...arguments)}catch(L){ht("WebGLState:",L)}}function oe(){try{e.texSubImage3D(...arguments)}catch(L){ht("WebGLState:",L)}}function le(){try{e.compressedTexSubImage2D(...arguments)}catch(L){ht("WebGLState:",L)}}function rt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){ht("WebGLState:",L)}}function P(){try{e.texStorage2D(...arguments)}catch(L){ht("WebGLState:",L)}}function S(){try{e.texStorage3D(...arguments)}catch(L){ht("WebGLState:",L)}}function X(){try{e.texImage2D(...arguments)}catch(L){ht("WebGLState:",L)}}function ue(){try{e.texImage3D(...arguments)}catch(L){ht("WebGLState:",L)}}function ne(L){return d[L]!==void 0?d[L]:e.getParameter(L)}function Le(L,ye){d[L]!==ye&&(e.pixelStorei(L,ye),d[L]=ye)}function Pe(L){ae.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),ae.copy(L))}function k(L){Ne.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),Ne.copy(L))}function $(L,ye){let pe=h.get(ye);pe===void 0&&(pe=new WeakMap,h.set(ye,pe));let Re=pe.get(L);Re===void 0&&(Re=e.getUniformBlockIndex(ye,L.name),e.uniformBlockBinding(ye,Re,Re),pe.set(L,Re))}function Ie(L,ye,pe){let Re=h.get(ye).get(L);l[Re]!==pe&&(e.bindBufferBase(e.UNIFORM_BUFFER,Re,pe),l[Re]=pe)}function Qe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},H=null,fe={},f={},l={},m=new WeakMap,u=[],_=null,v=!1,g=null,y=null,b=null,x=null,T=null,w=null,p=null,M=new Xe(0,0,0),R=0,A=!1,C=null,I=null,D=null,U=null,B=null,ae.set(0,0,e.canvas.width,e.canvas.height),Ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:Te,disable:nt,bindFramebuffer:tt,getBoundFramebuffer:Ee,drawBuffers:ze,useProgram:he,setBlending:Ce,setMaterial:qe,setFlipSided:Ye,setCullFace:Je,setLineWidth:xe,setPolygonOffset:dt,setScissorTest:mt,activeTexture:V,bindTexture:W,unbindTexture:te,compressedTexImage2D:Se,compressedTexImage3D:Z,texImage2D:X,texImage3D:ue,pixelStorei:Le,getParameter:ne,updateUBOMapping:$,uniformBlockBinding:Ie,texStorage2D:P,texStorage3D:S,texSubImage2D:ce,texSubImage3D:oe,compressedTexSubImage2D:le,compressedTexSubImage3D:rt,scissor:Pe,viewport:k,reset:Qe}}function Y1(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ve,c=new WeakMap,d=new Set,f,m=new WeakMap,u=new Set,_=new FinalizationRegistry(P=>u.delete(P)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return v?new OffscreenCanvas(P,S):Xn("canvas")}function y(P,S,X){let ue=1,ne=rt(P);if((ne.width>X||ne.height>X)&&(ue=X/Math.max(ne.width,ne.height)),ue<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Le=Math.floor(ue*ne.width),Pe=Math.floor(ue*ne.height);f===void 0&&(f=g(Le,Pe));let k=S?g(Le,Pe):f;return k.width=Le,k.height=Pe,k.getContext("2d").drawImage(P,0,0,Le,Pe),lt("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Le+"x"+Pe+")."),k}else return"data"in P&&lt("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function b(P){return P.type===xi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function x(P){e.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(P,S,X,ue,ne,Le=!1){if(P!==null){if(e[P]!==void 0)return e[P];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pe;ue&&(Pe=t.get("EXT_texture_norm16"),Pe||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=S;if(S===e.RED&&(X===e.FLOAT&&(k=e.R32F),X===e.HALF_FLOAT&&(k=e.R16F),X===e.UNSIGNED_BYTE&&(k=e.R8),X===e.UNSIGNED_SHORT&&Pe&&(k=Pe.R16_EXT),X===e.SHORT&&Pe&&(k=Pe.R16_SNORM_EXT)),S===e.RED_INTEGER&&(X===e.UNSIGNED_BYTE&&(k=e.R8UI),X===e.UNSIGNED_SHORT&&(k=e.R16UI),X===e.UNSIGNED_INT&&(k=e.R32UI),X===e.BYTE&&(k=e.R8I),X===e.SHORT&&(k=e.R16I),X===e.INT&&(k=e.R32I)),S===e.RG&&(X===e.FLOAT&&(k=e.RG32F),X===e.HALF_FLOAT&&(k=e.RG16F),X===e.UNSIGNED_BYTE&&(k=e.RG8),X===e.UNSIGNED_SHORT&&Pe&&(k=Pe.RG16_EXT),X===e.SHORT&&Pe&&(k=Pe.RG16_SNORM_EXT)),S===e.RG_INTEGER&&(X===e.UNSIGNED_BYTE&&(k=e.RG8UI),X===e.UNSIGNED_SHORT&&(k=e.RG16UI),X===e.UNSIGNED_INT&&(k=e.RG32UI),X===e.BYTE&&(k=e.RG8I),X===e.SHORT&&(k=e.RG16I),X===e.INT&&(k=e.RG32I)),S===e.RGB_INTEGER&&(X===e.UNSIGNED_BYTE&&(k=e.RGB8UI),X===e.UNSIGNED_SHORT&&(k=e.RGB16UI),X===e.UNSIGNED_INT&&(k=e.RGB32UI),X===e.BYTE&&(k=e.RGB8I),X===e.SHORT&&(k=e.RGB16I),X===e.INT&&(k=e.RGB32I)),S===e.RGBA_INTEGER&&(X===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),X===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),X===e.UNSIGNED_INT&&(k=e.RGBA32UI),X===e.BYTE&&(k=e.RGBA8I),X===e.SHORT&&(k=e.RGBA16I),X===e.INT&&(k=e.RGBA32I)),S===e.RGB&&(X===e.UNSIGNED_SHORT&&Pe&&(k=Pe.RGB16_EXT),X===e.SHORT&&Pe&&(k=Pe.RGB16_SNORM_EXT),X===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),X===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),S===e.RGBA){let $=Le?nn:bt.getTransfer(ne);X===e.FLOAT&&(k=e.RGBA32F),X===e.HALF_FLOAT&&(k=e.RGBA16F),X===e.UNSIGNED_BYTE&&(k=$===Pt?e.SRGB8_ALPHA8:e.RGBA8),X===e.UNSIGNED_SHORT&&Pe&&(k=Pe.RGBA16_EXT),X===e.SHORT&&Pe&&(k=Pe.RGBA16_SNORM_EXT),X===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),X===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function p(P,S){let X;return P?S===null||S===Ui||S===Br?X=e.DEPTH24_STENCIL8:S===xi?X=e.DEPTH32F_STENCIL8:S===ma&&(X=e.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ui||S===Br?X=e.DEPTH_COMPONENT24:S===xi?X=e.DEPTH_COMPONENT32F:S===ma&&(X=e.DEPTH_COMPONENT16),X}function M(P,S){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==zt&&P.minFilter!==di?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function R(P){let S=new WeakRef(P);r.get(P).__ref=S,u.add(S),_.register(P,S,S)}function A(P){let S=r.get(P).__ref;S!==void 0&&(u.delete(S),_.unregister(S))}function C(P){D(P.target)}function I(P){U(P.target)}function D(P){P.removeEventListener("dispose",C),A(P),G(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&d.delete(P)}function U(P){P.removeEventListener("dispose",I),A(P),ie(P)}function B(){for(let P of u){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):D(S))}u.clear(),d.clear()}function G(P){let S=r.get(P);if(S.__webglInit===void 0)return;let X=P.source,ue=m.get(X);if(ue){let ne=ue[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&F(P),Object.keys(ue).length===0&&m.delete(X)}r.remove(P)}function F(P){let S=r.get(P);e.deleteTexture(S.__webglTexture);let X=P.source,ue=m.get(X);delete ue[S.__cacheKey],s.memory.textures--}function ie(P){let S=r.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let X=P.depthTexture;if(X&&X.renderTarget===P&&D(X),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let Le=0;Le<S.__webglFramebuffer[ne].length;Le++)e.deleteFramebuffer(S.__webglFramebuffer[ne][Le]);else e.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)e.deleteFramebuffer(S.__webglFramebuffer[ne]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&e.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ue=P.textures;for(let ne=0,Le=ue.length;ne<Le;ne++){let Pe=r.get(ue[ne]);Pe.__webglTexture&&(e.deleteTexture(Pe.__webglTexture),s.memory.textures--),r.remove(ue[ne])}r.remove(P)}let J=0;function H(){J=0}function fe(){return J}function _e(P){J=P}function ee(){let P=J;return P>=a.maxTextures&&lt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+a.maxTextures),J+=1,P}function ae(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Ne(P,S){let X=r.get(P);if(P.isVideoTexture&&oe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let ue=P.image;if(ue===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(X,P,S);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+S)}function ke(P,S){let X=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){Ce(X,P,S);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+S)}function je(P,S){let X=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){Ce(X,P,S);return}i.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+S)}function Te(P,S){let X=r.get(P);if(P.version>0&&X.__version!==P.version){qe(X,P,S);return}i.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+S)}let nt={[as]:e.REPEAT,[Yi]:e.CLAMP_TO_EDGE,[ns]:e.MIRRORED_REPEAT},tt={[zt]:e.NEAREST,[ss]:e.NEAREST_MIPMAP_NEAREST,[fl]:e.NEAREST_MIPMAP_LINEAR,[di]:e.LINEAR,[Hc]:e.LINEAR_MIPMAP_NEAREST,[Fr]:e.LINEAR_MIPMAP_LINEAR},Ee={[Yc]:e.NEVER,[Al]:e.ALWAYS,[Jc]:e.LESS,[El]:e.LEQUAL,[Kc]:e.EQUAL,[wl]:e.GEQUAL,[Zc]:e.GREATER,[$c]:e.NOTEQUAL};function ze(P,S){let X=S.magFilter,ue=S.minFilter;if(S.type===xi&&S.format!==Ji&&S.format!==Ki&&t.has("OES_texture_float_linear")===!1&&((X!==zt||ue!==zt&&ue!==ss)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=zt,ue=ue!==zt&&ue!==di&&S.mipmaps.length>0?ss:zt),e.texParameteri(P,e.TEXTURE_WRAP_S,nt[S.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,nt[S.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,nt[S.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,tt[X]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,tt[ue]),S.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,Ee[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===zt||S.minFilter!==fl&&S.minFilter!==Fr||S.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||r.get(S).__currentAnisotropy){let ne=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),r.get(S).__currentAnisotropy=S.anisotropy}}}function he(P,S){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",C),R(S));let ue=S.source,ne=m.get(ue);ne===void 0&&(ne={},m.set(ue,ne));let Le=ae(S);if(Le!==P.__cacheKey){ne[Le]===void 0&&(ne[Le]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,X=!0),ne[Le].usedTimes++;let Pe=ne[P.__cacheKey];Pe!==void 0&&(ne[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&F(S)),P.__cacheKey=Le,P.__webglTexture=ne[Le].texture}return X}function Me(P,S,X){return Math.floor(Math.floor(P/X)/S)}function me(P,S,X,ue){let ne=P.updateRanges;if(ne.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,X,ue,S.data);else{ne.sort((Ie,Qe)=>Ie.start-Qe.start);let Le=0;for(let Ie=1;Ie<ne.length;Ie++){let Qe=ne[Le],L=ne[Ie],ye=Qe.start+Qe.count,pe=Me(L.start,S.width,4),Re=Me(Qe.start,S.width,4);L.start<=ye+1&&pe===Re&&Me(L.start+L.count-1,S.width,4)===pe?Qe.count=Math.max(Qe.count,L.start+L.count-Qe.start):(++Le,ne[Le]=L)}ne.length=Le+1;let Pe=i.getParameter(e.UNPACK_ROW_LENGTH),k=i.getParameter(e.UNPACK_SKIP_PIXELS),$=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let Ie=0,Qe=ne.length;Ie<Qe;Ie++){let L=ne[Ie],ye=Math.floor(L.start/4),pe=Math.ceil(L.count/4),Re=ye%S.width,Ve=Math.floor(ye/S.width),Fe=pe;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(e.UNPACK_SKIP_ROWS,Ve),i.texSubImage2D(e.TEXTURE_2D,0,Re,Ve,Fe,1,X,ue,S.data)}P.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Pe),i.pixelStorei(e.UNPACK_SKIP_PIXELS,k),i.pixelStorei(e.UNPACK_SKIP_ROWS,$)}}function Ce(P,S,X){let ue=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=e.TEXTURE_3D);let ne=he(P,S),Le=S.source;i.bindTexture(ue,P.__webglTexture,e.TEXTURE0+X);let Pe=r.get(Le);if(Le.version!==Pe.__version||ne===!0){if(i.activeTexture(e.TEXTURE0+X),!(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)){let de=bt.getPrimaries(bt.workingColorSpace),at=S.colorSpace===Zi?null:bt.getPrimaries(S.colorSpace),Mt=S.colorSpace===Zi||de===at?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt)}i.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let k=y(S.image,!1,a.maxTextureSize);k=le(S,k);let $=n.convert(S.format,S.colorSpace),Ie=n.convert(S.type),Qe=w(S.internalFormat,$,Ie,S.normalized,S.colorSpace,S.isVideoTexture);ze(ue,S);let L,ye=S.mipmaps,pe=S.isVideoTexture!==!0,Re=Pe.__version===void 0||ne===!0,Ve=Le.dataReady,Fe=M(S,k);if(S.isDepthTexture)Qe=p(S.format===Ki,S.type),Re&&(pe?i.texStorage2D(e.TEXTURE_2D,1,Qe,k.width,k.height):i.texImage2D(e.TEXTURE_2D,0,Qe,k.width,k.height,0,$,Ie,null));else if(S.isDataTexture)if(ye.length>0){pe&&Re&&i.texStorage2D(e.TEXTURE_2D,Fe,Qe,ye[0].width,ye[0].height);for(let de=0,at=ye.length;de<at;de++)L=ye[de],pe?Ve&&i.texSubImage2D(e.TEXTURE_2D,de,0,0,L.width,L.height,$,Ie,L.data):i.texImage2D(e.TEXTURE_2D,de,Qe,L.width,L.height,0,$,Ie,L.data);S.generateMipmaps=!1}else pe?(Re&&i.texStorage2D(e.TEXTURE_2D,Fe,Qe,k.width,k.height),Ve&&me(S,k,$,Ie)):i.texImage2D(e.TEXTURE_2D,0,Qe,k.width,k.height,0,$,Ie,k.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){pe&&Re&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,Qe,ye[0].width,ye[0].height,k.depth);for(let de=0,at=ye.length;de<at;de++)if(L=ye[de],S.format!==Oi)if($!==null)if(pe){if(Ve)if(S.layerUpdates.size>0){let Mt=Mc(L.width,L.height,S.format,S.type);for(let et of S.layerUpdates){let Be=L.data.subarray(et*Mt/L.data.BYTES_PER_ELEMENT,(et+1)*Mt/L.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,et,L.width,L.height,1,$,Be)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,L.width,L.height,k.depth,$,L.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,Qe,L.width,L.height,k.depth,0,L.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ve&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,L.width,L.height,k.depth,$,Ie,L.data):i.texImage3D(e.TEXTURE_2D_ARRAY,de,Qe,L.width,L.height,k.depth,0,$,Ie,L.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{pe&&Re&&i.texStorage2D(e.TEXTURE_2D,Fe,Qe,ye[0].width,ye[0].height);for(let de=0,at=ye.length;de<at;de++)L=ye[de],S.format!==Oi?$!==null?pe?Ve&&i.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,L.width,L.height,$,L.data):i.compressedTexImage2D(e.TEXTURE_2D,de,Qe,L.width,L.height,0,L.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ve&&i.texSubImage2D(e.TEXTURE_2D,de,0,0,L.width,L.height,$,Ie,L.data):i.texImage2D(e.TEXTURE_2D,de,Qe,L.width,L.height,0,$,Ie,L.data)}else if(S.isDataArrayTexture)if(pe){if(Re&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,Qe,k.width,k.height,k.depth),Ve)if(S.layerUpdates.size>0){let de=Mc(k.width,k.height,S.format,S.type);for(let at of S.layerUpdates){let Mt=k.data.subarray(at*de/k.data.BYTES_PER_ELEMENT,(at+1)*de/k.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,at,k.width,k.height,1,$,Ie,Mt)}S.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,$,Ie,k.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Qe,k.width,k.height,k.depth,0,$,Ie,k.data);else if(S.isData3DTexture)pe?(Re&&i.texStorage3D(e.TEXTURE_3D,Fe,Qe,k.width,k.height,k.depth),Ve&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,$,Ie,k.data)):i.texImage3D(e.TEXTURE_3D,0,Qe,k.width,k.height,k.depth,0,$,Ie,k.data);else if(S.isFramebufferTexture){if(Re)if(pe)i.texStorage2D(e.TEXTURE_2D,Fe,Qe,k.width,k.height);else{let de=k.width,at=k.height;for(let Mt=0;Mt<Fe;Mt++)i.texImage2D(e.TEXTURE_2D,Mt,Qe,de,at,0,$,Ie,null),de>>=1,at>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let de=e.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==de){de.appendChild(k),d.add(S),de.onpaint=Be=>{let yt=Be.changedElements;for(let Ct of d)yt.includes(Ct.image)&&(Ct.needsUpdate=!0)},de.requestPaint();return}let at;try{at=de.getElementImageDefaultSize(k)}catch(Be){if(Be.name!=="InvalidStateError")throw Be;de.requestPaint();return}let Mt=Math.ceil(at.width),et=Math.ceil(at.height);if(Mt===0||et===0)return;(Re||P.__width!==Mt||P.__height!==et)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Mt,et,0,e.RGBA,e.UNSIGNED_BYTE,null),P.__width=Mt,P.__height=et),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,k,{width:Mt,height:et}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ye.length>0){if(pe&&Re){let de=rt(ye[0]);i.texStorage2D(e.TEXTURE_2D,Fe,Qe,de.width,de.height)}for(let de=0,at=ye.length;de<at;de++)L=ye[de],pe?Ve&&i.texSubImage2D(e.TEXTURE_2D,de,0,0,$,Ie,L):i.texImage2D(e.TEXTURE_2D,de,Qe,$,Ie,L);S.generateMipmaps=!1}else if(pe){if(Re){let de=rt(k);i.texStorage2D(e.TEXTURE_2D,Fe,Qe,de.width,de.height)}Ve&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,$,Ie,k)}else i.texImage2D(e.TEXTURE_2D,0,Qe,$,Ie,k);b(S)&&S.mipmapsAutoUpdate===!0&&x(ue),Pe.__version=Le.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function qe(P,S,X){if(S.image.length!==6)return;let ue=he(P,S),ne=S.source;i.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+X);let Le=r.get(ne);if(ne.version!==Le.__version||ue===!0){i.activeTexture(e.TEXTURE0+X);let Pe=bt.getPrimaries(bt.workingColorSpace),k=S.colorSpace===Zi?null:bt.getPrimaries(S.colorSpace),$=S.colorSpace===Zi||Pe===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,Qe=S.image[0]&&S.image[0].isDataTexture,L=[];for(let Be=0;Be<6;Be++)!Ie&&!Qe?L[Be]=y(S.image[Be],!0,a.maxCubemapSize):L[Be]=Qe?S.image[Be].image:S.image[Be],L[Be]=le(S,L[Be]);let ye=L[0],pe=n.convert(S.format,S.colorSpace),Re=n.convert(S.type),Ve=w(S.internalFormat,pe,Re,S.normalized,S.colorSpace),Fe=S.isVideoTexture!==!0,de=Le.__version===void 0||ue===!0,at=ne.dataReady,Mt=M(S,ye);ze(e.TEXTURE_CUBE_MAP,S);let et;if(S.isDepthTexture){if(Ve=p(S.format===Ki,S.type),de)if(Fe)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ve,ye.width,ye.height);else for(let Be=0;Be<6;Be++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ve,ye.width,ye.height,0,pe,Re,null)}else if(Ie){Fe&&de&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Mt,Ve,ye.width,ye.height);for(let Be=0;Be<6;Be++){et=L[Be].mipmaps;for(let yt=0;yt<et.length;yt++){let Ct=et[yt];S.format!==Oi?pe!==null?Fe?at&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,0,0,Ct.width,Ct.height,pe,Ct.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,Ve,Ct.width,Ct.height,0,Ct.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?at&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,0,0,Ct.width,Ct.height,pe,Re,Ct.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,Ve,Ct.width,Ct.height,0,pe,Re,Ct.data)}}}else{if(et=S.mipmaps,Fe&&de){et.length>0&&Mt++;let Be=rt(L[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Mt,Ve,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Qe){Fe?at&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,L[Be].width,L[Be].height,pe,Re,L[Be].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ve,L[Be].width,L[Be].height,0,pe,Re,L[Be].data);for(let yt=0;yt<et.length;yt++){let Ct=et[yt].image[Be].image;Fe?at&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,0,0,Ct.width,Ct.height,pe,Re,Ct.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,Ve,Ct.width,Ct.height,0,pe,Re,Ct.data)}}else{Fe?at&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,pe,Re,L[Be]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ve,pe,Re,L[Be]);for(let yt=0;yt<et.length;yt++){let Ct=et[yt];Fe?at&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,0,0,pe,Re,Ct.image[Be]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,Ve,pe,Re,Ct.image[Be])}}}b(S)&&S.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),Le.__version=ne.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ye(P,S,X,ue,ne,Le){let Pe=n.convert(X.format,X.colorSpace),k=n.convert(X.type),$=w(X.internalFormat,Pe,k,X.normalized,X.colorSpace),Ie=r.get(S),Qe=r.get(X);if(Qe.__renderTarget=S,!Ie.__hasExternalTextures){let L=Math.max(1,S.width>>Le),ye=Math.max(1,S.height>>Le);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?i.texImage3D(ne,Le,$,L,ye,S.depth,0,Pe,k,null):i.texImage2D(ne,Le,$,L,ye,0,Pe,k,null)}i.bindFramebuffer(e.FRAMEBUFFER,P),ce(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,ne,Qe.__webglTexture,0,Z(S)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ue,ne,Qe.__webglTexture,Le),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Je(P,S,X){if(e.bindRenderbuffer(e.RENDERBUFFER,P),S.depthBuffer){let ue=S.depthTexture,ne=ue&&ue.isDepthTexture?ue.type:null,Le=p(S.stencilBuffer,ne),Pe=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ce(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Z(S),Le,S.width,S.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,Z(S),Le,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,Le,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Pe,e.RENDERBUFFER,P)}else{let ue=S.textures;for(let ne=0;ne<ue.length;ne++){let Le=ue[ne],Pe=n.convert(Le.format,Le.colorSpace),k=n.convert(Le.type),$=w(Le.internalFormat,Pe,k,Le.normalized,Le.colorSpace);ce(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Z(S),$,S.width,S.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,Z(S),$,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,$,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(P,S,X){let ue=S.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=r.get(S.depthTexture);ne.__renderTarget=S;let Le=ue?S.depthTexture.image[0]:S.depthTexture.image;(!ne.__webglTexture||Le.width!==S.width||Le.height!==S.height)&&(Le.width=S.width,Le.height=S.height,S.depthTexture.needsUpdate=!0),ue?Te(S.depthTexture,0):Ne(S.depthTexture,0);let Pe=ne.__webglTexture,k=Z(S),$=ue?e.TEXTURE_CUBE_MAP_POSITIVE_X+X:e.TEXTURE_2D,Ie=S.depthTexture.format===Ki?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ji)ce(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ie,$,Pe,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,Ie,$,Pe,0);else if(S.depthTexture.format===Ki)ce(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ie,$,Pe,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,Ie,$,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(P){let S=r.get(P),X=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ue=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",ne)};ue.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=ue}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let ue=0;ue<6;ue++)xe(S.__webglFramebuffer[ue],P,ue);else P.texture.mipmaps.length>0?xe(S.__webglFramebuffer[0],P,0):xe(S.__webglFramebuffer,P,0);else if(X){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=e.createRenderbuffer(),Je(S.__webglDepthbuffer[ue],P,!1);else{let ne=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Le=S.__webglDepthbuffer[ue];e.bindRenderbuffer(e.RENDERBUFFER,Le),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,Le)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Je(S.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,ne)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(P,S,X){let ue=r.get(P);S!==void 0&&Ye(ue.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),X!==void 0&&dt(P)}function V(P){let S=P.texture,X=r.get(P),ue=r.get(S);P.addEventListener("dispose",I),R(P);let ne=P.textures,Le=P.isWebGLCubeRenderTarget===!0,Pe=ne.length>1;if(Pe||(ue.__webglTexture===void 0&&(ue.__webglTexture=e.createTexture()),ue.__version=S.version,s.memory.textures++),Le){X.__webglFramebuffer=[];for(let k=0;k<6;k++)if(S.mipmaps.length>0){X.__webglFramebuffer[k]=[];for(let $=0;$<S.mipmaps.length;$++)X.__webglFramebuffer[k][$]=e.createFramebuffer()}else X.__webglFramebuffer[k]=e.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let k=0;k<S.mipmaps.length;k++)X.__webglFramebuffer[k]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(Pe)for(let k=0,$=ne.length;k<$;k++){let Ie=r.get(ne[k]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=e.createTexture(),s.memory.textures++)}if(P.samples>0&&ce(P)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let k=0;k<ne.length;k++){let $=ne[k];X.__webglColorRenderbuffer[k]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[k]);let Ie=n.convert($.format,$.colorSpace),Qe=n.convert($.type),L=w($.internalFormat,Ie,Qe,$.normalized,$.colorSpace,P.isXRRenderTarget===!0),ye=Z(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,ye,L,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,X.__webglColorRenderbuffer[k])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=e.createRenderbuffer(),Je(X.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Le){i.bindTexture(e.TEXTURE_CUBE_MAP,ue.__webglTexture),ze(e.TEXTURE_CUBE_MAP,S);for(let k=0;k<6;k++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)Ye(X.__webglFramebuffer[k][$],P,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,$);else Ye(X.__webglFramebuffer[k],P,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);b(S)?x(e.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}else if(Pe){for(let k=0,$=ne.length;k<$;k++){let Ie=ne[k],Qe=r.get(Ie),L=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(L=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(L,Qe.__webglTexture),ze(L,Ie),Ye(X.__webglFramebuffer,P,Ie,e.COLOR_ATTACHMENT0+k,L,0),b(Ie)&&x(L)}i.unbindTexture()}else{let k=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(k,ue.__webglTexture),ze(k,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)Ye(X.__webglFramebuffer[$],P,S,e.COLOR_ATTACHMENT0,k,$);else Ye(X.__webglFramebuffer,P,S,e.COLOR_ATTACHMENT0,k,0);b(S)?x(k):S.mipmaps.length>0&&e.texParameteri(k,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&dt(P)}function W(P){let S=P.textures;for(let X=0,ue=S.length;X<ue;X++){let ne=S[X];if(b(ne)&&ne.mipmapsAutoUpdate===!0){let Le=T(P),Pe=r.get(ne).__webglTexture;i.bindTexture(Le,Pe),x(Le),i.unbindTexture()}}}let te=[];function Se(P){if(P.samples>0){if(ce(P)===!1){let S=P.textures,X=P.width,ue=P.height,ne=e.COLOR_BUFFER_BIT,Le=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pe=r.get(P),k=S.length>1;if(k)for(let $=0;$<S.length;$++)i.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $=0;$<S.length;$++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),k){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Pe.__webglColorRenderbuffer[$]);let Ie=r.get(S[$]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ie,0)}e.blitFramebuffer(0,0,X,ue,0,0,X,ue,ne,e.NEAREST),l===!0&&(te.length=0,te.push(e.COLOR_ATTACHMENT0+$),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&te.push(Le),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,te))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),k)for(let $=0;$<S.length;$++){i.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,Pe.__webglColorRenderbuffer[$]);let Ie=r.get(S[$]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.TEXTURE_2D,Ie,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function Z(P){return Math.min(a.maxSamples,P.samples)}function ce(P){let S=r.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function oe(P){let S=s.render.frame;c.get(P)!==S&&(c.set(P,S),P.update())}function le(P,S){let X=P.colorSpace,ue=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==ga&&X!==Zi&&(bt.getTransfer(X)===Pt?(ue!==Oi||ne!==fi)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",X)),S}function rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=ee,this.resetTextureUnits=H,this.getTextureUnits=fe,this.setTextureUnits=_e,this.setTexture2D=Ne,this.setTexture2DArray=ke,this.setTexture3D=je,this.setTextureCube=Te,this.rebindTextures=mt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=ce,this.dispose=B}function J1(e,t){function i(r,a=Zi){let n,s=bt.getTransfer(a);if(r===fi)return e.UNSIGNED_BYTE;if(r===ls)return e.UNSIGNED_SHORT_4_4_4_4;if(r===hs)return e.UNSIGNED_SHORT_5_5_5_1;if(r===vl)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===_l)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===ml)return e.BYTE;if(r===gl)return e.SHORT;if(r===ma)return e.UNSIGNED_SHORT;if(r===os)return e.INT;if(r===Ui)return e.UNSIGNED_INT;if(r===xi)return e.FLOAT;if(r===ti)return e.HALF_FLOAT;if(r===xl)return e.ALPHA;if(r===Ml)return e.RGB;if(r===Oi)return e.RGBA;if(r===Ji)return e.DEPTH_COMPONENT;if(r===Ki)return e.DEPTH_STENCIL;if(r===cs)return e.RED;if(r===us)return e.RED_INTEGER;if(r===yr)return e.RG;if(r===ds)return e.RG_INTEGER;if(r===ps)return e.RGBA_INTEGER;if(r===Za||r===$a||r===Qa||r===en)if(s===Pt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Za)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===$a)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Qa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===en)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Za)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===$a)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Qa)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===en)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fs||r===ms||r===gs||r===vs)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===fs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ms)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gs)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===vs)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_s||r===xs||r===Ms||r===ys||r===Ss||r===tn||r===bs)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===_s||r===xs)return s===Pt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Ms)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===ys)return n.COMPRESSED_R11_EAC;if(r===Ss)return n.COMPRESSED_SIGNED_R11_EAC;if(r===tn)return n.COMPRESSED_RG11_EAC;if(r===bs)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Ts||r===Es||r===ws||r===As||r===Rs||r===Cs||r===Ps||r===Ls||r===Ns||r===Is||r===Ds||r===Us||r===Os||r===Fs)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Ts)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Es)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ws)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===As)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Rs)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Cs)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ps)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ls)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ns)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Is)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ds)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Us)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Os)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Fs)return s===Pt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Bs||r===zs||r===Vs)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Bs)return s===Pt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===zs)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vs)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ks||r===qs||r===rn||r===Gs)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===ks)return n.COMPRESSED_RED_RGTC1_EXT;if(r===qs)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gs)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Br?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}function K1(e,t){function i(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function r(v,g){g.color.getRGB(v.fogColor.value,gc(e)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function a(v,g,y,b,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?n(v,g):g.isMeshLambertMaterial?(n(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(n(v,g),d(v,g)):g.isMeshPhongMaterial?(n(v,g),c(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(n(v,g),f(v,g),g.isMeshPhysicalMaterial&&m(v,g,x)):g.isMeshMatcapMaterial?(n(v,g),u(v,g)):g.isMeshDepthMaterial?n(v,g):g.isMeshDistanceMaterial?(n(v,g),_(v,g)):g.isMeshNormalMaterial?n(v,g):g.isLineBasicMaterial?(s(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,y,b):g.isSpriteMaterial?h(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function n(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,i(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,i(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,i(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===si&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,i(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===si&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,i(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,i(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let y=t.get(g),b=y.envMap,x=y.envMapRotation;b&&(v.envMap.value=b,v.envMapRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(jh),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,v.aoMapTransform))}function s(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,i(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,y,b){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*y,v.scale.value=b*.5,g.map&&(v.map.value=g.map,i(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,i(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,i(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,i(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function d(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function f(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function m(v,g,y){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,i(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===si&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,v.specularIntensityMapTransform))}function u(v,g){g.matcap&&(v.matcap.value=g.matcap)}function _(v,g){let y=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Z1(e,t,i,r){let a={},n={};function s(y,b){let x=b.program;r.uniformBlockBinding(y,x,a[y.id])}function o(y,b){let x=a[y.id];x===void 0&&(u(y),x=l(y),a[y.id]=x,y.addEventListener("dispose",v));let T=b.program;r.updateUBOMapping(y,T);let w=t.render.frame;n[y.id]!==w&&(h(y),n[y.id]=w)}function l(y){let b=e.createBuffer(),x=y.__size,T=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,x,T),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function h(y){let b=a[y.id],x=y.uniforms,T=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let w=0,p=x.length;w<p;w++){let M=x[w];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)c(M[R],w,R,T);else c(M,w,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(y,b,x,T){if(f(y,b,x,T)===!0){let w=y.__offset,p=y.value;if(Array.isArray(p)){let M=0;for(let R=0;R<p.length;R++){let A=p[R],C=_(A,!0);d(A,y.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,y.__data)}}function d(y,b,x){typeof y=="number"||typeof y=="boolean"?b[x]=y:y.isMatrix3?(b[x]=y.elements[0],b[x+1]=y.elements[1],b[x+2]=y.elements[2],b[x+3]=0,b[x+4]=y.elements[3],b[x+5]=y.elements[4],b[x+6]=y.elements[5],b[x+7]=0,b[x+8]=y.elements[6],b[x+9]=y.elements[7],b[x+10]=y.elements[8],b[x+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-x),x):y.toArray(b,x)}function f(y,b,x,T){let w=y.value,p=b+"_"+x;if(Array.isArray(w)){T[p]===void 0&&(T[p]=[]);let M=T[p],R=!1;for(let A=0;A<w.length;A++)m(w[A],M,A)===!0&&(R=!0);return R}return m(w,T,p)}function m(y,b,x){if(b[x]===void 0)return typeof y=="number"||typeof y=="boolean"?b[x]=y:ArrayBuffer.isView(y)?b[x]=y.slice():b[x]=y.clone(),!0;{let T=b[x];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return b[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function u(y){let b=y.uniforms,x=0,T=16;for(let p=0,M=b.length;p<M;p++){let R=Array.isArray(b[p])?b[p]:[b[p]];for(let A=0,C=R.length;A<C;A++){let I=R[A],D=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(b[p])||Array.isArray(I.value),B=x;for(let F=0,ie=D.length;F<ie;F++){let J=D[F],H=_(J,U),fe=x%T,_e=fe%H.boundary,ee=fe+_e;x+=_e,ee!==0&&T-ee<H.storage&&(x+=T-ee),F===0&&(B=x),x+=H.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((x-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let w=x%T;return w>0&&(x+=T-w),y.__size=x,y.__cache={},this}function _(y,b){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(y){let b=y.target;b.removeEventListener("dispose",v),e.deleteBuffer(a[b.id]),delete a[b.id],delete n[b.id]}function g(){for(let y in a)e.deleteBuffer(a[y]);a={},n={}}return{bind:s,update:o,dispose:g}}function $1(){return qi===null&&(qi=new th(Hm,16,16,yr,ti),qi.name="DFG_LUT",qi.minFilter=di,qi.magFilter=di,qi.wrapS=Yi,qi.wrapT=Yi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Pd,Ld,Nd,Id,Dd,Ud,Od,Fd,Bd,zd,Vd,kd,qd,Gd,Hd,Wd,Xd,jd,Yd,Jd,Kd,Zd,$d,Qd,ep,tp,ip,rp,ap,np,sp,op,lp,hp,cp,up,dp,pp,fp,mp,gp,vp,_p,xp,Mp,yp,Sp,bp,Tp,Ep,wp,Ap,Rp,Cp,Pp,Lp,Np,Ip,Dp,Up,Op,Fp,Bp,zp,Vp,kp,qp,Gp,Hp,Wp,Xp,jp,Yp,Jp,Kp,Zp,$p,Qp,ef,tf,rf,af,nf,sf,of,lf,hf,cf,uf,df,pf,ff,mf,gf,vf,_f,xf,Mf,yf,Sf,bf,Tf,Ef,wf,Af,Rf,Cf,Pf,Lf,Nf,If,Df,Uf,Of,Ff,Bf,zf,Vf,kf,qf,Gf,Hf,Wf,Xf,jf,Yf,Jf,Kf,Zf,$f,Qf,em,tm,im,rm,am,nm,sm,om,lm,hm,vt,Do,Rh,cm,Ch,um,dm,Oe,ki,zn,pm,Ph,Lh,fm,mm,Nh,Ih,gm,vm,_m,Uo,xm,Dh,Uh,Oh,Fh,Bh,zh,Vh,kh,qh,Gh,Hh,Mm,ym,Sm,Oo,Vn,bm,Tm,Wh,Em,kn,wm,Am,Rm,Cm,Pm,Lm,Nm,Im,Dm,Um,Om,Fm,Bm,Xh,Ia,Fo,zm,Vm,km,qm,Gm,jh,Hm,qi,Wm,bi=Qt(()=>{gd(),gd(),Pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ld=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Od=`#ifdef USE_AOMAP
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
#endif`,Fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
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
#endif`,zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gd=`#ifdef USE_IRIDESCENCE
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
#endif`,Hd=`#ifdef USE_BUMPMAP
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qd=`#define PI 3.141592653589793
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
} // validated`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yp=`#ifdef USE_ANISOTROPY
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Ap=`uniform sampler2D dfgLUT;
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
}`,Rp=`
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,af=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mf=`float getShadowMask() {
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
}`,gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vf=`#ifdef USE_SKINNING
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
#endif`,_f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xf=`#ifdef USE_SKINNING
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
#endif`,Mf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tf=`#ifdef USE_TRANSMISSION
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
#endif`,Ef=`#ifdef USE_TRANSMISSION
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
#endif`,wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lf=`uniform sampler2D t2D;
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,If=`uniform float backgroundBlurriness;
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`#include <common>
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
}`,Ff=`#if DEPTH_PACKING == 3200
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
}`,Bf=`#define DISTANCE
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
}`,zf=`#define DISTANCE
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`uniform float scale;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Wf=`uniform vec3 diffuse;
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
}`,Xf=`#define LAMBERT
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
}`,jf=`#define LAMBERT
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
}`,Yf=`#define MATCAP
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
}`,Jf=`#define MATCAP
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
}`,Kf=`#define NORMAL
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
}`,Zf=`#define NORMAL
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
}`,$f=`#define PHONG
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
}`,Qf=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,tm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,rm=`#define TOON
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
}`,am=`uniform float size;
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
}`,nm=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,lm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Pd,alphahash_pars_fragment:Ld,alphamap_fragment:Nd,alphamap_pars_fragment:Id,alphatest_fragment:Dd,alphatest_pars_fragment:Ud,aomap_fragment:Od,aomap_pars_fragment:Fd,batching_pars_vertex:Bd,batching_vertex:zd,begin_vertex:Vd,beginnormal_vertex:kd,bsdfs:qd,iridescence_fragment:Gd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:jd,clipping_planes_vertex:Yd,color_fragment:Jd,color_pars_fragment:Kd,color_pars_vertex:Zd,color_vertex:$d,common:Qd,defaultnormal_vertex:ep,displacementmap_pars_vertex:tp,displacementmap_vertex:ip,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:np,colorspace_pars_fragment:sp,envmap_fragment:op,envmap_common_pars_fragment:lp,envmap_pars_fragment:hp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:yp,envmap_vertex:up,fog_vertex:dp,fog_pars_vertex:pp,fog_fragment:fp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:vp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:xp,lights_pars_begin:Mp,lights_toon_fragment:Sp,lights_toon_pars_fragment:bp,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ep,lights_physical_fragment:wp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Rp,lights_fragment_maps:Cp,lights_fragment_end:Pp,lightprobes_pars_fragment:Lp,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Up,map_fragment:Op,map_pars_fragment:Fp,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:kp,morphinstance_vertex:qp,morphcolor_vertex:Gp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:jp,normal_fragment_maps:Yp,normal_pars_fragment:Jp,normal_pars_vertex:Kp,normal_vertex:Zp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:ef,clearcoat_pars_fragment:tf,iridescence_pars_fragment:rf,opaque_fragment:af,packing:nf,premultiplied_alpha_fragment:sf,project_vertex:of,dithering_fragment:lf,dithering_pars_fragment:hf,roughnessmap_fragment:cf,roughnessmap_pars_fragment:uf,shadowmap_pars_fragment:df,shadowmap_pars_vertex:pf,shadowmap_vertex:ff,shadowmask_pars_fragment:mf,skinbase_vertex:gf,skinning_pars_vertex:vf,skinning_vertex:_f,skinnormal_vertex:xf,specularmap_fragment:Mf,specularmap_pars_fragment:yf,tonemapping_fragment:Sf,tonemapping_pars_fragment:bf,transmission_fragment:Tf,transmission_pars_fragment:Ef,uv_pars_fragment:wf,uv_pars_vertex:Af,uv_vertex:Rf,worldpos_vertex:Cf,background_vert:Pf,background_frag:Lf,backgroundCube_vert:Nf,backgroundCube_frag:If,cube_vert:Df,cube_frag:Uf,depth_vert:Of,depth_frag:Ff,distance_vert:Bf,distance_frag:zf,equirect_vert:Vf,equirect_frag:kf,linedashed_vert:qf,linedashed_frag:Gf,meshbasic_vert:Hf,meshbasic_frag:Wf,meshlambert_vert:Xf,meshlambert_frag:jf,meshmatcap_vert:Yf,meshmatcap_frag:Jf,meshnormal_vert:Kf,meshnormal_frag:Zf,meshphong_vert:$f,meshphong_frag:Qf,meshphysical_vert:em,meshphysical_frag:tm,meshtoon_vert:im,meshtoon_frag:rm,points_vert:am,points_frag:nm,shadow_vert:sm,shadow_frag:om,sprite_vert:lm,sprite_frag:hm},Do=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new sh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Si(5,5,5),a=new Ft({name:"CubemapFromEquirect",uniforms:ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:xr});a.uniforms.tEquirect.value=t;let n=new Ot(r,a),s=t.minFilter;return t.minFilter===Fr&&(t.minFilter=di),new Ro(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Rh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ro(1,10,null),this._boxMesh=new Ot(new Si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ur||e.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}},cm=256,Ch=256,um=512,dm=class{constructor(e){this._cubeMapGenerator=new Rh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(Xo(6/a),16),cm),s=Math.min(2*n,Ch),o=2/s,l=2/n,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=Lo(n,!1,!1),i.texture.minFilter=di);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_g());let d=this._blurMaterial.uniforms;return d.envMap.value=c.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(c.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ur||e.mapping===Mr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xo(i),Ch),um);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Oe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ki={basic:{uniforms:ui([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:ui([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:ui([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:ui([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:ui([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:ui([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:ui([Oe.points,Oe.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:ui([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:ui([Oe.common,Oe.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:ui([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:ui([Oe.sprite,Oe.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:ui([Oe.common,Oe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:ui([Oe.lights,Oe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}},ki.physical={uniforms:ui([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},zn={r:0,b:0,g:0},pm=new Lt,Ph=new ut,Ph.set(-1,0,0,0,1,0,0,0,1),Lh=256,fm=3,mm=20,Nh=256,Ih=16,gm=3,vm=new O,_m=new Xe,Uo=class w0{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=vm}=n,l=this._renderer;this._setSize(s);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,u=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(_m));let v=new Ro(r,a,c);return v.position.copy(o),v.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=u,t.background=_,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Lh,Xo(t))}_fromTexture(t,i){t.mapping===ur||t.mapping===Mr?this._setSize(t.image.length===0?Lh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Lo(t,!1,!1),r=Math.log2(t)-fm;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Lo(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tg(),this._integrationMaterial=Eg());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/Ih);for(let s=0;s<=r;s++){let o=w0.lodToRoughness(s,r);if(s>r-gm)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Nh*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=wg());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}},xm={[sl]:"LINEAR_TONE_MAPPING",[ol]:"REINHARD_TONE_MAPPING",[ll]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[ul]:"AGX_TONE_MAPPING",[dl]:"NEUTRAL_TONE_MAPPING",[cl]:"CUSTOM_TONE_MAPPING"},Dh=new Mi,Uh=new ea(1,1),Oh=new oh(1),Fh=new Il,Bh=new ou,zh=new sh,Vh=[],kh=[],qh=new Float32Array(16),Gh=new Float32Array(9),Hh=new Float32Array(4),Mm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=e1(t.type)}},ym=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M1(t.type)}},Sm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Oo=/(\w+)(\])?(\[|\.)?/g,Vn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);y1(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}},bm=37297,Tm=0,Wh=new ut,Em={[sl]:"Linear",[ol]:"Reinhard",[ll]:"Cineon",[hl]:"ACESFilmic",[ul]:"AgX",[dl]:"Neutral",[cl]:"Custom"},kn=new O,wm=/^[ \t]*#include +<([\w\d./]+)>/gm,Am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,Rm={[ua]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"},Cm={[Mr]:"ENVMAP_MODE_REFRACTION"},Pm={[nl]:"ENVMAP_BLENDING_MULTIPLY",[qc]:"ENVMAP_BLENDING_MIX",[Gc]:"ENVMAP_BLENDING_ADD"},Lm=0,Nm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Im(e),t.set(e,i)),i}},Im=class{constructor(e){this.id=Lm++,this.code=e,this.usedTimes=0}},Dm=0,Um=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Om=`uniform sampler2D shadow_pass;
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
}`,Fm=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Bm=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Xh=new Lt,Ia=new O,Fo=new O,zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vm=`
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

}`,km=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new lh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ft({vertexShader:zm,fragmentShader:Vm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qm=class extends Sr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,d=null,f=null,m=null,u=typeof XRWebGLBinding<"u",_=new km,v={},g=t.getContextAttributes(),y=null,b=null,x=[],T=[],w=new ve,p=null,M=null,R=new _i;R.viewport=new Dt;let A=new _i;A.viewport=new Dt;let C=[R,A],I=new rd,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ae=x[ee];return ae===void 0&&(ae=new io,x[ee]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(ee){let ae=x[ee];return ae===void 0&&(ae=new io,x[ee]=ae),ae.getGripSpace()},this.getHand=function(ee){let ae=x[ee];return ae===void 0&&(ae=new io,x[ee]=ae),ae.getHandSpace()};function B(ee){let ae=T.indexOf(ee.inputSource);if(ae===-1)return;let Ne=x[ae];Ne!==void 0&&(Ne.update(ee.inputSource,ee.frame,l||n),Ne.dispatchEvent({type:ee.type,data:ee.inputSource}))}function G(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",F);for(let ee=0;ee<x.length;ee++){let ae=T[ee];ae!==null&&(T[ee]=null,x[ee].disconnect(ae))}D=null,U=null,_.reset();for(let ee in v)delete v[ee];if(e.setRenderTarget(y),f=null,d=null,c=null,r=null,b=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(p),e.setSize(w.width,w.height,!1),M!==null){let ee=M.camera;ee.fov=M.fov,ee.zoom=M.zoom,ee.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){a=ee,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){s=ee,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return c===null&&u&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",G),r.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await t.makeXRCompatible(),p=e.getPixelRatio(),e.getSize(w),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ne=null,ke=null;g.depth&&(ke=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?Ki:Ji,Ne=g.stencil?Br:Ui);let je={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(je),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ri(d.textureWidth,d.textureHeight,{format:Oi,type:fi,depthTexture:new ea(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ri(f.framebufferWidth,f.framebufferHeight,{format:Oi,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),_e.setContext(r),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(ee){for(let ae=0;ae<ee.removed.length;ae++){let Ne=ee.removed[ae],ke=T.indexOf(Ne);ke>=0&&(T[ke]=null,x[ke].disconnect(Ne))}for(let ae=0;ae<ee.added.length;ae++){let Ne=ee.added[ae],ke=T.indexOf(Ne);if(ke===-1){for(let Te=0;Te<x.length;Te++)if(Te>=T.length){T.push(Ne),ke=Te;break}else if(T[Te]===null){T[Te]=Ne,ke=Te;break}if(ke===-1)break}let je=x[ke];je&&je.connect(Ne)}}function ie(ee,ae){ae===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ae.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ae=ee.near,Ne=ee.far;_.texture!==null&&(_.depthNear>0&&(ae=_.depthNear),_.depthFar>0&&(Ne=_.depthFar)),I.near=A.near=R.near=ae,I.far=A.far=R.far=Ne,(D!==I.near||U!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=ee.layers.mask|6,R.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let ke=ee.parent,je=I.cameras;ie(I,ke);for(let Te=0;Te<je.length;Te++)ie(je[Te],ke);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),M===null&&ee.isPerspectiveCamera&&(M={camera:ee,fov:ee.fov,zoom:ee.zoom}),J(ee,I,ke)};function J(ee,ae,Ne){Ne===null?ee.matrix.copy(ae.matrixWorld):(ee.matrix.copy(Ne.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ae.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=sn*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(ee){o=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(I)},this.getCameraTexture=function(ee){return v[ee]};let H=null;function fe(ee,ae){if(h=ae.getViewerPose(l||n),m=ae,h!==null){let Ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ke=!1;Ne.length!==I.cameras.length&&(I.cameras.length=0,ke=!0);for(let Te=0;Te<Ne.length;Te++){let nt=Ne[Te],tt=null;if(f!==null)tt=f.getViewport(nt);else{let ze=c.getViewSubImage(d,nt);tt=ze.viewport,Te===0&&(e.setRenderTargetTextures(b,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(b))}let Ee=C[Te];Ee===void 0&&(Ee=new _i,Ee.layers.enable(Te),Ee.viewport=new Dt,C[Te]=Ee),Ee.matrix.fromArray(nt.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(nt.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(tt.x,tt.y,tt.width,tt.height),Te===0&&(I.matrix.copy(Ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ke===!0&&I.cameras.push(Ee)}let je=r.enabledFeatures;if(je&&je.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){c=i.getBinding();let Te=c.getDepthInformation(Ne[0]);Te&&Te.isValid&&Te.texture&&_.init(Te,r.renderState)}if(je&&je.includes("camera-access")&&u){e.state.unbindTexture(),c=i.getBinding();for(let Te=0;Te<Ne.length;Te++){let nt=Ne[Te].camera;if(nt){let tt=v[nt];tt||(tt=new lh,v[nt]=tt);let Ee=c.getCameraImage(nt);tt.sourceTexture=Ee}}}}for(let Ne=0;Ne<x.length;Ne++){let ke=T[Ne],je=x[Ne];ke!==null&&je!==void 0&&je.update(ke,ae,l||n)}H&&H(ee,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),m=null}let _e=new vd;_e.setAnimationLoop(fe),this.setAnimationLoop=function(ee){H=ee},this.dispose=function(){}}},Gm=new Lt,jh=new ut,jh.set(-1,0,0,0,1,0,0,0,1),Hm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null,Wm=class{constructor(e={}){let{canvas:t=N0(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=n;let u=f,_=new Set([ps,ds,us]),v=new Set([fi,Ui,ma,Br,ls,hs]),g=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,T=null,w=[],p=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,C=null,I=null,D=null,U=null;this._outputColorSpace=Xt;let B=0,G=0,F=null,ie=-1,J=null,H=new Dt,fe=new Dt,_e=null,ee=new Xe(0),ae=0,Ne=t.width,ke=t.height,je=1,Te=null,nt=null,tt=new Dt(0,0,Ne,ke),Ee=new Dt(0,0,Ne,ke),ze=!1,he=new Ea,Me=new Eu,me=!1,Ce=!1,qe=new Lt,Ye=new O,Je=new Dt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function mt(){return F===null?je:1}let V=i;function W(E,z){return t.getContext(E,z)}let te,Se,Z,ce,oe,le,rt,P,S,X,ue,ne,Le,Pe,k,$,Ie,Qe,L,ye,pe,Re,Ve;try{let E={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Mt,!1),t.addEventListener("webglcontextcreationerror",et,!1),V===null){let z="webgl2";if(V=W(z,E),V===null)throw W(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(E){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",et,!1),ht("WebGLRenderer: "+E.message),E}function Fe(){te=new Rg(V),te.init(),pe=new J1(V,te),Se=new Sg(V,te,e,pe),Z=new j1(V,te),Se.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),I=V.createFramebuffer(),D=V.createFramebuffer(),U=V.createFramebuffer(),ce=new Lg(V),oe=new B1,le=new Y1(V,te,Z,oe,Se,pe,ce),rt=new Ag(R),P=new vg(V),Re=new Mg(V,P),S=new Cg(V,P,ce,Re),X=new Ig(V,S,P,Re,ce),Qe=new Ng(V,Se,le),k=new bg(oe),ue=new F1(R,rt,te,Se,Re,k),ne=new K1(R,oe),Le=new V1,Pe=new W1(te),Ie=new xg(R,rt,Z,X,m,o),$=new X1(R,X,Se),Ve=new Z1(V,ce,Se,Z),L=new yg(V,te,ce),ye=new Pg(V,te,ce),ce.programs=ue.programs,R.capabilities=Se,R.extensions=te,R.properties=oe,R.renderLists=Le,R.shadowMap=$,R.state=Z,R.info=ce}u!==fi&&(M=new Dg(u,t.width,t.height,s,r,a));let de=new qm(R,V);this.xr=de,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let E=te.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=te.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return je},this.setPixelRatio=function(E){E===void 0||E===je||(je=E,this.setSize(Ne,ke,!1))},this.getSize=function(E){return E.set(Ne,ke)},this.setSize=function(E,z,K=!0){if(de.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=E,ke=z,t.width=Math.floor(E*je),t.height=Math.floor(z*je),K===!0&&(t.style.width=E+"px",t.style.height=z+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Ne*je,ke*je).floor()},this.setDrawingBufferSize=function(E,z,K){Ne=E,ke=z,je=K,t.width=Math.floor(E*K),t.height=Math.floor(z*K),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(u===fi){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(H)},this.getViewport=function(E){return E.copy(tt)},this.setViewport=function(E,z,K,Y){E.isVector4?tt.set(E.x,E.y,E.z,E.w):tt.set(E,z,K,Y),Z.viewport(H.copy(tt).multiplyScalar(mt()).round())},this.getScissor=function(E){return E.copy(Ee)},this.setScissor=function(E,z,K,Y){E.isVector4?Ee.set(E.x,E.y,E.z,E.w):Ee.set(E,z,K,Y),Z.scissor(fe.copy(Ee).multiplyScalar(mt()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(E){Z.setScissorTest(ze=E)},this.setOpaqueSort=function(E){Te=E},this.setTransparentSort=function(E){nt=E},this.getClearColor=function(E){return E.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,K=!0){let Y=0;if(E){let j=!1;if(F!==null){let Ae=F.texture.format;j=_.has(Ae)}if(j){let Ae=F.texture.type,De=v.has(Ae),Ue=Ie.getClearColor(),He=Ie.getClearAlpha(),ct=Ue.r,gt=Ue.g,wt=Ue.b;De?(g[0]=ct,g[1]=gt,g[2]=wt,g[3]=He,V.clearBufferuiv(V.COLOR,0,g)):(y[0]=ct,y[1]=gt,y[2]=wt,y[3]=He,V.clearBufferiv(V.COLOR,0,y))}else Y|=V.COLOR_BUFFER_BIT}z&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",et,!1),M!==null&&M.dispose(),Ie.dispose(),Le.dispose(),Pe.dispose(),le.dispose(),oe.dispose(),rt.dispose(),X.dispose(),S.dispose(),Re.dispose(),Ve.dispose(),ue.dispose(),de.dispose(),de.removeEventListener("sessionstart",N),de.removeEventListener("sessionend",Q),q.stop()};function at(E){E.preventDefault(),ac("WebGLRenderer: Context Lost."),A=!0}function Mt(){ac("WebGLRenderer: Context Restored."),A=!1;let E=ce.autoReset,z=$.enabled,K=$.autoUpdate,Y=$.needsUpdate,j=$.type;Fe(),ce.autoReset=E,$.enabled=z,$.autoUpdate=K,$.needsUpdate=Y,$.type=j}function et(E){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Be(E){let z=E.target;z.removeEventListener("dispose",Be),yt(z)}function yt(E){Ct(E),oe.remove(E)}function Ct(E){let z=oe.get(E).programs;z!==void 0&&(z.forEach(function(K){ue.releaseProgram(K)}),(E.isShaderMaterial||E.isNodeMaterial)&&ue.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,K,Y,j,Ae){z===null&&(z=xe);let De=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ue=Va(E,z,K,Y,j);Z.setMaterial(Y,De);let He=K.index,ct=1;if(Y.wireframe===!0){if(He=S.getWireframeAttribute(K),He===void 0)return;ct=2}let gt=K.drawRange,wt=K.attributes.position,Ze=gt.start*ct,Rt=(gt.start+gt.count)*ct;Ae!==null&&(Ze=Math.max(Ze,Ae.start*ct),Rt=Math.min(Rt,(Ae.start+Ae.count)*ct)),He!==null?(Ze=Math.max(Ze,0),Rt=Math.min(Rt,He.count)):wt!=null&&(Ze=Math.max(Ze,0),Rt=Math.min(Rt,wt.count));let Gt=Rt-Ze;if(Gt<0||Gt===1/0)return;Re.setup(j,Y,Ue,K,He);let Nt,Ut=L;if(He!==null&&(Nt=P.get(He),Ut=ye,Ut.setIndex(Nt)),j.isMesh)Y.wireframe===!0?(Z.setLineWidth(Y.wireframeLinewidth*mt()),Ut.setMode(V.LINES)):Ut.setMode(V.TRIANGLES);else if(j.isLine){let Ht=Y.linewidth;Ht===void 0&&(Ht=1),Z.setLineWidth(Ht*mt()),j.isLineSegments?Ut.setMode(V.LINES):j.isLineLoop?Ut.setMode(V.LINE_LOOP):Ut.setMode(V.LINE_STRIP)}else j.isPoints?Ut.setMode(V.POINTS):j.isSprite&&Ut.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Ut.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ht=j._multiDrawStarts,it=j._multiDrawCounts,pi=j._multiDrawCount,ra=He?P.get(He).bytesPerElement:1,aa=oe.get(Y).currentProgram.getUniforms();for(let hi=0;hi<pi;hi++)aa.setValue(V,"_gl_DrawID",hi),Ut.render(Ht[hi]/ra,it[hi])}else if(j.isInstancedMesh)Ut.renderInstances(Ze,Gt,j.count);else if(K.isInstancedBufferGeometry){let Ht=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,it=Math.min(K.instanceCount,Ht);Ut.renderInstances(Ze,Gt,it)}else Ut.render(Ze,Gt)};function Ba(E,z,K,Y){C!==null&&E.isNodeMaterial&&C.setObject(Y,E),me===!0&&k.setState(E,K,!1),E.transparent===!0&&E.side===Yt&&E.forceSinglePass===!1?(E.side=si,E.needsUpdate=!0,st(E,z,Y),E.side=_r,E.needsUpdate=!0,st(E,z,Y),E.side=Yt):st(E,z,Y)}this.compile=function(E,z,K=null){K===null&&(K=E),C!==null&&C.renderStart(E,z,K),T=Pe.get(K),T.init(z),p.push(T),K.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),E!==K&&E.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),Ce=this.localClippingEnabled,me=k.init(this.clippingPlanes,Ce),me===!0&&k.setGlobalState(this.clippingPlanes,z),C!==null&&$.render(T.state.shadowsArray,K,z);let Y=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ae=j.material;if(Ae)if(Array.isArray(Ae))for(let De=0;De<Ae.length;De++){let Ue=Ae[De];Ba(Ue,K,z,j),Y.add(Ue)}else Ba(Ae,K,z,j),Y.add(Ae)}),T=p.pop(),C!==null&&C.renderEnd(),Y},this.compileAsync=function(E,z,K=null){let Y=this.compile(E,z,K);return new Promise(j=>{function Ae(){if(Y.forEach(function(De){let Ue=oe.get(De).currentProgram;(Ue===void 0||Ue.isReady())&&Y.delete(De)}),Y.size===0){j(E);return}setTimeout(Ae,10)}te.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let za=null;function qo(E){za&&za(E)}function N(){q.stop()}function Q(){q.start()}let q=new vd;q.setAnimationLoop(qo),typeof self<"u"&&q.setContext(self),this.setAnimationLoop=function(E){za=E,de.setAnimationLoop(E),E===null?q.stop():q.start()},de.addEventListener("sessionstart",N),de.addEventListener("sessionend",Q),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(E,z);let K=de.enabled===!0&&de.isPresenting===!0,Y=M!==null&&(F===null||K)&&M.begin(R,F);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(z),z=de.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,z,F),T=Pe.get(E,p.length),T.init(z),T.state.textureUnits=le.getTextureUnits(),p.push(T),qe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Me.setFromArrayCamera(z):he.setFromProjectionMatrix(qe,wi,z.reversedDepth),Ce=this.localClippingEnabled,me=k.init(this.clippingPlanes,Ce),x=Le.get(E,w.length),x.init(),w.push(x),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ae=R.xr.getDepthSensingMesh();Ae!==null&&se(Ae,z,-1/0,R.sortObjects)}se(E,z,0,R.sortObjects),x.finish(),C!==null&&C.updateLights(T.state.lightsArray),R.sortObjects===!0&&x.sort(Te,nt),dt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,dt&&Ie.addToRenderList(x,E),this.info.autoReset===!0&&this.info.reset(),me===!0&&k.beginShadows();let j=T.state.shadowsArray;if($.render(j,E,z),me===!0&&k.endShadows(),(Y&&M.hasRenderPass())===!1){let Ae=x.opaque,De=x.transmissive;if(T.setupLights(),z.isArrayCamera){let Ue=z.cameras;if(De.length>0)for(let He=0,ct=Ue.length;He<ct;He++){let gt=Ue[He];we(Ae,De,E,gt)}dt&&Ie.render(E);for(let He=0,ct=Ue.length;He<ct;He++){let gt=Ue[He];ge(x,E,gt,gt.viewport)}}else De.length>0&&we(Ae,De,E,z),dt&&Ie.render(E),ge(x,E,z)}F!==null&&G===0&&(le.updateMultisampleRenderTarget(F),le.updateRenderTargetMipmap(F)),Y&&M.end(R),E.isScene===!0&&E.onAfterRender(R,E,z),Re.resetDefaultState(),ie=-1,J=null,p.pop(),p.length>0?(T=p[p.length-1],le.setTextureUnits(T.state.textureUnits),me===!0&&k.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,w.pop(),w.length>0?x=w[w.length-1]:x=null,C!==null&&C.renderEnd()};function se(E,z,K,Y){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Ae=z.isArrayCamera?Me:he;if(!E.frustumCulled||E.intersectsFrustum(Ae)){Y&&Je.setFromMatrixPosition(E.matrixWorld).applyMatrix4(qe);let De=X.update(E),Ue=E.material;Ue.visible&&x.push(E,De,Ue,K,Je.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Ae=z.isArrayCamera?Me:he;if(!E.frustumCulled||E.intersectsFrustum(Ae)){let De=X.update(E),Ue=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Je.copy(E.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Je.copy(De.boundingSphere.center)),Je.applyMatrix4(E.matrixWorld).applyMatrix4(qe)),Array.isArray(Ue)){let He=De.groups;for(let ct=0,gt=He.length;ct<gt;ct++){let wt=He[ct],Ze=Ue[wt.materialIndex];Ze&&Ze.visible&&x.push(E,De,Ze,K,Je.z,wt,z)}}else Ue.visible&&x.push(E,De,Ue,K,Je.z,null,z)}}}let j=E.children;for(let Ae=0,De=j.length;Ae<De;Ae++)se(j[Ae],z,K,Y)}function ge(E,z,K,Y){let{opaque:j,transmissive:Ae,transparent:De}=E;T.setupLightsView(K),me===!0&&k.setGlobalState(R.clippingPlanes,K),Y&&Z.viewport(H.copy(Y)),j.length>0&&ot(j,z,K),Ae.length>0&&ot(Ae,z,K),De.length>0&&ot(De,z,K),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function we(E,z,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Y.id]===void 0){let wt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Y.id]=new ri(1,1,{generateMipmaps:!0,type:wt?ti:fi,minFilter:Fr,samples:Math.max(4,Se.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let j=T.state.transmissionRenderTarget[Y.id],Ae=Y.viewport||H;j.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);let De=R.getRenderTarget(),Ue=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(j),R.getClearColor(ee),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),dt&&Ie.render(K);let ct=R.toneMapping;R.toneMapping=Di;let gt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),T.setupLightsView(Y),me===!0&&k.setGlobalState(R.clippingPlanes,Y),ot(E,K,Y),le.updateMultisampleRenderTarget(j),le.updateRenderTargetMipmap(j),te.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Ze=0,Rt=z.length;Ze<Rt;Ze++){let Gt=z[Ze],{object:Nt,geometry:Ut,material:Ht,group:it}=Gt;if(Ht.side===Yt&&Nt.layers.test(Y.layers)){let pi=Ht.side;Ht.side=si,Ht.needsUpdate=!0,pt(Nt,K,Y,Ut,Ht,it),Ht.side=pi,Ht.needsUpdate=!0,wt=!0}}wt===!0&&(le.updateMultisampleRenderTarget(j),le.updateRenderTargetMipmap(j))}R.setRenderTarget(De,Ue,He),R.setClearColor(ee,ae),gt!==void 0&&(Y.viewport=gt),R.toneMapping=ct}function ot(E,z,K){let Y=z.isScene===!0?z.overrideMaterial:null;for(let j=0,Ae=E.length;j<Ae;j++){let De=E[j],{object:Ue,geometry:He,group:ct}=De,gt=De.material;gt.allowOverride===!0&&Y!==null&&(gt=Y),Ue.layers.test(K.layers)&&pt(Ue,z,K,He,gt,ct)}}function pt(E,z,K,Y,j,Ae){C!==null&&j.isNodeMaterial&&C.setObject(E,j),E.onBeforeRender(R,z,K,Y,j,Ae),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(R,z,K,Y,E,Ae),j.transparent===!0&&j.side===Yt&&j.forceSinglePass===!1?(j.side=si,j.needsUpdate=!0,R.renderBufferDirect(K,z,Y,j,E,Ae),j.side=_r,j.needsUpdate=!0,R.renderBufferDirect(K,z,Y,j,E,Ae),j.side=Yt):R.renderBufferDirect(K,z,Y,j,E,Ae),E.onAfterRender(R,z,K,Y,j,Ae)}function be(E){let z=0;for(let K of E)K.texture!==null&&z++;return z}function st(E,z,K){z.isScene!==!0&&(z=xe);let Y=oe.get(E),j=T.state.lights,Ae=T.state.shadowsArray,De=j.state.version,Ue=ue.getParameters(E,j.state,Ae,z,K,T.state.lightProbeGridArray),He=ue.getProgramCacheKey(Ue),ct=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let gt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=rt.get(E.envMap||Y.environment,gt),Y.envMapRotation=Y.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,ct===void 0&&(E.addEventListener("dispose",Be),ct=new Map,Y.programs=ct,Y.programVariants=new Map);let wt=ct.get(He);if(wt!==void 0){if(Y.currentProgram===wt&&Y.lightsStateVersion===De)return Et(E,Ue),wt}else Ue.uniforms=ue.getUniforms(E),C!==null&&E.isNodeMaterial&&C.build(E,K,Ue),E.onBeforeCompile(Ue,R),wt=ue.acquireProgram(Ue,He),ct.set(He,wt),Y.uniforms=Ue.uniforms;let Ze=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ze.clippingPlanes=k.uniform),Et(E,Ue),Y.needsLights=St(E),Y.lightsStateVersion=De,Y.needsLights&&(Ze.ambientLightColor.value=j.state.ambient,Ze.sunLights.value=j.state.sun,Ze.sunLightShadows.value=j.state.sunShadow,Ze.directionalLights.value=j.state.directional,Ze.directionalLightShadows.value=j.state.directionalShadow,Ze.spotLights.value=j.state.spot,Ze.spotLightShadows.value=j.state.spotShadow,Ze.rectAreaLights.value=j.state.rectArea,Ze.ltc_1.value=j.state.rectAreaLTC1,Ze.ltc_2.value=j.state.rectAreaLTC2,Ze.pointLights.value=j.state.point,Ze.pointLightShadows.value=j.state.pointShadow,Ze.hemisphereLights.value=j.state.hemi,Ze.sunShadowMatrix.value=j.state.sunShadowMatrix,Ze.sunShadowCascade.value=j.state.sunShadowCascade,Ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ze.spotLightMatrix.value=j.state.spotLightMatrix,Ze.spotLightMap.value=j.state.spotLightMap,Ze.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=be(T.state.lightProbeGridArray),Y.currentProgram=wt,Y.uniformsList=null,wt}function Tt(E,z,K,Y,j){let Ae=oe.get(E),De=Ae.currentProgram.id+","+Y+","+j,Ue=Ae.programVariants.get(De);return Ue===void 0?(Ue=st(E,z,K),Ae.programVariants.set(De,Ue)):(Ae.currentProgram=Ue,Ae.uniformsList=null,Ae.outputColorSpace=Y,Ae.toneMapping=j),Ue}function $t(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Vn.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Et(E,z){let K=oe.get(E);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Va(E,z,K,Y,j){z.isScene!==!0&&(z=xe),le.resetTextureUnits();let Ae=z.fog,De=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Ue=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:bt.workingColorSpace,He=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,ct=rt.get(Y.envMap||De,He),gt=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,wt=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ze=!!K.morphAttributes.position,Rt=!!K.morphAttributes.normal,Gt=!!K.morphAttributes.color,Nt=Di;Y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Nt=R.toneMapping);let Ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ht=Ut!==void 0?Ut.length:0,it=oe.get(Y),pi=T.state.lights;if(me===!0&&(Ce===!0||E!==J)){let It=E===J&&Y.id===ie;k.setState(Y,E,It)}let ra=!1,aa=!1;Y.version===it.__version?it.needsLights&&it.lightsStateVersion!==pi.state.version||j.isBatchedMesh&&it.batching===!1||!j.isBatchedMesh&&it.batching===!0||j.isBatchedMesh&&it.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&it.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&it.instancing===!1||!j.isInstancedMesh&&it.instancing===!0||j.isSkinnedMesh&&it.skinning===!1||!j.isSkinnedMesh&&it.skinning===!0||j.isInstancedMesh&&it.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&it.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&it.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&it.instancingMorph===!1&&j.morphTexture!==null||it.envMap!==ct||Y.fog===!0&&it.fog!==Ae||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==k.numPlanes||it.numIntersection!==k.numIntersection)||it.vertexAlphas!==gt||it.vertexTangents!==wt||it.morphTargets!==Ze||it.morphNormals!==Rt||it.morphColors!==Gt||it.morphTargetsCount!==Ht||it.numLightProbeGrids!==be(T.state.lightProbeGridArray)?ra=!0:(it.outputColorSpace!==Ue||it.toneMapping!==Nt)&&(aa=!0):(ra=!0,it.__version=Y.version);let hi=it.currentProgram;(ra===!0||aa===!0)&&(hi=aa===!0?Tt(Y,z,j,Ue,Nt):st(Y,z,j),C&&Y.isNodeMaterial&&C.onUpdateProgram(Y,hi,it));let Go=!1,Dr=!1,na=!1,At=hi.getUniforms(),ei=it.uniforms;if(Z.useProgram(hi.program)&&(Go=!0,Dr=!0,na=!0),Y.id!==ie&&(ie=Y.id,Dr=!0),Go||J!==E){Z.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),At.setValue(V,"projectionMatrix",E.projectionMatrix),At.setValue(V,"viewMatrix",E.matrixWorldInverse);let It=At.map.cameraPosition;It!==void 0&&It.setValue(V,Ye.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&At.setValue(V,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&At.setValue(V,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,Dr=!0,na=!0)}if(it.needsLights&&(pi.state.sunShadowMap.length>0&&At.setValue(V,"sunShadowMap",pi.state.sunShadowMap,le),pi.state.directionalShadowMap.length>0&&At.setValue(V,"directionalShadowMap",pi.state.directionalShadowMap,le),pi.state.spotShadowMap.length>0&&At.setValue(V,"spotShadowMap",pi.state.spotShadowMap,le),pi.state.pointShadowMap.length>0&&At.setValue(V,"pointShadowMap",pi.state.pointShadowMap,le)),j.isSkinnedMesh){At.setOptional(V,j,"bindMatrix"),At.setOptional(V,j,"bindMatrixInverse");let It=j.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),At.setValue(V,"boneTexture",It.boneTexture,le))}j.isBatchedMesh&&(At.setOptional(V,j,"batchingTexture"),At.setValue(V,"batchingTexture",j._matricesTexture,le),At.setOptional(V,j,"batchingIdTexture"),At.setValue(V,"batchingIdTexture",j._indirectTexture,le),At.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&At.setValue(V,"batchingColorTexture",j._colorsTexture,le));let Xi=K.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&Qe.update(j,K,hi),(Dr||it.receiveShadow!==j.receiveShadow)&&(it.receiveShadow=j.receiveShadow,At.setValue(V,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(ei.envMapIntensity.value=z.environmentIntensity),ei.dfgLUT!==void 0&&(ei.dfgLUT.value=$1()),Dr){if(At.setValue(V,"toneMappingExposure",R.toneMappingExposure),it.needsLights&&Ke(ei,na),Ae&&Y.fog===!0&&ne.refreshFogUniforms(ei,Ae),ne.refreshMaterialUniforms(ei,Y,je,ke,T.state.transmissionRenderTarget[E.id]),it.needsLights&&it.numLightProbeGrids>0){let It=b,ci=0;for(let hr of T.state.lightProbeGridArray)hr.texture!==null&&(It.textures[ci]=hr.texture,It.min[ci]=hr.boundingBox.min,It.max[ci]=hr.boundingBox.max,It.resolution[ci]=hr.resolution,It.intensity[ci]=hr.intensity,ci++);for(let hr in It)It[hr].length=ci;ei.probesSH.value=It.textures,ei.probesMin.value=It.min,ei.probesMax.value=It.max,ei.probesResolution.value=It.resolution,ei.probesIntensity.value=It.intensity}Vn.upload(V,$t(it),ei,le)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Vn.upload(V,$t(it),ei,le),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&At.setValue(V,"center",j.center),At.setValue(V,"modelViewMatrix",j.modelViewMatrix),At.setValue(V,"normalMatrix",j.normalMatrix),At.setValue(V,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let It=Y.uniformsGroups;for(let ci=0,hr=It.length;ci<hr;ci++){let s0=It[ci];Ve.update(s0,hi),Ve.bind(s0,hi)}}return hi}function Ke(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function St(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,z,K){let Y=oe.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),oe.get(E.texture).__webglTexture=z,oe.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let K=oe.get(E);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,K=0){F=E,B=z,G=K;let Y=null,j=!1,Ae=!1;if(E){let De=oe.get(E);if(De.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(V.FRAMEBUFFER,De.__webglFramebuffer),H.copy(E.viewport),fe.copy(E.scissor),_e=E.scissorTest,Z.viewport(H),Z.scissor(fe),Z.setScissorTest(_e),ie=-1;return}else if(De.__webglFramebuffer===void 0)le.setupRenderTarget(E);else if(De.__hasExternalTextures)le.rebindTextures(E,oe.get(E.texture).__webglTexture,oe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ct=E.depthTexture;if(De.__boundDepthTexture!==ct){if(ct!==null&&oe.has(ct)&&(E.width!==ct.image.width||E.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(E)}}let Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ae=!0);let He=oe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[z])?Y=He[z][K]:Y=He[z],j=!0):E.samples>0&&le.useMultisampledRTT(E)===!1?Y=oe.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?Y=He[K]:Y=He,H.copy(E.viewport),fe.copy(E.scissor),_e=E.scissorTest}else H.copy(tt).multiplyScalar(je).round(),fe.copy(Ee).multiplyScalar(je).round(),_e=ze;if(K!==0&&(Y=I),Z.bindFramebuffer(V.FRAMEBUFFER,Y)&&Z.drawBuffers(E,Y),Z.viewport(H),Z.scissor(fe),Z.setScissorTest(_e),j){let De=oe.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,K)}else if(Ae){let De=z;for(let Ue=0;Ue<E.textures.length;Ue++){let He=oe.get(E.textures[Ue]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ue,He.__webglTexture,K,De)}}else if(E!==null&&K!==0){let De=oe.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,De.__webglTexture,K)}ie=-1};function Ei(E){let z=oe.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Se.textureFormatReadable(E.format),z.__typeReadable=Se.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,K,Y,j,Ae,De,Ue=0){if(!(E&&E.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(He=He[De]),Array.isArray(He)&&(He=He[0]),He){let ct=Z.getBoundFramebuffer(V.READ_FRAMEBUFFER);Z.bindFramebuffer(V.READ_FRAMEBUFFER,He);try{let gt=E.textures[Ue],wt=gt.format,Ze=gt.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ue);let Rt=Ei(gt);if(Rt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Y&&K>=0&&K<=E.height-j&&V.readPixels(z,K,Y,j,pe.convert(wt),pe.convert(Ze),Ae)}finally{Z.bindFramebuffer(V.READ_FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(E,z,K,Y,j,Ae,De,Ue=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(He=He[De]),Array.isArray(He)&&(He=He[0]),He)if(z>=0&&z<=E.width-Y&&K>=0&&K<=E.height-j){let ct=Z.getBoundFramebuffer(V.READ_FRAMEBUFFER);Z.bindFramebuffer(V.READ_FRAMEBUFFER,He);let gt=E.textures[Ue],wt=gt.format,Ze=gt.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ue);let Rt=Ei(gt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Gt),V.bufferData(V.PIXEL_PACK_BUFFER,Ae.byteLength,V.STREAM_READ),V.readPixels(z,K,Y,j,pe.convert(wt),pe.convert(Ze),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Z.bindFramebuffer(V.READ_FRAMEBUFFER,ct);let Nt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await I0(V,Nt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Gt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ae),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Gt),V.deleteSync(Nt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,K=0){let Y=Math.pow(2,-K),j=Math.floor(E.image.width*Y),Ae=Math.floor(E.image.height*Y),De=z!==null?z.x:0,Ue=z!==null?z.y:0;le.setTexture2D(E,0),Z.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,De,Ue,j,Ae),Z.unbindTexture()},this.copyTextureToTexture=function(E,z,K=null,Y=null,j=0,Ae=0){let De,Ue,He,ct,gt,wt,Ze,Rt,Gt,Nt=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(K!==null)De=K.max.x-K.min.x,Ue=K.max.y-K.min.y,He=K.isBox3?K.max.z-K.min.z:1,ct=K.min.x,gt=K.min.y,wt=K.isBox3?K.min.z:0;else{let At=Math.pow(2,-j);De=Math.floor(E.width*At),Ue=Math.floor(E.height*At),E.isDataArrayTexture?He=Nt.depth:E.isData3DTexture?He=Math.floor(Nt.depth*At):He=1,ct=0,gt=0,wt=0}Y!==null?(Ze=Y.x,Rt=Y.y,Gt=Y.z):(Ze=0,Rt=0,Gt=0);let Ut=pe.convert(z.format),Ht=pe.convert(z.type),it;z.isData3DTexture?(le.setTexture3D(z,0),it=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(le.setTexture2DArray(z,0),it=V.TEXTURE_2D_ARRAY):(le.setTexture2D(z,0),it=V.TEXTURE_2D),Z.activeTexture(V.TEXTURE0),Z.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),Z.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Z.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let pi=Z.getParameter(V.UNPACK_ROW_LENGTH),ra=Z.getParameter(V.UNPACK_IMAGE_HEIGHT),aa=Z.getParameter(V.UNPACK_SKIP_PIXELS),hi=Z.getParameter(V.UNPACK_SKIP_ROWS),Go=Z.getParameter(V.UNPACK_SKIP_IMAGES);Z.pixelStorei(V.UNPACK_ROW_LENGTH,Nt.width),Z.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Nt.height),Z.pixelStorei(V.UNPACK_SKIP_PIXELS,ct),Z.pixelStorei(V.UNPACK_SKIP_ROWS,gt),Z.pixelStorei(V.UNPACK_SKIP_IMAGES,wt);let Dr=E.isDataArrayTexture||E.isData3DTexture,na=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let At=oe.get(E),ei=oe.get(z),Xi=oe.get(At.__renderTarget),It=oe.get(ei.__renderTarget);Z.bindFramebuffer(V.READ_FRAMEBUFFER,Xi.__webglFramebuffer),Z.bindFramebuffer(V.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let ci=0;ci<He;ci++)Dr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,oe.get(E).__webglTexture,j,wt+ci),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,oe.get(z).__webglTexture,Ae,Gt+ci)),V.blitFramebuffer(ct,gt,ct+De,gt+Ue,Ze,Rt,Ze+De,Rt+Ue,V.DEPTH_BUFFER_BIT,V.NEAREST);Z.bindFramebuffer(V.READ_FRAMEBUFFER,null),Z.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||oe.has(E)){let At=oe.get(E),ei=oe.get(z);Z.bindFramebuffer(V.READ_FRAMEBUFFER,D),Z.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let Xi=0;Xi<He;Xi++)Dr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,At.__webglTexture,j,wt+Xi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,At.__webglTexture,j),na?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ei.__webglTexture,Ae,Gt+Xi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ei.__webglTexture,Ae),j!==0?V.blitFramebuffer(ct,gt,ct+De,gt+Ue,Ze,Rt,Ze+De,Rt+Ue,V.COLOR_BUFFER_BIT,V.NEAREST):na?V.copyTexSubImage3D(it,Ae,Ze,Rt,Gt+Xi,ct,gt,De,Ue):V.copyTexSubImage2D(it,Ae,Ze,Rt,ct,gt,De,Ue);Z.bindFramebuffer(V.READ_FRAMEBUFFER,null),Z.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else na?E.isDataTexture||E.isData3DTexture?V.texSubImage3D(it,Ae,Ze,Rt,Gt,De,Ue,He,Ut,Ht,Nt.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(it,Ae,Ze,Rt,Gt,Nt.width,Nt.height,He,Ut,Nt.data):V.texSubImage3D(it,Ae,Ze,Rt,Gt,De,Ue,He,Ut,Ht,Nt):E.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ae,Ze,Rt,De,Ue,Ut,Ht,Nt.data):E.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ae,Ze,Rt,Nt.width,Nt.height,Ut,Nt.data):V.texSubImage2D(V.TEXTURE_2D,Ae,Ze,Rt,De,Ue,Ut,Ht,Nt);Z.pixelStorei(V.UNPACK_ROW_LENGTH,pi),Z.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ra),Z.pixelStorei(V.UNPACK_SKIP_PIXELS,aa),Z.pixelStorei(V.UNPACK_SKIP_ROWS,hi),Z.pixelStorei(V.UNPACK_SKIP_IMAGES,Go),Ae===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(it),Z.unbindTexture()},this.initRenderTarget=function(E){oe.get(E).__webglFramebuffer===void 0&&le.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?le.setTextureCube(E,0):E.isData3DTexture?le.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?le.setTexture2DArray(E,0):le.setTexture2D(E,0),Z.unbindTexture()},this.resetState=function(){B=0,G=0,F=null,Z.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}}),qn,Xm=Qt(()=>{qn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}}),Da,jm,Ym,Jm,Yh,Bo=Qt(()=>{bi(),Da=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},jm=new wo(-1,1,1,-1,0,1),Ym=class extends Vt{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}},Jm=new Ym,Yh=class{constructor(e){this._mesh=new Ot(Jm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}}),Jh,Km=Qt(()=>{bi(),Bo(),Jh=class extends Da{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Aa.clone(e.uniforms),this.material=new Ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Yh(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}}),Kh,Zm,Q1=Qt(()=>{Bo(),Kh=class extends Da{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,s;this.inverse?(n=0,s=1):(n=1,s=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,n,4294967295),a.buffers.stencil.setClear(s),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},Zm=class extends Da{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}}),$m,ev=Qt(()=>{bi(),Xm(),Km(),Q1(),$m=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ve);this._width=i.width,this._height=i.height,t=new ri(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ti}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jh(qn),this.copyPass.material.blending=xr,this.timer=new ad}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let n=this.passes[r];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),n.needsSwap){if(i){let s=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}Kh!==void 0&&(n instanceof Kh?i=!0:n instanceof Zm&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}}),Qm,tv=Qt(()=>{bi(),Bo(),Qm=class extends Da{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=r}}}),e0,iv=Qt(()=>{bi(),e0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}}),zo,rv=Qt(()=>{bi(),Bo(),Xm(),iv(),zo=class rc extends Da{constructor(t,i=1,r,a){super(),this.strength=i,this.radius=r,this.threshold=a,this.resolution=t!==void 0?new ve(t.x,t.y):new ve(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new ri(n,s,{type:ti,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new ri(n,s,{type:ti,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new ri(n,s,{type:ti,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),n=Math.round(n/2),s=Math.round(s/2)}let o=e0;this.highPassUniforms=Aa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ve(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Aa.clone(qn.uniforms),this.blendMaterial=new Ft({uniforms:this.copyUniforms,vertexShader:qn.vertexShader,fragmentShader:qn.fragmentShader,premultipliedAlpha:!0,blending:ji,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new Li,this._fsQuad=new Yh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let r=Math.round(t/2),a=Math.round(i/2);this.renderTargetBright.setSize(r,a);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(r,a),this.renderTargetsVertical[n].setSize(r,a),this.separableBlurMaterials[n].uniforms.invSize.value=new ve(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(t,i,r,a,n){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=rc.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=rc.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=s}_getSeparableBlurMaterial(t){let i=[],r=t/3;for(let s=0;s<t;s++)i.push(.39894*Math.exp(-.5*s*s/(r*r))/r);let a=[],n=[];for(let s=1;s<t;s+=2){let o=i[s],l=s+1<t?i[s+1]:0,h=o+l;a.push((s*o+(s+1)*l)/h),n.push(h)}return new Ft({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:a},gaussianWeights:{value:n}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ft({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}},zo.BlurDirectionX=new ve(1,0),zo.BlurDirectionY=new ve(0,1)}),Zh,av=Qt(()=>{bi(),Zh=class A0 extends Ot{constructor(t,i={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,a=i.color!==void 0?new Xe(i.color):new Xe(8355711),n=i.textureWidth||512,s=i.textureHeight||512,o=i.clipBias||0,l=i.shader||A0.ReflectorShader,h=i.multisample!==void 0?i.multisample:4,c=new ir,d=new O,f=new O,m=new O,u=new Lt,_=new O(0,0,-1),v=new Dt,g=new O,y=new O,b=new Dt,x=new Lt,T=new ri(n,s,{samples:h,type:ti}),w=new Ft({name:l.name!==void 0?l.name:"unspecified",uniforms:Aa.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=T.texture,w.uniforms.color.value=a,w.uniforms.textureMatrix.value=x,this.material=w,this.onBeforeRender=function(p,M,R){let A=this.getReflectionCamera(R);if(f.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(R.matrixWorld),u.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(u),g.subVectors(f,m),g.dot(d)>0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(f),u.extractRotation(R.matrixWorld),_.set(0,0,-1),_.applyMatrix4(u),_.add(m),y.subVectors(f,_),y.reflect(d).negate(),y.add(f),A.position.copy(g),A.up.set(0,1,0),A.up.applyMatrix4(u),A.up.reflect(d),A.lookAt(y),A.far=R.far,A.updateMatrixWorld(),A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(A.projectionMatrix),x.multiply(A.matrixWorldInverse),x.multiply(r.matrixWorld),c.setFromNormalAndCoplanarPoint(d,f),c.applyMatrix4(A.matrixWorldInverse),v.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let C=A.projectionMatrix;A.isOrthographicCamera?(b.x=(Math.sign(v.x)+C.elements[8])/C.elements[0],b.y=(Math.sign(v.y)+C.elements[9])/C.elements[5],b.z=-R.far,b.w=1):(b.x=(Math.sign(v.x)+C.elements[8])/C.elements[0],b.y=(Math.sign(v.y)+C.elements[9])/C.elements[5],b.z=-1,b.w=(1+C.elements[10])/C.elements[14]),v.multiplyScalar(2/v.dot(b)),C.elements[2]=v.x,C.elements[6]=v.y,A.isOrthographicCamera?(C.elements[10]=v.z-o,C.elements[14]=v.w-1):(C.elements[10]=v.z+1-o,C.elements[14]=v.w),r.visible=!1;let I=p.getRenderTarget(),D=p.xr.enabled,U=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(T),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(M,A),p.xr.enabled=D,p.shadowMap.autoUpdate=U,p.setRenderTarget(I);let B=R.viewport;B!==void 0&&p.state.viewport(B),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),r.material.dispose()},this.getReflectionCamera=function(p){let M=this._reflectionCameras.get(p);return M===void 0&&(M=p.clone(),this._reflectionCameras.set(p,M)),M}}},Zh.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function Ni(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;Ua.copy(t),Ua[r]=0,Ua.normalize();let h=.5*s/(s+o),c=1-Ua.angleTo(e)/l;return Math.sign(Ua[i])===1?c*h:o/(s+o)+h+h*(1-c)}var Ua,Gn,nv=Qt(()=>{bi(),Ua=new O,Gn=class R0 extends Si{constructor(t=1,i=1,r=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(t/2,i/2,r/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:n},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,h=new O,c=new O(t,i,r).divideScalar(2).subScalar(n),d=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,u=d.length/6,_=new O,v=.5/s;for(let g=0,y=0;g<d.length;g+=3,y+=2)switch(l.fromArray(d,g),h.copy(l),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),d[g+0]=c.x*Math.sign(l.x)+h.x*n,d[g+1]=c.y*Math.sign(l.y)+h.y*n,d[g+2]=c.z*Math.sign(l.z)+h.z*n,f[g+0]=h.x,f[g+1]=h.y,f[g+2]=h.z,Math.floor(g/u)){case 0:_.set(1,0,0),m[y+0]=Ni(_,h,"z","y",n,r),m[y+1]=1-Ni(_,h,"y","z",n,i);break;case 1:_.set(-1,0,0),m[y+0]=1-Ni(_,h,"z","y",n,r),m[y+1]=1-Ni(_,h,"y","z",n,i);break;case 2:_.set(0,1,0),m[y+0]=1-Ni(_,h,"x","z",n,t),m[y+1]=Ni(_,h,"z","x",n,r);break;case 3:_.set(0,-1,0),m[y+0]=1-Ni(_,h,"x","z",n,t),m[y+1]=1-Ni(_,h,"z","x",n,r);break;case 4:_.set(0,0,1),m[y+0]=1-Ni(_,h,"x","y",n,t),m[y+1]=1-Ni(_,h,"y","x",n,i);break;case 5:_.set(0,0,-1),m[y+0]=Ni(_,h,"x","y",n,t),m[y+1]=1-Ni(_,h,"y","x",n,i);break}}static fromJSON(t){return new R0(t.width,t.height,t.depth,t.segments,t.radius)}}});function sv(e,t,i,r){let a=Array.from(e),n=t/i.resolution,s=(i.boundingBox.yMax-i.boundingBox.yMin+i.underlineThickness)*n,o=[],l=0,h=0;(r=="rtl"||r=="tb")&&a.reverse();for(let c=0;c<a.length;c++){let d=a[c];if(d===`
`)l=0,h-=s;else{let f=ov(d,n,l,h,i);r=="tb"?(l=0,h+=i.ascender*n):l+=f.offsetX,o.push(f.path)}}return o}function ov(e,t,i,r,a){let n=a.glyphs[e]||a.glyphs["?"];if(!n){console.error('THREE.Font: character "'+e+'" does not exists in font family '+a.familyName+".");return}let s=new md,o,l,h,c,d,f,m,u;if(n.o){let _=n._cachedOutline||(n._cachedOutline=n.o.split(" "));for(let v=0,g=_.length;v<g;)switch(_[v++]){case"m":o=_[v++]*t+i,l=_[v++]*t+r,s.moveTo(o,l);break;case"l":o=_[v++]*t+i,l=_[v++]*t+r,s.lineTo(o,l);break;case"q":h=_[v++]*t+i,c=_[v++]*t+r,d=_[v++]*t+i,f=_[v++]*t+r,s.quadraticCurveTo(d,f,h,c);break;case"b":h=_[v++]*t+i,c=_[v++]*t+r,d=_[v++]*t+i,f=_[v++]*t+r,m=_[v++]*t+i,u=_[v++]*t+r,s.bezierCurveTo(d,f,m,u,h,c);break}}return{offsetX:n.ha*t,path:s}}var t0,lv=Qt(()=>{bi(),t0=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,i="ltr"){let r=[],a=sv(e,t,this.data,i);for(let n=0,s=a.length;n<s;n++)r.push(...a[n].toShapes());return r}}}),$h,hv=Qt(()=>{$h={glyphs:{0:{ha:714,o:"m 424 575 q 400 596 415 589 q 365 604 385 604 q 329 595 345 604 q 302 574 313 587 q 285 540 292 562 l 285 540 q 265 376 265 481 l 265 376 q 271 247 265 275 l 271 247 q 301 159 282 186 q 355 132 320 132 l 355 132 q 432 188 410 132 l 432 188 q 450 335 450 237 l 450 335 l 450 344 q 452 416 452 374 q 451 472 452 457 q 447 509 450 488 q 439 545 445 529 q 424 575 433 561 m 668 170 l 668 170 q 455 -17 613 22 l 455 -17 q 348 -29 406 -29 q 240 -14 290 -29 l 240 -14 q 94 82 147 13 q 24 246 41 152 l 24 246 q 15 331 20 267 l 15 331 l 13 363 q 154 695 13 593 l 154 695 q 360 767 237 755 l 360 767 l 367 767 q 619 662 535 767 q 703 355 703 557 l 703 355 q 668 170 703 261"},1:{ha:771,o:"m 546 716 l 546 688 l 545 545 q 548 298 545 401 l 548 298 l 552 -5 q 489 -17 540 -17 l 489 -17 l 447 -16 l 439 -16 l 419 -16 l 399 -16 l 368 -17 q 271 -15 319 -17 l 271 -15 l 263 -3 q 258 28 258 4 q 262 345 258 52 l 262 345 l 264 479 q 107 400 184 424 l 107 400 q 104 404 104 400 l 104 404 l 104 456 l 103 478 q 105 607 103 606 q 119 615 107 608 q 148 628 132 622 q 167 637 164 634 q 175 641 170 639 l 175 641 q 328 745 300 701 l 328 745 l 479 742 q 545 744 523 742 l 545 744 q 546 716 546 741 l 546 716"},2:{ha:712,o:"m 701 107 l 701 107 l 699 11 l 699 1 q 688 -12 699 -11 l 688 -12 l 487 -7 q 48 -17 277 -7 l 48 -17 l 42 -9 q 33 35 33 -3 q 34 117 33 73 l 34 117 l 34 120 q 35 181 35 160 l 35 181 q 113 240 35 189 l 113 240 l 197 296 q 331 398 285 357 l 331 398 q 411 529 411 471 l 411 529 q 396 570 411 555 q 356 584 380 584 q 320 573 333 584 q 304 547 307 562 l 304 547 q 287 502 294 506 l 287 502 q 241 501 271 501 l 241 501 l 93 501 l 71 502 l 52 502 q 33 506 36 502 l 33 506 q 46 593 37 565 l 46 593 q 92 674 59 640 q 169 728 124 708 l 169 728 q 365 764 256 764 l 365 764 q 626 687 537 764 l 626 687 q 693 537 693 630 l 693 537 q 586 320 693 418 l 586 320 q 446 215 533 272 l 446 215 l 412 185 l 650 189 q 691 168 680 189 q 701 107 701 148"},3:{ha:710,o:"m 311 297 l 311 297 l 272 296 q 252 306 257 296 q 246 356 246 316 q 249 418 246 396 q 264 439 252 439 l 264 439 l 283 439 l 293 439 l 303 439 q 375 459 349 439 q 400 529 400 479 l 400 529 q 385 573 400 556 q 340 590 369 590 q 300 576 311 590 l 300 576 q 293 567 295 570 l 293 567 q 282 533 288 562 l 282 533 l 283 534 l 281 528 q 270 504 276 509 l 270 504 q 79 507 176 504 l 79 507 l 61 507 l 53 507 q 24 516 27 507 l 24 516 q 27 551 25 524 q 36 600 28 579 l 36 600 q 124 717 65 680 l 124 717 l 124 717 q 361 765 208 765 l 361 765 q 450 759 418 765 q 514 742 481 753 l 514 742 q 625 672 579 720 q 671 553 671 625 q 627 447 671 482 q 518 390 583 411 l 518 390 q 649 320 611 361 q 688 213 688 279 l 688 213 q 528 -2 688 54 l 528 -2 q 321 -29 449 -29 l 321 -29 q 65 59 155 -29 l 65 59 q 12 218 16 101 l 12 218 q 17 224 12 224 l 17 224 l 259 228 q 267 222 266 228 l 267 222 q 340 145 277 145 l 340 145 q 390 164 372 145 q 408 208 408 182 q 400 251 408 234 l 400 251 q 359 288 387 280 q 311 297 331 297"},4:{ha:700,o:"m 651 302 l 683 302 l 694 302 q 706 299 703 302 q 710 285 709 295 l 710 285 l 708 283 l 711 160 q 704 108 711 108 l 704 108 l 676 108 l 665 107 l 623 107 q 625 6 625 62 l 625 6 q 615 -15 625 -14 l 615 -15 q 516 -14 549 -14 l 516 -14 l 498 -14 q 356 -17 405 -14 l 356 -17 l 355 -17 l 355 -17 l 344 -1 l 345 86 l 345 104 q 308 125 345 125 q 234 109 271 125 l 234 109 l 94 108 l 36 106 q -1 119 7 106 l -1 119 q 1 295 -1 228 l 1 295 q 61 421 29 364 q 146 557 94 478 l 146 557 l 146 556 q 159 577 153 566 l 159 577 q 259 734 235 695 l 259 734 q 289 739 264 739 q 318 739 313 739 l 318 739 l 362 741 q 524 744 459 744 l 524 744 l 615 744 l 623 742 q 623 741 623 741 l 623 741 l 623 718 l 620 436 l 620 389 l 620 377 l 619 350 q 651 302 619 302 l 651 302 m 710 284 l 710 285 l 714 290 l 717 284 l 710 284 m 718 281 l 718 281 l 717 284 l 720 284 q 718 281 720 281 m 380 323 l 380 347 l 381 413 q 348 579 381 577 l 348 579 q 331 565 336 573 l 331 565 l 306 521 q 288 487 301 511 q 267 450 274 463 l 267 450 l 240 402 q 188 310 211 353 l 188 310 l 194 296 l 194 284 l 205 273 l 221 273 l 357 275 q 380 302 378 285 l 380 302 l 380 312 l 380 323"},5:{ha:717,o:"m 90 201 l 171 201 l 306 198 q 315 177 310 195 l 315 177 q 352 145 331 151 l 352 145 q 413 240 413 145 l 413 240 q 398 318 413 296 q 350 340 384 340 q 308 305 316 340 l 308 305 l 308 304 q 307 295 307 301 q 305 285 306 290 q 295 280 304 281 l 295 280 q 194 281 261 281 l 194 281 l 82 281 q 64 329 64 281 l 64 329 l 64 349 l 64 356 l 63 463 q 62 560 62 529 l 62 560 l 62 654 q 63 694 62 680 l 63 694 l 63 712 q 72 752 63 739 l 72 752 q 138 751 96 751 l 138 751 l 619 747 l 626 747 q 648 740 644 747 l 648 740 l 648 614 q 646 577 648 587 q 636 568 645 568 l 636 568 l 626 568 q 306 566 446 568 l 306 566 q 302 532 302 550 q 301 510 302 514 l 301 510 l 298 463 q 298 453 298 461 q 297 443 297 445 l 297 443 q 451 492 371 492 l 451 492 q 624 426 559 492 q 689 256 689 360 l 689 256 q 670 145 689 194 l 670 145 q 543 10 635 55 l 543 10 q 352 -29 463 -29 q 156 13 240 -29 l 156 13 q 76 76 106 37 l 76 76 q 37 193 49 116 l 37 193 q 79 201 41 201 l 79 201 l 90 201 m 309 305 l 309 305 l 317 301 l 308 304 q 308 305 308 305 q 309 305 309 305"},6:{ha:711,o:"m 380 352 l 380 352 q 285 227 285 352 l 285 227 q 333 127 285 157 l 333 127 l 338 135 q 343 134 340 134 l 343 134 l 341 125 l 349 122 l 348 123 q 386 115 373 115 q 417 122 399 115 l 417 122 q 473 240 473 146 l 473 240 q 452 322 473 293 q 380 352 431 351 m 294 411 l 294 411 q 456 482 355 482 q 629 416 558 482 q 701 250 701 350 l 701 250 q 598 43 701 121 l 598 43 q 392 -26 517 -18 l 392 -26 q 238 -6 298 -25 q 151 36 177 13 l 151 36 l 151 35 q 41 220 69 118 l 41 220 q 26 365 26 285 l 26 365 q 70 570 26 480 q 195 712 113 660 q 385 771 277 765 l 385 771 q 621 673 550 767 l 621 673 q 667 557 658 624 l 667 557 q 431 546 625 546 l 431 546 q 420 544 421 546 l 420 544 l 419 574 q 382 590 409 590 l 382 590 q 310 541 329 590 l 310 541 q 294 448 294 499 l 294 448 l 294 426 q 294 411 294 420"},7:{ha:714,o:"m 37 557 l 37 694 l 35 725 q 48 755 35 755 l 48 755 q 568 749 224 755 l 568 749 l 669 747 q 681 675 681 746 l 681 675 l 681 652 q 658 494 681 541 q 607 398 636 447 l 607 398 q 393 -8 513 239 l 393 -8 q 379 -16 390 -16 l 379 -16 l 335 -15 l 312 -15 l 287 -15 l 244 -15 l 212 -15 q 94 -5 94 -15 l 94 -5 q 100 10 94 0 q 107 25 105 21 l 107 25 l 313 437 q 368 543 357 524 l 368 543 l 334 543 q 178 542 287 543 l 178 542 l 61 542 q 49 544 53 542 q 37 557 44 547 l 37 557"},8:{ha:708,o:"m 677 531 l 677 531 q 557 379 677 421 l 557 379 q 657 313 637 339 l 657 313 q 699 192 699 261 l 699 192 q 615 30 699 90 l 615 30 q 513 -15 571 -1 q 363 -29 456 -29 q 214 -16 271 -29 l 214 -16 q 66 67 113 7 l 66 67 q 18 191 27 116 l 18 191 q 150 373 29 313 l 150 373 q 41 533 41 423 l 41 533 q 61 624 41 583 l 61 624 q 177 731 95 697 q 353 766 260 766 l 353 766 q 608 688 517 766 l 608 688 q 677 531 677 631 m 447 209 l 447 209 q 357 315 447 315 l 357 315 q 292 286 317 315 q 267 213 267 256 l 267 213 q 295 144 271 169 q 359 118 318 118 q 424 143 400 118 q 447 209 447 168 m 355 616 l 355 616 q 299 586 319 616 q 280 523 280 556 l 280 523 q 359 430 280 430 l 359 430 q 418 457 399 430 q 437 524 437 484 l 437 524 q 355 616 437 616"},9:{ha:711,o:"m 55 185 l 55 185 q 69 200 63 195 l 69 200 l 294 197 q 304 178 298 195 q 319 153 310 161 q 346 146 328 146 q 375 150 363 146 q 395 162 387 155 q 409 181 403 169 l 409 181 q 430 278 426 211 l 430 278 l 430 289 q 430 299 430 291 q 431 307 431 306 l 431 307 q 293 266 372 269 l 293 266 q 143 303 213 266 q 43 409 74 340 l 43 409 q 24 489 26 446 l 24 489 q 177 718 36 641 l 177 718 q 354 762 258 762 l 354 762 q 611 664 528 762 l 611 664 l 611 665 q 678 538 659 605 q 698 387 698 471 l 698 387 q 622 93 698 205 l 622 93 q 303 -34 536 -34 l 303 -34 q 125 24 196 -34 l 125 24 q 55 185 60 72 m 247 491 l 247 491 q 344 384 253 384 q 436 500 436 384 q 345 616 436 616 l 345 616 q 260 560 284 616 l 260 560 q 247 491 247 530"},G:{ha:821,o:"m 788 35 l 788 28 q 788 26 788 28 l 788 26 l 787 22 l 787 22 l 787 21 q 787 20 787 21 l 787 20 q 675 -12 764 2 q 552 -27 585 -27 q 515 -26 519 -27 l 515 -26 l 490 -28 q 445 -30 451 -30 l 445 -30 q 133 73 240 -30 q 25 365 25 176 q 141 653 25 555 q 454 751 256 751 l 454 751 q 543 745 490 751 q 636 725 596 738 l 636 725 q 719 667 685 705 q 765 583 754 629 l 765 583 q 770 543 767 570 q 774 503 772 516 l 774 503 q 753 496 771 496 l 753 496 l 505 500 q 500 514 503 501 l 500 514 l 500 512 q 466 561 492 552 l 466 561 q 435 565 454 565 q 399 559 416 565 q 371 541 382 552 q 351 515 360 530 q 338 483 342 500 q 330 448 333 466 q 326 412 327 430 q 324 378 325 395 q 324 352 324 362 q 325 338 325 341 l 325 338 l 325 304 q 328 260 325 272 q 334 233 331 248 q 344 210 338 218 l 344 210 q 385 173 363 183 q 454 162 407 162 q 544 176 501 162 l 544 176 l 546 253 l 511 256 l 506 254 l 456 254 l 450 253 l 438 266 q 437 292 437 274 l 437 292 l 437 402 q 448 418 437 410 l 448 418 l 481 418 q 576 417 523 418 l 576 417 l 581 417 q 654 417 629 417 l 654 417 l 683 417 l 694 417 q 793 406 781 417 l 793 406 l 788 35"},O:{ha:803,o:"m 300 396 l 298 371 q 297 369 298 371 l 297 369 l 297 367 q 295 321 295 347 q 300 268 295 296 q 313 211 304 239 q 343 165 323 183 l 343 165 q 391 146 364 146 q 436 154 417 146 q 467 173 454 162 q 488 205 479 185 l 488 205 q 512 370 512 258 l 512 370 q 486 530 512 484 q 407 575 459 575 l 407 575 q 361 563 380 575 q 331 536 341 550 q 310 478 321 522 q 300 396 300 434 l 300 396 m 17 367 l 17 367 l 18 378 q 34 486 24 439 q 65 574 43 533 l 65 574 q 211 711 118 665 q 413 758 305 758 q 609 714 521 758 l 609 714 q 692 649 662 688 l 692 649 q 767 518 749 578 q 785 379 785 458 l 785 379 q 713 112 785 204 l 713 112 l 690 83 q 562 1 645 30 q 397 -28 479 -27 l 397 -28 q 168 30 258 -28 l 168 30 q 17 367 17 128"},D:{ha:805,o:"m 195 738 l 251 738 l 342 740 q 678 661 581 740 l 678 661 q 723 610 698 646 l 723 610 q 793 382 793 507 l 793 382 q 641 54 793 160 l 641 54 q 431 -11 549 -10 l 431 -11 l 429 -13 l 417 -13 l 287 -12 q 65 -16 198 -12 l 65 -16 q 56 25 56 1 l 56 25 l 57 43 l 57 119 l 58 228 l 58 406 q 57 498 57 468 l 57 498 l 57 578 l 57 589 l 57 729 q 110 736 57 733 q 195 738 164 738 l 195 738 m 458 569 l 458 569 q 396 592 430 589 l 396 592 q 365 593 385 592 q 335 594 344 593 l 335 594 q 323 574 326 581 l 323 574 l 314 556 l 314 529 q 318 300 314 444 l 318 300 l 321 159 q 341 141 324 144 l 341 141 q 418 147 391 142 l 418 147 q 515 381 515 182 l 515 381 q 458 569 515 529"},B:{ha:767,o:"m 53 545 l 53 545 l 53 555 l 53 585 q 55 729 53 648 l 55 729 l 54 730 l 81 732 q 246 739 208 739 l 246 739 l 474 739 q 667 690 590 739 l 667 690 q 712 627 695 667 q 729 538 729 588 l 729 538 q 600 375 729 442 l 600 375 q 712 310 673 354 q 750 202 750 266 l 750 202 q 649 30 750 89 l 649 30 q 460 -14 574 -14 l 460 -14 l 314 -12 q 64 -16 220 -12 l 64 -16 q 51 212 51 13 q 53 545 51 411 m 339 136 l 357 136 q 483 225 483 136 l 483 225 q 449 300 483 281 l 449 300 q 355 318 418 316 l 355 318 l 341 318 l 332 291 q 329 192 329 241 q 339 136 329 144 l 339 136 m 462 463 l 462 463 q 472 508 472 481 l 472 508 q 435 577 472 559 q 358 594 398 594 q 318 565 318 594 l 318 565 q 321 458 318 513 l 321 458 l 322 432 q 343 410 323 414 l 343 410 l 367 413 q 462 463 441 422"},Y:{ha:744,o:"m 663 736 l 747 736 l 763 736 q 771 724 768 734 l 771 724 l 756 695 l 756 696 l 724 635 q 631 458 652 502 l 631 458 l 615 426 q 523 243 588 374 l 523 243 q 522 193 522 227 l 522 193 l 522 -8 q 513 -16 520 -16 l 513 -16 l 233 -18 q 222 13 222 -4 l 222 13 l 223 74 l 223 88 l 224 103 l 224 139 q 172 357 224 241 l 172 357 q 139 426 161 382 l 139 426 l 66 572 q 51 602 63 577 q 23 654 38 626 l 23 654 l 23 654 q -16 733 -16 713 l -16 733 q 0 735 -16 735 l 0 735 l 125 735 q 282 734 229 735 l 282 734 q 363 499 297 731 l 363 499 l 385 421 q 490 733 435 554 l 490 733 q 563 737 491 737 l 563 737 l 625 737 q 663 736 647 737 l 663 736"},E:{ha:638,o:"m 55 534 l 56 604 l 53 733 q 57 731 54 733 l 57 731 q 616 738 428 738 l 616 738 q 619 735 618 737 l 619 735 l 619 598 q 618 565 619 578 l 618 565 q 589 557 615 557 l 589 557 l 585 557 q 339 561 467 557 l 339 561 q 338 545 339 557 q 336 529 337 534 l 336 529 l 334 511 q 331 446 332 492 l 331 446 l 482 450 q 539 451 521 451 l 539 451 l 546 451 q 585 449 576 451 q 595 439 595 447 l 595 439 l 594 435 l 594 423 l 597 298 l 596 297 l 596 298 q 359 291 448 291 l 359 291 l 336 291 l 336 172 l 601 181 q 629 174 623 181 l 629 174 q 628 138 628 162 l 628 138 l 632 5 q 621 -9 632 -7 l 621 -9 l 459 -7 q 269 -11 411 -7 l 269 -11 l 188 -13 q 63 -16 104 -16 l 63 -16 l 61 -15 l 62 -15 q 52 -5 57 -10 l 52 -5 l 52 12 l 55 534"},P:{ha:746,o:"m 57 59 l 57 323 l 58 523 l 58 727 q 67 728 59 728 l 67 728 l 85 728 q 101 729 96 728 l 101 729 l 162 731 q 198 732 185 732 l 198 732 l 275 732 l 419 735 q 483 733 448 735 l 483 733 l 487 733 q 508 734 503 734 l 508 734 q 675 672 605 734 l 675 672 q 728 595 708 642 q 748 498 748 548 q 737 413 748 448 q 711 354 727 378 l 711 354 q 461 238 646 255 l 461 238 l 356 234 q 351 52 351 117 l 351 52 l 352 37 l 352 -3 q 344 -12 350 -10 l 344 -12 l 65 -17 q 57 59 57 7 l 57 59 m 484 532 l 484 532 q 381 587 465 583 l 381 587 q 347 587 369 587 l 347 587 q 340 443 341 587 l 340 443 l 339 407 l 340 377 q 446 403 400 378 q 492 492 492 427 l 492 492 q 484 532 492 519"},R:{ha:762,o:"m 206 733 l 273 734 l 430 736 q 520 734 479 736 l 520 734 q 686 683 629 731 q 743 546 743 634 l 743 546 q 707 442 743 485 q 603 366 671 399 l 603 366 q 734 200 711 332 l 734 200 q 743 134 740 171 q 748 84 746 97 l 748 84 l 753 60 q 767 -4 761 16 l 767 -4 l 765 -5 q 613 -11 682 -11 q 492 -8 544 -11 l 492 -8 l 489 -8 q 457 136 474 -8 l 457 136 l 454 157 q 435 229 452 210 q 377 248 418 248 l 377 248 l 371 247 l 345 247 l 345 99 l 345 83 l 345 -6 q 338 -12 344 -11 l 338 -12 q 186 -14 284 -14 q 57 -15 88 -14 l 57 -15 l 54 -14 l 53 -14 q 50 -13 52 -14 l 50 -13 l 51 31 l 51 46 l 53 249 l 53 284 l 53 321 l 54 447 l 54 464 l 53 575 q 55 730 53 575 l 55 730 q 83 734 55 734 l 83 734 l 114 734 l 144 734 l 206 733 m 770 -2 l 770 -2 l 767 -4 l 767 -3 q 770 -2 767 -2 m 767 -4 l 767 -4 l 767 -4 q 767 -4 767 -4 l 767 -4 m 454 575 l 454 575 q 375 588 424 588 l 375 588 l 347 588 q 342 506 342 580 q 344 406 342 431 l 344 406 q 497 511 497 409 l 497 511 q 454 575 497 555"},U:{ha:789,o:"m 754 407 l 755 378 l 753 241 q 733 130 753 178 q 680 52 713 82 l 680 52 q 413 -30 589 -30 q 138 56 236 -30 l 138 56 q 79 133 103 85 q 51 241 56 181 l 51 241 q 53 618 53 445 l 53 618 q 51 669 51 618 q 55 733 51 721 l 55 733 l 65 733 q 261 737 137 737 l 261 737 q 293 734 270 735 q 325 733 316 734 l 325 733 l 340 731 q 345 465 344 634 l 345 465 l 342 269 q 398 171 342 171 l 398 171 q 439 192 422 171 q 456 239 455 213 l 456 239 l 458 244 l 459 409 l 460 423 q 457 642 460 537 l 457 642 l 456 678 q 455 716 455 699 q 460 740 455 733 l 460 740 q 745 738 649 740 l 745 738 q 753 732 748 735 l 753 732 l 753 732 l 758 729 q 754 491 754 636 l 754 491 l 754 407"},C:{ha:760,o:"m 24 389 l 24 389 q 63 557 36 500 l 63 557 q 219 710 115 665 l 219 710 q 419 751 311 751 l 419 751 q 685 651 601 751 l 685 651 q 743 504 735 592 l 743 504 l 747 458 q 642 451 739 451 l 642 451 l 564 452 l 558 452 l 516 453 l 504 452 l 494 452 q 473 492 480 452 q 452 545 466 532 q 418 558 438 558 q 385 551 399 558 q 361 535 371 544 q 346 508 352 525 l 346 508 q 332 444 334 478 q 329 368 329 410 l 329 368 l 329 356 l 327 307 q 403 169 327 172 l 403 169 q 431 176 423 169 l 431 176 q 467 250 452 194 l 467 250 q 476 270 471 262 l 476 270 l 494 270 l 517 269 l 596 269 l 620 270 l 666 269 l 694 269 l 723 269 l 743 269 q 751 258 749 268 l 751 258 l 750 242 q 723 138 745 185 l 723 138 q 592 10 681 52 q 396 -32 503 -32 l 396 -32 q 117 78 210 -32 q 24 389 24 188"},T:{ha:644,o:"m 652 593 l 653 554 q 649 538 653 538 l 649 538 q 473 540 649 538 l 473 540 q 472 392 472 492 q 472 252 472 291 l 472 252 l 474 -7 q 464 -14 472 -14 l 464 -14 l 361 -13 l 361 -13 l 329 -13 l 239 -13 q 185 -13 203 -13 l 185 -13 l 177 -6 q 170 2 176 -5 l 170 2 q 174 193 170 45 l 174 193 l 179 453 l 178 465 q 172 522 175 513 q 159 532 168 531 q 146 533 150 533 l 146 533 l 126 532 l 5 534 q -1 591 -1 546 l -1 591 l 0 634 l 0 647 q -2 730 -1 725 l -2 730 q 2 729 -1 730 l 2 729 l 624 735 q 647 732 643 735 q 652 722 652 729 l 652 722 l 652 593"},I:{ha:411,o:"m 49 -1 l 50 52 q 56 190 50 151 l 56 190 q 62 618 56 402 l 62 618 q 60 680 60 649 l 60 680 l 60 696 q 58 723 58 711 q 61 738 58 735 l 61 738 q 244 732 165 732 q 352 735 322 732 l 352 735 q 353 727 353 733 l 353 727 l 350 727 l 350 550 l 353 152 q 354 145 353 148 l 354 145 l 354 144 q 356 138 356 141 l 356 138 l 360 -4 q 351 -13 357 -10 l 351 -13 l 334 -13 l 61 -17 q 48 -10 56 -15 l 48 -10 l 49 -1"},N:{ha:843,o:"m 794 342 l 794 342 l 794 309 l 794 128 l 795 42 l 795 18 l 795 -5 q 771 -9 792 -9 l 771 -9 l 759 -9 l 605 -11 q 460 -10 508 -11 l 460 -10 q 407 132 453 -2 l 407 132 l 313 379 l 296 377 l 295 327 l 295 195 l 297 63 l 297 8 q 288 -15 297 -14 l 288 -15 q 195 -14 239 -14 l 195 -14 l 180 -14 l 106 -16 l 97 -16 l 62 -17 l 60 -16 q 44 6 44 0 l 44 6 l 44 15 l 44 25 l 47 215 q 53 689 47 529 l 53 689 l 54 730 q 390 738 54 734 l 390 738 q 399 716 393 736 l 399 716 l 399 718 l 402 708 q 490 470 438 604 q 542 333 542 336 l 542 333 l 559 334 l 561 732 q 632 736 561 736 l 632 736 l 755 734 l 791 734 q 794 342 794 572"},a:{ha:769,o:"m 253 321 l 275 324 l 280 324 l 292 324 q 318 326 309 324 l 318 326 l 344 330 q 425 366 412 334 l 425 366 q 432 405 432 381 l 432 405 q 429 424 429 410 q 415 453 429 438 q 382 468 401 468 l 382 468 l 380 468 q 333 388 333 468 l 333 388 q 325 385 331 384 q 298 386 319 386 l 298 386 l 46 386 q 63 459 48 420 l 63 459 q 175 567 92 534 q 339 603 258 600 l 339 603 l 369 604 l 384 606 q 390 604 387 606 l 390 604 l 396 604 l 418 605 q 449 602 425 605 l 449 602 l 463 600 q 474 600 467 600 q 505 596 481 600 q 563 580 528 593 l 563 580 q 708 400 683 533 l 708 400 q 719 275 719 344 l 719 275 q 722 255 722 264 l 722 255 l 720 221 l 720 165 q 720 156 720 164 l 720 156 l 719 123 l 719 119 q 721 112 721 116 l 721 112 l 720 107 l 720 97 q 734 9 720 51 l 734 9 l 739 -1 l 519 -1 l 501 -1 q 471 -1 481 -1 l 471 -1 q 441 79 456 28 l 441 79 q 420 49 435 65 q 397 32 404 32 l 397 32 q 287 -8 325 -3 l 287 -8 q 227 -18 231 -18 q 223 -18 223 -18 l 223 -18 q 47 63 106 -18 l 47 63 q 17 160 17 105 l 17 160 q 127 305 17 278 l 127 305 q 237 319 156 312 l 237 319 l 253 321 m 436 196 l 436 211 l 436 227 q 432 273 436 251 l 432 273 q 401 260 421 268 q 368 248 380 253 q 346 230 356 243 q 336 194 336 217 q 350 153 336 172 q 382 135 365 135 l 382 135 q 434 161 418 135 l 434 161 l 435 166 l 436 196"},u:{ha:751,o:"m 337 584 l 337 537 l 336 227 q 372 177 336 177 l 372 177 q 402 230 402 177 l 402 230 l 402 583 l 563 584 l 722 584 l 722 0 l 449 0 l 426 80 q 254 -18 363 -18 l 254 -18 q 97 36 161 -18 l 97 36 l 97 40 q 77 57 89 42 q 58 84 64 73 l 58 84 q 26 253 26 142 l 26 253 l 27 269 l 27 583 l 182 583 l 337 584"},l:{ha:376,o:"m 31 0 l 30 767 l 154 767 q 330 766 211 767 l 330 766 l 330 0 l 31 0"}," ":{ha:350,o:""}},resolution:1e3,familyName:"Bowlby",ascender:1111,descender:-455,underlinePosition:0,underlineThickness:0,boundingBox:{yMin:-300,yMax:1e3,xMin:0,xMax:1e3}}});function Qh(e,t,i,r,a){let n=[0,1,2].map(x=>Math.ceil((i[x]-t[x])/r)+1),[s,o,l]=n,h=new Float32Array(s*o*l).fill(9),c=(x,T,w)=>x+s*(T+o*w),d=4;for(let x=0;x<l;x+=d)for(let T=0;T<o;T+=d)for(let w=0;w<s;w+=d){let p=e(t[0]+(w+1.5)*r,t[1]+(T+1.5)*r,t[2]+(x+1.5)*r),M=Math.abs(p)>r*4.6;for(let R=x;R<Math.min(l,x+d);R++)for(let A=T;A<Math.min(o,T+d);A++)for(let C=w;C<Math.min(s,w+d);C++)h[c(C,A,R)]=M?p:e(t[0]+C*r,t[1]+A*r,t[2]+R*r)}let f=new Int32Array(s*o*l).fill(-1),m=[],u=[],_=[],v=[],g=r*.6;for(let x=0;x<l-1;x++)for(let T=0;T<o-1;T++)for(let w=0;w<s-1;w++){let p=0,M=0,R=0,A=0,C=H=>h[c(w+(H&1),T+(H>>1&1),x+(H>>2&1))];for(let H=0;H<8;H++)for(let fe of[1,2,4])if(!(H&fe)){let _e=C(H),ee=C(H|fe);if(_e<0!=ee<0){let ae=_e/(_e-ee);M+=(H&1)+(fe===1?ae:0),R+=(H>>1&1)+(fe===2?ae:0),A+=(H>>2&1)+(fe===4?ae:0),p++}}if(!p)continue;let I=t[0]+(w+M/p)*r,D=t[1]+(T+R/p)*r,U=t[2]+(x+A/p)*r,B=e(I+g,D,U)-e(I-g,D,U),G=e(I,D+g,U)-e(I,D-g,U),F=e(I,D,U+g)-e(I,D,U-g),ie=Math.hypot(B,G,F)||1;B/=ie,G/=ie,F/=ie;let J=Math.min(1,Math.max(0,e(I+B*.16,D+G*.16,U+F*.16)/.16*.75+.25));f[c(w,T,x)]=m.length/3,m.push(I,D,U),u.push(B,G,F),_.push(...a(I,D,U,B,G,F,J))}let y=(x,T,w,p,M)=>{x<0||T<0||w<0||p<0||(M?v.push(x,T,w,x,w,p):v.push(x,w,T,x,p,w))};for(let x=1;x<l-1;x++)for(let T=1;T<o-1;T++)for(let w=1;w<s-1;w++){let p=h[c(w,T,x)]<0;p!==h[c(w+1,T,x)]<0&&y(f[c(w,T-1,x-1)],f[c(w,T,x-1)],f[c(w,T,x)],f[c(w,T-1,x)],p),p!==h[c(w,T+1,x)]<0&&y(f[c(w-1,T,x-1)],f[c(w-1,T,x)],f[c(w,T,x)],f[c(w,T,x-1)],p),p!==h[c(w,T,x+1)]<0&&y(f[c(w-1,T-1,x)],f[c(w,T-1,x)],f[c(w,T,x)],f[c(w-1,T,x)],p)}let b=new Vt;return b.setAttribute("position",new ft(m,3)),b.setAttribute("normal",new ft(u,3)),b.setAttribute("color",new ft(_,3)),b.setIndex(v),b}function Hn(e={}){let t=new ar({vertexColors:!e.color,color:e.color||"#fff",roughness:.56,metalness:0,clearcoat:.55,clearcoatRoughness:.38,envMapIntensity:1.05,emissive:"#ff5a10",emissiveIntensity:0}),i=(e.freq||9).toFixed(2),r=(e.amp||.5).toFixed(2);return t.customProgramCacheKey=()=>"crispy"+i+"_"+r,t.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOb;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOb=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOb; uniform mat3 normalMatrix;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float bl(vec3 p){float a=n3(p*${i});float b=n3(p*${i}*2.7+4.);return smoothstep(.35,.95,a)*.7+b*.35;}`).replace("#include <color_fragment>",`#include <color_fragment>
{float q=n3(vOb*3.1+2.),r=bl(vOb);diffuseColor.rgb*=mix(vec3(.62,.46,.38),vec3(1.22,1.16,1.05),smoothstep(.25,.75,q));diffuseColor.rgb*=.78+.42*r;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.012;float b0=bl(vOb);vec3 g=vec3(bl(vOb+vec3(e,0,0))-b0,bl(vOb+vec3(0,e,0))-b0,bl(vOb+vec3(0,0,e))-b0)/e;g=normalMatrix*g*.09*${r};normal=normalize(normal-(g-dot(g,normal)*normal));}`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
clearcoatNormal=normalize(mix(clearcoatNormal,normal,.55));`)},t}function cv(e=1.05){let t=new qt,i=[Zt($e(-.15,0,0),$e(.95,.5,.49)),Zt($e(-.6,.04,.06),$e(.5,.47,.43),.2),Zt($e(.36,.06,.03),$e(.52,.47,.43),.2),Zt($e(-.1,-.14,0),$e(.72,.42,.44),.2),Zt($e(.99,.13,0),$e(.38,.345,.32),.22),Zt($e(.97,-.02,.15),$e(.25,.23,.19),.14),Nr($e(1.1,.07,0),$e(1.44,.015,0),.2,.16,.14),Zt($e(1.49,.015,0),$e(.055,.175,.185),.035),Nr($e(1.02,-.17,0),$e(1.27,-.2,0),.14,.09,.1),Zt($e(1.12,.3,.15),$e(.12,.06,.1),.08),Zt($e(.47,-.18,.3),$e(.28,.3,.2),.16),Nr($e(.5,-.3,.33),$e(.76,-.63,.37),.16,.1,.12),Nr($e(.76,-.63,.37),$e(1.06,-.66,.36),.1,.078,.06),Zt($e(-.68,-.1,.29),$e(.36,.37,.23),.16),Nr($e(-.78,-.25,.33),$e(-1.03,-.56,.39),.2,.115,.12),Nr($e(-1.03,-.56,.39),$e(-1.36,-.6,.38),.11,.08,.06),r0($e(.79,.55,.27),$e(-.3,.85,.33),$e(1,.3,.25),$e(.27,.165,.058),.07)],r=Vo(i),a=(A,C,I)=>r(A,C,Math.abs(I)),n=vr("#E8842A"),s=vr("#B53C0E"),o=vr("#6A1A06"),l=vr("#2A0A04"),h=Hn({freq:7.5,amp:e}),c=Qh(a,$e(-1.56,-.86,-.68),$e(1.66,.92,.68),.031,(A,C,I,D,U,B,G)=>{let F=Ir(s,n,nr(-.35,.8,U*.75+.25+.12*Math.sin(A*4)));return F=Ir(F,o,(1-G)*.95),F=Ir(F,o,nr(.62,.86,C)*.8),F=Ir(F,l,Math.max(nr(1.02,1.1,A)*nr(-.5,-.56,C),nr(-1.27,-1.36,A)*nr(-.42,-.5,C))),F=Ir(F,vr("#F0A05A"),nr(1.46,1.5,A)*.55),F}),d=We(c,h);t.add(d);let f=xt("#2A0A06",.35,{clearcoat:1}),m=new li(1,28,20);for(let A of[1,-1])t.add(We(m,f,[1.537,.03,.068*A],[0,0,0],[.018,.05,.03]));let u=new Pn(Array.from({length:30},(A,C)=>{let I=C/29,D=I*Math.PI*3.6;return new O(-1.02-I*.3,.2+Math.sin(D)*.1+I*.1,Math.cos(D)*.1*(I<.1?I*10:1))})),_=Hn({color:"#A8380F"});t.add(We(new So(u,70,.034,10),_));let v=xt("#D9BE62",.38,{clearcoat:.5}),g=xt("#9A7A2C",.5);t.add(We(new oi(.062,.066,4.05,20),v,[.06,.02,0],[0,0,Math.PI/2]));for(let A of[-1.86,-1.5,1.74,2.02])t.add(We(new Dn(.065,.014,8,24),g,[A,.02,0],[0,Math.PI/2,0]));let y=new li(.15,32,24),b=y.attributes.position;for(let A=0;A<b.count;A++){let C=b.getY(A)/.15,I=Math.hypot(b.getX(A),b.getZ(A))/.15;b.setY(A,b.getY(A)-Math.sign(C)*.045*Math.exp(-I*I*9))}y.computeVertexNormals();let x=new qt;x.add(We(y,xt("#C40C1C",.22,{clearcoat:1,clearcoatRoughness:.05})),We(new oi(.009,.012,.09,8),xt("#4A2A12"),[.01,.15,0],[0,0,-.25]),We(m,xt("#2E9A3C",.4,{clearcoat:.6}),[.07,.17,.02],[.3,.2,.4],[.065,.01,.032])),x.position.set(1.42,-.255,0),x.rotation.set(.35,0,-.25),t.add(x);let T=new qt,w=new qt,p=xt("#fff",.12,{clearcoat:1}),M=xt("#120405",.08,{clearcoat:1}),R=[];for(let A of[1,-1]){T.add(We(new Dn(.066,.015,10,24,Math.PI),f,[1.2,.235,.243*A],[-.12*A,.72*A,Math.PI],[1,.7,1])),w.add(We(m,p,[1.17,.25,.205*A],[0,0,0],[.105,.115,.1]));let C=We(m,M,[1.232,.255,.262*A],[0,0,0],[.043,.048,.043]);R.push(C),w.add(C),w.add(We(new Au(.018,.13,6,10),f,[1.2,.4,.22*A],[.9*A,.4*A,-.95]))}for(let A of[1,-1])t.add(We(m,new ar({color:"#ff5c7a",roughness:.7,transparent:!0,opacity:.5,emissive:"#ff3b5c",emissiveIntensity:.08}),[1.22,.085,.292*A],[0,.45*A,0],[.085,.055,.02]));return w.visible=!1,t.add(T,w),{G:t,skin:h,tail:_,sleep:T,wake:w,pupils:R}}function uv(){let e=new Gl,t=(i,r,a,n)=>{let s=new Ot(new ni(...n),new Li({color:new Xe(i).multiplyScalar(r),side:Yt}));s.position.set(...a),s.lookAt(0,0,0),e.add(s)};return e.background=new Xe("#2b1512"),t("#fff2dc",9,[-2,6,4],[5,2.4]),t("#ffffff",5,[5,3,3],[1.2,4]),t("#ff7a2a",3.2,[0,-5,2],[8,3]),t("#7aa8ff",5,[-5,2,-5],[3,5]),t("#ffd9a0",2,[-6,0,4],[2,5]),e}function dv(){let e=(()=>{let o=7;return(l,h)=>(o=o*16807%2147483647,l+o/2147483647*(h-l))})(),t=(o,l,h=64)=>We(new _h(o.map(c=>new ve(...c)),h),l),i=new li(1,32,24),r=()=>t([[0,0],[1.15,0],[1.5,.12],[1.62,.2],[1.6,.235],[1.45,.17],[1.1,.06],[0,.06]],xt("#fff",.18,{clearcoat:1,side:Yt})),a=new qt;{let o=Vo([Zt($e(-.25,.5,0),$e(.72,.52,.56)),Zt($e(.15,.5,.05),$e(.62,.42,.46),.2),Nr($e(.4,.5,0),$e(1.12,.66,0),.33,.17,.22),Zt($e(-.7,.42,.1),$e(.35,.36,.38),.2)]);a.add(r(),We(Qh(o,$e(-1.3,-.2,-.8),$e(1.5,1.2,.8),.035,(h,c,d,f,m,u,_)=>Ir(Ir(vr("#A83A0C"),vr("#E58A2C"),nr(-.3,.9,m)),vr("#5A1705"),1-_+nr(.85,1.15,h)*.5)),Hn({freq:10,amp:.7})));let l=xt("#F2E2C4",.4,{clearcoat:.4});a.add(We(new oi(.075,.09,.5,18),l,[1.36,.72,0],[0,0,-1.36]),We(i,l,[1.6,.82,.06],[0,0,0],[.12,.1,.1]),We(i,l,[1.62,.72,-.06],[0,0,0],[.11,.1,.1]));for(let h=0;h<9;h++)a.add(We(i,xt("#3FA046",.5),[e(-1.2,1.1),.1,e(.75,1.15)],[e(0,3),e(0,3),0],[.1,.03,.06]))}let n=new qt;{let o=document.createElement("canvas");o.width=o.height=512;let l=o.getContext("2d");l.fillStyle="#E9B587",l.fillRect(0,0,512,512),l.translate(256,256);for(let u=0;u<1500;u++){let _=u/1500,v=_*21,g=_*236;l.fillStyle=`hsl(${18+Math.sin(v*5)*5},${52+Math.sin(u)*8}%,${(Math.floor(v/Math.PI)%2?58:80)+Math.sin(u*1.7)*4}%)`,l.beginPath(),l.arc(Math.cos(v)*g,Math.sin(v)*g,13,0,7),l.fill()}l.fillStyle="#4FA04A";for(let u=0;u<46;u++){let _=e(0,6.3),v=e(0,60);l.beginPath(),l.ellipse(Math.cos(_)*v,Math.sin(_)*v,9,4,_,0,7),l.fill()}l.lineWidth=20,l.strokeStyle="#7A2408",l.beginPath(),l.arc(0,0,246,0,7),l.stroke();let h=new mr(o);h.colorSpace=Xt,h.anisotropy=8;let c=new ar({map:h,roughness:.45,clearcoat:.7,clearcoatRoughness:.3}),d=Hn({color:"#B4440F",freq:8,amp:.8}),f=new ni(4.6,2.3,60,24),m=f.attributes.position;for(let u=0;u<m.count;u++){let _=m.getX(u),v=m.getY(u);m.setZ(u,.07*Math.cos(v*2.4)+.015*Math.sin(_*26)),m.setY(u,v*Math.sqrt(Math.max(.02,1-(_/2.4)**2)))}f.computeVertexNormals(),n.add(We(f,xt("#1F7A34",.4,{clearcoat:.5,side:Yt}),[0,-.05,.1],[-Math.PI/2,0,.1])),[[-.95,.62,-.2,.62],[-.1,.6,.1,.6],[.78,.56,.38,.56]].forEach(([u,_,v,g])=>{let y=new qt;y.add(We(new oi(g,g,.3,72,1,!0),d,[0,0,0],[Math.PI/2,0,0]),We(new hh(g*.985,72),c,[0,0,.15]),We(new Dn(g*.97,.045,12,72),d,[0,0,.15])),y.position.set(u,_,v),y.rotation.set(-.32,.3,u),n.add(y)})}let s=new qt;{let o=xt("#1b1718",.42,{metalness:.5,clearcoat:.4,side:Yt}),l=xt("#6A3A1A",.6),h=t([[0,0],[1.3,0],[1.62,.22],[1.7,.22],[1.7,.28],[1.58,.28],[1.26,.08],[0,.08]],o);h.scale.set(1,1,.78),s.add(h,We(new oi(1.75,1.75,.14,60),l,[0,-.09,0],[0,0,0],[1.12,1,.86]));let c=new In(1,1),d=c.attributes.position;for(let y=0;y<d.count;y++){let b=1+.22*Math.sin(d.getX(y)*9+d.getY(y)*7+d.getZ(y)*5);d.setXYZ(y,d.getX(y)*b,d.getY(y)*b,d.getZ(y)*b)}c.computeVertexNormals();let f=420,m=new Qr(c,xt("#ffffff",.4,{clearcoat:.7}),f),u=new jt,_=["#8E3F12","#B5601E","#6B2A0C","#CF8A3C","#A24A14","#C41E1E","#4F9E3A","#F0E2C8"];for(let y=0;y<f;y++){let b=e(0,6.283),x=Math.sqrt(e(0,1))*1.24,T=e(.055,.115),w=y<f*.86?Math.floor(e(0,5)):5+Math.floor(e(0,3));u.position.set(Math.cos(b)*x,.1+(1-(x/1.3)**2)*e(.1,.42),Math.sin(b)*x*.76),u.rotation.set(e(0,6),e(0,6),e(0,6)),u.scale.set(T,T*e(.5,.9),T*e(.7,1.2)),w>5&&u.scale.multiplyScalar(.7),u.updateMatrix(),m.setMatrixAt(y,u.matrix),m.setColorAt(y,new Xe(_[w]))}s.add(m);let v=Vo([Zt($e(0,0,0),$e(.5,.09,.42)),Zt($e(.34,-.01,.16),$e(.26,.07,.22),.12),Zt($e(-.34,-.01,.1),$e(.25,.07,.26),.12),Zt($e(.05,-.01,-.3),$e(.3,.07,.2),.12)]);s.add(We(Qh(v,$e(-.75,-.2,-.7),$e(.75,.25,.7),.035,()=>[1,.98,.94]),new ar({vertexColors:!0,roughness:.3,clearcoat:.8}),[.05,.53,.12],[.18,.2,0]),We(i,xt("#FF9D00",.12,{clearcoat:1}),[.05,.62,.14],[0,0,0],[.2,.15,.2]));let g=xt("#4C9A2A",.35,{clearcoat:.8});s.add(We(new li(.2,28,18,0,6.3,0,Math.PI/2),g,[1.05,.36,.55],[2.5,0,-.3]),We(new hh(.185,28),xt("#D9E27A",.25,{clearcoat:1}),[1.05,.37,.555],[-.62,0,-.3]))}return{pata:[a,"#F2B705",[0,.42,0],3.5],belly:[n,"#0B5B32",[0,.42,.1],3.75],sisig:[s,"#B80E22",[0,.16,0],3.75]}}var $e,i0,Zt,Nr,r0,Vo,vr,Ir,nr,xt,We,pv=Qt(()=>{bi(),$e=(e,t,i)=>[e,t,i],i0=(e,t,i)=>{let r=Math.max(i-Math.abs(e-t),0)/i;return Math.min(e,t)-r*r*i*.25},Zt=(e,t,i=.12)=>({k:i,f:(r,a,n)=>{r-=e[0],a-=e[1],n-=e[2];let s=Math.hypot(r/t[0],a/t[1],n/t[2]),o=Math.hypot(r/(t[0]*t[0]),a/(t[1]*t[1]),n/(t[2]*t[2]));return o<1e-6?-Math.min(...t):s*(s-1)/o}}),Nr=(e,t,i,r,a=.12)=>{let n=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=n[0]*n[0]+n[1]*n[1]+n[2]*n[2];return{k:a,f:(o,l,h)=>{o-=e[0],l-=e[1],h-=e[2];let c=Math.min(1,Math.max(0,(o*n[0]+l*n[1]+h*n[2])/s));return Math.hypot(o-n[0]*c,l-n[1]*c,h-n[2]*c)-(i+(r-i)*c)}}},r0=(e,t,i,r,a)=>{let n=d=>{let f=Math.hypot(...d);return d.map(m=>m/f)},s=n(t),o=n(i),l=s[0]*o[0]+s[1]*o[1]+s[2]*o[2];o=n(o.map((d,f)=>d-s[f]*l));let h=[s[1]*o[2]-s[2]*o[1],s[2]*o[0]-s[0]*o[2],s[0]*o[1]-s[1]*o[0]],c=Zt([0,0,0],r,a);return{k:a,f:(d,f,m)=>(d-=e[0],f-=e[1],m-=e[2],c.f(d*s[0]+f*s[1]+m*s[2],d*h[0]+f*h[1]+m*h[2],d*o[0]+f*o[1]+m*o[2]))}},Vo=e=>(t,i,r)=>{let a=e[0].f(t,i,r);for(let n=1;n<e.length;n++)a=i0(a,e[n].f(t,i,r),e[n].k);return a},vr=e=>{let t=new Xe(e);return[t.r,t.g,t.b]},Ir=(e,t,i)=>(i=Math.min(1,Math.max(0,i)),e.map((r,a)=>r+(t[a]-r)*i)),nr=(e,t,i)=>(i=Math.min(1,Math.max(0,(i-e)/(t-e))),i*i*(3-2*i)),xt=(e,t=.5,i={})=>new ar({color:e,roughness:t,...i}),We=(e,t,i=[0,0,0],r=[0,0,0],a=[1,1,1])=>{let n=new Ot(e,t);return n.position.set(...i),n.rotation.set(...r),n.scale.set(...a),n}});function sr(e,t,i,{n:r=260,v:a=60,c1:n=Gi(ko),c2:s=n,trail:o=10,life:l=2.4,g:h=9,drag:c=1.15,size:d=1.6,core:f=!0,gain:m=1.6,tw:u=.8,delay:_=0,flat:v=0,gap:g=.035}={}){let y=Ti(n,m),b=Ti(s,m),x=re(0,6);for(let T=0;T<r;T++){let w=1-2*(T+.5)/r,p=Math.sqrt(1-w*w),M=T*2.399963+x,R=f&&T%4===0,A=a*(R?.5:1)*re(.92,1.06),C=l*re(.75,1.15),I=R?b:y,D=Math.cos(M)*p*A,U=w*A*(1-v)+a*.06,B=Math.sin(M)*p*A;for(let G=0;G<o;G++)e.put(i.x,i.y,i.z,D,U,B,I,t+_,C,c,d*(G?.8:1.25),h,G*g,G?u:u*.5,2.6)}}function fv(e,t,i='400 200px "Bowlby One", Impact, sans-serif'){let r=document.createElement("canvas"),a=r.getContext("2d",{willReadFrequently:!0});a.font=i;let n=Math.ceil(a.measureText(e).width)+10;r.width=n,r.height=230,a.font=i,a.textBaseline="middle",a.fillStyle="#fff",a.fillText(e,5,115);let s=a.getImageData(0,0,n,230).data,o=[];for(let l=0;l<230;l+=t)for(let h=0;h<n;h+=t)s[(l*n+h)*4+3]>128&&o.push([(h-n/2)/n,(115-l)/n,1-l/230]);return o}function Wn(e,t,i,r,a,{c:n,step:s=7,life:o=2.6,g:l=3,size:h=1.8,drag:c=2.3,gain:d=1.8,trail:f=4,cols:m,z:u=0,tw:_=.6}={}){let v=Ti(n||Gi(ko),d),g=m&&m.map(y=>Ti(y,d));for(let[y,b,x]of fv(r,s)){let T=g?g[Math.min(g.length-1,Math.max(0,Math.floor((1-x-.16)*g.length*1.4+re(-.3,.3))))]:v,w=o*re(.85,1.15);for(let p=0;p<f;p++)e.put(i.x,i.y,i.z,y*a*c,b*a*c,re(-u,u)*c,T,t+(u?re(0,.1):0),w,c,h*re(.8,1.2),l,p*.05,_,p?6:0)}}function mv(e=256){let t=document.createElement("canvas");t.width=t.height=e;let i=t.getContext("2d"),r=i.createImageData(e,e),a=(o,l)=>{let h=Math.sin(o*127.1+l*311.7)*43758.5453;return h-Math.floor(h)},n=(o,l)=>{let h=Math.floor(o),c=Math.floor(l),d=o-h,f=l-c,m=d*d*(3-2*d),u=f*f*(3-2*f);return(a(h,c)*(1-m)+a(h+1,c)*m)*(1-u)+(a(h,c+1)*(1-m)+a(h+1,c+1)*m)*u};for(let o=0;o<e;o++)for(let l=0;l<e;l++){let h=l/e*2-1,c=o/e*2-1,d=Math.hypot(h,c*1.12),f=0,m=.5,u=3.2;for(let g=0;g<6;g++)f+=m*n(h*u+9,c*u+5),m*=.52,u*=2.05;let _=Math.max(0,Math.min(1,(1-d)*1.5+(f-.52)*1.9))*Math.max(0,Math.min(1,(1-d)*3.2)),v=(o*e+l)*4;r.data[v]=r.data[v+1]=Math.min(255,f*300),r.data[v+2]=Math.max(0,Math.min(255,(1-(c*.5+.5))*200+(f-.4)*260)),r.data[v+3]=255*_}i.putImageData(r,0,0);let s=new mr(t);return s.colorSpace=Zi,s.premultiplyAlpha=!1,s}var re,Gi,or,Oa,ec,Ti,ko,tc,a0=Qt(()=>{bi(),re=(e,t)=>e+Math.random()*(t-e),Gi=e=>e[Math.random()*e.length|0],or=Math.PI*2,Oa=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+17.1;a*=.5;}return s;}`,ec=class{constructor(e,t){this.n=e,this.i=0;let i=this.g=new Vt,r=(a,n)=>{let s=new gi(new Float32Array(e*n),n);return s.setUsage(eu),i.setAttribute(a,s),s};this.P=r("position",3),this.V=r("aV",3),this.C=r("aC",3),this.A=r("aA",4),this.B=r("aB",4);for(let a=0;a<e;a++)this.A.array[a*4]=-999;this.m=new Ft({transparent:!0,depthWrite:!1,blending:ji,uniforms:{t:{value:0},px:{value:t},mx:{value:60},gain:{value:1}},vertexShader:`attribute vec3 aV,aC;attribute vec4 aA,aB;uniform float t,px,mx;varying vec3 c;varying float a;
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float u=t-aA.x-aB.y,L=aA.y,k=aA.z;c=aC;a=0.;gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;if(u<0.||u>L)return;
      float e=1.-exp(-k*u);vec3 p=position+aV*e/k-vec3(0.,aB.x,0.)*(u/k-e/(k*k));vec4 mv=viewMatrix*vec4(p,1.);float q=u/L;
      a=(1.-q*q)*exp(-aB.y*aB.w);float tw=aB.z;if(tw>0.){float f=h(floor(t*22.)+aA.x*91.+position.x+aV.x*7.+aV.y*3.);a*=mix(1.,f*1.7,tw*smoothstep(.25,.6,q+step(50.,L)));}
      c*=1.+2.5*exp(-u*9.);a*=mix(1.,smoothstep(3.,75.,-mv.z),step(.3,aA.w));gl_Position=projectionMatrix*mv;float s=aA.w*px/-mv.z*(1.-.5*q)*(1.-.55*clamp(aB.y*2.,0.,1.));if(s<1.5){a*=max(s/1.5,.12);s=1.5;}gl_PointSize=min(s,mx);}`,fragmentShader:"uniform float gain;varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.||a<=0.)discard;float k=exp(-d*d*5.);gl_FragColor=vec4((c*k+vec3(1.)*pow(k,7.)*.7*dot(c,vec3(.4)))*a*gain,1.);}"}),this.o=new vo(i,this.m),this.o.frustumCulled=!1,this.lo=1/0,this.hi=-1}put(e,t,i,r,a,n,s,o,l,h,c,d=0,f=0,m=0,u=2.6){let _=this.i;this.i=(_+1)%this.n;let v=_*3,g=_*4;this.P.array[v]=e,this.P.array[v+1]=t,this.P.array[v+2]=i,this.V.array[v]=r,this.V.array[v+1]=a,this.V.array[v+2]=n,this.C.array[v]=s.r,this.C.array[v+1]=s.g,this.C.array[v+2]=s.b,this.A.array[g]=o,this.A.array[g+1]=l,this.A.array[g+2]=h,this.A.array[g+3]=c,this.B.array[g]=d,this.B.array[g+1]=f,this.B.array[g+2]=m,this.B.array[g+3]=u,this.lo=Math.min(this.lo,_),this.hi=Math.max(this.hi,_)}tick(e){this.m.uniforms.t.value=e;for(let[t,i]of[[this.P,3],[this.V,3],[this.C,3],[this.A,4],[this.B,4]])t.clearUpdateRanges(),this.hi>=0&&(t.addUpdateRange(this.lo*i,(this.hi-this.lo+1)*i),t.needsUpdate=!0);this.lo=1/0,this.hi=-1}wipe(){for(let e=0;e<this.n;e++)this.A.array[e*4]=-1e9;this.lo=0,this.hi=this.n-1}},Ti=(e,t=1)=>new Xe(e).multiplyScalar(t),ko=["#ffb429","#ff3b3b","#46ff7a","#ffe9c0","#ff5ec4","#ff7a1a","#4fc3ff","#b98cff"],tc=class{constructor(e,t,i){this.n=e,this.i=0;let r=new ni(1,1),a=this.g=new Ao;a.index=r.index,a.setAttribute("position",r.attributes.position),a.setAttribute("uv",r.attributes.uv);let n=(s,o)=>{let l=new Cr(new Float32Array(e*o),o);return a.setAttribute(s,l),l};this.P=n("aP",4),this.V=n("aV",4),this.L=n("aL",4),a.instanceCount=e;for(let s=0;s<e;s++)this.L.array[s*4]=-999;this.m=new Ft({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},map:{value:t},lp:{value:new O(0,-9999,0)},lc:{value:new Xe(0,0,0)},lr:{value:60},base:{value:new Xe("#0d0c1c")},top:{value:new Xe("#39446e")},hz:{value:new Xe(.03,.02,.045)},op:{value:1},near:{value:i?1.2:70}},vertexShader:"attribute vec4 aP,aV,aL;uniform float t,near;varying float vD;varying vec2 u;varying float a;varying vec3 w;void main(){u=uv;float q=t-aL.x;a=0.;gl_Position=vec4(2.);if(q<0.||q>aL.y)return;float f=q/aL.y,s=aP.w*(1.+aL.z*sqrt(f));vec3 c=aP.xyz+aV.xyz*(1.-exp(-q*.9))/.9;vec4 mv=viewMatrix*vec4(c,1.);float r=aV.w+q*.05*sign(aV.w-3.);vec2 p=position.xy*s;p=vec2(p.x*cos(r)-p.y*sin(r),p.x*sin(r)+p.y*cos(r));mv.xy+=p;w=c;vD=-mv.z;a=aL.w*min(1.,q*5.+step(500.,aL.y))*pow(1.-f,1.4)*smoothstep(near*.25,near*1.6,-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform sampler2D map;uniform vec3 lp,lc,base,top;uniform vec3 hz;uniform float lr,op;varying float vD;varying vec2 u;varying float a;varying vec3 w;void main(){vec4 m=texture2D(map,u);float al=m.a*a*op;if(al<.004)discard;float d=distance(w,lp)/lr;vec3 c=mix(base,top,smoothstep(.15,1.,m.b))*(.72+m.r*.4);c=mix(c,hz,1.-exp(-vD*.0011));c+=lc*(.45+m.r*.6)/(1.+d*d*4.);gl_FragColor=vec4(c,al);}"}),this.o=new Ot(a,this.m),this.o.frustumCulled=!1}put(e,t,i,r,a,n=[0,0,0],s=this.m.uniforms.t.value){let o=this.i*4;this.i=(this.i+1)%this.n,this.P.array.set([e.x,e.y,e.z,t],o),this.V.array.set([...n,re(0,or)],o),this.L.array.set([s,i,r,a],o),this.dirty=!0}tick(e){this.m.uniforms.t.value=e,this.dirty&&(this.P.needsUpdate=this.V.needsUpdate=this.L.needsUpdate=!0,this.dirty=!1)}wipe(){for(let e=0;e<this.n;e++)this.L.array[e*4]=-999;this.dirty=!0}}});function gv(e,t,i){let r=new Gl,a={S:r,u:{t:{value:0}}};r.fog=new mu("#0d0a1c",9e-4);let n=new Uo(e);a.env=n.fromScene(uv(),.04).texture,r.environment=a.env,r.environmentIntensity=.16,a.sky=new Ft({side:si,depthWrite:!1,fog:!1,uniforms:{t:a.u.t,lit:{value:new Xe(0,0,0)},glow:{value:1},md:{value:new O(.42,.36,-.83).normalize()}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform float t,glow;uniform vec3 lit,md;varying vec3 d;${Oa}
    float star(vec3 q,float s){vec3 p=q*s;vec3 a=abs(q);vec2 v=a.x>a.y&&a.x>a.z?p.yz/a.x:a.y>a.z?p.xz/a.y:p.xy/a.z;vec2 i=floor(v),f=fract(v)-.5;float h=h2(i+s);vec2 o=vec2(h2(i+3.1),h2(i+7.7))-.5;return step(.86,h)*smoothstep(.12,.0,length(f-o*.7))*max(0.,.55+.45*sin(t*(1.+h*3.)+h*60.))*(h-.8)*6.;}
    void main(){vec3 q=normalize(d);float y=q.y;vec3 c=mix(vec3(.035,.022,.06),vec3(.004,.006,.022),smoothstep(0.,.5,y));c+=vec3(.34,.12,.05)*exp(-max(y,0.)*9.)*glow*.75+vec3(.055,.032,.11)*exp(-max(y,0.)*3.2)*(.35+.65*glow);c=mix(c,vec3(.006,.006,.015),smoothstep(0.,-.12,y));
    float st=star(q,70.)+star(q,130.)*.6+star(q,34.)*1.5;float band=exp(-pow(dot(q,normalize(vec3(.5,.55,.6))),2.)*14.);vec2 sp=q.xz/(abs(y)+.35);c+=band*vec3(.05,.05,.11)*fbm(sp*4.+3.)*smoothstep(.0,.3,y);c+=st*smoothstep(-.02,.25,y)*vec3(.8,.88,1.)*(1.25-.75*glow);
    float m=dot(q,md);float disc=smoothstep(.99945,.9996,m);vec2 mu=(q-md*m).xy*90.;c+=disc*vec3(1.5,1.42,1.2)*(.62+.6*fbm(mu*1.6+4.))+vec3(.16,.17,.26)*pow(max(m,0.),900.)+vec3(.035,.04,.075)*pow(max(m,0.),40.);
    float cl=smoothstep(.5,.95,fbm(sp*vec2(1.3,2.2)+t*.006));c+=cl*(vec3(.02,.016,.035)+vec3(.12,.05,.03)*exp(-y*6.)*glow+lit*.09)*smoothstep(.02,.2,y);c+=lit*.02*exp(-max(y,0.)*2.);gl_FragColor=vec4(c*vec3(.34,.36,.44)+lit*.02,1.);}`});let s=new Ot(new li(10,48,32),a.sky);s.frustumCulled=!1,s.renderOrder=-10,r.add(s);let o=t?900:1500,l=new Ao().copy(new Si(1,1,1)),h=new Float32Array(o*4),c=new Float32Array(o*4);a.pow={value:new O(1,1,1)};let d=0,f=(W,te,Se,Z,ce,oe)=>{d>=o||(h.set([W,Hi+Z/2,te,oe],d*4),c.set([Se,Z,ce,Math.random()],d*4),d++)};for(let W=0;W<270;W++){let te=W%2,Se=te?230:-230,Z=Se+(Math.random()+Math.random()+Math.random()-1.5)*430,ce=-re(470,860),oe=Math.exp(-Math.pow((Z-Se)/130,2));f(Z,ce,re(16,34),26+Math.pow(Math.random(),1.5)*90+oe*re(40,190),re(16,34),Z>0?0:1)}for(let W=0;W<150;W++){let te=re(-900,900);f(te,-re(440,475),re(14,40),re(8,34),20,te>0?0:1)}for(;d<o;){let W=re(0,or),te=34+Math.pow(Math.random(),.75)*620,Se=Math.cos(W)*te,Z=Math.sin(W)*te;if(Z<-14-Math.abs(Se)*.06)continue;let ce=15;f(Math.round(Se/ce)*ce+re(-2,2),Math.round(Z/ce)*ce+re(-2,2),re(8,12),te<80?re(6,20):re(6,26)+(Math.random()<.05?re(20,60):0),re(8,12),2)}l.setAttribute("o",new Cr(h,4)),l.setAttribute("z",new Cr(c,4)),l.instanceCount=o,a.city=new Ft({uniforms:{t:a.u.t,pow:a.pow,lit:a.sky.uniforms.lit},vertexShader:"attribute vec4 o,z;uniform vec3 pow;varying vec3 n,wp;varying vec2 u;varying float r,p,dist,ht;void main(){n=normal;wp=o.xyz+position*z.xyz;r=z.w;u=abs(normal.x)>.5?vec2(wp.z,wp.y):vec2(wp.x,wp.y);float s=o.w<.5?pow.x:o.w<1.5?pow.y:pow.z;p=clamp((s*1.3-r)*6.,0.,1.);ht=position.y+.5;vec4 mv=viewMatrix*vec4(wp,1.);dist=-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:`uniform float t;uniform vec3 lit;varying vec3 n,wp;varying vec2 u;varying float r,p,dist,ht;${Oa}
    void main(){vec3 c=vec3(.007,.008,.016)*(1.+ht);c+=max(n.y,0.)*vec3(.012,.013,.024);c+=lit*(max(n.y,0.)*.03+max(-n.z,0.)*.0+.006);
    if(abs(n.y)<.5){float fy=3.4,fx=mix(2.2,4.2,fract(r*7.3));vec2 g=vec2(u.x/fx,(wp.y+${(-Hi).toFixed(1)})/fy),i=floor(g),f=fract(g);float h=h2(i+floor(r*999.));float on=step(mix(.62,.93,fract(r*13.7)),h);float w=smoothstep(.12,.2,f.x)*smoothstep(.88,.8,f.x)*smoothstep(.2,.28,f.y)*smoothstep(.85,.76,f.y);float aa=clamp(dist*.0011,0.,1.);w=mix(w,.3,aa);vec3 wc=mix(vec3(1.,.62,.26),mix(vec3(.72,.86,1.),vec3(1.,.82,.6),fract(r*5.1)),step(.55,fract(h*17.)));float fl=step(.985,h)*step(.5,fract(t*.7+h*9.));c+=wc*on*w*(.1+.55*fract(h*43.)*fract(h*43.))*p*(1.-fl);if(fract(r*31.)>.9&&ht>.975)c+=mix(vec3(1.,.15,.3),vec3(.2,.6,1.),step(.5,fract(r*57.)))*.4*p;}
    float hz=1.-exp(-dist*.00085);c=mix(c,vec3(.011,.0065,.015)*(.4+.6*p)+lit*.012,hz*.75);gl_FragColor=vec4(c,1.);}`});let m=new Ot(l,a.city);m.frustumCulled=!1,r.add(m);let u=t?2600:6e3,_=new Float32Array(u*3),v=new Float32Array(u*4);for(let W=0;W<u;W++){let te=30+Math.pow(Math.random(),.8)*800,Se=re(0,or),Z=Math.cos(Se)*te,ce=Math.sin(Se)*te,oe=2;if(Math.random()<.5?Z=(Math.round(Z/15)+.5)*15:ce=(Math.round(ce/15)+.5)*15,ce<-14){if(Math.random()<.75){W--;continue}ce=-re(436,442),Z=re(-900,900),oe=Z>0?0:1}_.set([Z,Hi+re(3,5),ce],W*3);let le=Math.random();v.set(le<.7?[1,.55,.2,oe]:le<.9?[1,.85,.6,oe]:[.4,.7,1,oe],W*4)}let g=new Vt;g.setAttribute("position",new gi(_,3)),g.setAttribute("c",new gi(v,4)),a.lamp=new Ft({transparent:!0,depthWrite:!1,blending:ji,uniforms:{pow:a.pow,px:{value:700}},vertexShader:"attribute vec4 c;uniform vec3 pow;uniform float px;varying vec3 k;void main(){float s=c.w<.5?pow.x:c.w<1.5?pow.y:pow.z;float r=fract(sin(position.x*12.9+position.z*78.2)*43758.5);k=c.rgb*clamp((s*1.3-r)*6.,0.,1.)*2.6;vec4 mv=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(3.6*px/-mv.z,1.7,16.);}",fragmentShader:"varying vec3 k;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(k*exp(-d*d*4.)*step(d,1.),1.);}"});let y=new vo(g,a.lamp);y.frustumCulled=!1,r.add(y);let b=t?512:1024;a.sea=new Zh(new ni(4200,2600),{textureWidth:b,textureHeight:b,clipBias:.02,multisample:0,shader:{name:"dagat",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},lit:{value:new Xe}},vertexShader:"uniform mat4 textureMatrix;varying vec4 q;varying vec3 w;void main(){q=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t;uniform vec3 lit;varying vec4 q;varying vec3 w;${Oa}
    void main(){vec3 V=cameraPosition-w;float D=length(V);V/=D;float fr=.03+.97*pow(1.-max(V.y,0.),4.);vec2 p=w.xz;float a=n2(p*.16+vec2(t*.35,t*.22))+.5*n2(p*.43-vec2(t*.5,-t*.3))+.25*n2(p*1.3+t*.8)-.87,b=n2(p*.16+vec2(-t*.3,t*.27)+40.)+.5*n2(p*.43+vec2(t*.4,t*.35)+9.)+.25*n2(p*1.3-t*.7)-.87;vec2 uv=q.xy/q.w,k=vec2(a*.012,b*.055)*(.45+.55*clamp(60./D,0.,1.));vec3 c=vec3(0.);for(int i=0;i<6;i++){float f=float(i)/5.-.5;c+=texture2D(tDiffuse,uv+k+vec2(a*.004*f,f*.05)).rgb;}c/=6.;c=min(c,vec3(5.));float sp=smoothstep(.5,.8,a+b);c=c*fr*1.9+vec3(.003,.005,.012)+sp*vec3(.02,.025,.04)*fr+lit*.012*fr;c=mix(c,vec3(.03,.016,.032),(1.-exp(-D*.0006))*.35);gl_FragColor=vec4(c,1.);}`}}),a.sea.rotation.x=-Math.PI/2,a.sea.position.set(0,Hi,-1322),r.add(a.sea);let x=We(new ni(4200,2400),new Li({color:"#050509"}),[0,Hi-.1,1188],[-Math.PI/2,0,0]);r.add(x);let T=new qt;a.roof=T;let w=xt("#5a5250",.82,{envMapIntensity:.6});w.onBeforeCompile=W=>{W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;${Oa}`).replace("#include <color_fragment>",`#include <color_fragment>
float q=fbm(vW.xz*1.3+vW.y),w=fbm(vW.xz*7.+vW.y*5.);diffuseColor.rgb*=.45+.75*q+.35*(w-.5);vec2 tl=abs(fract(vW.xz/1.4)-.5);diffuseColor.rgb*=mix(1.,.45,smoothstep(.485,.496,max(tl.x,tl.y)));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.22,.9,smoothstep(.38,.6,q));`)},T.add(We(new Si(17,26,15),w,[0,-13,.5]));let p=xt("#6d4a3c",.85);for(let[W,te,Se,Z]of[[0,-6.8,17,.3],[-8.4,.5,.3,15],[8.4,.5,.3,15]])T.add(We(new Si(Se,.85,Z),p,[W,.42,te]),We(new Si(Se+.12,.08,Z+.12),w,[W,.88,te]));let M=document.createElement("canvas");M.width=1024,M.height=512;{let W=M.getContext("2d");for(let te=0;te<5;te++){let Se=30+te*3%11;W.fillStyle=`hsl(${20+te*2},48%,${Se*.62}%)`,W.fillRect(0,te*103,1024,101);for(let Z=0;Z<90;Z++){W.strokeStyle=`rgba(${Math.random()<.5?"20,8,2":"190,120,60"},${re(.04,.16)})`,W.lineWidth=re(.5,2.5);let ce=te*103+re(2,99);W.beginPath(),W.moveTo(0,ce),W.bezierCurveTo(340,ce+re(-9,9),680,ce+re(-9,9),1024,ce+re(-6,6)),W.stroke()}}}let R=new mr(M);R.colorSpace=Xt,R.anisotropy=8;let A=new ar({map:R,roughness:.42,clearcoat:.45,clearcoatRoughness:.35});T.add(We(new Gn(3.1,.07,1.15,4,.02),A,[.15,.74,0]));let C=xt("#3a2010",.6);for(let W of[-1.25,1.55])for(let te of[-.45,.45])T.add(We(new Si(.08,.72,.08),C,[W,.36,te]));let I=new ni(2,.62,90,16),D=I.attributes.position;for(let W=0;W<D.count;W++){let te=D.getX(W),Se=D.getY(W);D.setZ(W,.012*Math.cos(Se*9)+.003*Math.sin(te*95)),D.setY(W,Se*Math.pow(Math.max(.02,1-Math.pow(Math.abs(te)/1.02,3)),.5))}I.computeVertexNormals(),T.add(We(I,xt("#1c7a35",.32,{clearcoat:.8,side:Yt}),[.72,.785,.06],[-Math.PI/2,0,0]));{let W=110,te=new Float32Array(W*4),Se=new Float32Array(W*4),Z=new Ao().copy(new Si(1,1,1));for(let oe=0;oe<W;oe++){let le=re(-85,85),rt=-re(24,150),P=re(-15,-3)-(Math.abs(le)<14?5:0),S=P-Hi;te.set([le,Hi+S/2,rt,le>0?0:1],oe*4),Se.set([re(4,10),S,re(4,9),Math.random()],oe*4)}Z.setAttribute("o",new Cr(te,4)),Z.setAttribute("z",new Cr(Se,4)),Z.instanceCount=W;let ce=new Ot(Z,a.city);ce.frustumCulled=!1,T.add(ce)}{let W=(Z,ce,oe)=>{let le=document.createElement("canvas");le.width=Z,le.height=ce;let rt=le.getContext("2d"),P=rt.createRadialGradient(Z/2,ce/2,0,Z/2,ce/2,Z/2);oe.forEach(([X,ue])=>P.addColorStop(X,ue)),rt.fillStyle=P,rt.fillRect(0,0,Z,ce);let S=new mr(le);return S.colorSpace=Xt,S},te=W(256,256,[[0,"rgba(255,255,255,1)"],[.45,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]);for(let[Z,ce,oe,le,rt,P,S]of[[0,-9,-38,150,20,"#5a3a9a",.09],[-20,-10,-85,230,34,"#27509a",.11],[30,-6,-190,520,80,"#b0472e",.09],[0,6,-380,1100,150,"#3a2c78",.12]])T.add(We(new ni(le,rt),new Li({map:te,color:P,transparent:!0,opacity:S,depthWrite:!1,blending:ji,fog:!1}),[Z,ce,oe]));let Se=W(128,128,[[0,"rgba(255,255,255,.95)"],[.55,"rgba(255,255,255,.6)"],[.72,"rgba(255,255,255,.75)"],[1,"rgba(255,255,255,0)"]]);for(let[Z,ce,oe,le,rt,P]of[[-2.05,2.86,2.2,.2,"#ffb04a",.5],[-1.74,2.62,2,.11,"#ff7a3a",.55],[-2.3,2.45,1.8,.15,"#ffd98a",.35],[2,2.9,2.1,.22,"#ffc04a",.45],[1.72,2.66,2.3,.1,"#ff5a3a",.55],[2.32,2.38,1.7,.14,"#ffe0a0",.35],[-.78,3.6,2.2,.14,"#ffb04a",.45],[.82,3.66,2,.17,"#ffd98a",.4]])T.add(We(new ni(le,le),new Li({map:Se,color:rt,transparent:!0,opacity:P,depthWrite:!1,blending:ji,fog:!1}),[Z,ce,oe]))}let U=dv(),B=(W,te,Se,Z,ce=0)=>{let oe=U[W][0];oe.scale.setScalar(Z),oe.position.set(te,.8,Se),oe.rotation.y=ce,T.add(oe)};B("sisig",.38,.16,.125,.2),B("pata",.98,.08,.13,.5),U.belly[0].children[0].visible=!1,B("belly",1.44,.12,.115,-.25);{let W=new li(1,28,20),te=[["#ff7a10",.055,9],["#4a1030",.024,26],["#9ac43a",.05,5],["#e8b820",.06,4]];for(let[Se,Z,ce]of te){let oe=new Qr(W,xt(Se,.35,{clearcoat:.8}),ce),le=new jt;for(let rt=0;rt<ce;rt++){let P=re(0,or),S=Math.sqrt(Math.random())*.15;le.position.set(-.98+Math.cos(P)*S,.84+Z+re(0,.09)*(1-S*5),.12+Math.sin(P)*S),le.scale.setScalar(Z),le.updateMatrix(),oe.setMatrixAt(rt,le.matrix)}T.add(oe)}T.add(We(new _h([[0,0],[.1,0],[.19,.06],[.215,.1],[.205,.1],[.18,.065],[.09,.015],[0,.015]].map(Se=>new ve(...Se)),48),xt("#d8c8a8",.3,{clearcoat:1,side:Yt}),[-.98,.78,.12]))}let G=new qt;a.lap=G;let F=xt("#8d9099",.28,{metalness:.9,envMapIntensity:2.2}),ie=xt("#08080a",.3,{clearcoat:.6});G.add(We(new Gn(.92,.026,.6,4,.012),F,[0,.013,0]));{let W=document.createElement("canvas");W.width=900,W.height=380;let te=W.getContext("2d");te.fillStyle="#101014",te.fillRect(0,0,900,380);for(let Z=0;Z<5;Z++)for(let ce=0;ce<14;ce++)te.fillStyle="#24242b",te.beginPath(),te.roundRect(12+ce*62.8,12+Z*73,56,64,9),te.fill(),te.fillStyle="rgba(255,190,120,.8)",te.fillRect(35+ce*62.8,38+Z*73,10,10);let Se=new mr(W);Se.colorSpace=Xt,G.add(We(new ni(.82,.31),new ar({map:Se,roughness:.5,emissiveMap:Se,emissive:"#fff",emissiveIntensity:.3}),[0,.0275,-.09],[-Math.PI/2,0,0])),G.add(We(new ni(.3,.17),xt("#7b7e87",.25,{metalness:.8}),[0,.0272,.18],[-Math.PI/2,0,0]))}let J=new qt;J.position.set(0,.024,-.29),J.rotation.x=-.2,J.add(We(new Gn(.92,.62,.018,4,.009),F,[0,.31,-.01]),We(new Gn(.905,.605,.004,2,.002),ie,[0,.31,0])),a.cv=document.createElement("canvas"),a.cv.width=1024,a.cv.height=660,a.ct=new mr(a.cv),a.ct.colorSpace=Xt,a.ct.anisotropy=8,a.screen=We(new ni(.875,.564),new Li({map:a.ct,color:new Xe(1.15,1.15,1.15)}),[0,.312,.004]),J.add(a.screen),(()=>{{let W=new qt,te=xt("#ffd21f",.4,{clearcoat:.5}),Se=xt("#ff7a1a",.45),Z=xt("#101010",.2),ce=We(new li(.085,24,18),te,[0,.07,0]);ce.scale.set(1.15,.85,1);let oe=We(new li(.024,16,12),Se,[.105,.155,0]);oe.scale.set(1.3,.5,1),W.add(ce,oe,We(new li(.035,16,12),te,[-.095,.1,0]),We(new li(.056,24,18),te,[.045,.165,0]),We(new li(.011,8,8),Z,[.085,.185,.033]),We(new li(.011,8,8),Z,[.085,.185,-.033]),We(new oi(0,.033,.085,20),xt("#d3122c",.45),[.035,.25,0],[0,0,.18]),We(new li(.012,10,8),xt("#ffc81e",.3),[.027,.294,0])),W.position.set(-.74,.776,.43),W.rotation.y=-.9,T.add(W)}{let W=document.createElement("canvas");W.width=300,W.height=240;let te=W.getContext("2d");te.fillStyle="#ffd84a",te.fillRect(0,0,300,240),te.fillStyle="#3a0710",te.textAlign="center",te.font='800 62px "Baloo 2", sans-serif',te.fillText("HUWAG",150,100),te.fillText("I-DEPLOY",150,175);let Se=new mr(W);Se.colorSpace=Xt,J.add(We(new ni(.17,.136),new ar({map:Se,roughness:.7,emissiveMap:Se,emissive:"#fff",emissiveIntensity:.22}),[.39,.57,.016],[0,0,-.13]))}{let W=new qt,te=new In(1,2),Se=te.attributes.position;for(let ce=0;ce<Se.count;ce++){let oe=Se.getX(ce),le=Se.getY(ce),rt=Se.getZ(ce),P=1+.3*Math.sin(oe*8+le*5)*Math.sin(rt*7+oe*3);Se.setXYZ(ce,oe*P,le*P,rt*P)}te.computeVertexNormals();let Z=xt("#e59b3a",.55,{clearcoat:.4,emissive:"#5a2405",emissiveIntensity:.5});for(let ce=0;ce<22;ce++){let oe=We(te,Z,[-.62+ce*.062+re(-.015,.015),1.57+re(-.05,.05),-1.75+re(-.05,.05)],[re(0,6),re(0,6),re(0,6)],[re(.07,.11),re(.035,.06),re(.055,.085)]);W.add(oe)}W.visible=!1,a.chich=W,T.add(W)}})(),G.add(J),G.position.set(-.33,.776,.14),G.rotation.y=.06,T.add(G);let H=xt("#26201e",.55,{metalness:.7,side:Yt});T.add(We(new oi(.42,.42,2.3,40,1,!0,Math.PI*.5,Math.PI),H,[.15,.72,-1.75],[0,0,Math.PI/2]));for(let W of[-.9,1.2])T.add(We(new oi(.025,.025,.5,8),H,[W,.2,-1.55]),We(new oi(.025,.025,.5,8),H,[W,.2,-1.95]));a.coal=new Ft({uniforms:{t:a.u.t,k:{value:1}},vertexShader:"varying vec3 w,n;void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t,k;varying vec3 w,n;${Oa} void main(){float h=fbm(w.xz*17.+vec2(t*.1,w.y*14.-t*.22));float e=smoothstep(.44,.74,h)*(1.1-.75*max(n.y,0.));gl_FragColor=vec4(vec3(.018,.014,.013)*(1.+n.y)+vec3(1.5,.24,.025)*e*e*k+vec3(.7,.4,.1)*pow(e,6.)*k,1.);}`});{let W=new Qr(new In(1,1),a.coal,260),te=new jt;for(let Se=0;Se<260;Se++){let Z=re(-.33,.33);te.position.set(re(-.95,1.25),.47+Math.abs(Z)*.5+re(0,.1),-1.75+Z),te.scale.set(re(.04,.085),re(.035,.06),re(.04,.08)),te.rotation.set(re(0,6),re(0,6),0),te.updateMatrix(),W.setMatrixAt(Se,te.matrix)}T.add(W)}let fe=xt("#b99a4a",.5);for(let W of[-1.02,1.32]){T.add(We(new oi(.04,.05,1.5,12),fe,[W,.74,-1.75]));for(let te of[1,-1])T.add(We(new oi(.026,.03,.34,10),fe,[W,1.56,-1.75+.09*te],[.55*te,0,0]))}a.pig=cv(.28),a.rig=new qt,a.rig.rotation.order="ZYX",a.rig.add(a.pig.G),a.rig.scale.setScalar(.6),a.home=new O(.12,1.57,-1.75),a.rig.position.copy(a.home),a.rig.traverse(W=>{W.castShadow=!0}),r.add(a.rig),a.pig.G.traverse(W=>{W.isMesh&&W.layers.set(1)});let _e=xt("#3b3f46",.4,{metalness:.7}),ee=i?2.5:5.6;for(let W of[-ee,ee])T.add(We(new oi(.05,.06,3.6,12),_e,[W,1.8,-4.4]),We(new oi(.05,.06,3.6,12),_e,[W*1.02,1.8,2.2]));let ae=[[[-ee,3.5,-4.4],[ee,3.5,-4.4],1.15],[[-ee,3.5,-4.4],[-ee*1.02,3.5,2.2],.7],[[ee,3.5,-4.4],[ee*1.02,3.5,2.2],.7]],Ne=[],ke=xt("#0a0a0a",.7);for(let[W,te,Se]of ae){let Z=le=>new O(W[0]+(te[0]-W[0])*le,W[1]-Se*4*le*(1-le),W[2]+(te[2]-W[2])*le),ce=Array.from({length:30},(le,rt)=>Z(rt/29));T.add(We(new So(new Pn(ce),60,.009,5),ke));let oe=i?11:19;for(let le=1;le<oe;le++){let rt=Z(le/oe);rt.y-=.09,Ne.push(rt)}}Ne.sort((W,te)=>W.x-te.x),a.bulbs=new Qr(new li(.052,14,12),new Li({color:"#fff"}),Ne.length),a.bulbs.pos=Ne;{let W=new jt;Ne.forEach((te,Se)=>{W.position.copy(te),W.updateMatrix(),a.bulbs.setMatrixAt(Se,W.matrix),a.bulbs.setColorAt(Se,new Xe(3.6,1.75,.6))})}T.add(a.bulbs);{let W=a.sea.onBeforeRender;a.sea.onBeforeRender=(...te)=>{a.seaOn!==!1&&W.apply(a.sea,te)}}a.parols=[];let je=(()=>{let W=[],te=[];for(let Z=0;Z<5;Z++){let ce=Math.PI/2+Z/5*or,oe=or/5/2,le=[Math.cos(ce)*1,Math.sin(ce)*1,0];for(let rt of[1,-1]){let P=[Math.cos(ce+oe*rt)*.42,Math.sin(ce+oe*rt)*.42,0];for(let S of[.3,-.3])W.push(...rt*S>0?[0,0,S,...le,...P]:[0,0,S,...P,...le]),te.push(...rt*S>0?[0,.5,1,.5,.42,rt>0?1:0]:[0,.5,.42,rt>0?1:0,1,.5])}}let Se=new Vt;return Se.setAttribute("position",new ft(W,3)),Se.setAttribute("uv",new ft(te,2)),Se.computeVertexNormals(),Se})(),Te=i?[[-1.35,2.28,-4.3,.36],[1.35,2.28,-4.3,.36],[-2.4,2,-1.6,.3],[2.4,2,-1.6,.3]]:[[-3.1,2.18,-4.3,.42],[3.1,2.18,-4.3,.42],[-4.6,2.35,-2.2,.4],[4.6,2.35,-2.2,.4],[-1.25,1.98,-4.35,.28],[1.45,1.98,-4.35,.28]],nt=[["#ff2a3a","#ffd23a"],["#18b85a","#ffe9a0"],["#ff4fa8","#ffd23a"],["#2a7bff","#fff0b0"],["#ffb020","#ff3030"],["#a044ff","#ffd0f0"]];Te.forEach(([W,te,Se,Z],ce)=>{let oe=new qt,le=new Ft({side:Yt,uniforms:{t:a.u.t,on:{value:1},a:{value:new Xe(nt[ce][0])},b:{value:new Xe(nt[ce][1])}},vertexShader:"varying vec2 u;varying vec3 n;void main(){u=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,on;uniform vec3 a,b;varying vec2 u;varying vec3 n;void main(){float r=u.x,w=.5+.5*sin(r*13.-t*3.2);vec3 c=mix(a,b,smoothstep(.35,.65,w));float rib=smoothstep(.02,.05,abs(fract(r*5.)-.5)*.2+.02)*smoothstep(0.,.05,abs(u.y-.5)+.01);c*=mix(1.0,.42,r)*(.72+.35*normalize(n).z)*mix(.4,1.,rib);gl_FragColor=vec4(c*on+a*.02,1.);}"});oe.add(new Ot(je,le));let rt=new Li({color:new Xe(nt[ce][1]).multiplyScalar(.8)});oe.add(new Ot(new Dn(1.06,.025,8,60),rt));for(let P of[-1,1])for(let S=0;S<7;S++)oe.add(We(new ni(.035,.75),le,[P*.62+(S-3)*.035,-1.18,0],[0,0,P*.06+(S-3)*.03]));oe.position.set(W,te,Se),oe.scale.setScalar(Z),T.add(oe),a.parols.push({g:oe,m:le,ring:rt,rc:rt.color.clone()}),T.add(We(new oi(.005,.005,.9,4),ke,[W,te+Z*1.05+.4,Se]))});let tt=new t0($h),Ee=new qt,ze=i?.56:1,he=1.4*ze;a.letters=[];let Me=new li(.034*Math.sqrt(ze),10,8),me=(W,te)=>{let Se=[...W].map(oe=>{let le=tt.generateShapes(oe,he);return{c:oe,sh:le,w:$h.glyphs[oe].ha/1e3*he}}),Z=Se.reduce((oe,le)=>oe+le.w*1.02,0),ce=-Z/2;return Se.forEach(oe=>{let le=new qt,rt=new Du(oe.sh,{depth:.2*ze,bevelEnabled:!0,bevelSize:.018*ze,bevelThickness:.03*ze,bevelSegments:3,curveSegments:10}),P=new ar({color:"#8a0614",roughness:.75,emissive:"#ff1c1c",emissiveIntensity:.85,envMapIntensity:2}),S=xt("#d79a3a",.24,{metalness:1,envMapIntensity:5});le.add(new Ot(rt,[P,S]));let X=[];oe.sh.forEach(k=>[k,...k.holes].forEach($=>{let Ie=$.getLength(),Qe=Math.max(6,Math.round(Ie/(.125*ze)));$.getSpacedPoints(Qe).slice(0,-1).forEach(L=>X.push(L))}));let ue=oe.w/2,ne=he*.36,Le=new Qr(Me,new Li,X.length),Pe=new jt;X.forEach((k,$)=>{Pe.position.set(k.x+(ue-k.x)*.055,k.y+(ne-k.y)*.055,.25*ze),Pe.updateMatrix(),Le.setMatrixAt($,Pe.matrix),Le.setColorAt($,new Xe(3,1.65,.6))}),le.add(Le),le.position.set(ce,te,0),ce+=oe.w*1.02,Ee.add(le),a.letters.push({g:le,fm:P,I:Le,n:X.length,on:1,row:W,w:oe.w,h:he*.72})}),Z};me("GOODBYE",1.17*ze);let Ce=me("PRODUCTION",0);for(let W=0;W<=8;W++)Ee.add(We(new Si(.05*ze,2.5*ze+2.2,.05*ze),_e,[-Ce/2+Ce*W/8,ze*1.1-1.1,-.12]));for(let W of[-.12,1.06,2.25])Ee.add(We(new Si(Ce+.2,.05*ze,.05*ze),_e,[0,W*ze,-.1]));Ee.position.set(0,i?2.95:2.62,-5.9),a.sign=Ee,T.add(Ee),T.traverse(W=>{W.isMesh&&(W.receiveShadow=!0,!W.material.isShaderMaterial&&!W.material.isMeshBasicMaterial&&(W.castShadow=!0))}),r.add(T),Ee.traverse(W=>{W.castShadow=!1}),n0(T),a.parols.forEach(W=>W.g.traverse(te=>te.layers.enable(0)));let qe=new O;a.lap.updateWorldMatrix(!0,!0);let Ye=[[.13,.792,.02],[.3,.784,-.12],[.2,.784,-.34],[-.2,.784,-.4],[-.62,.784,-.44],[-.9,.79,-.52],[-1.05,.72,-.68],[-1.18,.75,-1.05],[-1.2,1.2,-1.5],[-1.12,1.53,-1.72],[-.98,1.58,-1.75]].map(W=>new O(...W));a.cord=new Pn(Ye,!1,"centripetal"),a.cordM=xt("#c9a878",.85),a.cordM.onBeforeCompile=W=>{W.uniforms.cut=a.cut,W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying float vC;varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=uv.x;vR=uv.y;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
uniform float cut;varying float vC;varying float vR;`).replace("#include <color_fragment>",`#include <color_fragment>
if(vC<cut)discard;diffuseColor.rgb*=.55+.6*step(.5,fract(vC*150.+vR*2.));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(9.,2.4,.3)*exp(-(vC-cut)*90.)*step(.0001,cut);`)},a.cut={value:0};let Je=new Ot(new So(a.cord,260,.011,8),a.cordM);Je.castShadow=!0,Je.layers.set(1),r.add(Je);let xe=a.L={};xe.moon=new Eh("#8ea6ff",.55),xe.moon.position.set(12,16,-14),xe.key=new ed("#ffc078",90,22,.75,.7,2),xe.key.position.set(-2.6,5.2,3.4),xe.key.target.position.set(.2,.9,-1),xe.key.castShadow=!0,xe.key.shadow.mapSize.set(t?1024:2048,t?1024:2048),xe.key.shadow.bias=-6e-4,xe.key.shadow.normalBias=.02,xe.key.shadow.radius=6,xe.key.shadow.camera.near=1,xe.key.shadow.camera.far=16,xe.coal=new Lr("#ff5a18",5,7,2),xe.coal.position.set(.15,.85,-1.55),xe.sign=new Lr("#ff8a3a",26,16,1.7),xe.sign.position.set(0,3.2,-4.3),xe.fire=new Lr("#ff8a30",0,60,1.8),xe.boom=new Eh("#ffd9a0",0),xe.boom.position.set(0,80,-30),xe.spark=new Lr("#ffb050",0,3,2),xe.rim=new Lr("#4f7dff",7,8,2),xe.rim.position.set(-2.5,2.3,-2.9),xe.rim2=new Lr("#7a5cff",5,7,2),xe.rim2.position.set(2.8,1.9,-2.4),xe.fill=new Lr("#ffb87a",3.2,6,2),xe.fill.position.set(1.7,1.9,1.7),r.add(xe.rim,xe.rim2,xe.fill),r.add(xe.moon,xe.key,xe.key.target,xe.coal,xe.sign,xe.fire,xe.boom,xe.spark),Object.values(xe).forEach(W=>W.layers.enable(1)),a.tex=mv(t?128:256),a.clouds=new tc(t?110:210,a.tex,!1);let dt=a.clouds.n;for(let W=0;W<dt;W++){let te=W*2.39996,Se=40+Math.sqrt(W/dt)*1150;a.clouds.put(new O(Math.cos(te)*Se,330+re(-16,16)-Se*.02,Math.sin(te)*Se-60),re(230,420)*(1+Se/1300),1e6,0,re(.5,.85),[0,0,0],-10)}a.clouds.m.uniforms.lr.value=260,a.clouds.o.layers.set(1),a.clouds.o.renderOrder=2,r.add(a.clouds.o),a.smoke=new tc(t?220:420,a.tex,!0),a.smoke.m.uniforms.base.value.set("#15121c"),a.smoke.m.uniforms.top.value.set("#4b4a66"),a.smoke.o.layers.set(1),a.smoke.o.renderOrder=3,r.add(a.smoke.o);let mt=new In(1,4),V=mt.attributes.position;for(let W=0;W<V.count;W++){let te=V.getX(W),Se=V.getY(W),Z=V.getZ(W),ce=1+.16*Math.sin(te*5+Se*3)+.1*Math.sin(Z*8+te*4);V.setXYZ(W,te*ce,(Se*.3+.38*(te*te+Z*Z*.6))*ce,Z*.72*ce)}return mt.computeVertexNormals(),a.chm=Hn({color:"#D9762A",freq:3.2,amp:1.1}),a.ch=new Qr(mt,a.chm,90),a.ch.frustumCulled=!1,a.ch.visible=!1,a.ch.layers.set(1),r.add(a.ch),a}var Hi,n0,vv=Qt(()=>{bi(),av(),nv(),lv(),hv(),pv(),a0(),Hi=-26,n0=e=>(e.traverse(t=>t.layers.set(1)),e)}),lr,Fa,ic,Ge,Wi,_v=Qt(()=>{lr=(e,t)=>e+Math.random()*(t-e),Fa=e=>e[Math.random()*e.length|0],ic=Math.PI*2,RAW=Promise.all([0,1,2].map(e=>fetch("sounds/explosion"+e+".mp3").then(t=>t.ok?t.arrayBuffer():null).catch(()=>null))),Ge=(()=>{let e,t,i,r,a,n,s,o,l=!1,h,c,d={};function f(p,{body:M,decay:R,lp:A,rate:C,sub:I,drive:D,echo:U=[],tail:B=0,debris:G=0}){let F=e.sampleRate,ie=p*F|0,J=e.createBuffer(2,ie,F);for(let H=0;H<2;H++){let fe=J.getChannelData(H),_e=0,ee=0,ae=0,Ne=0,ke=0,je=0;for(let tt=0;tt<ie;tt++){let Ee=tt/F,ze=Math.random()*2-1,he=110+A*Math.exp(-Ee*C),Me=1-Math.exp(-ic*he/F);_e+=Me*(ze-_e),ee+=Me*(_e-ee);let me=Math.min(9,Math.sqrt(F/2/he)*.95);ae+=.02*(ze-ae),Ne+=ic*(I+190*Math.exp(-Ee*26))/F,G&&Ee>.12&&Math.random()<G*Math.exp(-Ee*1.5)/F*90&&(je=.5+Math.random()*.5),je*=.9965,ke=ze-ke*.5;let Ce=(Ee<.0035?ze*1.6:0)+ze*Math.exp(-Ee*85)*1.1+ee*me*M*Math.exp(-Ee/R)+Math.sin(Ne)*1.25*Math.exp(-Ee/(R*.75))+ae*5*B*Math.exp(-Ee/1.5)*Math.min(1,Ee*8);fe[tt]=Math.tanh(Ce*D)+ke*je*.32}for(let[tt,Ee]of U){let ze=(tt+H*.013)*F|0,he=0;for(let me=ie-1;me>=ze;me--);let Me=fe.slice(0,ie-ze);for(let me=0;me<Me.length;me++)he+=.22*(Me[me]-he),fe[me+ze]+=he*Ee}let Te=0;for(let tt=0;tt<ie;tt++)Te=Math.max(Te,Math.abs(fe[tt]));let nt=Math.min(1,ie);for(let tt=0;tt<ie;tt++)fe[tt]=fe[tt]/Te*Math.min(nt,(ie-tt)/(F*.25))}return J}function m(){if(e){e.resume();return}let p=window.AudioContext||window.webkitAudioContext;if(!p)return;e=new p,RAW.then(B=>B.forEach(G=>G&&e.decodeAudioData(G.slice(0)).then(F=>{let ie=0;for(let J=0;J<F.numberOfChannels;J++)for(let H of F.getChannelData(J))ie=Math.max(ie,Math.abs(H));if(ie>0)for(let J=0;J<F.numberOfChannels;J++){let H=F.getChannelData(J);for(let fe=0;fe<H.length;fe++)H[fe]/=ie}(d.r=d.r||[]).push(F)}).catch(()=>{})));let M=B=>{let G=e.createGain();return G.gain.value=B,G};o=M(l?0:1),s=e.createWaveShaper();let R=new Float32Array(4097);for(let B=0;B<4097;B++){let G=(B/2048-1)*2;R[B]=Math.tanh(G*1.35)*.985}s.curve=R;let A=M(.5);A.connect(s).connect(o).connect(e.destination),r=M(1.5),r.connect(A);let C=e.createDynamicsCompressor();C.threshold.value=-20,C.ratio.value=5,t=M(1),i=M(.62),t.connect(C).connect(i).connect(A),n=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let I=n.getChannelData(0);for(let B=0;B<I.length;B++)I[B]=Math.random()*2-1;let D=e.createBuffer(2,e.sampleRate*1.8,e.sampleRate);for(let B=0;B<2;B++){let G=D.getChannelData(B);for(let F=0;F<G.length;F++)G[F]=(Math.random()*2-1)*Math.pow(1-F/G.length,3.5)}let U=e.createConvolver();U.buffer=D,a=M(.25),a.connect(U).connect(t),d.s=[0,1,2].map(()=>f(.75,{body:1.1,decay:.075,lp:7500,rate:26,sub:72,drive:2.6,echo:[[.09,.3],[.21,.16]]})),setTimeout(()=>{d.m=f(1.9,{body:1.25,decay:.24,lp:5200,rate:9,sub:58,drive:3,tail:.3,echo:[[.13,.4],[.31,.26],[.55,.14]]}),setTimeout(()=>{d.xl=f(4.6,{body:1.5,decay:.62,lp:6500,rate:4.2,sub:46,drive:3.8,tail:.85,debris:1.6,echo:[[.17,.5],[.42,.36],[.8,.24],[1.3,.14]]})},60)},60)}let u=()=>e&&e.state!=="closed";function _(p){let M=Ge.ear&&p?Ge.ear():null;if(!M)return{d:0,delay:0,gain:1,lp:0,pan:null,wet:0};let R=p.x-M.p.x,A=p.y-M.p.y,C=p.z-M.p.z,I=Math.hypot(R,A,C);return{d:I,delay:Math.min(1.8,Math.max(0,I-4)/340),gain:1/(1+Math.max(0,I-6)/210),lp:I<12?0:Math.max(800,17e3*Math.exp(-I/300)),pan:Math.max(-.9,Math.min(.9,(R*M.r.x+A*M.r.y+C*M.r.z)/(I||1))),wet:Math.min(.85,I/450)}}function v(p,M,R,A){let C=_(A);g(p,M*C.gain,R,C.pan===null?lr(-.3,.3):C.pan,C.lp,C.delay,C.wet)}function g(p,M,R=1,A=0,C,I=0,D=0){if(!u()||!p)return;let U=e.createBufferSource(),B=e.createGain();U.buffer=p,U.playbackRate.value=R,B.gain.value=M;let G=U;if(C){let ie=e.createBiquadFilter();ie.type="lowpass",ie.frequency.value=C,G=G.connect(ie)}if(e.createStereoPanner){let ie=e.createStereoPanner();ie.pan.value=A,G=G.connect(ie)}if(G.connect(B).connect(r),D){let ie=e.createGain();ie.gain.value=D,B.connect(ie).connect(a)}U.start(e.currentTime+I);let F=e.currentTime+I;D<.45&&(i.gain.cancelScheduledValues(F),i.gain.setTargetAtTime(.62-Math.min(.5,M*.4),F,.005),i.gain.setTargetAtTime(.62,F+.2+M*.3,.25))}function y(p,M,R,A,C=.002){p.gain.setValueAtTime(1e-4,M),p.gain.exponentialRampToValueAtTime(R,M+C),p.gain.exponentialRampToValueAtTime(1e-4,M+A)}function b(p,M,R,A,C,I,D){let U=e.createBufferSource();U.buffer=n,U.loop=!0;let B=e.createBiquadFilter();B.type=R,B.frequency.setValueAtTime(A,p),B.frequency.exponentialRampToValueAtTime(C,p+M);let G=e.createGain();y(G,p,I,M),U.connect(B).connect(G),D.forEach(F=>G.connect(F)),U.start(p,Math.random()),U.stop(p+M+.05)}function x(p,M,R,A,C,I,D,U){let B=e.createOscillator();B.type=M,B.frequency.setValueAtTime(R,p),B.frequency.exponentialRampToValueAtTime(A,p+C);let G=e.createGain();return y(G,p,I,C,U),B.connect(G),D.forEach(F=>G.connect(F)),B.start(p),B.stop(p+C+.05),B}function T(p,M,R,A,C=.05){let I=e.createBufferSource();I.buffer=n,I.loop=!0;let D=e.createBiquadFilter();D.type=p,D.frequency.value=M,D.Q.value=R;let U=e.createGain();return U.gain.value=0,U.gain.setTargetAtTime(A,e.currentTime,C),I.connect(D).connect(U).connect(t),I.start(),{g:U,b:D,s:I}}let w=(p,M=.04)=>{p.g.gain.setTargetAtTime(0,e.currentTime,M),p.s.stop(e.currentTime+M*8)};return{get ac(){return e},get bus(){return t},get wet(){return a},nz:b,osc:x,init:m,mute(p){l=p,o&&o.gain.setTargetAtTime(p?0:1,e.currentTime,.02)},pop(p=1,M){d.r?.length?v(Fa(d.r),.4+.3*p,lr(1.5,2),M):v(Fa(d.s||[null]),Math.min(1,.5+.42*p),lr(.92,1.2),M)},boom(p=1,M){if(!d.r?.length)return v(d.xl||d.m||d.s&&d.s[0],.65+p*.4,lr(.92,1.1),M);let R=p>=1.2;v(Fa(d.r),R?1.3:.6+p*.5,R?.72:lr(.85,1.05),M),p>=.75&&v(Fa(d.r),R?1.1:.55,R?.45:.55,M)},far(p){d.r?.length?v(Fa(d.r),.8,lr(.7,.95),p):v(d.m,.8,lr(.85,1.15),p)},crackle(p=24,M=1.1,R){if(u()){let A=_(R);for(let C=0;C<p;C++)b(e.currentTime+A.delay+.15+Math.random()*M,.035,"highpass",2200*(A.lp?.6:1),A.lp?Math.min(5200,A.lp):5200,lr(.15,.6)*A.gain,[t,a])}},tick(){u()&&b(e.currentTime,.018,"highpass",3500,6500,lr(.06,.25),[t])},hiss(p){u()&&(p&&!h?h=T("bandpass",5200,.6,.15):!p&&h&&(w(h),h=null))},roar(p){u()&&(p&&!c?c=[T("lowpass",700,.8,.9,.08),T("bandpass",1600,.5,.5,.15)]:!p&&c&&(c.forEach(M=>w(M,.05)),c=null))},whistle(p=1.2){if(!u())return;let M=e.currentTime,R=x(M,"sine",620,3300,p,.34,[t,a],.1),A=e.createOscillator(),C=e.createGain();A.frequency.value=17,C.gain.value=70,A.connect(C).connect(R.frequency),A.start(M),A.stop(M+p)},ping(){if(!u())return;let p=e.currentTime;x(p,"sine",780,800,.09,.2,[t]),x(p+.08,"sine",1170,1180,.16,.2,[t])},fizzle(){u()&&b(e.currentTime,.7,"highpass",5e3,900,.3,[t])},torotot(){if(!u())return;let p=e.currentTime;[[0,.13],[.18,.13],[.36,.75]].forEach(([M,R],A)=>{let C=p+M;[233,236,349].forEach((I,D)=>{let U=e.createOscillator();U.type="sawtooth",U.frequency.setValueAtTime(I*.9,C),U.frequency.linearRampToValueAtTime(I*(A===2?1.12:1),C+R*.5),U.frequency.linearRampToValueAtTime(I*.94,C+R);let B=e.createBiquadFilter();B.type="bandpass",B.frequency.value=950,B.Q.value=1.4;let G=e.createGain();y(G,C,D===2?.2:.42,R,.02),U.connect(B).connect(G),G.connect(t),G.connect(a),U.start(C),U.stop(C+R+.05)})})}}})(),Wi=e=>{try{navigator.vibrate&&navigator.vibrate(e)}catch{}}}),xv=C0(()=>{bi(),ev(),tv(),rv(),Km(),vv(),a0(),_v();var e=N=>(N||"").replace(/[\u0000-\u001f<>]/g,"").replace(/\s+/g," ").trim().slice(0,32),t=e(new URLSearchParams(location.search).get("to")),i="BUGS",r=N=>document.querySelector(N),a=document.body,n=(N,Q,q)=>new O(N,Q,q),s=N=>N*N*(3-2*N),o=N=>1-Math.pow(1-N,3),l=N=>Math.min(1,Math.max(0,N)),h=(N,Q,q)=>N+(Q-N)*q,c=innerHeight>innerWidth,d=Math.min(innerWidth,innerHeight)<600||/Android|iPhone|iPad/i.test(navigator.userAgent),f=matchMedia("(prefers-reduced-motion: reduce)").matches,m,u,_,v,g,y,b,x,T=0,w=0,p=Math.min(devicePixelRatio||1,d?1.6:1.5);function M(){m=new Wm({canvas:r("#c"),antialias:!1,powerPreference:"high-performance"}),m.shadowMap.enabled=!0,m.shadowMap.type=ua,m.toneMapping=Di,m.outputColorSpace=ga,m.info.autoReset=!0,u=gv(m,d,c),_=new _i(40,1,.05,6e3),_.layers.enable(1),u.roof.traverse(ge=>{[].concat(ge.material||[]).forEach(we=>{we.isMeshPhysicalMaterial&&we.metalness<.3&&!we.userData.soft&&(we.userData.soft=1,we.clearcoat*=.45,we.roughness=Math.max(we.roughness,.46))})}),u.mats=new Map,u.S.traverse(ge=>{[].concat(ge.material||[]).forEach(we=>{we.isMeshStandardMaterial&&!u.mats.has(we)&&(u.mats.set(we,we.envMapIntensity||1),we.envMap=u.env)})}),b=new ec(d?42e3:9e4,700),x=new ec(d?12e3:26e3,700),u.S.add(b.o,x.o),b.o.renderOrder=x.o.renderOrder=5;let N=90,Q=new Vt,q=new Float32Array(N*3),se=new Float32Array(N*4);for(let ge=0;ge<N;ge++)q.set([re(-.9,1.2),.55,-1.75+re(-.3,.3)],ge*3),se.set([re(0,9),re(2.2,5),re(-.3,.3),re(.35,.8)],ge*4);Q.setAttribute("position",new gi(q,3)),Q.setAttribute("b",new gi(se,4)),u.baga=new vo(Q,new Ft({transparent:!0,depthWrite:!1,blending:ji,uniforms:{t:u.u.t,px:{value:700}},vertexShader:"attribute vec4 b;uniform float t,px;varying float a;void main(){float u=mod(t+b.x,b.y)/b.y;vec3 p=position;p.y+=u*b.w*3.6;p.x+=sin(u*7.+b.x*9.)*.12*(1.+u*2.)+b.z*u;p.z+=cos(u*6.+b.x*5.)*.12;vec4 mv=viewMatrix*vec4(p,1.);a=(1.-u)*smoothstep(0.,.1,u)*(.6+.4*sin(t*20.+b.x*40.));gl_Position=projectionMatrix*mv;gl_PointSize=clamp(.022*px/-mv.z,1.4,14.);}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(5.,1.5,.25)*exp(-d*d*5.)*a,1.);}"})),u.baga.frustumCulled=!1,u.baga.layers.set(1),u.S.add(u.baga),u.flame=new Ot(new oi(.02,.16,1,28,24,!0).translate(0,-.5,0),new Ft({transparent:!0,depthWrite:!1,side:Yt,blending:ji,uniforms:{t:u.u.t,k:{value:0}},vertexShader:"varying vec2 u;varying vec3 n,e;uniform float t;void main(){u=uv;vec3 p=position;float q=1.-uv.y;p.xz*=1.+.35*sin(q*16.-t*60.)*q;n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);e=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float t,k;varying vec2 u;varying vec3 n,e;void main(){float q=clamp(1.-u.y,0.,.999);float f=pow(abs(dot(n,e))+.0001,1.6)*pow(1.-q,1.5)*(.75+.25*sin(q*40.-t*90.));gl_FragColor=vec4(mix(vec3(1.,.9,.65)*3.2,vec3(2.6,.6,.06),smoothstep(0.,.5,q))*f*k,1.);}"})),u.flame.layers.enable(1),u.S.add(u.flame),v=new $m(m,new ri(4,4,{type:ti,samples:2})),v.addPass(new Qm(u.S,_)),g=new zo(new ve(256,256),.34,.6,1);{let ge=g.materialHighPassFilter,we="texture2D( tDiffuse, vUv )";ge.fragmentShader.includes(we)||console.error("bloom guard"),ge.fragmentShader=ge.fragmentShader.replace(we,"min(max("+we+",vec4(0.)),vec4(40.))")}v.addPass(g),y=new Jh({uniforms:{tDiffuse:{value:null},t:{value:0},ex:{value:1.2},fl:{value:0},ca:{value:.0011},asp:{value:1},fade:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t,ex,fl,ca,asp,fade;varying vec2 u;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec2 d=u-.5;float r2=dot(d,d);vec2 o=d*r2*ca*14.;vec3 c=vec3(texture2D(tDiffuse,u+o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-o).b);c=min(max(c,vec3(0.)),vec3(60.))*ex+vec3(1.,.86,.62)*fl;c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.28);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.1);c+=vec3(-.006,.0,.014)*(1.-l);c*=1.-smoothstep(.16,.78,r2*mix(1.,1.25,step(1.,asp)))*.62;float g=fract(sin(dot(u*vec2(913.,717.)+t,vec2(12.9898,78.233)))*43758.5453)-.5;c+=g*.028*(1.-l*.6);gl_FragColor=vec4(c*fade,1.);}`}),v.addPass(y),R()}function R(){T=innerWidth,w=innerHeight,m.setPixelRatio(p),m.setSize(T,w,!1),v.setPixelRatio(p),v.setSize(T,w),g.setSize(T*p/2,w*p/2),_.aspect=T/w,y.uniforms.asp.value=T/w,_.updateProjectionMatrix()}var A=0,C=0,I=0,D=1,U=0,B=[],G=new Set,F=0,ie=1,J=n(0,0,0),H=0,fe="idle",_e=N=>new Promise(Q=>B.push([C+N,Q,U])),ee=(N,Q)=>new Promise(q=>{let se=0,ge=U,we=ot=>{if(ge!==U)return G.delete(we);se=Math.min(N,se+ot),Q(se/N,ot),se>=N&&(G.delete(we),q())};G.add(we)}),ae={p:n(0,2,6),l:n(0,2,0),f:40,r:0},Ne={p:n(0,0,0),l:n(0,0,0),f:40,r:0},ke={p:n(0,0,0),l:n(0,0,0),f:40,r:0},je=null,Te=1,nt=1,tt=0,Ee=(N,Q=0)=>{Ne.p.copy(ae.p),Ne.l.copy(ae.l),Ne.f=ae.f,Ne.r=ae.r,je=N,Te=Q?0:1,nt=Q||1,tt=0},ze={x:0,y:0,sx:0,sy:0},he={idle:(N,Q)=>{let q=Math.sin(Q*.21)*.85,se=1-s(Math.min(1,Q/7));c?(N.p.set(q*.6+ze.sx*.35,1.95+ze.sy*.15,5.7+Math.sin(Q*.11)*.2+se*2.2),N.l.set(0,2.12,-2.2),N.f=57):(N.p.set(q+ze.sx*.6,1.78+ze.sy*.22+Math.sin(Q*.13)*.06+se*1.3,5.15+se*3),N.l.set(0,1.9,-2.4),N.f=42)},home:(N,Q)=>{let q=Math.sin(Q*.17)*.55,se=1-s(Math.min(1,Q/5));c?(N.p.set(q*.5+ze.sx*.3,2.25+se*1.6,6.5+se*3),N.l.set(0,2.25,-2.2),N.f=60):(N.p.set(q+ze.sx*.5,2.15+se*1.5+ze.sy*.2,6.1+se*3.2),N.l.set(0,1.95,-2.4),N.f=46)},code:(N,Q)=>{let q=Math.min(1,Q/9);c?(N.p.set(-.3+ze.sx*.04,1.42-q*.05,2.05-q*.22),N.l.set(-.33,1.36,-.4),N.f=48):(N.p.set(-.3+ze.sx*.05,1.27,1.62-q*.2),N.l.set(-.3,1.27,-.6),N.f=45)},sign:(N,Q)=>{c?(N.p.set(0,1.75,3.7),N.l.set(0,2.9,-5),N.f=56):(N.p.set(.2,1.6,1.9+Q*.1),N.l.set(0,3.1,-5),N.f=56)},face:(N,Q)=>{let q=u.rig.position;N.p.set(q.x+(c?1.7:1.42)-Q*.03,q.y+.16,q.z+(c?2.1:1.12)),N.l.set(q.x+(c?.74:.56),q.y+.06,q.z),N.f=38},low:(N,Q)=>{let q=u.rig.position;N.p.set(-2.5,.42,c?.9:.1),N.l.set(q.x*.7,Math.max(1.6,q.y),q.z),N.f=c?62:56},bay:(N,Q)=>{N.p.set(Math.sin(Q*.05)*6+ze.sx*5,Hi+7+Math.sin(Q*.4)*.25+ze.sy*2,-22-Math.min(Q,40)*.25),N.l.set(ze.sx*-6,c?62:56,-330),N.f=c?64:54,N.r=Math.sin(Q*.3)*.004}},Me={th:.9,ph:.7,R:3.4,f:48,lx:0};he.orbit=N=>{let Q=u.rig.position;N.p.set(Q.x+Me.R*Math.cos(Me.ph)*Math.sin(Me.th),Q.y+Me.R*Math.sin(Me.ph),Q.z+Me.R*Math.cos(Me.ph)*Math.cos(Me.th)),N.l.set(Q.x,Q.y+Me.lx,Q.z),N.f=Me.f+(c?10:0)};var me=[],Ce={pad(N,Q=.1,q=700,se=2){let ge=Ge.ac;if(!ge)return;let we=ge.currentTime,ot=ge.createBiquadFilter(),pt=ge.createGain();ot.type="lowpass",ot.frequency.setValueAtTime(q*.4,we),ot.frequency.linearRampToValueAtTime(q,we+se*1.5),pt.gain.setValueAtTime(0,we),pt.gain.linearRampToValueAtTime(Q,we+se),ot.connect(pt),pt.connect(Ge.bus),pt.connect(Ge.wet);let be=[];N.forEach(Tt=>[-7,0,6].forEach($t=>{let Et=ge.createOscillator();Et.type="sawtooth",Et.frequency.value=440*Math.pow(2,(Tt-69)/12),Et.detune.value=$t+re(-2,2),Et.connect(ot),Et.start(),be.push(Et)}));let st={G:pt,f:ot,os:be};return me.push(st),st},stop(N=.6){let Q=Ge.ac;Q&&(me.forEach(q=>{q.G.gain.cancelScheduledValues(Q.currentTime),q.G.gain.setTargetAtTime(0,Q.currentTime,N/3),q.os.forEach(se=>se.stop(Q.currentTime+N*3))}),me=[])},rise(N){let Q=this.pad([38,45,50,57,62],.16,900,N*.8),q=Ge.ac;Q&&(Q.f.frequency.cancelScheduledValues(q.currentTime),Q.f.frequency.setValueAtTime(200,q.currentTime),Q.f.frequency.exponentialRampToValueAtTime(5200,q.currentTime+N),Q.os.forEach(se=>se.detune.linearRampToValueAtTime(se.detune.value+200,q.currentTime+N)))},bell(N,Q=.12,q=0){let se=Ge.ac;if(!se)return;let ge=440*Math.pow(2,(N-69)/12),we=se.currentTime+q;Ge.osc(we,"sine",ge,ge,2.4,Q,[Ge.bus,Ge.wet],.004),Ge.osc(we,"sine",ge*2.76,ge*2.76,.8,Q*.3,[Ge.bus,Ge.wet],.003)},async finale(N){let Q=[[38,50,57,62,66],[43,50,55,59,67],[45,52,57,61,64],[38,50,57,62,69]],q=[[74,78,81,86],[74,79,83,86],[73,76,81,85],[74,78,81,90]];for(let se=0;se<24&&N===U;se++){this.stop(1.6),this.pad(Q[se%4],se<8?.15:.09,1700,.7);for(let ge=0;ge<8;ge++)this.bell(q[se%4][ge%4]+(ge>3?12:0)*(ge%2),.075,ge*.42);await _e(3.4)}}},qe=()=>{let N=Ge.ac;if(!N)return;let Q=N.currentTime;Ge.osc(Q,"sawtooth",190,26,1.1,.5,[Ge.bus,Ge.wet],.01),Ge.osc(Q,"square",95,14,.9,.22,[Ge.bus],.01),Ge.nz(Q,.12,"lowpass",2500,300,.9,[Ge.bus,Ge.wet])},Ye=7,Je=()=>[`// final_v${Ye}_FINAL_totoo_na`,"parol.on()","bumbilya.on()","makati.on()","bgc.on()","maynila.on()","production.on()","// huwag galawin, gumagana to","lechon.sleep()"],xe={li:-1,c:0,off:0,lines:Je()},dt=45,mt=dt*.6,V=74,W=N=>118+N*59;function te(){let N=u.cv.getContext("2d");if(xe.off>=1){N.fillStyle="#000",N.fillRect(0,0,1024,660),u.ct.needsUpdate=!0;return}let Q=N.createLinearGradient(0,0,0,660);if(Q.addColorStop(0,"#2b0d18"),Q.addColorStop(1,"#170710"),N.fillStyle=Q,N.fillRect(0,0,1024,660),N.fillStyle="#3b1623",N.fillRect(0,0,1024,58),["#ff5f57","#febc2e","#28c840"].forEach((q,se)=>{N.fillStyle=q,N.beginPath(),N.arc(32+se*32,29,9,0,7),N.fill()}),N.font='500 23px "JetBrains Mono", monospace',N.fillStyle="#d9a8b4",N.textBaseline="middle",N.fillText("production.js",142,30),N.font=`500 ${dt}px "JetBrains Mono", monospace`,xe.lines.forEach((q,se)=>{let ge=q.startsWith("//");for(let we=0;we<q.length;we++){let ot=se<xe.li||se===xe.li&&we<xe.c,pt=se===xe.li?xe.c-we:99;if(ot&&pt>7)N.globalAlpha=.1,N.fillStyle="#ff7a3a";else if(ot)N.globalAlpha=1-pt/8,N.fillStyle="#ffb14a";else{N.globalAlpha=1;let be=q.indexOf(".");N.fillStyle=ge?"#b98693":we<be?"#ffd05a":we===be||q[we]==="("||q[we]===")"?"#fff":"#ff8ca0"}N.fillText(q[we],V+we*mt,W(se)+(ot?Math.min(6,pt):0))}}),N.globalAlpha=1,xe.li>=0&&xe.lit){let q=V+xe.c*mt,se=W(xe.li),ge=re(70,105),we=N.createRadialGradient(q,se,0,q,se,ge);we.addColorStop(0,"#fffbe8"),we.addColorStop(.16,"rgba(255,214,110,.95)"),we.addColorStop(.45,"rgba(255,120,30,.38)"),we.addColorStop(1,"rgba(255,60,0,0)"),N.fillStyle=we,N.fillRect(q-ge,se-ge,ge*2,ge*2)}if(xe.off>0){N.fillStyle="#000";let q=xe.off*330;N.fillRect(0,0,1024,q),N.fillRect(0,660-q,1024,q)}u.ct.needsUpdate=!0}var Se=(N,Q)=>u.screen.localToWorld(n((N/1024-.5)*.875,(.5-Q/660)*.564,.012)),Z=["#ffc04a","#ff8a2a","#fff0c8","#ff5a2a"];function ce(N,Q,q=1,se=.012,ge=.6){for(let we=0;we<Q;we++){let ot=re(0,or),pt=re(-1,1),be=Math.sqrt(1-pt*pt),st=q*re(.2,1.2);for(let Tt=0;Tt<3;Tt++)b.put(N.x,N.y,N.z,Math.cos(ot)*be*st,pt*st+q*.25,Math.sin(ot)*be*st+q*.15,Ti(Gi(Z),2.4),A,ge*re(.5,1.2),1.6,se,4.5,Tt*.012,0,14)}}async function oe(N,Q){xe.li=N,xe.c=0,xe.lit=!0;let q=xe.lines[N].length;await ee(q/Q,se=>{xe.c=se*q;let ge=Se(V+xe.c*mt,W(N));ce(ge,d?2:4,.9,.009,.45),u.L.spark.position.copy(ge).add(n(0,0,.12)),u.L.spark.intensity=re(.1,.22),Math.random()<.5&&Ge.tick()})}var le=N=>{let Q=r("#chat");if(Q.innerHTML="",!N)return;let q=document.createElement("div");q.innerHTML="<b>Mang Boy</b>",q.append(N),Q.append(q),Ge.ping()},rt=(N,Q)=>u.letters.filter(q=>q.row===N).forEach(Q);function P(N,Q){let q=document.createElement("canvas"),se=q.getContext("2d",{willReadFrequently:!0}),ge='400 200px "Bowlby One", Impact, sans-serif';se.font=ge;let we=Math.ceil(se.measureText(N).width)+10;q.width=we,q.height=260,se.font=ge,se.textBaseline="middle",se.fillStyle="#fff",se.fillText(N,5,130);let ot=se.getImageData(0,0,we,260).data,pt=[];for(let be=0;be<260;be+=Q)for(let st=0;st<we;st+=Q)ot[(be*we+st)*4+3]>128&&pt.push([st-we/2,130-be]);return{o:pt,w:we}}function S(N){if(N.length<=11||!N.includes(" "))return[N];let Q=N.length/2,q=-1;for(let se=0;se<N.length;se++)N[se]===" "&&(q<0||Math.abs(se-Q)<Math.abs(q-Q))&&(q=se);return[N.slice(0,q),N.slice(q+1)]}function X(N,Q,q,se,ge,we,{cols:ot=["#fff6d0","#ffc81e"],life:pt=2.6,size:be=1.8,step:st=7,min:Tt=800,gain:$t=2.1,drag:Et=2.8,tag:Va}={}){let Ke=P(Q,st),St=se/Math.max(Ke.w,Tt),Ei=[],E=ot.map(z=>Ti(z,$t));for(let[z,K]of Ke.o){let Y=ge.x*z*St+we.x*K*St,j=ge.y*z*St+we.y*K*St,Ae=ge.z*z*St+we.z*K*St,De=E[K>0?0:E.length-1];N.put(q.x,q.y,q.z,Y*Et,j*Et,Ae*Et,De,A,pt,Et,be*re(.85,1.15),0,re(0,.05),.45,0),Ei.push([q.x+Y,q.y+j,q.z+Ae,Y,j,De])}return Ei}function ue(N,Q,q){for(let[se,ge,we,ot,pt,be]of N){let st=Math.hypot(ot,pt)||1,Tt=re(3,13);b.put(se,ge,we,ot/st*Tt+re(-3,3),pt/st*Tt+re(-1,6),re(-4,4),be,A,re(.7,1.7),1.1,q,9,0,1,6)}}function ne(){let N=u.tag,Q=l((u.rig.position.y-u.home.y)/27),q=1.5+Q*(c?8.5:11),se=n(0,0,0).setFromMatrixColumn(_.matrixWorld,1);N.scale.set(q,q,1),N.quaternion.copy(_.quaternion),N.position.copy(u.rig.position).addScaledVector(se,-q*.42-.35)}function Le(){let N=document.createElement("canvas");N.width=768,N.height=256;let Q=N.getContext("2d");Q.fillStyle="#ffd84a",Q.beginPath(),Q.roundRect(6,6,756,244,34),Q.fill(),Q.lineWidth=12,Q.strokeStyle="#c40c1c",Q.stroke(),Q.fillStyle="#3a0710",Q.textAlign="center",Q.textBaseline="middle";let q=S(i),se=q.length>1?104:132,ge=pt=>`800 ${pt}px "Baloo 2", sans-serif`;Q.font=ge(se);let we=Math.max(...q.map(pt=>Q.measureText(pt).width));we>700&&(se*=700/we,Q.font=ge(se)),q.forEach((pt,be)=>Q.fillText(pt,384,132+(be-(q.length-1)/2)*se*1.02));let ot=new mr(N);ot.colorSpace=Xt,u.tag&&(u.S.remove(u.tag),u.tag.material.map.dispose()),u.tag=new Ot(new ni(1,1/3),new Li({map:ot,transparent:!0,depthWrite:!1,color:new Xe(.85,.85,.85)})),u.tag.visible=!1,u.tag.renderOrder=6,u.S.add(u.tag)}async function Pe(){if(fe!=="idle")return;i=(e(r("#bug").value)||"bugs").toUpperCase(),Le(),fe="on",U++,B=[],G.clear(),le(""),y.uniforms.fade.value=1,Ge.init(),Wi(20),a.classList.add("play"),document.activeElement?.blur?.(),Ce.pad([26,38,45],.13,380,3),Ee(he.code,1.9),await _e(1.25),Ge.hiss(!0),await oe(0,40),Ge.pop(.5,Se(V+24*mt,W(0))),ce(Se(V+24*mt,W(0)),40,1.6),await oe(1,20),u.parols.forEach((q,se)=>setTimeout(()=>{fe==="on"&&(q.off=1,Ge.pop(.7,q.g.position),ce(q.g.position,70,2.6,.03,.9),F=.02)},se*95)),Wi(40),await oe(2,22),k(),le("Boss, nawala yung ilaw??"),await oe(3,20),qe(),Ge.boom(.7,n(230,0,-520)),F=.03,ee(1.3,q=>{u.pow.value.x=1-q}),await oe(4,18),qe(),Ge.boom(.7,n(-230,0,-520)),F=.03,ee(1.3,q=>{u.pow.value.y=1-q}),le("pati BGC boss"),await oe(5,22),qe(),Ge.boom(.8,n(0,0,-90)),F=.04,ee(1.5,q=>{u.pow.value.z=1-q,ie=1-q}),await oe(6,24),Ge.hiss(!1),u.L.spark.intensity=0,xe.lit=!1,Ee(he.sign,.55),await _e(.5);let N=u.letters.filter(q=>q.row==="PRODUCTION");for(let q=0;q<N.length;q++){let se=N[q];se.on=0;let ge=se.g.localToWorld(n(se.w/2,se.h/2,.3));ce(ge,d?60:110,4.2,.045,1.1),Ge.pop(.75+q*.03,ge),Wi(25),F=.03,await _e(.115)}Ge.boom(.8,n(0,2,-4.3)),F=.07,await _e(1.15),le("BOSS YUNG PRODUCTION"),await _e(.75),Ee(he.code,.8),await _e(.7),Ge.hiss(!0),await oe(7,40),Ge.pop(.6),rt("GOODBYE",q=>{q.fl=1}),await oe(8,20),xe.lit=!1,await ee(.22,q=>{xe.off=q}),Ge.pop(.4);let Q=u.cord.getPointAt(0);Ee(q=>{let se=u.cut.value,ge=u.cord.getPointAt(l(se+.03)),we=s(l((se-.35)/.5));q.p.set(ge.x+h(.62,1.05,we),ge.y+h(.78,.4,we),Math.max(.66,ge.z+h(.5,1.15,we)+(c?.25:0))),q.l.copy(ge),q.f=c?52:44},.9),await ee(3.3,q=>{let se=q<.5?1.7*q*q+.15*q:q;u.cut.value=Math.max(5e-4,se),u.cordM.userData.k=se,Q=u.cord.getPointAt(Math.min(1,se)),ce(Q,d?4:8,1.3,.011,.5),u.L.spark.position.copy(Q).add(n(.03,.1,.06)),u.L.spark.intensity=re(.25,.55),Math.random()<.7&&Ge.tick(),Math.random()<.3&&u.smoke.put(Q,.08,1.4,3,.3,[0,.25,0])}),Ge.hiss(!1),Ge.fizzle(),Ce.stop(.4),u.L.spark.intensity=0;for(let q=0;q<8;q++)u.smoke.put(Q,.14,2,3,.4,[re(-.1,.1),.3,re(-.1,.1)]);await _e(.7),Ee(he.face,1.1),await _e(.75),le("hay salamat, tumigil din"),await _e(1.7),le(""),await Qe()}async function k(){let N=u.bulbs.count,Q=U;for(let q=0;q<N&&Q===U;q++)u.bulbs.off=q+1,q%2===0&&ce(u.bulbs.pos[q],d?14:26,1.9,.022,.8),q%4===0&&(Ge.pop(.45,u.bulbs.pos[q]),F=.015),await _e(.028)}var $={rz:0,roll:0,yaw:0,glow:0,awake:!1,flame:0,look:0,s:.6},Ie=()=>u.rig.localToWorld(n(-1.9,0,0));async function Qe(){$.awake=!0,Ge.pop(1),Wi([20,30,20]),ce(Ie(),160,3,.02,.9),F=.03,await _e(.75),le("BOSS YUNG BABOY"),Ge.roar(!0),Ge.crackle(40,1.2),await ee(.75,be=>{$.roll=Math.sin(C*60)*.12,$.flame=.35*be,F=.02+be*.02}),Ee(he.low,.5),await ee(.7,be=>{$.roll=Math.sin(C*60)*.14,$.flame=.35+be*.4,F=.035}),Ce.rise(6.2),Ge.boom(.95),Wi(400),le("");for(let be=0;be<(d?40:90);be++){let st=re(0,or),Tt=re(2,7);u.smoke.put(n(.1,.5,-1.75),re(.5,1.1),re(2.5,5),3.2,.5,[Math.cos(st)*Tt,re(.1,1),Math.sin(st)*Tt])}ce(n(.1,1.2,-1.75),300,8,.035,1.4);let N=u.rig.position,Q=N.x,q=N.z;$.roll=0,ee(2.8,be=>{u.pow.value.z=l(be*1.5)*(Math.random()<.15&&be<.6?.5:1),ie=be*.7}),Ee(be=>{be.p.set(c?.3:1.15,1.25,c?7.2:6.2),be.l.copy(u.rig.position),be.f=c?54:44},.6),Ge.whistle(3.6),u.tag.visible=!0,le("BOSS DALA NIYA ANG "+i),await ee(1.5,be=>{let st=s(l(be*1.7));$.rz=Math.PI/2*st,$.flame=1,N.y=u.home.y+.5*st+15*Math.pow(be,3.2),$.roll=be*be*3,F=.09*(1-be*.5)});let se=N.y,ge=N.x,we=N.z,ot=$.roll,pt=$.s;await ee(2.3,be=>{let st=1-(1-be)*(1-be);N.y=se+(30-se)*st,N.x=ge*(1-st)+Math.sin(be*11)*.3*(1-be),N.z=we+(-20-we)*be*be,$.rz=Math.PI/2+Math.sin(be*19)*.07,$.roll=ot+be*20,$.s=pt+(3.3-pt)*s(be),$.flame=1-s(l((be-.82)/.18)),F=.04*(1-be)}),Ge.roar(!1),Ce.stop(.15),Ce.bell(86,.1),await ye()}var L=[];async function ye(){let N=u.rig.position.clone();a.classList.add("boom"),$.glow=0,u.rig.visible=!1,$.flame=0,Ge.boom(1.5,N),Ge.crackle(90,3,N),Wi([600]),y.uniforms.fl.value=2.4,F=.5,D=.3,H=1,J.set(1,.62,.3),u.clouds.m.uniforms.lp.value.copy(N).y-=60;let Q={gain:2},q=d?.42:1;sr(b,A,N,{n:430*q,v:78,c1:"#ffb030",c2:"#fff0c8",trail:14,life:2.4,g:8,drag:.95,size:1.5,gain:2.1,gap:.05}),sr(b,A,N,{n:240*q,v:44,c1:"#ff3a2a",c2:"#ff9a3a",trail:10,life:2.1,g:6,size:1.5,delay:.06}),sr(b,A,N,{n:180*q,v:112,c1:"#fff2d8",trail:9,life:2.6,g:5,drag:1.3,size:1.1,flat:.93,core:!1}),sr(b,A,N,{n:360*q,v:22,c1:"#ffd27a",trail:2,life:3,g:5,drag:1,size:.5,tw:1});for(let be=0;be<(d?36:80);be++){let st=re(0,or),Tt=re(-1,1),$t=Math.sqrt(1-Tt*Tt),Et=re(6,26);u.smoke.put(N,re(5,11),re(3,6),2.6,.2,[Math.cos(st)*$t*Et,Tt*Et,Math.sin(st)*$t*Et])}L=[],u.smoke.m.uniforms.near.value=16,u.ch.visible=!0;let se=ae.p.clone().sub(N).normalize();for(let be=0;be<u.ch.count;be++){let st=n(re(-1,1),re(-1,1),re(-1,1)).normalize();be<26&&st.multiplyScalar(.42).add(se).normalize(),L.push({p:N.clone(),v:st.multiplyScalar(re(7,30)),a:re(0,6),b:re(0,6),va:re(-6,6),vb:re(-6,6),s:re(.16,.55)})}Ee(be=>{be.p.set(c?.3:1.15,1.25,c?7.2:6.2),be.l.copy(N),be.f=c?64:52},.45),D=1,u.tag.visible=!1,le(""),await _e(1.7),await(async()=>{let be=n(0,0,0).setFromMatrixColumn(_.matrixWorld,0),st=n(0,0,0).setFromMatrixColumn(_.matrixWorld,1),Tt=S(i),$t=c?19:34,Et=[];Tt.forEach((Va,Ke)=>{let St=N.clone().addScaledVector(st,((Tt.length-1)/2-Ke)*$t*.2+2);Et.push(...X(b,Va,St,$t,be,st,{size:c?.22:.3,step:8,min:760,life:2.35,gain:1,cols:["#ffd23a","#ff5a1a"]}))}),Ge.boom(.9,N),Ge.crackle(30,1.2,N),H=Math.max(H,.5),await _e(2.2),ue(Et,N,.34),Ge.boom(1.3,N),Ge.crackle(70,1.8,N),F=.12,y.uniforms.fl.value=.12,le("Paalam, "+i+"!"),await _e(.5)})(),[[-52,12,-20],[50,20,-10],[-18,44,-40],[26,-20,6]].forEach(([be,st,Tt],$t)=>setTimeout(()=>{fe==="on"&&(sr(b,A,N.clone().add(n(be,st,Tt)),{n:220*q,v:34,trail:10,life:2.6,size:1.2}),Ge.boom(.6,N.clone().add(n(be,st,Tt))),H=Math.max(H,.6),Wi(40))},$t*210)),await _e(1.5),le(""),Ce.pad([38,45,50],.1,500,2),D=1,u.ch.visible=!1,await ee(.45,be=>{y.uniforms.fade.value=1-be}),Ee(he.bay,0),ee(.7,be=>{y.uniforms.fade.value=be}),await _e(2.75),ie=.25;let ge=c?.5:1,we=[["404",-118,128,"#ff4a3a"],["500",120,112,"#ffb030"],["NaN",0,172,"#4fc3ff"],["502",-126,62,"#46ff7a"],["null",126,58,"#ff5ec4"]];for(let[be,st,Tt,$t]of we){let Et=n(st*ge,Tt,-330);Wn(b,A,Et,be,c?62:96,{c:$t,step:d?9:7,size:2,gain:2.2}),sr(b,A,Et,{n:90,v:62,c1:"#ffe9c0",trail:6,life:1.3,core:!1,flat:0,size:1.1}),J.set(...Ti($t).toArray()),H=.7,Ge.boom(.75,Et),Ge.crackle(10,.9,Et),Wi(40),await _e(.52)}await _e(.95),Ce.stop(.3),await _e(.45);let ot=n(0,c?118:116,-330),pt=c?168:290;Ge.boom(1.4,ot),Ge.crackle(70,3,ot),Wi([400,60,200]),y.uniforms.fl.value=.8,J.set(1,.7,.35),H=1.3,F=.12,Wn(x,A,ot,"2027",pt,{step:d?6:4,life:1e5,g:0,size:c?2:2.5,gain:2.1,trail:1,cols:["#fff0c8","#ffcf50","#ff9a20","#ff5a18"],z:1.2,tw:.35}),Wn(b,A,ot,"2027",pt*1.02,{step:d?12:8,life:3.4,g:7,size:1.6,cols:["#fff4dc","#ffc04a","#ff8a2a"],trail:6,z:14}),sr(b,A,ot,{n:420*q,v:120,c1:"#ffb030",c2:"#ffe9c0",trail:12,life:4.6,g:9,size:1.7,gap:.06}),ee(1.6,be=>{u.pow.value.set(be,be,1),ie=h(.25,1,be)}),u.parols.forEach(be=>{be.off=0}),Ce.finale(U);{let be=n(1,0,0),st=n(0,1,0),Tt=(t||"ka-dev").toUpperCase()+"!";X(x,"HAPPY NEW YEAR",n(0,c?192:214,-330),c?150:232,be,st,{life:1e5,size:c?1.5:2,step:9,min:800,gain:1.1,cols:["#fff6e0"]}),X(x,Tt,n(0,c?166:185,-330),c?160:250,be,st,{life:1e5,size:c?1.8:2.3,step:8,min:1100,gain:1.35,cols:["#ffe27a","#ff6a3a"]})}t&&(r("#end h2").textContent="Manigong Bagong Taon, "+t+"!");for(let be=0;be<11;be++)setTimeout(()=>{if(fe!=="on"&&fe!=="end")return;let st=be%2?1:-1,Tt=n(st*re(120,250)*ge,re(70,200),-re(330,420));at(Tt,be)},350+be*260);await _e(3.2),Ge.torotot(),r("#end").hidden=!1,a.classList.add("tapos"),fe="end",r("#revert").focus({preventScroll:!0}),Re(U)}async function pe(N){await _e(5.5),N===U&&(await ee(.6,Q=>{y.uniforms.fade.value=1-Q}),u.smoke.wipe(),u.smoke.m.uniforms.near.value=1.2,u.ch.visible=!1,u.rig.visible=!1,u.chich.visible=!0,u.pow.value.set(1,1,1),ie=1,u.bulbs.off=0,u.parols.forEach(Q=>{Q.off=0}),u.letters.forEach(Q=>{Q.on=1,Q.fl=0}),xe={li:-1,c:0,off:0,lines:["// 2027: walang deploy","parol.on()","bumbilya.on()","makati.on()","bgc.on()","maynila.on()","production.on()","// gumagana ulit. wag galawin","lechon.eat()"]},te(),x.wipe(),Wn(x,A,n(0,c?92:66,-330),"2027",c?130:185,{step:d?6:4,life:1e5,g:0,size:2.2,gain:2.1,trail:1,cols:["#fff0c8","#ffcf50","#ff9a20","#ff5a18"],z:1.2,tw:.35}),a.classList.add("home"),Ee(he.home),le("Happy New Year boss! Chicharon tayo"),await ee(.9,Q=>{y.uniforms.fade.value=Q}),await _e(2.6),N===U&&le(""))}async function Re(N){let Q=c?.42:1;for(let q=0;N===U;q++){let se=n(Gi([-1,1])*re(120,250)*Q,re(60,190),-re(300,420)),ge=q%5;if(!document.hidden&&(Ve(se,ge),q%6===5))for(let we=-3;we<=3;we++)setTimeout(()=>N===U&&sr(b,A,n(we*62*Q,34,-400),{n:d?60:130,v:55,c1:"#ffc860",trail:14,life:3.6,g:10,drag:1.4,size:1.1,gap:.06}),(we+3)*90);await _e(re(.35,1))}}function Ve(N,Q=Gi([0,1,2,3])){let q=U,se=.9;for(let ge=0;ge<46;ge++)b.put(N.x+re(-1,1),Hi+4,N.z,0,(N.y-Hi)*1.35,0,Ti("#ffd9a0",1.4),A,se,.75,.9,9,ge*.012,.4,7);setTimeout(()=>{if(q===U)if(Q===4){let ge=Gi(ko);Wn(b,A,N,Gi(["404","500","NaN","502","null","418"]),70,{c:ge,step:d?10:8}),J.set(...Ti(ge).toArray()),H=Math.max(H,.55),Ge.far(N)}else at(N,Q===1?2:Q)},se*1e3)}function Fe(){U++,B=[],G.clear(),Ye++,fe="idle",D=1,Ce.stop(.4),Ge.roar(!1),Ge.hiss(!1),b.wipe(),x.wipe(),u.smoke.wipe(),u.smoke.m.uniforms.near.value=1.2,u.rig.visible=!0,u.chich.visible=!1,u.tag&&(u.tag.visible=!1),r("#para").hidden=!0,r("#share").textContent="I-share",u.ch.visible=!1,u.rig.position.copy(u.home),Object.assign($,{rz:0,roll:0,yaw:0,glow:0,awake:!1,flame:0,s:.6}),u.pow.value.set(1,1,1),ie=1,u.cut.value=0,xe={li:-1,c:0,off:0,lines:Je()},u.bulbs.off=0,u.parols.forEach(N=>{N.off=0}),u.letters.forEach(N=>{N.on=1,N.fl=0}),H=0,r("#end").hidden=!0,a.className="handa",Ee(he.idle),y.uniforms.fade.value=0,ee(.8,N=>{y.uniforms.fade.value=N}),te(),de(),setTimeout(()=>fe==="idle"&&le("Boss ok na? Wag nyo na galawin ha"),1200),r("#light").focus({preventScroll:!0})}async function de(){let N=U,Q=0;for(await _e(.6);N===U&&fe==="idle";){let q=Q%3!==2,se=n(Gi([-1,1])*re(60,q?330:190)*(c?.45:1),re(55,q?150:105),-re(q?470:300,q?660:420));at(se,Q++,q?.85:1),await _e(re(.6,1.5))}}function at(N,Q=0,q=1){let se=d?.5:1,[ge,we]=Gi([["#ffc04a","#fff0c8"],["#ff3a2a","#ffb030"],["#3aff86","#eafff0"],["#4aa8ff","#f0f8ff"],["#ff4fb0","#ffd0ec"],["#b070ff","#ffe6a0"]]),ot=Q%4,pt=ot===0?{n:300*se,v:80,c1:ge,trail:5,life:2.3,g:8,drag:1.5,size:2,gain:2.2,gap:.025}:ot===1?{n:230*se,v:86,c1:ge,c2:we,trail:16,life:3,g:8,drag:1.25,size:1.6,gain:1.9,gap:.045}:ot===2?{n:190*se,v:62,c1:"#ffb040",c2:"#ffd890",trail:24,life:4.8,g:13,drag:1.75,size:1.4,gain:1.7,gap:.075,core:!1}:{n:150*se,v:92,c1:ge,trail:9,life:2.4,g:6,drag:1.3,size:2.1,gain:2.2,flat:.9,core:!1};pt.v*=q,sr(b,A,N,pt),ot===3&&sr(b,A,N,{n:90*se,v:34*q,c1:we,trail:4,life:1.8,size:1.5,gain:2}),b.put(N.x,N.y,N.z,0,0,0,Ti("#fff6e0",2.2),A,.16,0,26*q,0,0,0,0);for(let be=0;be<(d?4:8);be++)u.smoke.put(N,re(7,15)*q,re(3.5,6),2.4,.17,[re(-9,9),re(-5,8),re(-5,5)]);J.set(...Ti(ge).toArray()),H=Math.max(H,.75),Ge.boom(.6,N),(ot===1||ot===2)&&Ge.crackle(ot===2?30:16,1.6,N)}var Mt=n(0,0,0),et=new jt,Be=new Xe,yt=0,Ct=0,Ba=0;function za(N){requestAnimationFrame(za);let Q=(N-I)/1e3||0;I=N;let q=Math.min(.05,Q),se=q*D;C+=q,A+=se,u.u.t.value=A,Q<.2&&(yt+=Q,++Ct===70&&(yt/Ct>.027&&p>.75&&!window.__lock&&(p=Math.max(.75,p*.82),R()),yt=Ct=0));for(let Ke of[...G])Ke(q);if(B.length){let Ke=B.filter(St=>St[0]<=C);B=B.filter(St=>St[0]>C),Ke.forEach(St=>St[2]===U&&St[1]())}ze.sx+=(ze.x-ze.sx)*q*2.5,ze.sy+=(ze.y-ze.sy)*q*2.5;let ge=u.rig;if((fe==="idle"||fe==="on"&&!$.awake)&&($.roll=Math.sin(C*.55)*.38),$.look+=q*30,ge.rotation.set(0,$.yaw,$.rz),u.pig.G.rotation.x=$.roll,ge.scale.setScalar($.s),u.pig.skin.emissiveIntensity=$.glow,u.pig.tail.emissiveIntensity=$.glow,u.pig.sleep.visible=!$.awake,u.pig.wake.visible=$.awake,$.awake&&u.pig.pupils.forEach(Ke=>{Ke.position.y=.255+Math.sin($.look)*.012}),ge.updateMatrixWorld(!0),u.tag&&u.tag.visible&&ne(),u.flame.material.uniforms.k.value=$.flame,u.flame.visible=$.flame>.01,u.flame.visible){let Ke=Ie(),St=ge.localToWorld(n(1,0,0)).sub(ge.localToWorld(n(0,0,0))).normalize();u.flame.position.copy(Ke),u.flame.quaternion.setFromUnitVectors(n(0,1,0),St),u.flame.scale.set(1+$.flame*.5,.5+$.flame*1.5+re(0,.3),1+$.flame*.5);let Ei=(ge.position.y-(ge.ly??ge.position.y))/Math.max(q,.001)*.45;for(let E=0;E<(d?7:16)*$.flame;E++){let z=re(4,11);for(let K=0;K<3;K++)b.put(Ke.x+re(-.03,.03),Ke.y-re(0,.1),Ke.z+re(-.03,.03),-St.x*z+re(-1,1),-St.y*z+Ei+re(-1,1),-St.z*z+re(-1,1),Ti(Gi(Z),2.6),A,re(.25,1.1),.9,.045,5,K*.012,.3,10)}Math.random()<.8*$.flame&&u.smoke.put(Ke.clone().addScaledVector(St,-.7),re(.3,.6),re(2,4.5),4+Math.min(4,ge.position.y*.03),.42,[-St.x*2+re(-.4,.4),-St.y*3,re(-.4,.4)])}ge.ly=ge.position.y,u.L.fire.position.copy(Ie()).add(n(.1,-.1,.3)),u.L.fire.intensity=$.flame*re(5,8),u.smoke.m.uniforms.lp.value.copy(u.L.fire.position),u.smoke.m.uniforms.lc.value.setRGB(.9,.34,.09).multiplyScalar($.flame),u.smoke.m.uniforms.lr.value=3.5,H>.02&&!u.rig.visible&&(u.smoke.m.uniforms.lp.value.copy(ge.position),u.smoke.m.uniforms.lc.value.setRGB(.8,.36,.13).multiplyScalar(H),u.smoke.m.uniforms.lr.value=60);let we=u.bulbs,ot=we.off||0,pt=1-ot/we.count;for(let Ke=0;Ke<we.count;Ke++){let St=Ke<ot?0:.8+.2*Math.sin(C*2+Ke*1.7);we.setColorAt(Ke,Be.setRGB(.02+2*St,.02+.96*St,.02+.31*St))}we.instanceColor.needsUpdate=!0,u.parols.forEach((Ke,St)=>{let Ei=Ke.off?0:1;Ke.m.uniforms.on.value+=(Ei-Ke.m.uniforms.on.value)*Math.min(1,q*14),Ke.ring.color.copy(Ke.rc).multiplyScalar(.03+.97*Ke.m.uniforms.on.value),Ke.g.rotation.y=Math.sin(C*.5+St)*.22});let be=0;u.letters.forEach((Ke,St)=>{let Ei=Ke.on*(Ke.fl?Math.sin(C*47+St)+Math.sin(C*31)>-.9?.8:.1:1);be+=Ei,Ke.fm.emissiveIntensity=.3*Ei;for(let E=0;E<Ke.n;E++){let z=(Math.floor(C*7)-E)%4===0?1:.42,K=Ei*z;Ke.I.setColorAt(E,Be.setRGB(.03+2*K,.025+1.04*K,.02+.32*K))}Ke.I.instanceColor.needsUpdate=!0});let st=.85+.15*Math.sin(C*9)*Math.sin(C*5.3);u.L.coal.intensity=2.6*st,u.L.sign.intensity=5*be/17,u.L.key.intensity=9+40*pt;let Tt=.05+.13*pt+H*.08+(ge.position.y>60?.42:0);Math.abs(Tt-(u.ek||0))>.002&&(u.ek=Tt,u.mats.forEach((Ke,St)=>{St.envMapIntensity=Ke*Tt})),H*=Math.pow(.3,se);let $t=u.sky.uniforms.lit.value.setRGB(J.x,J.y,J.z).multiplyScalar(H*.8);if(u.sea.material.uniforms.lit.value.copy($t),u.sea.material.uniforms.t.value=A,u.sky.uniforms.glow.value=ie,u.L.boom.intensity=H*5,u.clouds.m.uniforms.lc.value.setRGB(1.5*J.x,1.5*J.y,1.5*J.z).multiplyScalar(H),$.flame>.3&&ge.position.y>200?(u.clouds.m.uniforms.lp.value.copy(ge.position),u.clouds.m.uniforms.lc.value.setRGB(.9,.4,.14),u.clouds.m.uniforms.lr.value=60):u.clouds.m.uniforms.lr.value=230,u.clouds.o.visible=ae.p.y>40,u.roof.visible=ae.p.y<260&&ae.p.z>-15,u.baga.visible=u.roof.visible,u.sea.visible=ae.p.y<300,Ba++,u.seaOn=!u.roof.visible||ae.p.y>6||Ba%5===0,m.shadowMap.autoUpdate=!1,m.shadowMap.needsUpdate=u.roof.visible&&ae.p.y<60&&(Ba%3===0||$.awake),u.ch.visible&&(L.forEach((Ke,St)=>{Ke.v.y-=7*se,Ke.v.multiplyScalar(Math.exp(-.25*se)),Ke.p.addScaledVector(Ke.v,se),Ke.a+=Ke.va*se,Ke.b+=Ke.vb*se,et.position.copy(Ke.p),et.rotation.set(Ke.a,Ke.b,0),et.scale.setScalar(Ke.s),et.updateMatrix(),u.ch.setMatrixAt(St,et.matrix)}),u.ch.instanceMatrix.needsUpdate=!0),xe.li>=0&&fe==="on"&&!u.codeDone&&(te(),u.codeDone=xe.off>=1),fe!=="on"&&(u.codeDone=!1),tt+=q,je){ke.r=0,ke.p.copy(ae.p),ke.l.copy(ae.l),je(ke,tt),Te=Math.min(1,Te+q/nt);let Ke=s(Te);ae.p.lerpVectors(Ne.p,ke.p,Ke),ae.l.lerpVectors(Ne.l,ke.l,Ke),ae.f=h(Ne.f,ke.f,Ke),ae.r=h(Ne.r,ke.r,Ke)}let Et=f?0:F;_.position.copy(ae.p).add(Mt.set(Math.sin(C*.9)*.006+re(-Et,Et),Math.sin(C*1.3)*.006+re(-Et,Et),0)),_.lookAt(Mt.copy(ae.l)),_.rotateZ(ae.r+re(-Et,Et)*.12),Math.abs(_.fov-ae.f)>.01&&(_.fov=ae.f,_.updateProjectionMatrix()),F*=Math.pow(.02,q),_.near=ae.p.y>60?.3:.05,_.updateProjectionMatrix();let Va=w*p/2/Math.tan(_.fov*Math.PI/360);[b.m,x.m,u.lamp,u.baga.material].forEach(Ke=>{Ke.uniforms.px.value=Va}),b.tick(A),x.tick(A),u.clouds.tick(A),u.smoke.tick(A),y.uniforms.t.value=C%10,y.uniforms.fl.value*=Math.pow(f?1e-6:8e-4,q),y.uniforms.ex.value=h(1.5,1.15,pt*.5+ie*.5),g.strength=.29,v.render(q)}addEventListener("pointermove",N=>{ze.x=N.clientX/innerWidth*2-1,ze.y=1-N.clientY/innerHeight*2}),r("#light").addEventListener("click",Pe),r("#revert").addEventListener("click",Fe),r("#mute").addEventListener("click",N=>{let Q=N.currentTarget,q=Q.getAttribute("aria-pressed")!=="true";Q.setAttribute("aria-pressed",q),Q.setAttribute("aria-label",q?"Buksan ang tunog":"Patayin ang tunog"),Ge.mute(q)}),r("#share").addEventListener("click",async N=>{let Q=N.currentTarget,q=r("#para");if(q.hidden){q.hidden=!1,q.focus(),Q.textContent="Ipadala";return}let se=e(q.value),ge=location.origin+location.pathname+(se?"?to="+encodeURIComponent(se):""),we={title:"GOODBYE PRODUCTION",text:se?"May paputok para kay "+se+"!":"Huwag mag-deploy ng December 31.",url:ge};try{navigator.share?await navigator.share(we):(await navigator.clipboard.writeText(ge),Q.textContent="Nakopya ang link",setTimeout(()=>{Q.textContent="Ipadala"},1800))}catch{}}),r("#bug").addEventListener("keydown",N=>{N.key==="Enter"&&(N.preventDefault(),Pe())}),t&&(r("#go p").textContent="Para kay "+t+". Huwag mag-deploy ng December 31."),r("#c").addEventListener("pointerdown",N=>{if(fe!=="end")return;let Q=n(N.clientX/innerWidth*2-1,1-N.clientY/innerHeight*2,.5).unproject(_).sub(_.position).normalize(),q=(-330-_.position.z)/Q.z;if(q>0){let se=_.position.clone().addScaledVector(Q,q);se.y=Math.max(10,se.y),Ve(se),Wi(20)}});var qo;addEventListener("resize",()=>{clearTimeout(qo),qo=setTimeout(R,100)}),(async()=>{try{await Promise.race([Promise.all([document.fonts.load('40px "Bowlby One"'),document.fonts.load('500 40px "JetBrains Mono"')]),new Promise(N=>setTimeout(N,2500))]),await new Promise(N=>setTimeout(N,30)),M()}catch(N){console.error(N),a.classList.add("wala");return}Ge.ear=()=>({p:_.position,r:new O().setFromMatrixColumn(_.matrixWorld,0)}),te(),Ee(he.idle),u.ch.visible=!0,v.render(0),u.ch.visible=!1,requestAnimationFrame(za),de(),await _e(.25),a.classList.add("handa"),await ee(1.6,N=>{y.uniforms.fade.value=s(N)}),await _e(1),fe==="idle"&&le("Boss, live na! Wag nyo na galawin ha")})(),location.hash==="#test"&&(window.__f={get W(){return u},get fade(){return y.uniforms.fade.value},get phase(){return fe},get pr(){return p},get R(){return m},get bloom(){return g},set pr(N){p=N,R()},get C(){return ae},pig:$,shot:Ee,SH:he})});xv()})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
